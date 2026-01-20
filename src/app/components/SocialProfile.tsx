import React from 'react';
import { GraduationCap, Github, Linkedin, Twitter, BookOpen, FileText, Globe } from 'lucide-react';
import { Card } from '@/app/components/ui/card';
import { Button } from '@/app/components/ui/button';

export function SocialProfile() {
  const profiles = [
    {
      name: 'Google Scholar',
      icon: GraduationCap,
      url: 'scholar.google.com/citations',
      color: 'from-[#4285F4] to-[#34A853]',
      description: 'View publications and citations'
    },
    {
      name: 'ResearchGate',
      icon: FileText,
      url: 'researchgate.net/profile/aniruddha-sen',
      color: 'from-[#00D0AF] to-[#00A896]',
      description: 'Connect and collaborate'
    },
    {
      name: 'ORCID',
      icon: BookOpen,
      url: 'orcid.org/0000-0002-1234-5678',
      color: 'from-[#A6CE39] to-[#8DB600]',
      description: 'Verified research identity'
    },
    {
      name: 'LinkedIn',
      icon: Linkedin,
      url: 'linkedin.com/in/iamanisen',
      color: 'from-[#0A66C2] to-[#004182]',
      description: 'Professional network'
    },
    {
      name: 'Twitter',
      icon: Twitter,
      url: 'twitter.com/DrAniruddhaSen',
      color: 'from-[#1DA1F2] to-[#0C85D0]',
      description: 'Latest research updates'
    },
    {
      name: 'GitHub',
      icon: Github,
      url: 'github.com/aniruddhasen',
      color: 'from-[#333333] to-[#24292E]',
      description: 'Open source contributions'
    },
    {
      name: 'Personal Blog',
      icon: Globe,
      url: 'aniruddhasen.com/blog',
      color: 'from-[#7B1FA2] to-[#6A1B9A]',
      description: 'Science communication'
    },
    {
      name: 'PubMed',
      icon: BookOpen,
      url: 'pubmed.ncbi.nlm.nih.gov',
      color: 'from-[#326295] to-[#1E4D7B]',
      description: 'Published research articles'
    }
  ];

  return (
    <section id="social" className="min-h-screen py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-[#E3F2FD] to-[#F3E5F5]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Social & Research Profiles</h2>
          <p className="text-lg text-gray-700 max-w-3xl mx-auto">
            Connect with me across various platforms for research collaborations, publications, and scientific discussions
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {profiles.map((profile) => {
            const Icon = profile.icon;
            return (
              <Card
                key={profile.name}
                className="group hover:shadow-2xl transition-all duration-500 overflow-hidden border-0 transform hover:-translate-y-2 cursor-pointer"
              >
                <div className={`h-2 bg-gradient-to-r ${profile.color}`} />
                <div className="p-6">
                  <div className="flex items-start mb-4">
                    <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${profile.color} flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-500`}>
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-[#1976D2] transition-colors duration-300">{profile.name}</h3>
                  <p className="text-sm text-gray-600 mb-4">{profile.description}</p>
                  <Button
                    variant="outline"
                    className="w-full group-hover:bg-[#1976D2] group-hover:text-white group-hover:border-[#1976D2] transition-all duration-300"
                    onClick={() => window.open(`https://${profile.url}`, '_blank')}
                  >
                    Visit Profile
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>

        <Card className="mt-12 p-8 bg-white border border-gray-200 hover:shadow-2xl transition-all duration-500">
          <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Academic Metrics</h3>
          <div className="grid md:grid-cols-4 gap-6">
            <div className="text-center p-6 bg-gradient-to-br from-[#E3F2FD] to-[#BBDEFB] rounded-xl hover:scale-105 transition-all duration-300 cursor-pointer hover:shadow-lg">
              <p className="text-sm text-gray-700 mb-2">Citations</p>
              <p className="text-4xl font-bold text-[#1976D2]">2,847</p>
            </div>
            <div className="text-center p-6 bg-gradient-to-br from-[#E8F5E9] to-[#C8E6C9] rounded-xl hover:scale-105 transition-all duration-300 cursor-pointer hover:shadow-lg">
              <p className="text-sm text-gray-700 mb-2">h-index</p>
              <p className="text-4xl font-bold text-[#388E3C]">34</p>
            </div>
            <div className="text-center p-6 bg-gradient-to-br from-[#F3E5F5] to-[#E1BEE7] rounded-xl hover:scale-105 transition-all duration-300 cursor-pointer hover:shadow-lg">
              <p className="text-sm text-gray-700 mb-2">i10-index</p>
              <p className="text-4xl font-bold text-[#7B1FA2]">52</p>
            </div>
            <div className="text-center p-6 bg-gradient-to-br from-[#E0F2F1] to-[#B2DFDB] rounded-xl hover:scale-105 transition-all duration-300 cursor-pointer hover:shadow-lg">
              <p className="text-sm text-gray-700 mb-2">Publications</p>
              <p className="text-4xl font-bold text-[#00796B]">89</p>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}