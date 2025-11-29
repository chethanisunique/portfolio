import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Languages from "@/components/Languages";
import Projects from "@/components/Projects";
import Publications from "@/components/Publications";
import Achievements from "@/components/Achievements";  // Add this import
import Blog from "@/components/Blog";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <About />
        <Skills />
        <Languages />
        <Projects />
        <Publications />
        <Achievements />  
        <Blog />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default Index;