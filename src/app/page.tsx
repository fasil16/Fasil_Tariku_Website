import { androidApp, profile, projects } from "@/data/portfolio";
import { publicAssetExists } from "@/lib/assets";
import Hero from "@/components/sections/Hero";
import MetricsStrip from "@/components/sections/MetricsStrip";
import WorkSection from "@/components/sections/WorkSection";
import JourneySection from "@/components/sections/JourneySection";
import ToolkitSection from "@/components/sections/ToolkitSection";
import MediaSection from "@/components/sections/MediaSection";
import AppDownloadSection from "@/components/sections/AppDownloadSection";
import Footer from "@/components/sections/Footer";

export default function HomePage() {
  const hasPortrait = publicAssetExists(profile.portrait);
  const hasQr = publicAssetExists(androidApp.qrImage);

  const projectPhotos: Record<string, boolean> = {};
  for (const project of projects) {
    projectPhotos[project.id] = publicAssetExists(project.image);
  }

  return (
    <>
      <Hero hasPortrait={hasPortrait} />
      <MetricsStrip />
      <WorkSection projectPhotos={projectPhotos} />
      <JourneySection />
      <ToolkitSection />
      <MediaSection />
      <AppDownloadSection hasPortrait={hasPortrait} hasQr={hasQr} />
      <Footer />
    </>
  );
}
