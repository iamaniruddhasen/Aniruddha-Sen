import React from 'react';
import { Mail, Phone, MapPin, Microscope, BookOpen } from 'lucide-react';
import { Card } from '@/app/components/ui/card';
import { Badge } from '@/app/components/ui/badge';

export function PersonalDetails() {
  return (
    <section id="personal" className="min-h-screen pt-8 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Profile Image and Quick Info */}
          <div className="lg:col-span-1">
            <Card className="h-full p-6 bg-gradient-to-br from-[#E3F2FD] to-[#F3E5F5] border-0 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2">
              <div className="flex flex-col items-center text-center">
                <div className="w-48 rounded-2xl bg-gradient-to-br from-[#1976D2] to-[#7B1FA2] p-1 mb-6 transform hover:scale-105 transition-transform duration-500">
                  <div className="w-full h-full rounded-2xl bg-white flex items-center justify-center overflow-hidden">
                    <img src="./profile.png" alt=" Aniruddha Sen" className="w-full h-full object-cover text-[#1976D2]" />
                  </div>
                </div>
                <h1 className="text-3xl font-bold text-gray-900 mb-2"> Aniruddha Sen</h1>
                <p className="text-lg text-[#1976D2] font-semibold mb-4">
                  Molecular Biology Researcher
                </p>
                <div className="flex flex-wrap gap-2 justify-center mb-6">
                  <Badge className="bg-[#388E3C] hover:bg-[#2E7D32] transition-all duration-300 hover:scale-105 cursor-pointer">PhD, Molecular Biology</Badge>
                  <Badge className="bg-[#00796B] hover:bg-[#00695C] transition-all duration-300 hover:scale-105 cursor-pointer">Research Scientist</Badge>
                  <Badge className="bg-[#7B1FA2] hover:bg-[#6A1B9A] transition-all duration-300 hover:scale-105 cursor-pointer">Published Author</Badge>
                </div>

                {/* Quick Stats */}
                <div className="w-full bg-white/60 backdrop-blur-sm rounded-2xl p-4 mb-6 border border-white/50">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-3 bg-gradient-to-br from-[#E3F2FD] to-white rounded-xl hover:scale-105 transition-transform duration-300 cursor-pointer">
                      <p className="text-2xl font-bold text-[#1976D2]">15+</p>
                      <p className="text-xs text-gray-700 font-medium">Years Experience</p>
                    </div>
                    <div className="p-3 bg-gradient-to-br from-[#E8F5E9] to-white rounded-xl hover:scale-105 transition-transform duration-300 cursor-pointer">
                      <p className="text-2xl font-bold text-[#388E3C]">89</p>
                      <p className="text-xs text-gray-700 font-medium">Publications</p>
                    </div>
                    <div className="p-3 bg-gradient-to-br from-[#F3E5F5] to-white rounded-xl hover:scale-105 transition-transform duration-300 cursor-pointer">
                      <p className="text-2xl font-bold text-[#7B1FA2]">2,847</p>
                      <p className="text-xs text-gray-700 font-medium">Citations</p>
                    </div>
                    <div className="p-3 bg-gradient-to-br from-[#E0F2F1] to-white rounded-xl hover:scale-105 transition-transform duration-300 cursor-pointer">
                      <p className="text-2xl font-bold text-[#00796B]">34</p>
                      <p className="text-xs text-gray-700 font-medium">h-index</p>
                    </div>
                  </div>
                </div>

                {/* Expertise Areas */}
                <div className="w-full bg-white/60 backdrop-blur-sm rounded-2xl p-4 border border-white/50">
                  <h3 className="text-sm font-bold text-gray-900 mb-3">Core Expertise</h3>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between p-2 bg-white/70 rounded-lg hover:bg-white transition-colors duration-300">
                      <span className="text-xs font-medium text-gray-700">Cancer Genomics</span>
                      <div className="w-16 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-[#1976D2] to-[#7B1FA2] w-[95%]"></div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between p-2 bg-white/70 rounded-lg hover:bg-white transition-colors duration-300">
                      <span className="text-xs font-medium text-gray-700">CRISPR Technology</span>
                      <div className="w-16 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-[#388E3C] to-[#00796B] w-[90%]"></div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between p-2 bg-white/70 rounded-lg hover:bg-white transition-colors duration-300">
                      <span className="text-xs font-medium text-gray-700">Gene Expression</span>
                      <div className="w-16 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-[#7B1FA2] to-[#00796B] w-[88%]"></div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between p-2 bg-white/70 rounded-lg hover:bg-white transition-colors duration-300">
                      <span className="text-xs font-medium text-gray-700">Bioinformatics</span>
                      <div className="w-16 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-[#F57C00] to-[#1976D2] w-[85%]"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          {/* Detailed Information */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="p-8 bg-white border border-[#E0E0E0] shadow-md hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-1">
              <div className="flex items-center mb-6">
                <BookOpen className="w-8 h-8 text-[#1976D2] mr-3" />
                <h2 className="text-2xl font-bold text-gray-900">About</h2>
              </div>
              <p className="text-gray-700 leading-relaxed mb-4">
                 Aniruddha Sen is a distinguished molecular biology researcher with over 15 years of experience 
                in genomics, proteomics, and cellular biology. His research focuses on understanding gene expression 
                mechanisms in cancer cells and developing novel therapeutic approaches.
              </p>
              <p className="text-gray-700 leading-relaxed">
                With a passion for advancing scientific knowledge and mentoring the next generation of researchers, 
                 Sen has contributed significantly to the field through groundbreaking publications, international 
                collaborations, and innovative research methodologies. His work has been recognized globally and has 
                received numerous awards and grants from prestigious scientific institutions.
              </p>
            </Card>

            <Card className="p-8 bg-gradient-to-r from-[#E8F5E9] to-[#E0F2F1] border-0 shadow-md hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-1">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Contact Information</h2>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="flex items-center group cursor-pointer">
                  <div className="w-12 h-12 min-h-12 min-w-12 rounded-full bg-white flex items-center justify-center mr-4 shadow-sm group-hover:shadow-md transition-shadow duration-300">
                    <Mail className="w-6 h-6 text-[#1976D2] group-hover:scale-110 transition-transform duration-300" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Email</p>
                    <p className="font-semibold text-gray-900">aniruddha.sen@gmail.com</p>
                  </div>
                </div>
                <div className="flex items-center group cursor-pointer">
                  <div className="w-12 h-12 min-h-12 min-w-12 rounded-full bg-white flex items-center justify-center mr-4 shadow-sm group-hover:shadow-md transition-shadow duration-300">
                    <Phone className="w-6 h-6 text-[#388E3C] group-hover:scale-110 transition-transform duration-300" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Phone</p>
                    <p className="font-semibold text-gray-900">+91 8617262015</p>
                  </div>
                </div>
                <div className="flex items-center md:col-span-2 group cursor-pointer">
                  <div className="w-12 h-12 min-h-12 min-w-12 rounded-full bg-white flex items-center justify-center mr-4 shadow-sm group-hover:shadow-md transition-shadow duration-300">
                    <MapPin className="w-6 h-6 text-[#7B1FA2] group-hover:scale-110 transition-transform duration-300" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Location</p>
                    <p className="font-semibold text-gray-900">
                      Department of Molecular Biology, Institute of Advanced Research,
                      Boston, MA 02115, USA
                    </p>
                  </div>
                </div>
              </div>
            </Card>

            <Card className="p-8 bg-gradient-to-r from-[#FFF3E0] to-[#F3E5F5] border-0 shadow-md hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-1">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Research Interests</h2>
              <div className="flex flex-wrap gap-3">
                {[
                  'Cancer Genomics',
                  'Gene Expression',
                  'Proteomics',
                  'CRISPR Technology',
                  'Cellular Signaling',
                  'Immunotherapy',
                  'Bioinformatics',
                  'Molecular Diagnostics',
                  'Stem Cell Research',
                  'Precision Medicine'
                ].map((interest) => (
                  <Badge
                    key={interest}
                    variant="secondary"
                    className="bg-white text-gray-800 hover:bg-[#E3F2FD] hover:text-[#1976D2] px-4 py-2 border border-gray-200 transition-all duration-300 hover:scale-105 cursor-pointer hover:shadow-md"
                  >
                    {interest}
                  </Badge>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}