import { androidApp, profile, projects } from "@/data/portfolio";
import { publicAssetExists } from "@/lib/assets";
import { fetchPublishedDispatches } from "@/lib/dispatches";
import Hero from "@/components/sections/Hero";
import MetricsStrip from "@/components/sections/MetricsStrip";
import EngineeringProjectsSection from "@/components/sections/EngineeringProjectsSection";
import WorkSection from "@/components/sections/WorkSection";
import JourneySection from "@/components/sections/JourneySection";
import ToolkitSection from "@/components/sections/ToolkitSection";
import MediaSection from "@/components/sections/MediaSection";
import DispatchesSection from "@/components/sections/DispatchesSection";
import AppDownloadSection from "@/components/sections/AppDownloadSection";
import EndorsementsSection from "@/components/sections/EndorsementsSection";
import Footer from "@/components/sections/Footer";

export const revalidate = 60;

export default async function HomePage() {
  const hasPortrait = publicAssetExists(profile.portrait);
  const hasQr = publicAssetExists(androidApp.qrImage);
  const { items: latestDispatches } = await fetchPublishedDispatches({ limit: 3 });

  const projectPhotos: Record<string, boolean> = {};
  for (const project of projects) {
    projectPhotos[project.id] = publicAssetExists(project.image);
  }

  return (
    <>
      <Hero
        hasPortrait={hasPortrait}
        latestSignalTitle={latestDispatches[0]?.title ?? null}
      />
      <MetricsStrip />
      <EngineeringProjectsSection />
      <WorkSection projectPhotos={projectPhotos} />
      <JourneySection />
      <ToolkitSection />
      <MediaSection />
      <DispatchesSection items={latestDispatches} />
      <AppDownloadSection hasPortrait={hasPortrait} hasQr={hasQr} />
      <EndorsementsSection />
      <Footer />
    </>
  );
}
