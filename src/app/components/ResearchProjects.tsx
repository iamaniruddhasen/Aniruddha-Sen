import React from 'react';
import { Beaker, GitBranch, Dna, Brain, Heart, Zap } from 'lucide-react';
import { Card } from '@/app/components/ui/card';
import { Badge } from '@/app/components/ui/badge';
import { Progress } from '@/app/components/ui/progress';

export function ResearchProjects() {
  const projects = [
    {
      title: 'CRISPR-Based Therapeutic Strategies for Lung Cancer',
      icon: Dna,
      status: 'Active',
      progress: 75,
      duration: '2022 - Present',
      funding: '$1.2M NIH Grant',
      color: 'from-[#1976D2] to-[#1565C0]',
      bgColor: 'from-[#E3F2FD] to-[#BBDEFB]',
      description: 'Developing novel CRISPR/Cas9-based gene editing approaches for targeting oncogenic drivers in non-small cell lung cancer.',
      objectives: [
        'Identify critical genetic vulnerabilities in lung cancer cells',
        'Design and validate guide RNAs for therapeutic gene editing',
        'Assess off-target effects and safety profiles',
        'Develop delivery systems for in vivo applications'
      ],
      team: '8 researchers',
      publications: 4
    },
    {
      title: 'Single-Cell Genomics in Tumor Microenvironment',
      icon: Beaker,
      status: 'Active',
      progress: 60,
      duration: '2023 - Present',
      funding: '$800K NSF Grant',
      color: 'from-[#388E3C] to-[#2E7D32]',
      bgColor: 'from-[#E8F5E9] to-[#C8E6C9]',
      description: 'Mapping cellular heterogeneity and cell-cell interactions in the tumor microenvironment using single-cell RNA sequencing.',
      objectives: [
        'Profile immune cell populations in tumor tissues',
        'Identify cellular communication networks',
        'Discover biomarkers for immunotherapy response',
        'Develop computational analysis pipelines'
      ],
      team: '6 researchers',
      publications: 3
    },
    {
      title: 'Epigenetic Mechanisms in Drug Resistance',
      icon: Brain,
      status: 'Active',
      progress: 85,
      duration: '2021 - 2024',
      funding: '$950K DOD Grant',
      color: 'from-[#7B1FA2] to-[#6A1B9A]',
      bgColor: 'from-[#F3E5F5] to-[#E1BEE7]',
      description: 'Investigating how epigenetic modifications contribute to acquired resistance against targeted cancer therapies.',
      objectives: [
        'Map chromatin accessibility changes in resistant cells',
        'Identify key transcription factors driving resistance',
        'Test epigenetic modifiers as combination therapies',
        'Validate findings in patient-derived samples'
      ],
      team: '5 researchers',
      publications: 6
    },
    {
      title: 'AI-Powered Drug Discovery Platform',
      icon: Zap,
      status: 'Planning',
      progress: 30,
      duration: '2024 - 2027',
      funding: '$1.5M Industry Partnership',
      color: 'from-[#00796B] to-[#00695C]',
      bgColor: 'from-[#E0F2F1] to-[#B2DFDB]',
      description: 'Developing machine learning algorithms to predict drug responses and identify novel therapeutic compounds from large-scale screening data.',
      objectives: [
        'Build comprehensive drug-response database',
        'Train deep learning models for prediction',
        'Validate predictions experimentally',
        'Create user-friendly platform for researchers'
      ],
      team: '10 researchers',
      publications: 1
    },
    {
      title: 'Precision Medicine for Cardiovascular Disease',
      icon: Heart,
      status: 'Completed',
      progress: 100,
      duration: '2019 - 2022',
      funding: '$700K AHA Grant',
      color: 'from-[#F57C00] to-[#E65100]',
      bgColor: 'from-[#FFF3E0] to-[#FFE0B2]',
      description: 'Developed genomic risk scores for predicting cardiovascular disease outcomes and treatment responses in diverse populations.',
      objectives: [
        'Analyze genomic data from 5,000+ patients',
        'Develop polygenic risk scores',
        'Validate in independent cohorts',
        'Implement in clinical decision support tools'
      ],
      team: '12 researchers',
      publications: 8
    },
    {
      title: 'Stem Cell Engineering for Regenerative Medicine',
      icon: GitBranch,
      status: 'Active',
      progress: 45,
      duration: '2023 - 2026',
      funding: '$1.1M CIRM Grant',
      color: 'from-[#D32F2F] to-[#C62828]',
      bgColor: 'from-[#FFEBEE] to-[#FFCDD2]',
      description: 'Engineering induced pluripotent stem cells for tissue regeneration and disease modeling applications.',
      objectives: [
        'Optimize reprogramming protocols',
        'Generate disease-specific iPSC lines',
        'Differentiate into target cell types',
        'Test therapeutic potential in animal models'
      ],
      team: '7 researchers',
      publications: 2
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active':
        return 'bg-[#388E3C] text-white';
      case 'Planning':
        return 'bg-[#1976D2] text-white';
      case 'Completed':
        return 'bg-[#666666] text-white';
      default:
        return 'bg-gray-400 text-white';
    }
  };

  return (
    <section id="research" className="min-h-screen py-16 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Research & Projects</h2>
          <p className="text-lg text-gray-700 max-w-3xl mx-auto">
            Current and completed research initiatives advancing molecular biology and precision medicine
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {projects.map((project, index) => {
            const Icon = project.icon;
            return (
              <Card key={index} className="overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all">
                <div className={`h-2 bg-gradient-to-r ${project.color}`} />
                <div className={`p-6 bg-gradient-to-br ${project.bgColor}`}>
                  <div className="flex items-start justify-between mb-4">
                    <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${project.color} flex items-center justify-center shadow-lg`}>
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                    <Badge className={getStatusColor(project.status)}>
                      {project.status}
                    </Badge>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{project.title}</h3>
                  <p className="text-gray-700 text-sm mb-4">{project.description}</p>
                </div>

                <div className="p-6 bg-white">
                  <div className="mb-4">
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-gray-600">Progress</span>
                      <span className="font-semibold text-gray-900">{project.progress}%</span>
                    </div>
                    <Progress value={project.progress} className="h-2" />
                  </div>

                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div className="text-sm">
                      <p className="text-gray-600 mb-1">Duration</p>
                      <p className="font-semibold text-gray-900">{project.duration}</p>
                    </div>
                    <div className="text-sm">
                      <p className="text-gray-600 mb-1">Funding</p>
                      <p className="font-semibold text-gray-900">{project.funding}</p>
                    </div>
                    <div className="text-sm">
                      <p className="text-gray-600 mb-1">Team Size</p>
                      <p className="font-semibold text-gray-900">{project.team}</p>
                    </div>
                    <div className="text-sm">
                      <p className="text-gray-600 mb-1">Publications</p>
                      <p className="font-semibold text-gray-900">{project.publications}</p>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-sm font-bold text-gray-900 mb-2">Key Objectives</h4>
                    <ul className="space-y-1.5">
                      {project.objectives.map((objective, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-sm">
                          <span className="w-1 h-1 rounded-full bg-[#1976D2] mt-1.5 flex-shrink-0" />
                          <span className="text-gray-700">{objective}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}