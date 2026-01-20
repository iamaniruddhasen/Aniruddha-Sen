import React from 'react';
import { TrendingUp, BarChart3, Target, Users } from 'lucide-react';
import { Card } from '@/app/components/ui/card';
import { Progress } from '@/app/components/ui/progress';

export function ResearchScores() {
  const metrics = [
    {
      title: 'h-index',
      value: 34,
      max: 50,
      icon: TrendingUp,
      color: 'bg-[#1976D2]',
      gradient: 'from-[#E3F2FD] to-[#BBDEFB]',
      description: 'Measure of productivity and citation impact',
      percentile: '95th percentile in Molecular Biology'
    },
    {
      title: 'i10-index',
      value: 52,
      max: 70,
      icon: BarChart3,
      color: 'bg-[#388E3C]',
      gradient: 'from-[#E8F5E9] to-[#C8E6C9]',
      description: 'Publications with at least 10 citations',
      percentile: 'Top 5% of researchers'
    },
    {
      title: 'Citation Count',
      value: 2847,
      max: 3000,
      icon: Target,
      color: 'bg-[#7B1FA2]',
      gradient: 'from-[#F3E5F5] to-[#E1BEE7]',
      description: 'Total citations across all publications',
      percentile: 'Highly cited researcher'
    },
    {
      title: 'Impact Factor',
      value: 18.5,
      max: 25,
      icon: Users,
      color: 'bg-[#00796B]',
      gradient: 'from-[#E0F2F1] to-[#B2DFDB]',
      description: 'Average impact factor of publications',
      percentile: 'Q1 journals predominantly'
    }
  ];

  const additionalMetrics = [
    { label: 'Total Publications', value: '89', color: 'text-[#1976D2]' },
    { label: 'First Author Papers', value: '42', color: 'text-[#388E3C]' },
    { label: 'Corresponding Author', value: '31', color: 'text-[#7B1FA2]' },
    { label: 'Co-authors', value: '156', color: 'text-[#00796B]' },
    { label: 'Countries Collaborated', value: '23', color: 'text-[#F57C00]' },
    { label: 'Research Grants', value: '$4.2M', color: 'text-[#1976D2]' }
  ];

  const yearlyTrend = [
    { year: '2019', citations: 342 },
    { year: '2020', citations: 418 },
    { year: '2021', citations: 524 },
    { year: '2022', citations: 687 },
    { year: '2023', citations: 876 }
  ];

  return (
    <section id="scores" className="min-h-screen py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-[#F8FCFF] to-[#E3F2FD]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Research Scores & Metrics</h2>
          <p className="text-lg text-gray-700 max-w-3xl mx-auto">
            Quantitative measures of research impact and scholarly contribution
          </p>
        </div>

        {/* Main Metrics */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {metrics.map((metric) => {
            const Icon = metric.icon;
            const percentage = (metric.value / metric.max) * 100;

            return (
              <Card key={metric.title} className={`p-6 bg-gradient-to-br ${metric.gradient} border-0 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 cursor-pointer`}>
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-14 h-14 rounded-xl ${metric.color} flex items-center justify-center shadow-md group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <div className="text-right">
                    <p className="text-3xl font-bold text-gray-900">{metric.value}</p>
                  </div>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{metric.title}</h3>
                <Progress value={percentage} className="h-2 mb-3" />
                <p className="text-sm text-gray-700 mb-2">{metric.description}</p>
                <p className="text-xs font-semibold text-gray-600">{metric.percentile}</p>
              </Card>
            );
          })}
        </div>

        {/* Additional Metrics Grid */}
        <Card className="p-8 bg-white border border-gray-200 shadow-lg mb-12">
          <h3 className="text-2xl font-bold text-gray-900 mb-6">Additional Metrics</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {additionalMetrics.map((metric) => (
              <div key={metric.label} className="text-center p-4 bg-gradient-to-br from-[#F8FCFF] to-white rounded-xl border border-gray-100">
                <p className={`text-3xl font-bold ${metric.color} mb-2`}>{metric.value}</p>
                <p className="text-sm text-gray-600">{metric.label}</p>
              </div>
            ))}
          </div>
        </Card>

        {/* Citation Trend */}
        <Card className="p-8 bg-white border border-gray-200 shadow-lg">
          <h3 className="text-2xl font-bold text-gray-900 mb-6">Citation Trend (2019-2023)</h3>
          <div className="space-y-4">
            {yearlyTrend.map((data, index) => {
              const maxCitations = Math.max(...yearlyTrend.map(y => y.citations));
              const percentage = (data.citations / maxCitations) * 100;

              return (
                <div key={data.year}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-semibold text-gray-700 w-16">{data.year}</span>
                    <div className="flex-1 mx-4">
                      <div className="h-8 bg-gradient-to-r from-[#E3F2FD] to-[#1976D2] rounded-lg relative overflow-hidden shadow-md" style={{ width: `${percentage}%` }}>
                        <div className="absolute inset-0 flex items-center justify-end pr-3">
                          <span className="text-white font-bold text-sm">{data.citations}</span>
                        </div>
                      </div>
                    </div>
                    <span className="text-sm text-gray-600 w-32 text-right">
                      {index > 0 ? `+${Math.round(((data.citations - yearlyTrend[index - 1].citations) / yearlyTrend[index - 1].citations) * 100)}%` : ''}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="mt-6 p-4 bg-gradient-to-r from-[#E8F5E9] to-[#E0F2F1] rounded-lg">
            <p className="text-sm text-gray-700 text-center">
              <span className="font-bold text-[#388E3C]">156% growth</span> in citations over the past 5 years
            </p>
          </div>
        </Card>
      </div>
    </section>
  );
}