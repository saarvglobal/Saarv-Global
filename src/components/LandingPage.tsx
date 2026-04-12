import { motion } from 'motion/react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { 
  CheckCircle2, 
  Clock, 
  ShieldCheck, 
  Brain, 
  Users, 
  Lightbulb, 
  Zap, 
  Target, 
  Sparkles,
  GraduationCap,
  Briefcase,
  Heart
} from 'lucide-react';

interface LandingPageProps {
  onStart: () => void;
}

export default function LandingPage({ onStart }: LandingPageProps) {
  return (
    <div className="min-h-screen bg-[#fcfcfd] text-[#1a1a1a] font-sans">
      {/* Navigation / Logo */}
      <nav className="py-6 px-6 lg:px-24 flex justify-between items-center max-w-7xl mx-auto">
        <div className="flex items-center">
          <img src="/saarv-logo.png" alt="Saarv Global" className="h-12 w-auto" referrerPolicy="no-referrer" />
        </div>
        <Button onClick={onStart} variant="outline" className="rounded-full border-[#A855F7] text-[#A855F7] hover:bg-[#A855F7] hover:text-white transition-all">
          Begin Test
        </Button>
      </nav>

      {/* Hero Section */}
      <header className="relative overflow-hidden py-16 px-6 lg:px-24">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-purple-50 text-purple-600 text-xs font-semibold uppercase tracking-wider mb-6 border border-purple-100">
              <Sparkles className="w-4 h-4" />
              <span>AI-Powered by Gemini</span>
            </div>
            <h1 className="text-5xl lg:text-7xl font-serif font-bold leading-tight mb-6 text-gray-900">
              Discover Your <span className="bg-gradient-to-r from-[#FF6B6B] to-[#A855F7] bg-clip-text text-transparent">Future Path</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed max-w-xl">
              The Saarv Global Psychometric Assessment uses advanced AI to analyze your personality, cognitive strengths, and career readiness.
            </p>
            
            <div className="flex flex-wrap gap-4 mb-10">
              {[
                { icon: GraduationCap, label: 'Students' },
                { icon: Heart, label: 'Parents' },
                { icon: Zap, label: 'Freshers' },
                { icon: Briefcase, label: 'Professionals' },
              ].map((tag) => (
                <div key={tag.label} className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-white shadow-sm border border-gray-100">
                  <tag.icon className="w-4 h-4 text-[#FF6B6B]" />
                  <span className="text-sm font-medium text-gray-700">{tag.label}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button onClick={onStart} size="lg" className="h-14 px-10 text-lg rounded-full bg-gradient-to-r from-[#FF6B6B] to-[#A855F7] hover:opacity-90 text-white shadow-lg shadow-purple-200 border-none transition-all hover:scale-105">
                Start Assessment
              </Button>
              <div className="flex items-center space-x-2 text-gray-500 px-4">
                <Clock className="w-5 h-5" />
                <span>30–45 Minutes</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="aspect-square rounded-[3rem] overflow-hidden shadow-2xl border-8 border-white">
              <img
                src="https://picsum.photos/seed/future/800/800"
                alt="Future Planning"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-3xl shadow-2xl border border-gray-50 max-w-xs">
              <div className="flex items-center space-x-2 mb-2">
                <div className="flex -space-x-2">
                  {[1, 2, 3].map(i => (
                    <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-gray-200 overflow-hidden">
                      <img src={`https://i.pravatar.cc/100?u=${i}`} alt="user" referrerPolicy="no-referrer" />
                    </div>
                  ))}
                </div>
                <span className="text-xs font-bold text-gray-900">5000+ Reports Generated</span>
              </div>
              <p className="text-xs text-gray-500">Join thousands of individuals who found their ideal career path with our AI-driven insights.</p>
            </div>
          </motion.div>
        </div>
      </header>

      {/* Features Grid */}
      <section className="py-24 px-6 lg:px-24 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-5xl font-serif font-bold mb-4">Comprehensive Evaluation</h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Our assessment covers 10 critical personality and cognitive dimensions to provide a complete professional profile.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { icon: Brain, title: 'Growth Mindset', desc: 'Your belief in self-improvement and learning from failure.' },
            { icon: Target, title: 'Achievement Motivation', desc: 'The drive to succeed and reach high standards.' },
            { icon: Zap, title: 'Emotional Intelligence', desc: 'Awareness and management of emotions in self and others.' },
            { icon: Lightbulb, title: 'Logical Thinking', desc: 'Data-driven decision making and systematic problem solving.' },
            { icon: Sparkles, title: 'Learning Agility', desc: 'Speed and comfort in learning new concepts and adapting.' },
            { icon: Users, title: 'Collaboration & Teamwork', desc: 'Effectiveness in supportive and group environments.' },
          ].map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <Card className="border-none shadow-sm hover:shadow-xl transition-all bg-white h-full group">
                <CardContent className="p-8">
                  <div className="w-14 h-14 rounded-2xl bg-purple-50 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <item.icon className="w-7 h-7 text-[#A855F7]" />
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-gray-900">{item.title}</h3>
                  <p className="text-gray-500 leading-relaxed">{item.desc}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Info Section */}
      <section className="py-24 px-6 lg:px-24">
        <div className="max-w-5xl mx-auto bg-white rounded-[3rem] p-12 lg:p-20 shadow-2xl border border-gray-100 relative overflow-hidden text-center">
          <div className="relative z-10 max-w-3xl mx-auto">
            <h2 className="text-4xl lg:text-5xl font-serif font-bold mb-6">Invest in Your <span className="text-[#A855F7]">Future</span></h2>
            <p className="text-gray-600 mb-10 text-lg leading-relaxed">
              Get a comprehensive 10-page AI-generated report detailing your strengths, career domains, and a personalized development plan.
            </p>
            <div className="grid sm:grid-cols-2 gap-6 mb-12 text-left">
              {[
                '10-Page Detailed Analysis',
                'Gemini AI Powered Insights',
                'Career Domain Recommendations',
                'Master\'s Degree Options',
                'Personality Development Plan',
                'Work Environment Fit Analysis'
              ].map((text) => (
                <div key={text} className="flex items-center space-x-3">
                  <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" />
                  <span className="font-medium text-gray-700">{text}</span>
                </div>
              ))}
            </div>
            <Button onClick={onStart} size="lg" className="h-16 px-12 text-xl rounded-2xl bg-gradient-to-r from-[#FF6B6B] to-[#A855F7] hover:opacity-90 text-white shadow-xl border-none transition-all hover:scale-105">
              Get Started Now
            </Button>
          </div>
          
          {/* Decorative elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-purple-100/30 rounded-full -mr-32 -mt-32 blur-3xl" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-coral-100/30 rounded-full -ml-32 -mb-32 blur-3xl" />
        </div>
      </section>

      <footer className="py-16 px-6 text-center border-t border-gray-100 bg-white">
        <div className="flex flex-col items-center mb-8">
          <img src="/saarv-logo.png" alt="Saarv Global" className="h-10 w-auto mb-4" referrerPolicy="no-referrer" />
        </div>
        <p className="text-gray-400">© {new Date().getFullYear()} Saarv Global. Empowering futures through self-awareness.</p>
      </footer>
    </div>
  );
}
