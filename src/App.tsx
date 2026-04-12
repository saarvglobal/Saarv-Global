import * as React from 'react';
import { useState, useEffect } from 'react';
import LandingPage from './components/LandingPage';
import Assessment from './components/Assessment';
import Report from './components/Report';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Toaster } from '@/components/ui/sonner';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, Mail, User, AlertTriangle, Sparkles, Loader2, Phone, Target } from 'lucide-react';
import { db } from './lib/firebase';
import { collection, addDoc, serverTimestamp, doc, getDocFromServer } from 'firebase/firestore';
import { toast } from 'sonner';
import { handleFirestoreError, OperationType } from './lib/error-handler';
import { UserInfo, Response, ReportData } from './types';
import { generatePsychometricReport } from './services/geminiService';

// Error Boundary
interface ErrorBoundaryProps {
  children: React.ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error };
  }

  render() {
    if (this.state.hasError) {
      let errorMessage = "An unexpected error occurred.";
      try {
        const parsed = JSON.parse(this.state.error?.message || "");
        if (parsed.error) errorMessage = parsed.error;
      } catch (e) {
        errorMessage = this.state.error?.message || errorMessage;
      }

      return (
        <div className="min-h-screen flex items-center justify-center p-6 bg-[#fcfcfd]">
          <Card className="w-full max-w-md border-none shadow-2xl text-center p-10 rounded-[2.5rem]">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <AlertTriangle className="w-8 h-8 text-red-600" />
            </div>
            <h2 className="text-2xl font-serif font-bold mb-4">Something went wrong</h2>
            <p className="text-gray-600 mb-8">{errorMessage}</p>
            <Button onClick={() => window.location.reload()} className="rounded-full px-8 bg-gradient-to-r from-[#FF6B6B] to-[#A855F7] border-none">
              Try Again
            </Button>
          </Card>
        </div>
      );
    }
    return this.props.children;
  }
}

type AppStage = 'landing' | 'user-info' | 'assessment' | 'generating' | 'report' | 'success';

export default function App() {
  const [stage, setStage] = useState<AppStage>('landing');
  const [userInfo, setUserInfo] = useState<UserInfo>({ 
    name: '', 
    email: '', 
    mobile: '',
    purpose: '',
    dob: '', 
    qualification: '', 
    gender: 'male' 
  });
  const [responses, setResponses] = useState<Response[]>([]);
  const [report, setReport] = useState<ReportData | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    async function testConnection() {
      try {
        await getDocFromServer(doc(db, 'test', 'connection'));
      } catch (error) {
        if (error instanceof Error && error.message.includes('the client is offline')) {
          console.error("Please check your Firebase configuration. ");
        }
      }
    }
    testConnection();
  }, []);

  const handleStart = () => setStage('user-info');
  
  const handleUserInfoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (userInfo.name && userInfo.email && userInfo.mobile && userInfo.purpose) {
      setStage('assessment');
    } else {
      toast.error("Please fill in all required fields.");
    }
  };

  const handleAssessmentComplete = async (rawResponses: Record<string, number>) => {
    const formattedResponses: Response[] = Object.entries(rawResponses).map(([id, val]) => ({
      questionId: id,
      value: val
    }));
    
    setResponses(formattedResponses);
    setStage('generating');
    setIsSubmitting(true);

    try {
      // 1. Generate Report via Gemini
      const generatedReport = await generatePsychometricReport(userInfo, formattedResponses);
      setReport(generatedReport);

      // 2. Save to Firestore
      const assessmentData = {
        userInfo,
        responses: formattedResponses,
        report: generatedReport,
        timestamp: serverTimestamp()
      };

      await addDoc(collection(db, 'assessments'), assessmentData);
      
      toast.success("Assessment completed and report generated!");
      setStage('report');
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, 'assessments');
      toast.error("Failed to generate report. Please try again.");
      setStage('assessment'); // Go back to assessment or show error
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-[#fcfcfd]">
        <AnimatePresence mode="wait">
          {stage === 'landing' && (
            <motion.div key="landing" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <LandingPage onStart={() => setStage('user-info')} />
            </motion.div>
          )}

          {stage === 'user-info' && (
            <motion.div key="user-info" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="min-h-screen flex items-center justify-center p-6">
              <Card className="w-full max-w-lg border-none shadow-2xl rounded-[2.5rem] overflow-hidden">
                <CardHeader className="bg-gradient-to-r from-[#FF6B6B] to-[#A855F7] text-white p-10">
                  <div className="mb-6">
                    <img src="/saarv-logo.png" alt="Saarv Global" className="h-10 w-auto brightness-0 invert" referrerPolicy="no-referrer" />
                  </div>
                  <CardTitle className="text-3xl font-serif font-bold">Personal Details</CardTitle>
                  <p className="opacity-80 mt-2">Please provide your information to begin the assessment.</p>
                </CardHeader>
                <CardContent className="p-10">
                  <form onSubmit={handleUserInfoSubmit} className="space-y-6">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-sm font-bold text-gray-700">Full Name</Label>
                      <div className="relative">
                        <User className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                        <Input
                          id="name"
                          placeholder="John Doe"
                          className="pl-10 h-12 rounded-xl border-gray-100 focus:ring-purple-500"
                          value={userInfo.name}
                          onChange={(e) => setUserInfo({ ...userInfo, name: e.target.value })}
                          required
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="email" className="text-sm font-bold text-gray-700">Email Address</Label>
                        <div className="relative">
                          <Mail className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                          <Input
                            id="email"
                            type="email"
                            placeholder="john@example.com"
                            className="pl-10 h-12 rounded-xl border-gray-100 focus:ring-purple-500"
                            value={userInfo.email}
                            onChange={(e) => setUserInfo({ ...userInfo, email: e.target.value })}
                            required
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="mobile" className="text-sm font-bold text-gray-700">Mobile Number</Label>
                        <div className="relative">
                          <Phone className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                          <Input
                            id="mobile"
                            type="tel"
                            placeholder="+91 98765 43210"
                            className="pl-10 h-12 rounded-xl border-gray-100 focus:ring-purple-500"
                            value={userInfo.mobile}
                            onChange={(e) => setUserInfo({ ...userInfo, mobile: e.target.value })}
                            required
                          />
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="purpose" className="text-sm font-bold text-gray-700">Purpose of Assessment</Label>
                      <div className="relative">
                        <Target className="absolute left-3 top-3 w-5 h-5 text-gray-400 z-10" />
                        <Select value={userInfo.purpose} onValueChange={(val) => setUserInfo({ ...userInfo, purpose: val })}>
                          <SelectTrigger className="pl-10 h-12 rounded-xl border-gray-100">
                            <SelectValue placeholder="Select purpose" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Career Guidance & Planning">Career Guidance & Planning</SelectItem>
                            <SelectItem value="Self-Awareness & Personal Development">Self-Awareness & Personal Development</SelectItem>
                            <SelectItem value="Academic & Professional Decision Making">Academic & Professional Decision Making</SelectItem>
                            <SelectItem value="Recruitment & Talent Assessment">Recruitment & Talent Assessment</SelectItem>
                            <SelectItem value="Leadership & Skill Development">Leadership & Skill Development</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="dob" className="text-sm font-bold text-gray-700">Date of Birth</Label>
                        <Input
                          id="dob"
                          type="date"
                          className="h-12 rounded-xl border-gray-100 focus:ring-purple-500"
                          value={userInfo.dob}
                          onChange={(e) => setUserInfo({ ...userInfo, dob: e.target.value })}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="gender" className="text-sm font-bold text-gray-700">Gender</Label>
                        <Select value={userInfo.gender} onValueChange={(val: any) => setUserInfo({ ...userInfo, gender: val })}>
                          <SelectTrigger className="h-12 rounded-xl border-gray-100">
                            <SelectValue placeholder="Select gender" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="male">Male</SelectItem>
                            <SelectItem value="female">Female</SelectItem>
                            <SelectItem value="other">Other</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="qualification" className="text-sm font-bold text-gray-700">Highest Qualification</Label>
                      <Input
                        id="qualification"
                        placeholder="e.g. Bachelors in Computer Science"
                        className="h-12 rounded-xl border-gray-100 focus:ring-purple-500"
                        value={userInfo.qualification}
                        onChange={(e) => setUserInfo({ ...userInfo, qualification: e.target.value })}
                        required
                      />
                    </div>
                    <Button type="submit" className="w-full h-14 text-lg rounded-full bg-gradient-to-r from-[#FF6B6B] to-[#A855F7] hover:opacity-90 text-white shadow-lg border-none mt-4">
                      Continue to Assessment
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </motion.div>
          )}

          {stage === 'assessment' && (
            <motion.div key="assessment" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <Assessment onComplete={handleAssessmentComplete} />
            </motion.div>
          )}

          {stage === 'generating' && (
            <motion.div key="generating" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="min-h-screen flex flex-col items-center justify-center p-6 text-center">
              <div className="w-24 h-24 mb-8 relative">
                <Loader2 className="w-24 h-24 text-[#A855F7] animate-spin" />
                <Sparkles className="w-8 h-8 text-[#FF6B6B] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
              </div>
              <h2 className="text-3xl font-serif font-bold mb-4">Analyzing Your Profile</h2>
              <p className="text-gray-500 max-w-md mx-auto text-lg">
                Our Gemini AI is processing your responses to generate a comprehensive 10-trait psychometric report. This may take a few moments...
              </p>
              <div className="mt-12 flex gap-2 justify-center">
                {[0, 1, 2].map(i => (
                  <motion.div
                    key={i}
                    animate={{ scale: [1, 1.5, 1], opacity: [0.3, 1, 0.3] }}
                    transition={{ repeat: Infinity, duration: 1.5, delay: i * 0.2 }}
                    className="w-3 h-3 rounded-full bg-[#A855F7]"
                  />
                ))}
              </div>
            </motion.div>
          )}

          {stage === 'report' && report && (
            <motion.div key="report" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <Report data={report} userInfo={userInfo} />
            </motion.div>
          )}

          {stage === 'success' && (
            <motion.div key="success" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="min-h-screen flex items-center justify-center p-6">
              <Card className="w-full max-w-md border-none shadow-2xl text-center p-12 rounded-[3rem]">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-8">
                  <CheckCircle2 className="w-10 h-10 text-green-600" />
                </div>
                <h2 className="text-3xl font-serif font-bold mb-4">Submission Successful</h2>
                <p className="text-gray-600 mb-8 leading-relaxed">
                  Thank you for completing the Saarv Global Psychometric Assessment.
                </p>
                <div className="bg-gray-50 p-6 rounded-2xl text-sm text-gray-500 mb-8">
                  Your detailed report has been generated.
                </div>
                <Button onClick={() => setStage('landing')} className="rounded-full px-10 h-12 bg-gray-900 hover:bg-black text-white">
                  Return to Home
                </Button>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>
        <Toaster position="top-center" />
      </div>
    </ErrorBoundary>
  );
}
