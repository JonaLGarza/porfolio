import HomeHero from "../components/organisms/HomeHero/HomeHero";
import SelectedWork from "../components/organisms/SelectedWork/SelectedWork";
import CertificationSection from "../components/organisms/CertificationSection/CertificationSection";
import FitSection from "../components/organisms/FitSection/FitSection";
import TimelineSection from "../components/organisms/TimelineSection/TimelineSection";
import SkillsSection from "../components/organisms/SkillsSection/SkillsSection";
import Seo from "../seo/Seo";

export default function Home() {
  return (
    <>
      <Seo path="" />
      <HomeHero />
      <SelectedWork />
      <CertificationSection />
      <FitSection />
      <TimelineSection />
      <SkillsSection />
    </>
  );
}
