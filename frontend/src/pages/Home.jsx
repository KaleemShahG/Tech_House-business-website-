import Hero from "../components/Hero";
import Services from "../components/ServicesCard";
import Projects from "../components/ProjectsCard";
import About from "../pages/About";
import Contact from "../pages/Contact";

function Home() {
  return (
    <>
      <Hero />
      <Services />
      <Projects />
      <About />
      <Contact />
    </>
  );
}

export default Home;
