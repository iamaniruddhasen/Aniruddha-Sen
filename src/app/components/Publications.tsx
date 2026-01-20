import React, { useState } from 'react';
import { FileText, ExternalLink, Quote, TrendingUp } from 'lucide-react';
import { Card } from '@/app/components/ui/card';
import { Badge } from '@/app/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/app/components/ui/tabs';

export function Publications() {
  const [selectedYear, setSelectedYear] = useState('all');

  const publications = [
    {
      title: 'CRISPR-mediated targeting of oncogenic KRAS mutations in lung adenocarcinoma',
      authors: 'Sen A, Martinez R, Chen L, Williams K, Rodriguez M',
      journal: 'Nature Medicine',
      year: 2023,
      volume: '29(4)',
      pages: '892-904',
      impactFactor: 82.9,
      citations: 147,
      doi: '10.1038/s41591-023-02345-x',
      type: 'Research Article',
      category: 'First Author',
      color: 'from-[#1976D2] to-[#1565C0]'
    },
    {
      title: 'Single-cell profiling reveals immune escape mechanisms in melanoma',
      authors: 'Thompson K, Sen A, Garcia J, Liu Y',
      journal: 'Cell',
      year: 2023,
      volume: '186(12)',
      pages: '2567-2585',
      impactFactor: 66.8,
      citations: 203,
      doi: '10.1016/j.cell.2023.05.023',
      type: 'Research Article',
      category: 'Co-author',
      color: 'from-[#388E3C] to-[#2E7D32]'
    },
    {
      title: 'Epigenetic reprogramming drives chemotherapy resistance in ovarian cancer',
      authors: 'Sen A, Park SY, Anderson T, Morrison B',
      journal: 'Cancer Cell',
      year: 2022,
      volume: '40(8)',
      pages: '934-951',
      impactFactor: 50.3,
      citations: 312,
      doi: '10.1016/j.ccell.2022.07.008',
      type: 'Research Article',
      category: 'First Author',
      color: 'from-[#1976D2] to-[#1565C0]'
    },
    {
      title: 'Machine learning predicts drug sensitivity in cancer cell lines',
      authors: 'Kumar R, Sen A, Zhang W, Peterson L',
      journal: 'Nature Biotechnology',
      year: 2022,
      volume: '40(11)',
      pages: '1678-1689',
      impactFactor: 68.2,
      citations: 428,
      doi: '10.1038/s41587-022-01456-y',
      type: 'Research Article',
      category: 'Corresponding Author',
      color: 'from-[#7B1FA2] to-[#6A1B9A]'
    },
    {
      title: 'Advances in CRISPR technology for cancer therapeutics',
      authors: 'Sen A, Williams K',
      journal: 'Nature Reviews Cancer',
      year: 2023,
      volume: '23(3)',
      pages: '145-163',
      impactFactor: 72.5,
      citations: 89,
      doi: '10.1038/s41568-023-00567-w',
      type: 'Review',
      category: 'First Author',
      color: 'from-[#00796B] to-[#00695C]'
    },
    {
      title: 'Targeting chromatin modifiers in acute myeloid leukemia',
      authors: 'Lee JH, Sen A, Martinez R, Brown K',
      journal: 'Blood',
      year: 2021,
      volume: '138(20)',
      pages: '1876-1891',
      impactFactor: 25.4,
      citations: 256,
      doi: '10.1182/blood.2021012345',
      type: 'Research Article',
      category: 'Co-author',
      color: 'from-[#388E3C] to-[#2E7D32]'
    },
    {
      title: 'Integrative genomic analysis of pancreatic ductal adenocarcinoma',
      authors: 'Sen A, Thompson K, Garcia J, Liu Y, Anderson T',
      journal: 'Cancer Discovery',
      year: 2021,
      volume: '11(6)',
      pages: '1432-1450',
      impactFactor: 38.4,
      citations: 391,
      doi: '10.1158/2159-8290.CD-20-1234',
      type: 'Research Article',
      category: 'First Author',
      color: 'from-[#1976D2] to-[#1565C0]'
    },
    {
      title: 'Precision medicine approaches in cardiovascular genomics',
      authors: 'Wilson AB, Park SY, Sen A, Morrison B',
      journal: 'Circulation',
      year: 2020,
      volume: '142(18)',
      pages: '1734-1748',
      impactFactor: 37.8,
      citations: 445,
      doi: '10.1161/CIRCULATIONAHA.120.047890',
      type: 'Research Article',
      category: 'Co-author',
      color: 'from-[#388E3C] to-[#2E7D32]'
    }
  ];

  const stats = {
    total: 89,
    firstAuthor: 42,
    corresponding: 31,
    reviews: 12,
    totalCitations: 2847,
    hIndex: 34,
    i10Index: 52
  };

  const filteredPublications = selectedYear === 'all' 
    ? publications 
    : publications.filter(pub => pub.year === parseInt(selectedYear));

  return (
    <section id="publications" className="min-h-screen py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-[#F8FCFF] to-[#E3F2FD]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Papers & Publications</h2>
          <p className="text-lg text-gray-700 max-w-3xl mx-auto">
            Peer-reviewed research articles in high-impact scientific journals
          </p>
        </div>

        {/* Publication Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4 mb-12">
          <Card className="p-4 bg-gradient-to-br from-[#E3F2FD] to-[#BBDEFB] border-0 text-center">
            <p className="text-2xl font-bold text-[#1976D2] mb-1">{stats.total}</p>
            <p className="text-xs text-gray-700">Total</p>
          </Card>
          <Card className="p-4 bg-gradient-to-br from-[#E8F5E9] to-[#C8E6C9] border-0 text-center">
            <p className="text-2xl font-bold text-[#388E3C] mb-1">{stats.firstAuthor}</p>
            <p className="text-xs text-gray-700">First Author</p>
          </Card>
          <Card className="p-4 bg-gradient-to-br from-[#F3E5F5] to-[#E1BEE7] border-0 text-center">
            <p className="text-2xl font-bold text-[#7B1FA2] mb-1">{stats.corresponding}</p>
            <p className="text-xs text-gray-700">Corresponding</p>
          </Card>
          <Card className="p-4 bg-gradient-to-br from-[#E0F2F1] to-[#B2DFDB] border-0 text-center">
            <p className="text-2xl font-bold text-[#00796B] mb-1">{stats.reviews}</p>
            <p className="text-xs text-gray-700">Reviews</p>
          </Card>
          <Card className="p-4 bg-gradient-to-br from-[#FFF3E0] to-[#FFE0B2] border-0 text-center">
            <p className="text-2xl font-bold text-[#F57C00] mb-1">{stats.totalCitations}</p>
            <p className="text-xs text-gray-700">Citations</p>
          </Card>
          <Card className="p-4 bg-gradient-to-br from-[#E3F2FD] to-[#BBDEFB] border-0 text-center">
            <p className="text-2xl font-bold text-[#1976D2] mb-1">{stats.hIndex}</p>
            <p className="text-xs text-gray-700">h-index</p>
          </Card>
          <Card className="p-4 bg-gradient-to-br from-[#E8F5E9] to-[#C8E6C9] border-0 text-center">
            <p className="text-2xl font-bold text-[#388E3C] mb-1">{stats.i10Index}</p>
            <p className="text-xs text-gray-700">i10-index</p>
          </Card>
        </div>

        {/* Filters */}
        <Card className="p-6 mb-8 bg-white border border-gray-200">
          <Tabs value={selectedYear} onValueChange={setSelectedYear}>
            <TabsList className="grid w-full grid-cols-5 lg:w-auto lg:inline-flex">
              <TabsTrigger value="all">All Years</TabsTrigger>
              <TabsTrigger value="2023">2023</TabsTrigger>
              <TabsTrigger value="2022">2022</TabsTrigger>
              <TabsTrigger value="2021">2021</TabsTrigger>
              <TabsTrigger value="2020">2020</TabsTrigger>
            </TabsList>
          </Tabs>
        </Card>

        {/* Publications List */}
        <div className="space-y-6">
          {filteredPublications.map((pub, index) => (
            <Card key={index} className="overflow-hidden border-0 shadow-lg hover:shadow-xl transition-shadow">
              <div className={`h-2 bg-gradient-to-r ${pub.color}`} />
              <div className="p-6">
                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4 mb-4">
                  <div className="flex-1">
                    <div className="flex items-start gap-3 mb-3">
                      <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${pub.color} flex items-center justify-center shadow-md flex-shrink-0`}>
                        <FileText className="w-6 h-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-lg font-bold text-gray-900 mb-2">{pub.title}</h3>
                        <p className="text-sm text-gray-700 mb-2">{pub.authors}</p>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Badge className={`bg-gradient-to-r ${pub.color} text-white border-0`}>
                      {pub.category}
                    </Badge>
                    <Badge variant="outline" className="border-gray-300">
                      {pub.type}
                    </Badge>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4 text-sm">
                  <div>
                    <p className="text-gray-600 mb-1">Journal</p>
                    <p className="font-semibold text-[#1976D2]">{pub.journal}</p>
                  </div>
                  <div>
                    <p className="text-gray-600 mb-1">Year & Volume</p>
                    <p className="font-semibold text-gray-900">{pub.year}, {pub.volume}</p>
                  </div>
                  <div>
                    <p className="text-gray-600 mb-1">Impact Factor</p>
                    <p className="font-semibold text-[#388E3C]">{pub.impactFactor}</p>
                  </div>
                  <div>
                    <p className="text-gray-600 mb-1">Citations</p>
                    <div className="flex items-center gap-2">
                      <Quote className="w-4 h-4 text-[#7B1FA2]" />
                      <p className="font-semibold text-gray-900">{pub.citations}</p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-4 border-t border-gray-100">
                  <p className="text-sm text-gray-600">
                    <span className="font-semibold">DOI:</span> {pub.doi}
                  </p>
                  <button
                    onClick={() => window.open(`https://doi.org/${pub.doi}`, '_blank')}
                    className="flex items-center gap-2 text-sm text-[#1976D2] hover:text-[#1565C0] font-semibold transition-colors"
                  >
                    View Publication
                    <ExternalLink className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {filteredPublications.length === 0 && (
          <Card className="p-12 text-center bg-white">
            <TrendingUp className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-600">No publications found for the selected year.</p>
          </Card>
        )}
      </div>
    </section>
  );
}
