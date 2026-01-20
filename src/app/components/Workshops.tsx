import React from 'react';
import { GraduationCap, BookOpen, Users, Clock } from 'lucide-react';
import { Card } from '@/app/components/ui/card';
import { Badge } from '@/app/components/ui/badge';

export function Workshops() {
  const workshops = [
    {
      title: 'Advanced CRISPR Genome Editing Workshop',
      organizer: 'Cold Spring Harbor Laboratory',
      location: 'Cold Spring Harbor, NY, USA',
      date: 'July 10-15, 2022',
      duration: '6 days',
      role: 'Participant',
      color: 'from-[#1976D2] to-[#1565C0]',
      description: 'Intensive hands-on training in CRISPR-Cas9 technology, sgRNA design, and genome editing applications.',
      topics: [
        'CRISPR mechanism and applications',
        'sgRNA design and optimization',
        'Delivery methods and vectors',
        'Off-target analysis and validation',
        'Therapeutic applications'
      ],
      certificate: 'Certified'
    },
    {
      title: 'Single-Cell RNA Sequencing Data Analysis',
      organizer: 'Broad Institute',
      location: 'Cambridge, MA, USA',
      date: 'June 5-9, 2020',
      duration: '5 days',
      role: 'Participant',
      color: 'from-[#388E3C] to-[#2E7D32]',
      description: 'Comprehensive workshop on single-cell RNA-seq experimental design, library preparation, and computational analysis.',
      topics: [
        'scRNA-seq experimental design',
        'Quality control and preprocessing',
        'Clustering and cell type annotation',
        'Trajectory analysis',
        'Integration and batch correction'
      ],
      certificate: 'Certified'
    },
    {
      title: 'Grant Writing for Biomedical Research',
      organizer: 'National Institutes of Health (NIH)',
      location: 'Bethesda, MD, USA (Virtual)',
      date: 'February 20-22, 2022',
      duration: '3 days',
      role: 'Participant',
      color: 'from-[#7B1FA2] to-[#6A1B9A]',
      description: 'Professional development workshop focused on writing competitive grant proposals for NIH funding mechanisms.',
      topics: [
        'Understanding NIH funding mechanisms',
        'Specific aims and research strategy',
        'Preliminary data and innovation',
        'Budget preparation',
        'Review process and resubmission'
      ],
      certificate: 'Certified'
    },
    {
      title: 'Protein Engineering and Directed Evolution',
      organizer: 'American Society for Biochemistry and Molecular Biology',
      location: 'Philadelphia, PA, USA',
      date: 'August 15-18, 2018',
      duration: '4 days',
      role: 'Participant',
      color: 'from-[#00796B] to-[#00695C]',
      description: 'Advanced techniques in protein engineering, mutagenesis strategies, and directed evolution methodologies.',
      topics: [
        'Rational protein design',
        'Random mutagenesis techniques',
        'Phage display and selection',
        'High-throughput screening',
        'Computational protein modeling'
      ],
      certificate: 'Certified'
    },
    {
      title: 'Leadership in Academic Research',
      organizer: 'Harvard Medical School',
      location: 'Boston, MA, USA',
      date: 'November 12-13, 2021',
      duration: '2 days',
      role: 'Participant',
      color: 'from-[#F57C00] to-[#E65100]',
      description: 'Professional development program for emerging research leaders, focusing on team management and mentorship.',
      topics: [
        'Building and managing research teams',
        'Mentoring graduate students',
        'Conflict resolution',
        'Time and resource management',
        'Career development strategies'
      ],
      certificate: 'Certified'
    },
    {
      title: 'Machine Learning for Genomics',
      organizer: 'Stanford University',
      location: 'Stanford, CA, USA (Virtual)',
      date: 'January 10-14, 2023',
      duration: '5 days',
      role: 'Participant',
      color: 'from-[#D32F2F] to-[#C62828]',
      description: 'Application of machine learning and deep learning methods to genomic data analysis and interpretation.',
      topics: [
        'Introduction to machine learning',
        'Neural networks for sequence analysis',
        'Variant calling and annotation',
        'Predictive modeling',
        'Tools: TensorFlow, PyTorch, scikit-learn'
      ],
      certificate: 'Certified'
    },
    {
      title: 'Flow Cytometry and Cell Sorting',
      organizer: 'BD Biosciences Training Center',
      location: 'San Jose, CA, USA',
      date: 'April 18-20, 2019',
      duration: '3 days',
      role: 'Participant',
      color: 'from-[#1976D2] to-[#1565C0]',
      description: 'Hands-on training in flow cytometry principles, panel design, data acquisition, and fluorescence-activated cell sorting.',
      topics: [
        'Flow cytometry fundamentals',
        'Antibody panel design',
        'Compensation and controls',
        'Data analysis with FlowJo',
        'FACS operation and cell sorting'
      ],
      certificate: 'Certified'
    },
    {
      title: 'Effective Science Communication',
      organizer: 'Nature Masterclasses',
      location: 'London, UK (Virtual)',
      date: 'September 5-7, 2021',
      duration: '3 days',
      role: 'Participant',
      color: 'from-[#388E3C] to-[#2E7D32]',
      description: 'Workshop on communicating research findings to diverse audiences including scientists, media, and the public.',
      topics: [
        'Writing for scientific journals',
        'Presentation skills',
        'Media engagement',
        'Public outreach',
        'Social media for scientists'
      ],
      certificate: 'Certified'
    },
    {
      title: 'Teaching Molecular Biology in the Modern Era',
      organizer: 'MIT Department of Biology',
      location: 'Cambridge, MA, USA',
      date: 'March 25-26, 2020',
      duration: '2 days',
      role: 'Instructor',
      color: 'from-[#7B1FA2] to-[#6A1B9A]',
      description: 'Led workshop sessions on innovative teaching methods and curriculum design for molecular biology courses.',
      topics: [
        'Active learning strategies',
        'Integrating research into teaching',
        'Virtual laboratory experiences',
        'Assessment and evaluation',
        'Inclusive teaching practices'
      ],
      certificate: 'Instructor Certificate'
    }
  ];

  return (
    <section id="workshops" className="min-h-screen py-16 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Workshops Attended</h2>
          <p className="text-lg text-gray-700 max-w-3xl mx-auto">
            Professional development and specialized technical training workshops
          </p>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          <Card className="p-6 bg-gradient-to-br from-[#E3F2FD] to-[#BBDEFB] border-0 text-center shadow-lg">
            <GraduationCap className="w-10 h-10 text-[#1976D2] mx-auto mb-3" />
            <p className="text-3xl font-bold text-[#1976D2] mb-1">32+</p>
            <p className="text-sm text-gray-700">Workshops Completed</p>
          </Card>
          <Card className="p-6 bg-gradient-to-br from-[#E8F5E9] to-[#C8E6C9] border-0 text-center shadow-lg">
            <BookOpen className="w-10 h-10 text-[#388E3C] mx-auto mb-3" />
            <p className="text-3xl font-bold text-[#388E3C] mb-1">28</p>
            <p className="text-sm text-gray-700">As Participant</p>
          </Card>
          <Card className="p-6 bg-gradient-to-br from-[#F3E5F5] to-[#E1BEE7] border-0 text-center shadow-lg">
            <Users className="w-10 h-10 text-[#7B1FA2] mx-auto mb-3" />
            <p className="text-3xl font-bold text-[#7B1FA2] mb-1">4</p>
            <p className="text-sm text-gray-700">As Instructor</p>
          </Card>
          <Card className="p-6 bg-gradient-to-br from-[#E0F2F1] to-[#B2DFDB] border-0 text-center shadow-lg">
            <Clock className="w-10 h-10 text-[#00796B] mx-auto mb-3" />
            <p className="text-3xl font-bold text-[#00796B] mb-1">180+</p>
            <p className="text-sm text-gray-700">Training Hours</p>
          </Card>
        </div>

        {/* Workshop List */}
        <div className="space-y-6">
          {workshops.map((workshop, index) => (
            <Card key={index} className="overflow-hidden border-0 shadow-lg hover:shadow-xl transition-shadow">
              <div className={`h-2 bg-gradient-to-r ${workshop.color}`} />
              <div className="p-6">
                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4 mb-4">
                  <div className="flex items-start gap-4 flex-1">
                    <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${workshop.color} flex items-center justify-center shadow-lg flex-shrink-0`}>
                      <GraduationCap className="w-7 h-7 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{workshop.title}</h3>
                      <p className="text-[#1976D2] font-semibold mb-2">{workshop.organizer}</p>
                      <div className="flex flex-wrap gap-3 text-sm text-gray-600">
                        <span className="flex items-center gap-1">
                          <BookOpen className="w-4 h-4" />
                          {workshop.location}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          {workshop.duration}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col gap-2">
                    <Badge className={`bg-gradient-to-r ${workshop.color} text-white border-0`}>
                      {workshop.role}
                    </Badge>
                    <Badge variant="outline" className="border-[#388E3C] text-[#388E3C]">
                      {workshop.certificate}
                    </Badge>
                  </div>
                </div>

                <div className="mb-4 p-4 bg-gradient-to-br from-[#F8FCFF] to-white rounded-lg border border-gray-100">
                  <p className="text-gray-700">{workshop.description}</p>
                  <p className="text-sm text-gray-600 mt-2">
                    <span className="font-semibold">Date:</span> {workshop.date}
                  </p>
                </div>

                <div>
                  <h4 className="text-sm font-bold text-gray-900 mb-3">Topics Covered</h4>
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
                    {workshop.topics.map((topic, idx) => (
                      <div
                        key={idx}
                        className="flex items-start gap-2 p-3 bg-gradient-to-r from-[#E8F5E9] to-[#E0F2F1] rounded-lg"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#388E3C] mt-1.5 flex-shrink-0" />
                        <span className="text-sm text-gray-800">{topic}</span>
                      </div>
                    ))}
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
