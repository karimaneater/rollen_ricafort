import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { DarkModeToggle } from './DarkModeToggle';

const navItems = [
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'soft-skills', label: 'Soft Skills' },
  { id: 'tech-stack', label: 'Tech Stack' },
  { id: 'other-skills', label: 'Other Skills' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState<string | null>(null);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  useEffect(() => {
    const getSections = () =>
      navItems
        .map((item) => document.getElementById(item.id))
        .filter((el): el is HTMLElement => el !== null);

    const updateActiveSection = () => {
      const sections = getSections();

      if (!sections.length) return;

      const sectionData = sections
        .map((section) => ({
          id: section.id,
          top: section.getBoundingClientRect().top,
          height: section.getBoundingClientRect().height,
        }))
        .map((s) => ({
          ...s,
          isVisible: s.top < window.innerHeight && s.top + s.height > 0,
          distanceFromTop: Math.abs(s.top - window.innerHeight * 0.25),
        }));

      // Prioritize sections close to 25% of viewport (better detection area)
      const visibleSections = sectionData.filter((s) => s.isVisible);
      const targetedSection = visibleSections.find(
        (s) => s.top > -50 && s.top < window.innerHeight * 0.5,
      );

      const activeSection =
        targetedSection ||
        visibleSections.sort((a, b) => a.distanceFromTop - b.distanceFromTop)[0] ||
        sectionData[0];

      if (activeSection && activeSection.id !== activeId) {
        setActiveId(activeSection.id);
      }
    };

    updateActiveSection();

    window.addEventListener('scroll', updateActiveSection, { passive: true });
    window.addEventListener('resize', updateActiveSection);

    return () => {
      window.removeEventListener('scroll', updateActiveSection);
      window.removeEventListener('resize', updateActiveSection);
    };
  }, [activeId]);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm border-b border-gray-200 dark:border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo/Name */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="text-xl font-semibold text-blue-700 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 transition-colors cursor-pointer"
          >
            &lt;Rollen Ricafort/&gt;
          </button>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  scrollToSection(item.id);
                  setActiveId(item.id);
                }}
                className={`transition-colors cursor-pointer ${
                  activeId === item.id
                    ? 'text-blue-800 dark:text-blue-300'
                    : 'text-gray-700 dark:text-gray-300'
                } hover:text-blue-700 dark:hover:text-blue-400`}
              >
                {item.label}
              </button>
            ))}
            <DarkModeToggle />
          </div>

          {/* Mobile Menu Button and Dark Mode Toggle */}
          <div className="md:hidden flex items-center gap-2">
            <DarkModeToggle />
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 dark:text-gray-300 hover:text-blue-700 dark:hover:text-blue-400 cursor-pointer"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200 dark:border-gray-800">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  scrollToSection(item.id);
                  setActiveId(item.id);
                }}
                className={`block w-full text-left px-4 py-2 cursor-pointer ${activeId === item.id ? 'text-blue-800 dark:text-blue-300' : 'text-gray-700 dark:text-gray-300'} hover:bg-blue-50 dark:hover:bg-gray-800 hover:text-blue-700 dark:hover:text-blue-400 transition-colors`}
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
}