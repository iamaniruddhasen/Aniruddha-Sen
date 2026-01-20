import React from 'react';
import { GraduationCap, Award, BookOpen, Trophy } from 'lucide-react';
import { Card } from '@/app/components/ui/card';
import { Badge } from '@/app/components/ui/badge';

export function Qualifications() {
  const degrees = [
    {
      degree: 'Doctor of Philosophy (PhD)',
      field: 'Molecular Biology',
      institution: 'Stanford University',
      location: 'Stanford, CA, USA',
      year: '2013 - 2017',
      grade: 'Summa Cum Laude',
      thesis: 'Epigenetic Regulation in Cancer Stem Cells: Novel Mechanisms and Therapeutic Implications',
      advisor: 'Prof.  Margaret Chen',
      color: 'from-[#1976D2] to-[#1565C0]',
      highlights: [
        'Best Thesis Award - International Molecular Biology Conference',
        'Published 6 first-author papers during PhD',
        'Graduate Student Teaching Excellence Award',
        'NIH Graduate Research Fellowship'
      ]
    },
    {
      degree: 'Master of Science (MS)',
      field: 'Biotechnology',
      institution: 'University of California, Berkeley',
      location: 'Berkeley, CA, USA',
      year: '2011 - 2013',
      grade: 'GPA: 3.95/4.0',
      thesis: 'Protein Engineering for Enhanced Enzyme Activity in Industrial Applications',
      advisor: 'Prof.  Robert Williams',
      color: 'from-[#388E3C] to-[#2E7D32]',
      highlights: [
        'Outstanding Master\'s Student Award',
        'Research published in Biotechnology Journal',
        'Graduate Teaching Assistant for 4 semesters',
        'Berkeley Biotechnology Fellowship'
      ]
    },
    {
      degree: 'Bachelor of Science (BS)',
      field: 'Biology (Honors)',
      institution: 'University of Michigan',
      location: 'Ann Arbor, MI, USA',
      year: '2007 - 2011',
      grade: 'Summa Cum Laude, GPA: 3.98/4.0',
      thesis: 'Comparative Analysis of Gene Expression Patterns in Model Organisms',
      advisor: 'Prof.  Sarah Johnson',
      color: 'from-[#7B1FA2] to-[#6A1B9A]',
      highlights: [
        'Phi Beta Kappa Honor Society',
        'Dean\'s List - All 8 semesters',
        'Undergraduate Research Excellence Award',
        'Departmental Honors in Biology'
      ]
    }
  ];

  const certifications = [
    {
      name: 'Advanced CRISPR Technology',
      issuer: 'Cold Spring Harbor Laboratory',
      year: '2022',
      icon: Award
    },
    {
      name: 'Bioinformatics & Computational Biology',
      issuer: 'European Bioinformatics Institute',
      year: '2021',
      icon: BookOpen
    },
    {
      name: 'Good Laboratory Practice (GLP)',
      issuer: 'NIH Office of Laboratory Animal Welfare',
      year: '2020',
      icon: Trophy
    },
    {
      name: 'Research Ethics & Integrity',
      issuer: 'CITI Program',
      year: '2023',
      icon: Award
    }
  ];

  return (
    <section id="qualifications" className="min-h-screen py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-[#E3F2FD] to-[#F3E5F5]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Qualifications & Education</h2>
          <p className="text-lg text-gray-700 max-w-3xl mx-auto">
            Academic credentials and professional certifications
          </p>
        </div>

        {/* Degrees */}
        <div className="space-y-8 mb-12">
          {degrees.map((degree, index) => (
            <Card key={index} className="overflow-hidden border-0 shadow-lg hover:shadow-xl transition-shadow">
              <div className={`h-2 bg-gradient-to-r ${degree.color}`} />
              <div className="p-8">
                <div className="flex items-start gap-4 mb-6">
                  <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${degree.color} flex items-center justify-center shadow-lg flex-shrink-0`}>
                    <GraduationCap className="w-8 h-8 text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-2">
                      <div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-1">{degree.degree}</h3>
                        <p className="text-xl text-[#1976D2] font-semibold mb-1">{degree.field}</p>
                        <p className="text-gray-700 font-medium">{degree.institution}</p>
                        <p className="text-gray-600 text-sm">{degree.location}</p>
                      </div>
                      <div className="mt-2 lg:mt-0 text-left lg:text-right">
                        <Badge className="bg-white border border-gray-300 text-gray-700 mb-2">
                          {degree.year}
                        </Badge>
                        <p className="text-sm font-semibold text-[#388E3C]">{degree.grade}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="grid lg:grid-cols-2 gap-6">
                  <div className="bg-gradient-to-br from-white to-[#F8FCFF] p-6 rounded-xl border border-gray-100">
                    <h4 className="text-sm font-bold text-gray-600 uppercase mb-2">Thesis</h4>
                    <p className="text-gray-800 mb-3">{degree.thesis}</p>
                    <p className="text-sm text-gray-600">
                      <span className="font-semibold">Advisor:</span> {degree.advisor}
                    </p>
                  </div>
                  <div className="bg-gradient-to-br from-[#E8F5E9] to-[#E0F2F1] p-6 rounded-xl">
                    <h4 className="text-sm font-bold text-gray-600 uppercase mb-3">Highlights & Honors</h4>
                    <ul className="space-y-2">
                      {degree.highlights.map((highlight, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <Trophy className="w-4 h-4 text-[#F57C00] mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-800">{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Professional Certifications */}
        <Card className="p-8 bg-white border border-gray-200 shadow-lg">
          <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
            <Award className="w-6 h-6 text-[#F57C00]" />
            Professional Certifications
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            {certifications.map((cert, index) => {
              const Icon = cert.icon;
              return (
                <div
                  key={index}
                  className="p-6 bg-gradient-to-br from-[#FFF3E0] to-[#FFE0B2] rounded-xl border border-[#F57C00]/20 hover:shadow-md transition-shadow"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#F57C00] to-[#E65100] flex items-center justify-center shadow-md flex-shrink-0">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold text-gray-900 mb-1">{cert.name}</h4>
                      <p className="text-sm text-gray-700 mb-1">{cert.issuer}</p>
                      <Badge className="bg-white border border-[#F57C00] text-[#F57C00] text-xs">
                        {cert.year}
                      </Badge>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      </div>
    </section>
  );
}
