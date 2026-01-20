import React from 'react';
import { Presentation, MapPin, Calendar, Users, Award } from 'lucide-react';
import { Card } from '@/app/components/ui/card';
import { Badge } from '@/app/components/ui/badge';

export function Conferences() {
  const conferences = [
    {
      name: 'American Association for Cancer Research (AACR) Annual Meeting',
      location: 'Orlando, Florida, USA',
      date: 'April 2023',
      role: 'Invited Speaker',
      presentation: 'CRISPR-based therapeutic strategies for targeting oncogenic KRAS mutations',
      type: 'Oral Presentation',
      color: 'from-[#1976D2] to-[#1565C0]',
      attendees: '22,500+',
      award: 'Best Presentation Award - Experimental Therapeutics',
      highlights: [
        'Delivered keynote presentation to 500+ attendees',
        'Chaired session on precision oncology',
        'Networking with leading cancer researchers'
      ]
    },
    {
      name: 'Cold Spring Harbor Laboratory Conference on Genome Engineering',
      location: 'Cold Spring Harbor, New York, USA',
      date: 'September 2022',
      role: 'Speaker',
      presentation: 'High-throughput CRISPR screening in cancer cell lines',
      type: 'Poster & Oral',
      color: 'from-[#388E3C] to-[#2E7D32]',
      attendees: '350+',
      award: null,
      highlights: [
        'Presented research findings in competitive session',
        'Engaged in collaborative discussions',
        'Established new research partnerships'
      ]
    },
    {
      name: 'International Society for Stem Cell Research (ISSCR) Annual Meeting',
      location: 'San Francisco, California, USA',
      date: 'June 2023',
      role: 'Poster Presenter',
      presentation: 'Engineering iPSCs for disease modeling and therapeutic applications',
      type: 'Poster Presentation',
      color: 'from-[#7B1FA2] to-[#6A1B9A]',
      attendees: '4,000+',
      award: 'Outstanding Poster Award',
      highlights: [
        'Interactive poster session with 200+ visitors',
        'Received positive feedback from experts',
        'Featured in conference highlights'
      ]
    },
    {
      name: 'European Molecular Biology Organization (EMBO) Conference',
      location: 'Heidelberg, Germany',
      date: 'October 2022',
      role: 'Invited Speaker',
      presentation: 'Epigenetic mechanisms driving drug resistance in cancer',
      type: 'Keynote Address',
      color: 'from-[#00796B] to-[#00695C]',
      attendees: '800+',
      award: null,
      highlights: [
        'Delivered keynote to international audience',
        'Panel discussion on cancer epigenetics',
        'Collaboration opportunities with European labs'
      ]
    },
    {
      name: 'Precision Medicine World Conference',
      location: 'Silicon Valley, California, USA',
      date: 'January 2023',
      role: 'Panel Speaker',
      presentation: 'AI-powered drug discovery and precision therapeutics',
      type: 'Panel Discussion',
      color: 'from-[#F57C00] to-[#E65100]',
      attendees: '3,500+',
      award: null,
      highlights: [
        'Participated in expert panel discussion',
        'Industry-academia collaboration insights',
        'Presented case studies on precision medicine'
      ]
    },
    {
      name: 'American Society for Cell Biology (ASCB) Annual Meeting',
      location: 'Washington D.C., USA',
      date: 'December 2021',
      role: 'Speaker',
      presentation: 'Single-cell genomics reveals tumor microenvironment heterogeneity',
      type: 'Oral Presentation',
      color: 'from-[#D32F2F] to-[#C62828]',
      attendees: '6,000+',
      award: null,
      highlights: [
        'Presented to packed session on cancer biology',
        'Networking with cell biology community',
        'Explored new research methodologies'
      ]
    },
    {
      name: 'Gordon Research Conference: Cancer Genetics & Epigenetics',
      location: 'Ventura, California, USA',
      date: 'March 2022',
      role: 'Discussion Leader',
      presentation: 'Chromatin remodeling in therapeutic resistance',
      type: 'Discussion Forum',
      color: 'from-[#1976D2] to-[#1565C0]',
      attendees: '200+',
      award: null,
      highlights: [
        'Led scientific discussion group',
        'Intensive collaborative environment',
        'Unpublished data sharing and feedback'
      ]
    },
    {
      name: 'Nature Conference: Single Cell Biology',
      location: 'Cambridge, UK',
      date: 'May 2021',
      role: 'Speaker',
      presentation: 'Multi-omics approaches for understanding cellular states',
      type: 'Oral Presentation',
      color: 'from-[#388E3C] to-[#2E7D32]',
      attendees: '500+',
      award: null,
      highlights: [
        'International presentation on cutting-edge technology',
        'Met pioneers in single-cell field',
        'Discussed future directions of the field'
      ]
    }
  ];

  return (
    <section id="conferences" className="min-h-screen py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-[#F8FCFF] to-[#E3F2FD]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Conferences Attended</h2>
          <p className="text-lg text-gray-700 max-w-3xl mx-auto">
            International scientific conferences, presentations, and academic networking events
          </p>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          <Card className="p-6 bg-gradient-to-br from-[#E3F2FD] to-[#BBDEFB] border-0 text-center">
            <Presentation className="w-8 h-8 text-[#1976D2] mx-auto mb-2" />
            <p className="text-3xl font-bold text-[#1976D2] mb-1">35+</p>
            <p className="text-sm text-gray-700">Total Conferences</p>
          </Card>
          <Card className="p-6 bg-gradient-to-br from-[#E8F5E9] to-[#C8E6C9] border-0 text-center">
            <Award className="w-8 h-8 text-[#388E3C] mx-auto mb-2" />
            <p className="text-3xl font-bold text-[#388E3C] mb-1">8</p>
            <p className="text-sm text-gray-700">Awards Received</p>
          </Card>
          <Card className="p-6 bg-gradient-to-br from-[#F3E5F5] to-[#E1BEE7] border-0 text-center">
            <Users className="w-8 h-8 text-[#7B1FA2] mx-auto mb-2" />
            <p className="text-3xl font-bold text-[#7B1FA2] mb-1">18</p>
            <p className="text-sm text-gray-700">Invited Talks</p>
          </Card>
          <Card className="p-6 bg-gradient-to-br from-[#E0F2F1] to-[#B2DFDB] border-0 text-center">
            <MapPin className="w-8 h-8 text-[#00796B] mx-auto mb-2" />
            <p className="text-3xl font-bold text-[#00796B] mb-1">15</p>
            <p className="text-sm text-gray-700">Countries</p>
          </Card>
        </div>

        {/* Conference List */}
        <div className="space-y-6">
          {conferences.map((conf, index) => (
            <Card key={index} className="overflow-hidden border-0 shadow-lg hover:shadow-xl transition-shadow">
              <div className={`h-2 bg-gradient-to-r ${conf.color}`} />
              <div className="p-6">
                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4 mb-4">
                  <div className="flex items-start gap-4">
                    <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${conf.color} flex items-center justify-center shadow-lg flex-shrink-0`}>
                      <Presentation className="w-7 h-7 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{conf.name}</h3>
                      <div className="flex flex-wrap gap-4 text-sm text-gray-600 mb-2">
                        <div className="flex items-center gap-2">
                          <MapPin className="w-4 h-4 text-[#7B1FA2]" />
                          <span>{conf.location}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4 text-[#1976D2]" />
                          <span>{conf.date}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Users className="w-4 h-4 text-[#388E3C]" />
                          <span>{conf.attendees} attendees</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col gap-2">
                    <Badge className={`bg-gradient-to-r ${conf.color} text-white border-0`}>
                      {conf.role}
                    </Badge>
                    <Badge variant="outline" className="border-gray-300 text-gray-700">
                      {conf.type}
                    </Badge>
                  </div>
                </div>

                {conf.award && (
                  <div className="mb-4 p-3 bg-gradient-to-r from-[#FFF3E0] to-[#FFE0B2] rounded-lg border-l-4 border-[#F57C00]">
                    <div className="flex items-center gap-2">
                      <Award className="w-5 h-5 text-[#F57C00]" />
                      <span className="font-bold text-gray-900">{conf.award}</span>
                    </div>
                  </div>
                )}

                <div className="mb-4 p-4 bg-gradient-to-br from-[#F8FCFF] to-white rounded-lg border border-gray-100">
                  <h4 className="text-sm font-bold text-gray-900 mb-2">Presentation</h4>
                  <p className="text-gray-700">{conf.presentation}</p>
                </div>

                <div>
                  <h4 className="text-sm font-bold text-gray-900 mb-2">Key Highlights</h4>
                  <ul className="grid md:grid-cols-3 gap-3">
                    {conf.highlights.map((highlight, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#1976D2] mt-1.5 flex-shrink-0" />
                        <span className="text-gray-700">{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
