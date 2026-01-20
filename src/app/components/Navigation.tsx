import React, { useState, useEffect } from 'react';
import {
  Menu,
  X,
  User,
  Share2,
  Clock,
  TrendingUp,
  Briefcase,
  GraduationCap,
  Beaker,
  FileText,
  Award,
  Users,
  Presentation
} from 'lucide-react';
import { Button } from '@/app/components/ui/button';

const navItems = [
  { id: 'personal', label: 'Personal Details', icon: User },
  { id: 'social', label: 'Social Profile', icon: Share2 },
  { id: 'timeline', label: 'My Timeline', icon: Clock },
  { id: 'scores', label: 'Research Scores', icon: TrendingUp },
  { id: 'experience', label: 'Academic Experience', icon: Briefcase },
  { id: 'qualifications', label: 'Qualifications', icon: GraduationCap },
  { id: 'research', label: 'Research & Project', icon: Beaker },
  { id: 'publications', label: 'Papers & Publications', icon: FileText },
  { id: 'certifications', label: 'Certifications', icon: Award },
  { id: 'conferences', label: 'Conference Attended', icon: Users },
  { id: 'workshops', label: 'Workshop Attended', icon: Presentation },
];

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('personal');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      // Update active section based on scroll position
      const sections = navItems.map(item => document.getElementById(item.id));
      const scrollPosition = window.scrollY + 200;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(navItems[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.offsetTop - offset;
      window.scrollTo({ top: elementPosition, behavior: 'smooth' });
      setIsSidebarOpen(false);
    }
  };

  return (
    <>
      {/* Mobile Header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-50 bg-white/30 backdrop-blur-xl border-b border-gray-200/50 shadow-lg">
        <div className="flex items-center justify-between px-4 py-4">
          <h1 className="text-xl font-bold bg-gradient-to-r from-[#1976D2] to-[#7B1FA2] bg-clip-text text-transparent">
             Aniruddha Sen
          </h1>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="hover:bg-[#E3F2FD] transition-colors"
          >
            <Menu className="h-6 w-6 text-gray-700 size-6" />
          </Button>
        </div>
      </div>

      {/* Overlay for mobile */}
      {isSidebarOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/50 backdrop-blur-sm z-40 transition-opacity duration-300"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-screen max-h-screen bg-white/80 backdrop-blur-xl border-r border-gray-200/50 shadow-2xl z-50 transition-all duration-500 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
          } w-72`}
      >
        {/* Sidebar Header */}
        <div className="p-6 border-b border-gray-200/50 bg-gradient-to-br from-[#E3F2FD]/50 to-[#F3E5F5]/50">
          <div className="flex items-center justify-between mb-2">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-[#1976D2] to-[#7B1FA2] bg-clip-text text-transparent">
               Aniruddha Sen
            </h1>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsSidebarOpen(false)}
              className="lg:hidden hover:bg-white/50"
            >
              <X className="h-5 w-5" />
            </Button>
          </div>
          <p className="text-sm text-gray-600 font-medium">Molecular Biology Researcher</p>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 overflow-y-auto p-4 space-y-1 h-[calc(100%-108px)]">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;

            return (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`w-full flex items-center gap-4 px-4 py-3.5 rounded-xl text-left transition-all duration-300 group relative overflow-hidden ${isActive
                    ? 'text-white shadow-lg shadow-[#1976D2]/30'
                    : 'text-gray-700 hover:bg-[#E3F2FD]/50 hover:text-[#1976D2]'
                  }`}
              >
                {/* Active Background Gradient */}
                {isActive && (
                  <span className="absolute inset-0 bg-gradient-to-r from-[#1976D2] to-[#7B1FA2] rounded-xl" />
                )}

                {/* Icon */}
                <div className={`relative z-10 w-10 h-10 rounded-lg flex items-center justify-center transition-all duration-300 ${isActive
                    ? 'bg-white/20 shadow-lg'
                    : 'bg-white/50 group-hover:bg-white group-hover:shadow-md'
                  }`}>
                  <Icon className={`w-5 h-5 transition-all duration-300 ${isActive ? 'text-white' : 'text-[#1976D2] group-hover:scale-110'
                    }`} />
                </div>

                {/* Label */}
                <span className="relative z-10 font-medium text-sm flex-1">
                  {item.label}
                </span>

                {/* Active Indicator */}
                {isActive && (
                  <span className="relative z-10 w-2 h-2 rounded-full bg-white animate-pulse" />
                )}

                {/* Hover Effect Line */}
                {!isActive && (
                  <span className="absolute right-0 top-1/2 -translate-y-1/2 w-0 h-1/2 bg-gradient-to-r from-[#1976D2] to-[#7B1FA2] rounded-l-lg group-hover:w-1 transition-all duration-300" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Sidebar Footer */}
        {/* <div className="min-h-[80px] p-4 border-t border-gray-200/50 bg-gradient-to-br from-[#E8F5E9]/50 to-[#E0F2F1]/50">
          <div className="flex items-center justify-around text-center">
            <div>
              <p className="text-lg font-bold text-[#1976D2]">89</p>
              <p className="text-xs text-gray-600">Publications</p>
            </div>
            <div className="w-px h-8 bg-gray-300" />
            <div>
              <p className="text-lg font-bold text-[#388E3C]">2,847</p>
              <p className="text-xs text-gray-600">Citations</p>
            </div>
            <div className="w-px h-8 bg-gray-300" />
            <div>
              <p className="text-lg font-bold text-[#7B1FA2]">34</p>
              <p className="text-xs text-gray-600">h-index</p>
            </div>
          </div>
        </div> */}
      </aside>
    </>
  );
}
