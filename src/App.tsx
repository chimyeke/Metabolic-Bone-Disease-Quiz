/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Activity, 
  ChevronRight, 
  RotateCcw, 
  CheckCircle2, 
  AlertCircle, 
  BookOpen, 
  Stethoscope,
  Microscope,
  Award,
  ArrowRight
} from 'lucide-react';
import { QUESTIONS, Question } from './constants';

export default function App() {
  const [currentStep, setCurrentStep] = useState<'intro' | 'quiz' | 'result'>('intro');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [answers, setAnswers] = useState<{ questionId: number; isCorrect: boolean }[]>([]);

  const currentQuestion = QUESTIONS[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / QUESTIONS.length) * 100;

  const handleStart = () => {
    setCurrentStep('quiz');
    setCurrentQuestionIndex(0);
    setScore(0);
    setAnswers([]);
    setIsAnswered(false);
    setSelectedOption(null);
  };

  const handleOptionSelect = (index: number) => {
    if (isAnswered) return;
    setSelectedOption(index);
    setIsAnswered(true);
    
    const isCorrect = index === currentQuestion.correctIndex;
    if (isCorrect) {
      setScore(prev => prev + 1);
    }
    
    setAnswers(prev => [...prev, { questionId: currentQuestion.id, isCorrect }]);
  };

  const handleNext = () => {
    if (currentQuestionIndex < QUESTIONS.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      setCurrentStep('result');
    }
  };

  const getTutorMessage = () => {
    if (!isAnswered) return "Analyze the architecture, student.";
    return selectedOption === currentQuestion.correctIndex 
      ? "Excellent! You've grounded this concept perfectly." 
      : "Not quite. Let's reinforce this idea.";
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 md:p-8">
      <div className="w-full max-w-4xl">
        <AnimatePresence mode="wait">
          {currentStep === 'intro' && (
            <motion.div
              key="intro"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="widget-container p-8 md:p-12 flex flex-col items-center text-center space-y-8"
            >
              <div className="relative">
                <div className="w-24 h-24 rounded-full bg-emerald-500/20 flex items-center justify-center border border-emerald-500/30">
                  <Activity className="w-12 h-12 text-emerald-400" />
                </div>
                <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-white/10 border border-white/20 flex items-center justify-center">
                  <Microscope className="w-4 h-4 text-white/60" />
                </div>
              </div>

              <div className="space-y-4">
                <h1 className="text-4xl md:text-5xl font-serif italic tracking-tight">
                  MBD Mastery Lab
                </h1>
                <p className="text-white/60 max-w-lg mx-auto font-sans leading-relaxed">
                  Welcome to the Metabolic Bone Disease Mastery Lab. We will use a scaffolded approach 
                  to ensure you don't just memorize, but truly own the knowledge.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full max-w-2xl">
                {[
                  { icon: BookOpen, label: "30 Concepts", sub: "Micro-learning" },
                  { icon: Stethoscope, label: "Clinical Focus", sub: "Real-world cases" },
                  { icon: Award, label: "Mastery", sub: "Reinforced learning" }
                ].map((item, i) => (
                  <div key={i} className="glass-panel p-4 flex flex-col items-center space-y-2">
                    <item.icon className="w-5 h-5 text-emerald-400" />
                    <span className="status-label">{item.label}</span>
                    <span className="text-[10px] text-white/40">{item.sub}</span>
                  </div>
                ))}
              </div>

              <button
                onClick={handleStart}
                className="group relative px-8 py-4 bg-emerald-500 hover:bg-emerald-400 text-black font-bold rounded-full transition-all flex items-center space-x-2 overflow-hidden"
              >
                <span className="relative z-10">INITIALIZE LAB SESSION</span>
                <ChevronRight className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform" />
                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              </button>
            </motion.div>
          )}

          {currentStep === 'quiz' && (
            <motion.div
              key="quiz"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              className="widget-container flex flex-col md:flex-row h-full min-h-[600px]"
            >
              {/* Sidebar / Status */}
              <div className="w-full md:w-64 border-b md:border-b-0 md:border-r border-white/10 p-6 flex flex-col justify-between bg-black/20">
                <div className="space-y-8">
                  <div>
                    <span className="status-label block mb-2">Subject</span>
                    <h2 className="font-serif italic text-xl">Metabolic Bone</h2>
                  </div>
                  
                  <div>
                    <span className="status-label block mb-2">Progress</span>
                    <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden">
                      <motion.div 
                        className="h-full bg-emerald-500"
                        initial={{ width: 0 }}
                        animate={{ width: `${progress}%` }}
                      />
                    </div>
                    <div className="flex justify-between mt-2">
                      <span className="timer-display text-white/40">{currentQuestionIndex + 1} / {QUESTIONS.length}</span>
                      <span className="timer-display text-emerald-400">{Math.round(progress)}%</span>
                    </div>
                  </div>

                  <div>
                    <span className="status-label block mb-2">Current Category</span>
                    <div className="flex items-center space-x-2 text-white/60">
                      <div className="w-2 h-2 rounded-full bg-emerald-500" />
                      <span className="text-xs font-mono uppercase tracking-wider">{currentQuestion.category}</span>
                    </div>
                  </div>
                </div>

                <div className="pt-8 border-t border-white/10">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center">
                      <Stethoscope className="w-5 h-5 text-white/40" />
                    </div>
                    <div>
                      <span className="status-label block">Tutor Status</span>
                      <span className="text-[10px] text-emerald-400 flex items-center">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mr-1.5 animate-pulse" />
                        ACTIVE GUIDANCE
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Main Quiz Area */}
              <div className="flex-1 p-8 md:p-12 flex flex-col">
                <div className="flex-1 space-y-8">
                  <div className="space-y-4">
                    <span className="status-label text-emerald-500/60">Question {currentQuestionIndex + 1}</span>
                    <h3 className="text-2xl md:text-3xl font-medium leading-tight">
                      {currentQuestion.text}
                    </h3>
                  </div>

                  <div className="space-y-3">
                    {currentQuestion.options.map((option, index) => {
                      const isCorrect = index === currentQuestion.correctIndex;
                      const isSelected = selectedOption === index;
                      
                      let variant = "default";
                      if (isAnswered) {
                        if (isCorrect) variant = "correct";
                        else if (isSelected) variant = "wrong";
                        else variant = "dimmed";
                      }

                      return (
                        <button
                          key={index}
                          disabled={isAnswered}
                          onClick={() => handleOptionSelect(index)}
                          className={`
                            w-full text-left p-5 rounded-xl border transition-all flex items-center justify-between group
                            ${variant === 'default' ? 'bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/20' : ''}
                            ${variant === 'correct' ? 'bg-emerald-500/20 border-emerald-500 text-emerald-400' : ''}
                            ${variant === 'wrong' ? 'bg-red-500/20 border-red-500 text-red-400' : ''}
                            ${variant === 'dimmed' ? 'opacity-40 border-white/5' : ''}
                          `}
                        >
                          <span className="font-sans">{option}</span>
                          {variant === 'correct' && <CheckCircle2 className="w-5 h-5" />}
                          {variant === 'wrong' && <AlertCircle className="w-5 h-5" />}
                          {variant === 'default' && <div className="w-5 h-5 rounded-full border border-white/20 group-hover:border-white/40 transition-colors" />}
                        </button>
                      );
                    })}
                  </div>

                  <AnimatePresence>
                    {isAnswered && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="p-6 rounded-xl bg-white/5 border border-white/10 space-y-3"
                      >
                        <div className="flex items-center space-x-2">
                          <BookOpen className="w-4 h-4 text-emerald-400" />
                          <span className="status-label text-emerald-400">Tutor's Reinforcement</span>
                        </div>
                        <p className="text-sm text-white/70 leading-relaxed italic font-serif">
                          "{currentQuestion.explanation}"
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <div className="mt-8 pt-8 border-t border-white/10 flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 rounded-full bg-emerald-500/20 flex items-center justify-center">
                      <span className="text-xs font-bold text-emerald-400">AI</span>
                    </div>
                    <p className="text-xs text-white/40 italic font-sans max-w-[200px]">
                      {getTutorMessage()}
                    </p>
                  </div>

                  <button
                    disabled={!isAnswered}
                    onClick={handleNext}
                    className={`
                      px-6 py-3 rounded-full font-bold flex items-center space-x-2 transition-all
                      ${isAnswered 
                        ? 'bg-white text-black hover:bg-white/90' 
                        : 'bg-white/10 text-white/20 cursor-not-allowed'}
                    `}
                  >
                    <span>{currentQuestionIndex === QUESTIONS.length - 1 ? 'FINISH LAB' : 'NEXT CONCEPT'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {currentStep === 'result' && (
            <motion.div
              key="result"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="widget-container p-8 md:p-12 text-center space-y-8"
            >
              <div className="space-y-2">
                <span className="status-label text-emerald-500">Lab Report Finalized</span>
                <h2 className="text-4xl font-serif italic">Mastery Achieved</h2>
              </div>

              <div className="flex justify-center items-center space-x-12 py-8">
                <div className="text-center">
                  <div className="text-5xl font-mono text-white mb-2">{score}</div>
                  <div className="status-label">Correct</div>
                </div>
                <div className="w-px h-16 bg-white/10" />
                <div className="text-center">
                  <div className="text-5xl font-mono text-emerald-400 mb-2">
                    {Math.round((score / QUESTIONS.length) * 100)}%
                  </div>
                  <div className="status-label">Mastery Score</div>
                </div>
              </div>

              <div className="max-w-md mx-auto p-6 glass-panel space-y-4">
                <p className="text-white/60 text-sm leading-relaxed">
                  {score === QUESTIONS.length 
                    ? "Flawless understanding. You have mastered the architecture and metabolism of bone. You are ready for clinical practice."
                    : score > 25 
                    ? "Excellent performance. You have a very solid foundation in Metabolic Bone Diseases. Just a few minor refinements needed."
                    : "A good start. Bone remodeling takes time, and so does learning. Review the 'Demolition Boss' and 'Safety Inspector' pathways."}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <button
                  onClick={handleStart}
                  className="w-full sm:w-auto px-8 py-4 bg-white text-black font-bold rounded-full hover:bg-white/90 transition-all flex items-center justify-center space-x-2"
                >
                  <RotateCcw className="w-5 h-5" />
                  <span>RE-INITIALIZE LAB</span>
                </button>
                <button
                  onClick={() => setCurrentStep('intro')}
                  className="w-full sm:w-auto px-8 py-4 bg-white/10 text-white font-bold rounded-full hover:bg-white/20 transition-all"
                >
                  RETURN TO ACADEMY
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
