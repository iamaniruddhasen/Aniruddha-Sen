import React from 'react';
import { Navigation } from '@/app/components/Navigation';
import { PersonalDetails } from '@/app/components/PersonalDetails';
import { SocialProfile } from '@/app/components/SocialProfile';
import { Timeline } from '@/app/components/Timeline';
import { ResearchScores } from '@/app/components/ResearchScores';
import { AcademicExperience } from '@/app/components/AcademicExperience';
import { Qualifications } from '@/app/components/Qualifications';
import { ResearchProjects } from '@/app/components/ResearchProjects';
import { Publications } from '@/app/components/Publications';
import { Certifications } from '@/app/components/Certifications';
import { Conferences } from '@/app/components/Conferences';
import { Workshops } from '@/app/components/Workshops';
import { ArrowUp } from 'lucide-react';

function App() {
  const [showScrollTop, setShowScrollTop] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Main content with sidebar offset */}
      <main className="lg:pl-72 pt-16 lg:pt-0">
        <PersonalDetails />
        <SocialProfile />
        <Timeline />
        <ResearchScores />
        <AcademicExperience />
        <Qualifications />
        <ResearchProjects />
        <Publications />
        <Certifications />
        <Conferences />
        <Workshops />
      </main>

      {/* Footer */}
      <footer className="lg:ml-72 bg-gradient-to-r from-[#1976D2] to-[#7B1FA2] text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="text-xl font-bold mb-4"> Aniruddha Sen</h3>
              <p className="text-white/90">
                Molecular Biology Researcher | Cancer Genomics Specialist | Precision Medicine Advocate
              </p>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-4">Quick Links</h3>
              <ul className="space-y-2">
                <li>
                  <a href="#personal" className="text-white/90 hover:text-white transition-colors">
                    Personal Details
                  </a>
                </li>
                <li>
                  <a href="#publications" className="text-white/90 hover:text-white transition-colors">
                    Publications
                  </a>
                </li>
                <li>
                  <a href="#research" className="text-white/90 hover:text-white transition-colors">
                    Research Projects
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-4">Contact</h3>
              <p className="text-white/90 mb-2">aniruddha.sen@gmail.com</p>
              <p className="text-white/90 mb-2">+91 8617262015</p>
              <p className="text-white/90">Boston, MA, USA</p>
            </div>
          </div>
          <div className="border-t border-white/20 pt-8 text-center text-white/80">
            <p>© {new Date().getFullYear()}  Aniruddha Sen. All rights reserved.</p>
            <p className="text-sm mt-2">
              Dedicated to advancing molecular biology research and improving human health through science.
            </p>
          </div>
        </div>
      </footer>

      {/* Scroll to Top Button */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 w-12 h-12 bg-gradient-to-br from-[#1976D2] to-[#7B1FA2] text-white rounded-full shadow-lg hover:shadow-xl transition-all flex items-center justify-center z-40 hover:scale-110"
          aria-label="Scroll to top"
        >
          <ArrowUp className="w-6 h-6" />
        </button>
      )}
    </div>
  );
}

export default App;