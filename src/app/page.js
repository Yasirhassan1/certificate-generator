import BulkGeneratorSection from "./components/BulkGeneratorSection";
import CustomerSection from "./components/CustomerSection";
import FaqsSection from "./components/FaqsSection";
import FeatureSection from "./components/FeatureSection";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import TemplateSection from "./components/TemplateSection";
export default function Home() {
  return (
    <>
    <Header/>
    <main className="px-5 py-5 flex flex-col gap-10">
      <HeroSection/>
      <FeatureSection/>
      <TemplateSection/>
      <BulkGeneratorSection/>
      <FaqsSection/>
      <CustomerSection/>
    </main>

    </>
    
  );
}
