import Cursor from "./components/Cursor";
import StickyPortrait from "./components/StickyPortrait";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Competencies from "./components/Competencies";
import Certifications from "./components/Certifications";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <>
      <Cursor />
      <StickyPortrait />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Experience />
        <Competencies />
        <Certifications />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
