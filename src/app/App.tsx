import { ThemeProvider } from './components/ThemeProvider';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Experience } from './components/Experience';
import { Projects } from './components/Projects';
import { SoftSkills } from './components/SoftSkills';
import { TechStack } from './components/TechStack';
import { OtherSkills } from './components/OtherSkills';
import { Education } from './components/Education';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-white dark:bg-gray-900">
        <Navbar />
        <Hero />
        <Experience />
        <Projects />
        <SoftSkills />
        <TechStack />
        <OtherSkills />
        <Education />
        <Contact />
        <Footer />
      </div>
    </ThemeProvider>
  );
}