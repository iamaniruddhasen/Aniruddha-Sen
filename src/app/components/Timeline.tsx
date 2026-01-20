import React from 'react';
import { Briefcase, GraduationCap, Award, BookOpen } from 'lucide-react';
import { Card } from '@/app/components/ui/card';
import { Badge } from '@/app/components/ui/badge';

export function Timeline() {
  const events = [
    {
      year: '2023 - Present',
      title: 'Senior Research Scientist',
      organization: 'Institute of Advanced Research, Boston',
      type: 'work',
      icon: Briefcase,
      color: 'from-[#1976D2] to-[#1565C0]',
      borderColor: 'border-[#1976D2]',
      bgColor: 'from-[#E3F2FD] to-[#BBDEFB]',
      description: 'Leading cancer genomics research team, focusing on precision medicine approaches'
    },
    {
      year: '2022',
      title: 'Excellence in Research Award',
      organization: 'American Society for Molecular Biology',
      type: 'award',
      icon: Award,
      color: 'from-[#F57C00] to-[#E65100]',
      borderColor: 'border-[#F57C00]',
      bgColor: 'from-[#FFF3E0] to-[#FFE0B2]',
      description: 'Recognized for groundbreaking work in CRISPR-based gene therapy'
    },
    {
      year: '2019 - 2023',
      title: 'Associate Research Scientist',
      organization: 'Harvard Medical School',
      type: 'work',
      icon: Briefcase,
      color: 'from-[#388E3C] to-[#2E7D32]',
      borderColor: 'border-[#388E3C]',
      bgColor: 'from-[#E8F5E9] to-[#C8E6C9]',
      description: 'Conducted research on molecular mechanisms of drug resistance in cancer'
    },
    {
      year: '2018',
      title: 'Postdoctoral Fellowship',
      organization: 'MIT Department of Biology',
      type: 'education',
      icon: GraduationCap,
      color: 'from-[#7B1FA2] to-[#6A1B9A]',
      borderColor: 'border-[#7B1FA2]',
      bgColor: 'from-[#F3E5F5] to-[#E1BEE7]',
      description: 'Advanced training in single-cell RNA sequencing and computational biology'
    },
    {
      year: '2017',
      title: 'Best Thesis Award',
      organization: 'International Molecular Biology Conference',
      type: 'award',
      icon: Award,
      color: 'from-[#F57C00] to-[#E65100]',
      borderColor: 'border-[#F57C00]',
      bgColor: 'from-[#FFF3E0] to-[#FFE0B2]',
      description: 'Outstanding doctoral dissertation on gene regulatory networks'
    },
    {
      year: '2013 - 2017',
      title: 'PhD in Molecular Biology',
      organization: 'Stanford University',
      type: 'education',
      icon: GraduationCap,
      color: 'from-[#7B1FA2] to-[#6A1B9A]',
      borderColor: 'border-[#7B1FA2]',
      bgColor: 'from-[#F3E5F5] to-[#E1BEE7]',
      description: 'Dissertation: "Epigenetic Regulation in Cancer Stem Cells"'
    },
    {
      year: '2016',
      title: 'Published First Major Paper',
      organization: 'Nature Cell Biology',
      type: 'publication',
      icon: BookOpen,
      color: 'from-[#00796B] to-[#00695C]',
      borderColor: 'border-[#00796B]',
      bgColor: 'from-[#E0F2F1] to-[#B2DFDB]',
      description: 'Impact factor: 20.042 - Cited over 500 times'
    },
    {
      year: '2011 - 2013',
      title: 'Master of Science in Biotechnology',
      organization: 'University of California, Berkeley',
      type: 'education',
      icon: GraduationCap,
      color: 'from-[#7B1FA2] to-[#6A1B9A]',
      borderColor: 'border-[#7B1FA2]',
      bgColor: 'from-[#F3E5F5] to-[#E1BEE7]',
      description: 'Specialized in molecular genetics and protein engineering'
    },
    {
      year: '2007 - 2011',
      title: 'Bachelor of Science in Biology',
      organization: 'University of Michigan',
      type: 'education',
      icon: GraduationCap,
      color: 'from-[#7B1FA2] to-[#6A1B9A]',
      borderColor: 'border-[#7B1FA2]',
      bgColor: 'from-[#F3E5F5] to-[#E1BEE7]',
      description: 'Graduated Summa Cum Laude, Dean\'s List all semesters'
    }
  ];

  return (
    <section id="timeline" className="min-h-screen py-16 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">My Timeline</h2>
          <p className="text-lg text-gray-700">
            A journey through my academic and professional milestones
          </p>
        </div>

        <div className="space-y-8">
          {events.map((event, index) => {
            const Icon = event.icon;

            return (
              <div key={index} className="relative group">
                {/* Connecting Line */}
                {index !== events.length - 1 && (
                  <div className="absolute left-8 top-24 w-0.5 h-full bg-gradient-to-b from-gray-300 to-transparent -z-10 hidden md:block" />
                )}

                <Card className={`overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2`}>
                  <div className={`h-1.5 bg-gradient-to-r ${event.color}`} />
                  
                  <div className="p-6 md:p-8">
                    <div className="flex flex-col md:flex-row gap-6">
                      {/* Icon and Year */}
                      <div className="flex md:flex-col items-center md:items-start gap-4 md:gap-3 md:min-w-[140px]">
                        <div className={`relative w-16 h-16 rounded-2xl bg-gradient-to-br ${event.color} flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform duration-500`}>
                          <Icon className="w-8 h-8 text-white" />
                          <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${event.color} opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500`} />
                        </div>
                        <Badge className={`bg-gradient-to-r ${event.bgColor} text-gray-900 border-l-4 ${event.borderColor} px-4 py-2 font-bold text-sm shadow-md`}>
                          {event.year}
                        </Badge>
                      </div>

                      {/* Content */}
                      <div className="flex-1">
                        <h3 className="text-2xl font-bold text-gray-900 mb-2 group-hover:text-[#1976D2] transition-colors duration-300">
                          {event.title}
                        </h3>
                        <p className={`text-lg font-semibold bg-gradient-to-r ${event.color} bg-clip-text text-transparent mb-3`}>
                          {event.organization}
                        </p>
                        <p className="text-gray-700 leading-relaxed">
                          {event.description}
                        </p>
                      </div>

                      {/* Type Badge */}
                      <div className="md:self-start">
                        <Badge 
                          variant="outline" 
                          className={`border-2 ${event.borderColor} text-gray-700 font-semibold capitalize px-4 py-1.5 hover:bg-gradient-to-r hover:${event.bgColor} transition-all duration-300`}
                        >
                          {event.type}
                        </Badge>
                      </div>
                    </div>
                  </div>

                  {/* Bottom Accent */}
                  <div className={`h-1 bg-gradient-to-r ${event.bgColor} opacity-50`} />
                </Card>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
