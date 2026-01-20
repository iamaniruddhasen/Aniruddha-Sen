import React from 'react';
import { Award, CheckCircle, Calendar, Building2 } from 'lucide-react';
import { Card } from '@/app/components/ui/card';
import { Badge } from '@/app/components/ui/badge';

export function Certifications() {
  const certifications = [
    {
      name: 'Advanced CRISPR-Cas Technology and Applications',
      issuer: 'Cold Spring Harbor Laboratory',
      location: 'Cold Spring Harbor, NY',
      date: 'July 2022',
      credential: 'CSHL-CRISPR-2022-5847',
      color: 'from-[#1976D2] to-[#1565C0]',
      skills: ['CRISPR/Cas9', 'Gene Editing', 'Genome Engineering', 'sgRNA Design']
    },
    {
      name: 'Bioinformatics & Computational Biology',
      issuer: 'European Bioinformatics Institute (EMBL-EBI)',
      location: 'Hinxton, UK (Online)',
      date: 'March 2021',
      credential: 'EBI-BCB-2021-3429',
      color: 'from-[#388E3C] to-[#2E7D32]',
      skills: ['RNA-seq Analysis', 'ChIP-seq', 'Python Programming', 'R/Bioconductor']
    },
    {
      name: 'Good Laboratory Practice (GLP) Certification',
      issuer: 'NIH Office of Laboratory Animal Welfare',
      location: 'Bethesda, MD',
      date: 'January 2023',
      credential: 'NIH-GLP-2023-9182',
      color: 'from-[#7B1FA2] to-[#6A1B9A]',
      skills: ['Laboratory Safety', 'Quality Control', 'Data Integrity', 'Regulatory Compliance']
    },
    {
      name: 'Research Ethics and Integrity',
      issuer: 'CITI Program (Collaborative Institutional Training Initiative)',
      location: 'Online',
      date: 'September 2023',
      credential: 'CITI-REI-2023-7654',
      color: 'from-[#00796B] to-[#00695C]',
      skills: ['Research Ethics', 'Human Subjects Protection', 'Responsible Conduct', 'IRB Protocols']
    },
    {
      name: 'Single-Cell RNA Sequencing Data Analysis',
      issuer: 'Broad Institute',
      location: 'Cambridge, MA',
      date: 'June 2020',
      credential: 'BROAD-SCRNA-2020-4521',
      color: 'from-[#F57C00] to-[#E65100]',
      skills: ['scRNA-seq', 'Seurat', 'Cell Type Annotation', 'Trajectory Analysis']
    },
    {
      name: 'Cancer Genomics and Precision Oncology',
      issuer: 'MD Anderson Cancer Center',
      location: 'Houston, TX',
      date: 'November 2021',
      credential: 'MDACC-CGPO-2021-8392',
      color: 'from-[#D32F2F] to-[#C62828]',
      skills: ['Cancer Genomics', 'Precision Medicine', 'Targeted Therapy', 'Biomarker Discovery']
    },
    {
      name: 'Flow Cytometry and Cell Sorting',
      issuer: 'International Society for Advancement of Cytometry (ISAC)',
      location: 'San Diego, CA',
      date: 'April 2019',
      credential: 'ISAC-FACS-2019-6743',
      color: 'from-[#1976D2] to-[#1565C0]',
      skills: ['Flow Cytometry', 'FACS', 'Cell Analysis', 'Fluorescence Detection']
    },
    {
      name: 'Grant Writing and Research Funding',
      issuer: 'National Institutes of Health (NIH)',
      location: 'Bethesda, MD (Online)',
      date: 'February 2022',
      credential: 'NIH-GWRF-2022-5129',
      color: 'from-[#388E3C] to-[#2E7D32]',
      skills: ['Grant Proposal Writing', 'Budget Planning', 'Research Design', 'NIH Guidelines']
    },
    {
      name: 'Protein Purification and Characterization',
      issuer: 'American Society for Biochemistry and Molecular Biology',
      location: 'Philadelphia, PA',
      date: 'August 2018',
      credential: 'ASBMB-PPC-2018-3856',
      color: 'from-[#7B1FA2] to-[#6A1B9A]',
      skills: ['Protein Purification', 'Chromatography', 'Western Blotting', 'Mass Spectrometry']
    }
  ];

  return (
    <section id="certifications" className="min-h-screen py-16 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Certifications & Training</h2>
          <p className="text-lg text-gray-700 max-w-3xl mx-auto">
            Specialized professional certifications and advanced technical training programs
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {certifications.map((cert, index) => (
            <Card key={index} className="overflow-hidden border-0 shadow-lg hover:shadow-xl transition-shadow">
              <div className={`h-2 bg-gradient-to-r ${cert.color}`} />
              <div className="p-6">
                <div className="flex items-start gap-4 mb-4">
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${cert.color} flex items-center justify-center shadow-lg flex-shrink-0`}>
                    <Award className="w-7 h-7 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-gray-900 mb-2">{cert.name}</h3>
                    <div className="space-y-1.5 text-sm">
                      <div className="flex items-center gap-2 text-[#1976D2]">
                        <Building2 className="w-4 h-4" />
                        <span className="font-semibold">{cert.issuer}</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-600">
                        <Calendar className="w-4 h-4" />
                        <span>{cert.date}</span>
                      </div>
                    </div>
                  </div>
                  <CheckCircle className="w-6 h-6 text-[#388E3C] flex-shrink-0" />
                </div>

                <div className="mb-4 p-3 bg-gradient-to-r from-[#F8FCFF] to-[#E3F2FD] rounded-lg border border-[#E0E0E0]">
                  <p className="text-xs text-gray-600 mb-1">Credential ID</p>
                  <p className="text-sm font-mono font-semibold text-gray-900">{cert.credential}</p>
                </div>

                <div>
                  <h4 className="text-sm font-bold text-gray-900 mb-3">Skills & Competencies</h4>
                  <div className="flex flex-wrap gap-2">
                    {cert.skills.map((skill, idx) => (
                      <Badge
                        key={idx}
                        variant="secondary"
                        className="bg-gradient-to-r from-[#E8F5E9] to-[#E0F2F1] text-gray-800 border border-gray-200 hover:border-[#388E3C]"
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <Card className="mt-12 p-8 bg-gradient-to-r from-[#E3F2FD] to-[#F3E5F5] border-0 shadow-lg">
          <div className="text-center">
            <Award className="w-16 h-16 text-[#1976D2] mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Continuous Professional Development</h3>
            <p className="text-gray-700 max-w-2xl mx-auto">
              Committed to ongoing education and skill enhancement through specialized training programs,
              workshops, and certification courses to stay at the forefront of molecular biology research.
            </p>
          </div>
        </Card>
      </div>
    </section>
  );
}
