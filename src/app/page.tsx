import HeroRing from "@/components/HeroRing";
import CardScene from "@/components/CardScene";
import PastorsSpotlight from "@/components/PastorsSpotlight";
import CrusadesCarousel from "@/components/CrusadesCarousel";
import KpgSection from "@/components/KpgSection";
import LogisticsBento from "@/components/LogisticsBento";
import InviteFilmPreview from "@/components/InviteFilmPreview";
import FourPillarsBento from "@/components/FourPillarsBento";
import YearStack from "@/components/YearStack";
import SonsOfProphetCard from "@/components/SonsOfProphetCard";
import CircularCarousel from "@/components/CircularCarousel";
import FaqCountdownClosing from "@/components/FaqCountdownClosing";

export default function HomePage() {
  return (
    <div className="relative bg-[#080808]">
      <HeroRing />
      <CardScene />
      <PastorsSpotlight />
      <CrusadesCarousel />
      <KpgSection />
      <LogisticsBento />
      <InviteFilmPreview />
      <FourPillarsBento />
      <YearStack />
      <SonsOfProphetCard />
      <CircularCarousel />
      <FaqCountdownClosing />
    </div>
  );
}
