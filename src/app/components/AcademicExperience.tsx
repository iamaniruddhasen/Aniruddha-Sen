import React from 'react';
import { Building2, MapPin, Calendar, Users } from 'lucide-react';
import { Card } from '@/app/components/ui/card';
import { Badge } from '@/app/components/ui/badge';

export function AcademicExperience() {
  const experiences = [
    {
      position: 'Senior Research Scientist',
      institution: 'Institute of Advanced Research',
      location: 'Boston, MA, USA',
      period: 'January 2023 - Present',
      type: 'Full-time',
      color: 'from-[#1976D2] to-[#1565C0]',
      responsibilities: [
        'Lead a team of 8 researchers in cancer genomics studies',
        'Secured $1.5M in NIH grant funding for precision medicine research',
        'Published 12 high-impact papers in journals like Nature and Cell',
        'Mentor 4 PhD students and 6 postdoctoral fellows',
        'Collaborate with clinical teams on translational research projects'
      ],
      achievements: [
        'Developed novel CRISPR screening platform',
        'Discovered 3 new therapeutic targets for lung cancer',
        'Established international collaboration with 5 research centers'
      ]
    },
    {
      position: 'Associate Research Scientist',
      institution: 'Harvard Medical School',
      location: 'Cambridge, MA, USA',
      period: 'June 2019 - December 2022',
      type: 'Full-time',
      color: 'from-[#388E3C] to-[#2E7D32]',
      responsibilities: [
        'Conducted independent research on drug resistance mechanisms',
        'Managed laboratory budget of $500K annually',
        'Supervised 3 graduate students and 2 research assistants',
        'Taught molecular biology techniques to new lab members',
        'Coordinated multi-institutional research projects'
      ],
      achievements: [
        'Published 18 peer-reviewed articles',
        'Received "Outstanding Researcher" award 2021',
        'Developed high-throughput screening protocol adopted by 15 labs'
      ]
    },
    {
      position: 'Postdoctoral Research Fellow',
      institution: 'Massachusetts Institute of Technology (MIT)',
      location: 'Cambridge, MA, USA',
      period: 'August 2017 - May 2019',
      type: 'Fellowship',
      color: 'from-[#7B1FA2] to-[#6A1B9A]',
      responsibilities: [
        'Advanced training in single-cell RNA sequencing',
        'Developed computational pipelines for genomic data analysis',
        'Collaborated with biostatisticians on algorithm development',
        'Presented research findings at international conferences',
        'Contributed to 8 collaborative publications'
      ],
      achievements: [
        'Mastered cutting-edge sequencing technologies',
        'Established foundation for current research program',
        'Awarded MIT Excellence in Research Fellowship'
      ]
    },
    {
      position: 'Graduate Research Assistant',
      institution: 'Stanford University',
      location: 'Stanford, CA, USA',
      period: 'September 2013 - June 2017',
      type: 'PhD Program',
      color: 'from-[#00796B] to-[#00695C]',
      responsibilities: [
        'Conducted doctoral research on epigenetic regulation',
        'Maintained cell culture facility and molecular biology lab',
        'Trained undergraduate researchers in laboratory techniques',
        'Assisted in grant writing and progress reports',
        'Participated in departmental seminars and journal clubs'
      ],
      achievements: [
        'Completed dissertation with honors',
        'Published 6 first-author papers',
        'Received Best Graduate Student Presentation award'
      ]
    }
  ];

  return (
    <section id="experience" className="min-h-screen py-16 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Academic Experience</h2>
          <p className="text-lg text-gray-700 max-w-3xl mx-auto">
            Professional journey through research institutions and academic positions
          </p>
        </div>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <Card key={index} className="overflow-hidden border-0 shadow-lg hover:shadow-xl transition-shadow">
              <div className={`h-2 bg-gradient-to-r ${exp.color}`} />
              <div className="p-8">
                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-6">
                  <div className="mb-4 lg:mb-0">
                    <div className="flex items-center gap-3 mb-2">
                      <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${exp.color} flex items-center justify-center shadow-md`}>
                        <Building2 className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold text-gray-900">{exp.position}</h3>
                        <p className="text-lg text-[#1976D2] font-semibold">{exp.institution}</p>
                      </div>
                    </div>
                  </div>
                  <Badge className={`bg-gradient-to-r ${exp.color} text-white border-0 px-4 py-2`}>
                    {exp.type}
                  </Badge>
                </div>

                <div className="flex flex-wrap gap-4 mb-6 text-sm text-gray-600">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-[#388E3C]" />
                    <span>{exp.location}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-[#7B1FA2]" />
                    <span>{exp.period}</span>
                  </div>
                </div>

                <div className="grid lg:grid-cols-2 gap-8">
                  <div>
                    <h4 className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
                      <Users className="w-5 h-5 text-[#1976D2]" />
                      Key Responsibilities
                    </h4>
                    <ul className="space-y-2">
                      {exp.responsibilities.map((resp, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#1976D2] mt-2 flex-shrink-0" />
                          <span className="text-gray-700">{resp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-gray-900 mb-3">Major Achievements</h4>
                    <div className="space-y-3">
                      {exp.achievements.map((achievement, idx) => (
                        <div key={idx} className="p-3 bg-gradient-to-r from-[#E8F5E9] to-[#E0F2F1] rounded-lg border-l-4 border-[#388E3C]">
                          <p className="text-gray-700">{achievement}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
