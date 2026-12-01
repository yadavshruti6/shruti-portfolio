import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Expertise from "@/components/Expertise";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Leadership from "@/components/Leadership";
import Education from "@/components/Education";
import CodingProfiles from "@/components/CodingProfiles";
import Achievements from "@/components/Achievements";
import ResumeSection from "@/components/ResumeSection";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <About />
        <Skills />
        <Expertise />
        <Projects />
        <Experience />
        <Leadership />
        <Education />
        <CodingProfiles />
        <Achievements />
        <ResumeSection />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
