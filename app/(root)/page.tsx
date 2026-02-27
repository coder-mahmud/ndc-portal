import AlumniSpotlightSection from "@/components/home/Alumni";
import StayConnectedSection from "@/components/home/Connected";
import FooterSection from "@/components/home/FooterSection";
import HeroSection from "@/components/home/HeroSection";
import MemoryLaneSection from "@/components/home/Memory";
import UpcomingEventsSection from "@/components/home/Upcoming";
import RecentUpdatesSection from "@/components/home/Updates";
import Image from "next/image";

export default function Home() {
  return (
    <>
      <section className="hero_section py-10">
          <HeroSection />
          {/* <RecentUpdatesSection /> */}
          <UpcomingEventsSection />
          <AlumniSpotlightSection />
          {/* <MemoryLaneSection /> */}
          {/* <StayConnectedSection /> */}
          {/* <FooterSection /> */}

        
      </section>
    </>
  );
}
