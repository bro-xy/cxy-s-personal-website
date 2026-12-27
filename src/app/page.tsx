import { Hero } from "@/components/home/hero";
import { Journey, WorkAtlas } from "@/components/home/journey";
import { QuickLinks } from "@/components/home/quick-links";
import { FeaturedProject } from "@/components/projects/featured-project";
import { LifeGallery } from "@/components/home/life-gallery";

export default function Home() {
  return (
    <>
      <div className="trail-story">
        <Hero />
        <Journey />
        <LifeGallery />
        <WorkAtlas />
      </div>
      <QuickLinks />
      <FeaturedProject />
    </>
  );
}
