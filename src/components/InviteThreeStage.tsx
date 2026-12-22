"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { MEDIA } from "@/lib/media";
import {
  createLetterFrontBackCanvas,
  createQuiltedGoldCanvas,
  createSparkleSpriteCanvas,
  createStarburstCanvas,
  loadImageAsync,
  paintFullLetterCanvas,
  paintSenderEngraving,
} from "@/lib/inviteTextures";

interface Props {
  senderName: string;
  recipientName: string;
  mode: "stage" | "opening";
  replayNonce: number;
  onOpened?: () => void;
  onCanvasReady?: (canvas: HTMLCanvasElement | null) => void;
}

export default function InviteThreeStage({
  senderName,
  recipientName,
  mode,
  replayNonce,
  onOpened,
  onCanvasReady,
}: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const senderCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const senderTexRef = useRef<THREE.CanvasTexture | null>(null);
  const letterCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const letterTexRef = useRef<THREE.CanvasTexture | null>(null);
  const modeRef = useRef(mode);
  const openStartRef = useRef(0);
  const notifiedOpenedRef = useRef(false);
  const senderRef = useRef(senderName);
  const recipientRef = useRef(recipientName);
  const imgsRef = useRef<{ emblem: HTMLImageElement | null; ministers: HTMLImageElement | null }>({
    emblem: null,
    ministers: null,
  });

  modeRef.current = mode;
  senderRef.current = senderName;
  recipientRef.current = recipientName;

  // Live engraving + letter update whenever sender or recipient changes
  useEffect(() => {
    if (senderCanvasRef.current && senderTexRef.current) {
      paintSenderEngraving(senderCanvasRef.current, senderName, false);
      senderTexRef.current.needsUpdate = true;
    }
    if (letterCanvasRef.current && letterTexRef.current) {
      paintFullLetterCanvas(
        letterCanvasRef.current,
        senderName,
        recipientName,
        imgsRef.current.emblem,
        imgsRef.current.ministers
      );
      letterTexRef.current.needsUpdate = true;
    }
  }, [senderName, recipientName]);

  // Reset opening clock when switching to "opening"
  useEffect(() => {
    if (mode === "opening") {
      openStartRef.current = performance.now();
      notifiedOpenedRef.current = false;
    }
  }, [mode, replayNonce]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let disposed = false;
    let rafId = 0;

    // 1. WebGL Renderer
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
      preserveDrawingBuffer: true,
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(container.clientWidth || 640, container.clientHeight || 520);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.innerHTML = "";
    container.appendChild(renderer.domElement);
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";
    onCanvasReady?.(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      34,
      (container.clientWidth || 640) / (container.clientHeight || 520),
      0.1,
      50
    );
    camera.position.set(0, 0.12, 4.6);

    // 2. Studio Environment via PMREMGenerator
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envScene = new THREE.Scene();
    envScene.background = new THREE.Color("#0b0a08");
    const boxConfigs = [
      { pos: [0, 4, 4], rot: [0.6, 0, 0], size: [8, 3], color: "#fff6e5" },
      { pos: [-5, 1, 2], rot: [0, 1.1, 0], size: [5, 6], color: "#ffe1a3" },
      { pos: [5, 1, 2], rot: [0, -1.1, 0], size: [5, 6], color: "#fff0d1" },
      { pos: [0, -4, 3], rot: [-0.8, 0, 0], size: [6, 3], color: "#d49a35" },
    ];
    boxConfigs.forEach((b) => {
      const p = new THREE.Mesh(
        new THREE.PlaneGeometry(b.size[0], b.size[1]),
        new THREE.MeshBasicMaterial({ color: b.color, side: THREE.DoubleSide })
      );
      p.position.set(b.pos[0], b.pos[1], b.pos[2]);
      p.rotation.set(b.rot[0], b.rot[1], b.rot[2]);
      envScene.add(p);
    });
    const envRT = pmrem.fromScene(envScene, 0.04);
    scene.environment = envRT.texture;
    pmrem.dispose();

    // Lights
    scene.add(new THREE.AmbientLight("#fff3d6", 0.55));
    const keyLight = new THREE.DirectionalLight("#fff8ea", 2.2);
    keyLight.position.set(2.5, 3.6, 4.2);
    scene.add(keyLight);

    const sweepLight = new THREE.DirectionalLight("#ffcf70", 1.8);
    sweepLight.position.set(-5, 2, 3);
    scene.add(sweepLight);

    // 3. Procedural Envelope Dimensions (940:600 aspect)
    const W = 2.0;
    const H = 1.276;
    const hw = W / 2;
    const hh = H / 2;

    const starburstTex = new THREE.CanvasTexture(createStarburstCanvas());
    starburstTex.colorSpace = THREE.SRGBColorSpace;
    const quiltedTex = new THREE.CanvasTexture(createQuiltedGoldCanvas());
    quiltedTex.colorSpace = THREE.SRGBColorSpace;

    const darkEnvelopeMat = new THREE.MeshPhysicalMaterial({
      map: starburstTex,
      roughness: 0.42,
      metalness: 0.25,
      clearcoat: 0.65,
      clearcoatRoughness: 0.22,
    });

    const goldLinerMat = new THREE.MeshPhysicalMaterial({
      map: quiltedTex,
      roughness: 0.34,
      metalness: 0.62,
      clearcoat: 0.4,
    });

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // Radial Light Rays behind opening envelope
    const raysGroup = new THREE.Mesh(
      new THREE.PlaneGeometry(4.4, 4.4),
      new THREE.MeshBasicMaterial({
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        color: "#f2b84b",
      })
    );
    raysGroup.position.set(0, 0.2, -0.5);
    scene.add(raysGroup);

    // Envelope Base Back & Quilted Interior
    const backWall = new THREE.Mesh(new THREE.PlaneGeometry(W, H), darkEnvelopeMat);
    backWall.position.z = -0.025;
    backWall.rotation.y = Math.PI;
    rootGroup.add(backWall);

    const innerWall = new THREE.Mesh(new THREE.PlaneGeometry(W - 0.02, H - 0.02), goldLinerMat);
    innerWall.position.z = -0.02;
    rootGroup.add(innerWall);

    // Pocket Side Flaps & Bottom Flap (ExtrudeGeometry triangles with subtle bevel)
    const makeFlap = (pts: [number, number][]) => {
      const s = new THREE.Shape();
      s.moveTo(pts[0][0], pts[0][1]);
      pts.slice(1).forEach(([x, y]) => s.lineTo(x, y));
      s.closePath();
      const geo = new THREE.ExtrudeGeometry(s, {
        depth: 0.002,
        bevelEnabled: true,
        bevelThickness: 0.0012,
        bevelSize: 0.0035,
        bevelSegments: 2,
      });
      // Map world X/Y cleanly into [0..1] UVs so radial starburst aligns seamlessly
      const pos = geo.attributes.position;
      const uvs = new Float32Array(pos.count * 2);
      for (let i = 0; i < pos.count; i++) {
        uvs[i * 2] = (pos.getX(i) + hw) / W;
        uvs[i * 2 + 1] = (pos.getY(i) + hh) / H;
      }
      geo.setAttribute("uv", new THREE.BufferAttribute(uvs, 2));
      return geo;
    };

    const pocketCenterY = -0.04;
    const leftFlap = new THREE.Mesh(
      makeFlap([[-hw, hh], [0, pocketCenterY], [-hw, -hh]]),
      darkEnvelopeMat
    );
    leftFlap.position.z = 0.015;
    rootGroup.add(leftFlap);

    const rightFlap = new THREE.Mesh(
      makeFlap([[hw, hh], [hw, -hh], [0, pocketCenterY]]),
      darkEnvelopeMat
    );
    rightFlap.position.z = 0.016;
    rootGroup.add(rightFlap);

    const bottomFlap = new THREE.Mesh(
      makeFlap([[-hw, -hh], [hw, -hh], [0, 0.05]]),
      darkEnvelopeMat
    );
    bottomFlap.position.z = 0.022;
    rootGroup.add(bottomFlap);

    // Gold eyelet grommet on bottom pocket peak
    const eyelet = new THREE.Mesh(
      new THREE.TorusGeometry(0.036, 0.011, 16, 40),
      new THREE.MeshPhysicalMaterial({
        color: "#f2c14e",
        metalness: 0.9,
        roughness: 0.18,
      })
    );
    eyelet.position.set(0, 0.01, 0.03);
    rootGroup.add(eyelet);

    // Top Flap Hinge Group (pivots at y = +hh)
    const topFlapPivot = new THREE.Group();
    topFlapPivot.position.set(0, hh, 0.03);
    rootGroup.add(topFlapPivot);

    const topGeo = makeFlap([[-hw, 0], [hw, 0], [0, -hh - 0.11]]);
    // Fix UVs relative to full envelope
    const tPos = topGeo.attributes.position;
    const tUvs = new Float32Array(tPos.count * 2);
    for (let i = 0; i < tPos.count; i++) {
      tUvs[i * 2] = (tPos.getX(i) + hw) / W;
      tUvs[i * 2 + 1] = (tPos.getY(i) + H) / H;
    }
    topGeo.setAttribute("uv", new THREE.BufferAttribute(tUvs, 2));

    const topOuter = new THREE.Mesh(topGeo, darkEnvelopeMat);
    topFlapPivot.add(topOuter);

    const topInner = new THREE.Mesh(topGeo, goldLinerMat);
    topInner.position.z = -0.002;
    topFlapPivot.add(topInner);

    // 3D Sculpted Crest Seal Button
    const sealGroup = new THREE.Group();
    sealGroup.position.set(0, -hh - 0.01, 0.025);
    topFlapPivot.add(sealGroup);

    const sealRim = new THREE.Mesh(
      new THREE.CylinderGeometry(0.165, 0.175, 0.024, 64),
      new THREE.MeshPhysicalMaterial({
        color: "#151517",
        roughness: 0.25,
        metalness: 0.45,
        clearcoat: 1,
        clearcoatRoughness: 0.1,
      })
    );
    sealRim.rotation.x = Math.PI / 2;
    sealGroup.add(sealRim);

    const sealRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.15, 0.008, 16, 64),
      new THREE.MeshPhysicalMaterial({
        color: "#e8ab36",
        metalness: 0.85,
        roughness: 0.22,
      })
    );
    sealRing.position.z = 0.014;
    sealGroup.add(sealRing);

    const sealFaceMat = new THREE.MeshBasicMaterial({ color: "#111111" });
    const sealFace = new THREE.Mesh(new THREE.CircleGeometry(0.138, 64), sealFaceMat);
    sealFace.position.z = 0.016;
    sealGroup.add(sealFace);

    // Live Engraved Sender Name Plane
    const senderCanvas = document.createElement("canvas");
    senderCanvas.width = 1280;
    senderCanvas.height = 300;
    paintSenderEngraving(senderCanvas, senderRef.current, false);
    const senderTex = new THREE.CanvasTexture(senderCanvas);
    senderTex.colorSpace = THREE.SRGBColorSpace;
    senderCanvasRef.current = senderCanvas;
    senderTexRef.current = senderTex;

    const engravingPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(1.25, 0.29),
      new THREE.MeshBasicMaterial({ map: senderTex, transparent: true })
    );
    engravingPlane.position.set(0, -0.35, 0.032);
    rootGroup.add(engravingPlane);

    // 4. Tri-Fold 3D Letter Group (middle fixed panel + top hinged panel + bottom hinged panel)
    const letterRoot = new THREE.Group();
    letterRoot.position.set(0, -0.02, 0.002);
    letterRoot.scale.setScalar(0.84);
    letterRoot.visible = false;
    rootGroup.add(letterRoot);

    const fullLetterCanvas = document.createElement("canvas");
    paintFullLetterCanvas(fullLetterCanvas, senderRef.current, recipientRef.current);
    const fullLetterTex = new THREE.CanvasTexture(fullLetterCanvas);
    fullLetterTex.colorSpace = THREE.SRGBColorSpace;
    letterCanvasRef.current = fullLetterCanvas;
    letterTexRef.current = fullLetterTex;

    const makePanelPlane = (vStart: number, vEnd: number) => {
      const geo = new THREE.PlaneGeometry(1.06, 0.665);
      const uv = geo.attributes.uv;
      for (let i = 0; i < uv.count; i++) {
        const v = uv.getY(i);
        uv.setY(i, vStart + v * (vEnd - vStart));
      }
      return geo;
    };

    const letterMat = new THREE.MeshStandardMaterial({
      map: fullLetterTex,
      roughness: 0.65,
      metalness: 0.05,
    });

    // Middle panel (v = 1/3 .. 2/3)
    const midPanel = new THREE.Mesh(makePanelPlane(1 / 3, 2 / 3), letterMat);
    letterRoot.add(midPanel);

    // Top panel hinged at top of midPanel (v = 2/3 .. 1)
    const topLetterPivot = new THREE.Group();
    topLetterPivot.position.set(0, 0.3325, 0);
    letterRoot.add(topLetterPivot);

    const topPanelFront = new THREE.Mesh(makePanelPlane(2 / 3, 1), letterMat);
    topPanelFront.position.set(0, 0.3325, 0);
    topLetterPivot.add(topPanelFront);

    const topBackTex = new THREE.CanvasTexture(createLetterFrontBackCanvas("back"));
    topBackTex.colorSpace = THREE.SRGBColorSpace;
    const topPanelBack = new THREE.Mesh(
      new THREE.PlaneGeometry(1.06, 0.665),
      new THREE.MeshStandardMaterial({ map: topBackTex, roughness: 0.6 })
    );
    topPanelBack.position.set(0, 0.3325, -0.002);
    topPanelBack.rotation.y = Math.PI;
    topLetterPivot.add(topPanelBack);

    // Bottom panel hinged at bottom of midPanel (v = 0 .. 1/3)
    const bottomLetterPivot = new THREE.Group();
    bottomLetterPivot.position.set(0, -0.3325, 0);
    letterRoot.add(bottomLetterPivot);

    const bottomPanelFront = new THREE.Mesh(makePanelPlane(0, 1 / 3), letterMat);
    bottomPanelFront.position.set(0, -0.3325, 0);
    bottomLetterPivot.add(bottomPanelFront);

    const blankBackMat = new THREE.MeshStandardMaterial({ color: "#f6ecd6", roughness: 0.7 });
    const bottomPanelBack = new THREE.Mesh(new THREE.PlaneGeometry(1.06, 0.665), blankBackMat);
    bottomPanelBack.position.set(0, -0.3325, -0.002);
    bottomPanelBack.rotation.y = Math.PI;
    bottomLetterPivot.add(bottomPanelBack);

    // 5. Burst & Background Twinkle Sparkle Sprites
    const sparkleTex = new THREE.CanvasTexture(createSparkleSpriteCanvas());
    const burstSprites: { sprite: THREE.Sprite; angle: number; speed: number }[] = [];
    for (let i = 0; i < 16; i++) {
      const sp = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: sparkleTex,
          transparent: true,
          opacity: 0,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        })
      );
      sp.position.set(0, -0.02, 0.12);
      sp.scale.setScalar(0.18);
      rootGroup.add(sp);
      burstSprites.push({
        sprite: sp,
        angle: (i / 16) * Math.PI * 2,
        speed: 0.55 + (i % 3) * 0.2,
      });
    }

    const bgSparkles: { sprite: THREE.Sprite; phase: number }[] = [];
    for (let i = 0; i < 24; i++) {
      const sp = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: sparkleTex,
          transparent: true,
          opacity: 0,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        })
      );
      const px = ((i * 73) % 100) / 100 * 3.8 - 1.9;
      const py = ((i * 41) % 100) / 100 * 2.6 - 1.3;
      sp.position.set(px, py, -0.3);
      sp.scale.setScalar(0.08 + (i % 3) * 0.04);
      scene.add(sp);
      bgSparkles.push({ sprite: sp, phase: i * 0.8 });
    }

    // Load crest, rays, & ministers textures asynchronously
    Promise.all([
      loadImageAsync(MEDIA.textures.emblemOfficial),
      loadImageAsync(MEDIA.textures.cardMinisters),
      loadImageAsync(MEDIA.textures.rays),
    ]).then(([emblemImg, ministersImg, raysImg]) => {
      if (disposed) return;
      imgsRef.current = { emblem: emblemImg, ministers: ministersImg };

      if (emblemImg) {
        const sealTex = new THREE.Texture(emblemImg);
        sealTex.colorSpace = THREE.SRGBColorSpace;
        sealTex.needsUpdate = true;
        sealFaceMat.color.set("#ffffff");
        sealFaceMat.map = sealTex;
        sealFaceMat.needsUpdate = true;
      }

      if (raysImg) {
        const raysTex = new THREE.Texture(raysImg);
        raysTex.colorSpace = THREE.SRGBColorSpace;
        raysTex.needsUpdate = true;
        raysGroup.material.map = raysTex;
        raysGroup.material.needsUpdate = true;
      }

      paintFullLetterCanvas(
        fullLetterCanvas,
        senderRef.current,
        recipientRef.current,
        emblemImg,
        ministersImg
      );
      fullLetterTex.needsUpdate = true;
    });

    // Pointer lean for stage rest mode
    const pointer = { x: 0, y: 0 };
    const onPointerMove = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      pointer.x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      pointer.y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 640;
      const h = container.clientHeight || 520;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const ro = new ResizeObserver(onResize);
    ro.observe(container);

    const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
    const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
    const easeInOut = (t: number) =>
      t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

    const animate = (now: number) => {
      rafId = requestAnimationFrame(animate);

      if (modeRef.current === "stage") {
        // Gentle idle studio pose
        rootGroup.rotation.y += (pointer.x * 0.14 - rootGroup.rotation.y) * 0.08;
        rootGroup.rotation.x += (-pointer.y * 0.08 - rootGroup.rotation.x) * 0.08;
        rootGroup.position.set(0, Math.sin(now * 0.0016) * 0.025, 0);
        camera.position.set(0, 0.06, 4.15);
        topFlapPivot.rotation.x = 0;
        sealGroup.scale.setScalar(1);
        sealGroup.position.z = 0.025;
        letterRoot.visible = false;
        raysGroup.material.opacity = 0;
        burstSprites.forEach((b) => (b.sprite.material.opacity = 0));
        bgSparkles.forEach((b) => (b.sprite.material.opacity = 0));
      } else {
        // 6.4-second Opening Choreography
        const elapsed = (now - openStartRef.current) / 1000;

        // Stage camera
        camera.position.set(0, 0.18, 4.75);

        // 0.0s - 1.1s: full 2*PI celebratory spin + subtle Z lift
        const spinT = clamp01(elapsed / 1.1);
        rootGroup.rotation.y = easeInOut(spinT) * Math.PI * 2;
        rootGroup.rotation.x = Math.sin(spinT * Math.PI) * -0.14;
        rootGroup.position.y = THREE.MathUtils.lerp(0, -0.62, easeOut(clamp01((elapsed - 2.2) / 1.2)));
        rootGroup.position.z = Math.sin(spinT * Math.PI) * 0.35;

        // 0.9s - 1.7s: light sweep across brushed face
        const sweepT = clamp01((elapsed - 0.9) / 0.8);
        sweepLight.position.x = -5 + sweepT * 10;

        // 1.1s - 1.65s: crest seal burst & pop
        const burstT = clamp01((elapsed - 1.1) / 0.55);
        sealGroup.visible = burstT < 0.72;
        sealGroup.scale.setScalar(1 + Math.sin(burstT * Math.PI) * 0.45);
        burstSprites.forEach((b) => {
          const op = burstT > 0 && burstT < 1 ? Math.sin(burstT * Math.PI) : 0;
          b.sprite.material.opacity = op;
          const dist = easeOut(burstT) * b.speed;
          b.sprite.position.set(
            Math.cos(b.angle) * dist,
            Math.sin(b.angle) * dist - 0.02,
            0.14
          );
        });

        // 1.6s - 2.8s: top flap hinges open to reveal quilted gold & glow
        const flapT = easeInOut(clamp01((elapsed - 1.6) / 1.1));
        topFlapPivot.rotation.x = -flapT * Math.PI * 1.04;
        raysGroup.material.opacity = flapT * 0.52;
        raysGroup.rotation.z = elapsed * 0.06;

        // 2.2s - 4.9s: tri-fold letter rises cleanly out & hinges open
        const riseT = easeOut(clamp01((elapsed - 2.2) / 1.4));
        const unfoldTopT = easeInOut(clamp01((elapsed - 3.3) / 1.0));
        const unfoldBotT = easeInOut(clamp01((elapsed - 3.8) / 1.0));

        letterRoot.visible = elapsed >= 2.1;
        letterRoot.position.y = THREE.MathUtils.lerp(-0.18, 0.96, riseT);
        letterRoot.position.z = THREE.MathUtils.lerp(-0.005, 0.16, riseT);
        letterRoot.scale.setScalar(THREE.MathUtils.lerp(0.84, 1.08, riseT));

        topLetterPivot.rotation.x = (1 - unfoldTopT) * (Math.PI - 0.05);
        bottomLetterPivot.rotation.x = -(1 - unfoldBotT) * (Math.PI - 0.05);

        // Background twinkles after envelope opens
        const bgT = clamp01((elapsed - 1.6) / 1.0);
        bgSparkles.forEach((b) => {
          b.sprite.material.opacity =
            bgT * (0.3 + 0.45 * (0.5 + 0.5 * Math.sin(now * 0.003 + b.phase)));
        });

        if (elapsed >= 5.2 && !notifiedOpenedRef.current) {
          notifiedOpenedRef.current = true;
          onOpened?.();
        }
      }

      renderer.render(scene, camera);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      ro.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      envRT.dispose();
      renderer.dispose();
      onCanvasReady?.(null);
    };
  }, [onCanvasReady, onOpened]);

  return <div ref={containerRef} className="h-full w-full" />;
}
