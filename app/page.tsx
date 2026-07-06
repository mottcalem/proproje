import HeroSlider from "./components/HeroSlider";
import About from "./components/About";
import ProjectGallery from "./components/ProjectGallery";
import WorkAndReferences from "./components/WorkAndReferences";
import Services from "./components/Services";
import Faq from "./components/Faq";
import Catalogs from "./components/Catalogs";
import Dealership from "./components/Dealership";
import Contact from "./components/Contact";

export default function Home() {
  return (
    <div className="overflow-hidden">

      
      <HeroSlider />
      <About />
      <ProjectGallery />
      <WorkAndReferences />
      <Services />
      <Faq />
      <Catalogs />
      <Dealership />
      <Contact />
 
    </div>
  );
}
