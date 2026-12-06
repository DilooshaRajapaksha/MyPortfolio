import Background from '../Components/Background/Background';
import NavBar from '../Components/NavBar/NavBar';
import Home from '../Components/Home/Home';
import About from '../Components/About/About';
import Projects from '../Components/Projects/Projects';
import Skills from '../Components/Skills/Skills';
import Journey from '../Components/Journey/Journey';
import Gallery from '../Components/Gallery/Gallery';
import Contact from '../Components/Contact/Contact';

export default function Page() {
  return (
    <main>
      <Background />
      <NavBar />
      <Home />
      <About />
      <Projects />
      <Skills />
      <Journey />
      <Gallery />
      <Contact />
    </main>
  );
}
