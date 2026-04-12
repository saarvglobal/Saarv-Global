import React from 'react';
import { motion } from 'motion/react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell
} from 'recharts';
import { 
  User, 
  Mail, 
  Calendar, 
  GraduationCap, 
  TrendingUp, 
  Briefcase, 
  Lightbulb, 
  CheckCircle2,
  Star,
  Info,
  Users,
  Phone,
  Target
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ReportData, UserInfo } from '../types';

interface ReportProps {
  data: ReportData;
  userInfo: UserInfo;
}

export default function Report({ data, userInfo }: ReportProps) {
  const chartData = data.traits.map(t => ({
    name: t.trait,
    score: t.score
  }));

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-[#FF6B6B] to-[#A855F7] p-8 rounded-[2rem] text-white shadow-xl relative overflow-hidden">
          <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div>
              <div className="flex mb-4">
                <img src="/saarv-logo.png" alt="Saarv Global" className="h-12 w-auto brightness-0 invert" referrerPolicy="no-referrer" />
              </div>
              <h1 className="text-3xl font-serif font-bold">Psychometric Assessment Report</h1>
            </div>
            <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/20">
              <div className="text-sm opacity-80 mb-1">Overall Career Readiness</div>
              <div className="text-4xl font-black">{data.overallScore}%</div>
            </div>
          </div>
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-32 -mt-32 blur-3xl" />
        </div>

        {/* Student Details */}
        <Card className="rounded-[2rem] border-none shadow-sm overflow-hidden">
          <CardHeader className="bg-gray-50/50 border-b border-gray-100">
            <CardTitle className="text-lg font-bold flex items-center gap-2">
              <User className="w-5 h-5 text-[#A855F7]" />
              Student Details
            </CardTitle>
          </CardHeader>
          <CardContent className="p-8 grid md:grid-cols-3 gap-8">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-purple-50 flex items-center justify-center">
                  <User className="w-5 h-5 text-[#A855F7]" />
                </div>
                <div>
                  <div className="text-xs text-gray-400 uppercase font-bold tracking-wider">Name</div>
                  <div className="font-bold text-gray-900">{userInfo.name}</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-purple-50 flex items-center justify-center">
                  <Mail className="w-5 h-5 text-[#A855F7]" />
                </div>
                <div>
                  <div className="text-xs text-gray-400 uppercase font-bold tracking-wider">Email</div>
                  <div className="font-bold text-gray-900">{userInfo.email}</div>
                </div>
              </div>
            </div>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-purple-50 flex items-center justify-center">
                  <Phone className="w-5 h-5 text-[#A855F7]" />
                </div>
                <div>
                  <div className="text-xs text-gray-400 uppercase font-bold tracking-wider">Mobile</div>
                  <div className="font-bold text-gray-900">{userInfo.mobile}</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-purple-50 flex items-center justify-center">
                  <Target className="w-5 h-5 text-[#A855F7]" />
                </div>
                <div>
                  <div className="text-xs text-gray-400 uppercase font-bold tracking-wider">Purpose</div>
                  <div className="font-bold text-gray-900">{userInfo.purpose}</div>
                </div>
              </div>
            </div>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-purple-50 flex items-center justify-center">
                  <Calendar className="w-5 h-5 text-[#A855F7]" />
                </div>
                <div>
                  <div className="text-xs text-gray-400 uppercase font-bold tracking-wider">Date of Birth</div>
                  <div className="font-bold text-gray-900">{userInfo.dob || 'N/A'}</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-purple-50 flex items-center justify-center">
                  <GraduationCap className="w-5 h-5 text-[#A855F7]" />
                </div>
                <div>
                  <div className="text-xs text-gray-400 uppercase font-bold tracking-wider">Qualification</div>
                  <div className="font-bold text-gray-900">{userInfo.qualification || 'N/A'}</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Overall Score & Summary */}
        <Card className="rounded-[2rem] border-none shadow-sm p-8">
          <div className="mb-8">
            <div className="flex justify-between items-end mb-4">
              <h2 className="text-2xl font-bold text-gray-900">Overall Career Readiness Score</h2>
              <span className="text-3xl font-black text-[#A855F7]">{data.overallScore}%</span>
            </div>
            <Progress value={data.overallScore} className="h-4 bg-purple-50" />
          </div>
          <p className="text-gray-600 text-lg leading-relaxed italic border-l-4 border-[#FF6B6B] pl-6 py-2">
            "{data.summary}"
          </p>
        </Card>

        {/* Trait Chart */}
        <Card className="rounded-[2rem] border-none shadow-sm p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">Personality Trait Scores</h2>
          <div className="h-[500px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={chartData}
                layout="vertical"
                margin={{ top: 5, right: 30, left: 100, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="#f0f0f0" />
                <XAxis type="number" domain={[0, 100]} hide />
                <YAxis 
                  dataKey="name" 
                  type="category" 
                  width={150} 
                  tick={{ fontSize: 12, fontWeight: 600, fill: '#4b5563' }}
                />
                <Tooltip 
                  cursor={{ fill: '#f9fafb' }}
                  contentStyle={{ borderRadius: '1rem', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="score" radius={[0, 4, 4, 0]} barSize={30}>
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.score > 80 ? '#A855F7' : entry.score > 60 ? '#FF6B6B' : '#94a3b8'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Detailed Trait Analysis */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-gray-900 px-4">Detailed Personality Analysis</h2>
          {data.traits.map((trait, i) => (
            <motion.div
              key={trait.trait}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
            >
              <Card className="rounded-[2rem] border-none shadow-sm overflow-hidden">
                <div className="flex flex-col md:flex-row">
                  <div className="md:w-48 bg-gray-50 p-8 flex flex-col items-center justify-center border-r border-gray-100">
                    <div className="text-4xl font-black text-[#A855F7] mb-2">{trait.score}%</div>
                    <div className="text-xs font-bold uppercase tracking-widest text-gray-400 text-center">{trait.trait}</div>
                  </div>
                  <div className="flex-1 p-8 space-y-6">
                    <div>
                      <h4 className="text-sm font-bold uppercase tracking-wider text-gray-400 mb-2 flex items-center gap-2">
                        <Info className="w-4 h-4" /> Interpretation
                      </h4>
                      <p className="text-gray-700 leading-relaxed">{trait.interpretation}</p>
                    </div>
                    <div className="grid md:grid-cols-2 gap-8">
                      <div>
                        <h4 className="text-sm font-bold uppercase tracking-wider text-gray-400 mb-2 flex items-center gap-2">
                          <Briefcase className="w-4 h-4" /> Career Impact
                        </h4>
                        <p className="text-gray-600 text-sm leading-relaxed">{trait.careerImpact}</p>
                      </div>
                      <div>
                        <h4 className="text-sm font-bold uppercase tracking-wider text-gray-400 mb-2 flex items-center gap-2">
                          <Lightbulb className="w-4 h-4" /> Suggestion
                        </h4>
                        <p className="text-gray-600 text-sm leading-relaxed">{trait.suggestion}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Career Domains & Environment */}
        <div className="grid md:grid-cols-2 gap-8">
          <Card className="rounded-[3rem] border-none shadow-sm p-8 bg-white">
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
              <TrendingUp className="w-6 h-6 text-[#A855F7]" />
              Best Career Domains
            </h3>
            <div className="flex flex-wrap gap-2">
              {data.bestDomains.map(domain => (
                <span key={domain} className="px-4 py-2 bg-purple-50 text-[#A855F7] rounded-xl text-sm font-bold">
                  {domain}
                </span>
              ))}
            </div>
          </Card>
          <Card className="rounded-[3rem] border-none shadow-sm p-8 bg-white">
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2 text-gray-900">
              <Users className="w-6 h-6 text-[#FF6B6B]" />
              Work Environment Fit
            </h3>
            <div className="space-y-6">
              <div>
                <div className="text-xs font-bold uppercase text-green-600 mb-3">Best Environment</div>
                <ul className="space-y-2">
                  {data.workEnvironment.best.map(env => (
                    <li key={env} className="flex items-center gap-2 text-sm text-gray-600">
                      <CheckCircle2 className="w-4 h-4 text-green-500" /> {env}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <div className="text-xs font-bold uppercase text-red-500 mb-3">Less Suitable Initially</div>
                <ul className="space-y-2">
                  {data.workEnvironment.lessSuitable.map(env => (
                    <li key={env} className="flex items-center gap-2 text-sm text-gray-600">
                      <div className="w-4 h-4 rounded-full bg-red-100 flex items-center justify-center text-[10px] text-red-500 font-bold">✕</div> {env}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Card>
        </div>

        {/* Development Suggestions */}
        <Card className="rounded-[3rem] border-none shadow-sm p-10 bg-white">
          <h3 className="text-2xl font-bold mb-10 text-center">Career Development Suggestions</h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-orange-50 flex items-center justify-center text-orange-600 font-bold">1-2y</div>
              <h4 className="font-bold">Short-Term</h4>
              <ul className="space-y-2">
                {data.developmentSuggestions.shortTerm.map(s => (
                  <li key={s} className="text-sm text-gray-500 flex items-start gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-orange-400 mt-1.5 shrink-0" /> {s}
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-purple-50 flex items-center justify-center text-purple-600 font-bold">3-5y</div>
              <h4 className="font-bold">Mid-Term</h4>
              <ul className="space-y-2">
                {data.developmentSuggestions.midTerm.map(s => (
                  <li key={s} className="text-sm text-gray-500 flex items-start gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-purple-400 mt-1.5 shrink-0" /> {s}
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-600 font-bold">5y+</div>
              <h4 className="font-bold">Long-Term</h4>
              <ul className="space-y-2">
                {data.developmentSuggestions.longTerm.map(s => (
                  <li key={s} className="text-sm text-gray-500 flex items-start gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-1.5 shrink-0" /> {s}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Card>

        {/* Master's Options */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-gray-900 px-4">Best Master's Options</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {data.mastersOptions.map((option, i) => (
              <Card key={option.title} className="rounded-[3rem] border-none shadow-sm p-8 bg-white flex flex-col">
                <div className="flex justify-between items-start mb-6">
                  <h4 className="text-xl font-bold text-gray-900 flex-1">{option.title}</h4>
                  <div className="flex gap-0.5">
                    {[...Array(3)].map((_, idx) => (
                      <Star key={idx} className={`w-4 h-4 ${idx < option.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-200'}`} />
                    ))}
                  </div>
                </div>
                <div className="space-y-6 flex-1">
                  <div>
                    <div className="text-xs font-bold uppercase text-gray-400 mb-2 tracking-wider">Why best fit:</div>
                    <ul className="space-y-1">
                      {option.why.map(w => (
                        <li key={w} className="text-sm text-gray-600 flex items-center gap-2">
                          <div className="w-1 h-1 rounded-full bg-gray-300" /> {w}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase text-gray-400 mb-2 tracking-wider">Careers:</div>
                    <p className="text-sm text-gray-600 font-medium">{option.careers.join(", ")}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Final Conclusion */}
        <Card className="rounded-[3rem] border-none shadow-2xl p-12 bg-gradient-to-br from-gray-900 to-gray-800 text-white text-center relative overflow-hidden">
          <div className="relative z-10">
            <h3 className="text-2xl font-serif font-bold mb-6">Final Career Conclusion</h3>
            <p className="text-lg opacity-90 leading-relaxed max-w-3xl mx-auto">
              {data.finalConclusion}
            </p>
            <div className="mt-12 pt-12 border-t border-white/10 flex flex-col items-center">
              <img src="/saarv-logo.png" alt="Saarv Global" className="h-8 w-auto mb-4 brightness-0 invert" referrerPolicy="no-referrer" />
              <p className="text-xs opacity-50">Self-awareness is the foundation of growth.</p>
            </div>
          </div>
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(168,85,247,0.1),transparent)]" />
        </Card>

        {/* Action buttons */}
        <div className="flex justify-center gap-4 pb-12">
          <Button onClick={() => window.print()} className="rounded-full px-8 bg-white text-gray-900 hover:bg-gray-100 border border-gray-200">
            Download PDF
          </Button>
          <Button onClick={() => window.location.reload()} className="rounded-full px-8 bg-gradient-to-r from-[#FF6B6B] to-[#A855F7] text-white border-none">
            Back to Home
          </Button>
        </div>

      </div>
    </div>
  );
}
