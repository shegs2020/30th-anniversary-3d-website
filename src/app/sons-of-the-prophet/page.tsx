"use client";

import { useState } from "react";
import PageHeader from "@/components/PageHeader";
import { MEDIA } from "@/lib/media";

interface ProphetChildStory {
  id: string;
  name: string;
  yearDedicated: string;
  story: string;
  photo: string;
}

const INITIAL_STORIES: ProphetChildStory[] = [
  {
    id: "s1",
    name: "Esther O.",
    yearDedicated: "Dedicated 2001 · Area 1 HQ",
    story: "Grew up in the children's church, joined the choir at 15, and today serves as a medical doctor mentoring teenagers in worship.",
    photo: "/media/cms-media/1a3ff30a-b6a8-4afd-b7d9-4a779a6c22fc-960x1280.webp",
  },
  {
    id: "s2",
    name: "Joshua E.",
    yearDedicated: "Dedicated 2004 · Abuja",
    story: "Raised under the prophetic fire of this altar; graduated top of his engineering class and coordinates campus fellowships.",
    photo: "/media/cms-media/1a9c16eb-0371-4d88-bd69-473b19e96abb-960x1280.webp",
  },
  {
    id: "s3",
    name: "Miriam K.",
    yearDedicated: "Dedicated 1999 · Garki",
    story: "Carried the culture of prayer and integrity into married life and missions across West Africa.",
    photo: "/media/cms-media/291d9cb8-9b1a-4e85-8d5d-d41d96b24763-960x1280.webp",
  },
];

export default function SonsOfProphetPage() {
  const [stories, setStories] = useState(INITIAL_STORIES);
  const [name, setName] = useState("");
  const [year, setYear] = useState("");
  const [story, setStory] = useState("");
  const [added, setAdded] = useState(false);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !story.trim()) return;
    setStories((prev) => [
      {
        id: `s-${Date.now()}`,
        name: name.trim(),
        yearDedicated: year.trim() || "Raised in Dunamis",
        story: story.trim(),
        photo: "/media/cms-media/a88ba08a-950f-437d-a36e-9f6b6f9e8208-960x1280.webp",
      },
      ...prev,
    ]);
    setName("");
    setYear("");
    setStory("");
    setAdded(true);
  };

  return (
    <div className="bg-[#080808] pb-24">
      <PageHeader
        eyebrow="Sons of the Prophet"
        title="Did You Grow Up in This House?"
        subtitle="Celebrating the second and third generations dedicated, nurtured, and carrying the fire of Dunamis across nations."
      />

      <div className="mx-auto max-w-[1160px] px-4 sm:px-8">
        <div className="mb-12 flex flex-col sm:flex-row items-center gap-8 rounded-3xl border border-white/10 bg-[#111111] p-7 sm:p-10">
          <img
            src={MEDIA.sprites.glassCrown}
            alt="3D Refractive Crown"
            className="h-36 w-auto shrink-0 object-contain"
          />
          <div>
            <h2 className="text-2xl font-semibold text-white">A Generational Covenant</h2>
            <p className="mt-2 text-sm leading-relaxed text-white/65 max-w-2xl">
              From toddlers dedicated under early canopies to young adults leading homes,
              professions, and churches — your story is part of the 30-year tapestry.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {stories.map((item) => (
            <article
              key={item.id}
              className="overflow-hidden rounded-2xl border border-white/10 bg-[#111111]"
            >
              <img
                src={item.photo}
                alt={item.name}
                className="aspect-[3/4] w-full object-cover object-top"
              />
              <div className="p-5">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#e8ab36]">
                  {item.yearDedicated}
                </span>
                <h3 className="mt-1 text-lg font-semibold text-white">{item.name}</h3>
                <p className="mt-2 text-xs leading-relaxed text-white/65">{item.story}</p>
              </div>
            </article>
          ))}
        </div>

        <form
          onSubmit={onSubmit}
          className="mx-auto mt-16 max-w-[680px] space-y-4 rounded-3xl border border-white/10 bg-[#111111] p-7 sm:p-9"
        >
          <h3 className="text-2xl font-semibold text-white">Share Your Story</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Full name"
              className="rounded-xl border border-white/15 bg-[#161619] px-4 py-3 text-sm text-white focus:border-[#e8ab36] focus:outline-none"
            />
            <input
              type="text"
              value={year}
              onChange={(e) => setYear(e.target.value)}
              placeholder="Year / Branch (e.g. Dedicated 2002)"
              className="rounded-xl border border-white/15 bg-[#161619] px-4 py-3 text-sm text-white focus:border-[#e8ab36] focus:outline-none"
            />
          </div>
          <textarea
            required
            rows={4}
            value={story}
            onChange={(e) => setStory(e.target.value)}
            placeholder="Share how growing up in Dunamis shaped your life..."
            className="w-full rounded-xl border border-white/15 bg-[#161619] px-4 py-3 text-sm text-white focus:border-[#e8ab36] focus:outline-none"
          />
          <button
            type="submit"
            className="rounded-xl bg-[#e8ab36] px-6 py-3 text-sm font-semibold text-[#080808] hover:bg-[#f6c453] transition cursor-pointer"
          >
            Submit Story
          </button>
          {added && <p className="text-xs text-[#e8ab36]">Story added to the gallery above.</p>}
        </form>
      </div>
    </div>
  );
}
