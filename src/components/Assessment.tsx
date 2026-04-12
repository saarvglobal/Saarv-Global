import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { QUESTIONS } from '../constants';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Card, CardContent } from '@/components/ui/card';
import { ChevronLeft, ChevronRight, Info, Sparkles } from 'lucide-react';

interface AssessmentProps {
  onComplete: (responses: Record<string, number>) => void;
}

export default function Assessment({ onComplete }: AssessmentProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [responses, setResponses] = useState<Record<string, number>>({});

  const currentQuestion = QUESTIONS[currentIndex];
  const progress = ((currentIndex + 1) / QUESTIONS.length) * 100;

  const handleSelect = (value: number) => {
    setResponses(prev => ({ ...prev, [currentQuestion.id]: value }));
    if (currentIndex < QUESTIONS.length - 1) {
      setTimeout(() => setCurrentIndex(prev => prev + 1), 300);
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0) setCurrentIndex(prev => prev - 1);
  };

  const isComplete = Object.keys(responses).length === QUESTIONS.length;

  return (
    <div className="min-h-screen bg-[#fcfcfd] py-12 px-6">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <div className="flex justify-between items-center mb-8">
            <img src="/saarv-logo.png" alt="Saarv Global" className="h-8 w-auto" referrerPolicy="no-referrer" />
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#A855F7]" />
              <p className="text-xs font-bold text-[#A855F7] uppercase tracking-widest">
                AI-Powered Assessment
              </p>
            </div>
          </div>
          <div className="flex justify-between items-end mb-4">
            <div>
              <h2 className="text-2xl font-serif font-bold text-gray-900">{currentQuestion.category}</h2>
            </div>
            <p className="text-sm text-gray-500 font-mono font-bold">
              {currentIndex + 1} / {QUESTIONS.length}
            </p>
          </div>
          <Progress value={progress} className="h-2 bg-purple-50" />
        </div>

        {/* Question Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            <Card className="border-none shadow-2xl bg-white overflow-hidden rounded-[2.5rem]">
              <CardContent className="p-10 lg:p-16">
                <div className="mb-12">
                  <h3 className="text-2xl lg:text-3xl font-serif font-bold leading-tight text-gray-900">
                    {currentQuestion.text}
                  </h3>
                </div>

                <div className="grid gap-4">
                  {[
                    { label: 'Strongly Disagree', value: 1 },
                    { label: 'Disagree', value: 2 },
                    { label: 'Neutral', value: 3 },
                    { label: 'Agree', value: 4 },
                    { label: 'Strongly Agree', value: 5 },
                  ].map((option) => (
                    <button
                      key={option.value}
                      onClick={() => handleSelect(option.value)}
                      className={`
                        w-full p-6 text-left rounded-2xl border-2 transition-all duration-200
                        flex justify-between items-center group
                        ${responses[currentQuestion.id] === option.value
                          ? 'border-[#A855F7] bg-purple-50 text-[#A855F7]'
                          : 'border-gray-50 hover:border-purple-100 bg-gray-50/50 text-gray-600'}
                      `}
                    >
                      <span className="font-bold">{option.label}</span>
                      <div className={`
                        w-6 h-6 rounded-full border-2 flex items-center justify-center
                        ${responses[currentQuestion.id] === option.value
                          ? 'border-[#A855F7] bg-[#A855F7]'
                          : 'border-gray-300 group-hover:border-purple-300'}
                      `}>
                        {responses[currentQuestion.id] === option.value && (
                          <div className="w-2 h-2 rounded-full bg-white" />
                        )}
                      </div>
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </AnimatePresence>

        {/* Navigation */}
        <div className="mt-8 flex justify-between items-center">
          <Button
            variant="ghost"
            onClick={handlePrevious}
            disabled={currentIndex === 0}
            className="text-gray-400 hover:text-gray-900 rounded-full"
          >
            <ChevronLeft className="w-4 h-4 mr-2" />
            Previous
          </Button>

          {currentIndex === QUESTIONS.length - 1 && isComplete ? (
            <Button
              onClick={() => onComplete(responses)}
              className="bg-gradient-to-r from-[#FF6B6B] to-[#A855F7] hover:opacity-90 text-white px-10 rounded-full h-14 text-lg font-bold shadow-lg shadow-purple-100 border-none"
            >
              Complete Assessment
              <ChevronRight className="w-4 h-4 ml-2" />
            </Button>
          ) : (
            <div className="flex items-center text-xs text-gray-400 italic">
              <Info className="w-3 h-3 mr-1" />
              Progress saved automatically
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
