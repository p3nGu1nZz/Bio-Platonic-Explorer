import React, { useState, useEffect } from 'react';
import { LessonSection, QuizQuestion } from '../types';
import InteractivePlayground from './InteractivePlayground';
import { CheckCircle, XCircle, ChevronRight, BookOpen, ImageIcon, Lock, Unlock } from 'lucide-react';

interface LessonViewProps {
  section: LessonSection;
  onNext: () => void;
  isLast: boolean;
}

const ImageContext: React.FC<{ prompt?: string }> = ({ prompt }) => {
    if (!prompt) return null;
    return (
        <div className="mb-8 p-4 bg-indigo-50 border border-indigo-100 rounded-xl flex gap-4 items-start">
            <div className="bg-indigo-200 p-2 rounded-lg flex-shrink-0">
                <ImageIcon className="w-5 h-5 text-indigo-700" />
            </div>
            <div>
                <h4 className="text-xs font-bold text-indigo-600 uppercase tracking-wider mb-1">Visual Context</h4>
                <p className="text-sm text-indigo-900 italic opacity-80 leading-relaxed">
                    "{prompt}"
                </p>
            </div>
        </div>
    );
};

const LessonView: React.FC<LessonViewProps> = ({ section, onNext, isLast }) => {
  const [quizState, setQuizState] = useState<'unanswered' | 'correct' | 'incorrect'>('unanswered');
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  // Reset state when section changes
  useEffect(() => {
    setQuizState('unanswered');
    setSelectedOption(null);
  }, [section.id]);

  const handleQuizSubmit = (index: number) => {
    if (!section.quiz) return;
    setSelectedOption(index);
    if (index === section.quiz.correctIndex) {
      setQuizState('correct');
    } else {
      setQuizState('incorrect');
    }
  };

  const renderContent = (text: string) => {
    // Simple markdown-like parser for bolding and headers
    return text.split('\n').map((line, i) => {
        if (line.trim().startsWith('###')) {
            return <h3 key={i} className="text-xl font-bold text-teal-800 mt-6 mb-3">{line.replace('###', '')}</h3>;
        }
        if (line.trim().startsWith('**') && line.trim().endsWith('**')) { // simplified standalone bold
            return <strong key={i} className="block text-slate-800 font-bold mt-4 mb-2">{line.replace(/\*\*/g, '')}</strong>;
        }
        if (line.trim().startsWith('* ')) {
            return <li key={i} className="ml-6 list-disc text-slate-700 mb-1 pl-1 marker:text-teal-500">{line.replace('* ', '')}</li>;
        }
        if (line.trim().match(/^\d\./)) {
             return <div key={i} className="ml-4 flex gap-2 mb-2 text-slate-700"><span className="font-bold text-teal-700">{line.split('.')[0]}.</span><span>{line.substring(line.indexOf('.') + 1)}</span></div>
        }
        if (line.trim().startsWith('>')) {
             return <blockquote key={i} className="border-l-4 border-indigo-300 pl-4 italic text-slate-600 my-4 bg-slate-50 py-2 rounded-r-lg">{line.replace('>', '')}</blockquote>
        }
        return <p key={i} className="text-slate-700 leading-relaxed mb-4">{line}</p>;
    });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pb-20 items-start">
      
      {/* Left Column: Lesson Content */}
      <div className="flex flex-col gap-6">
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8 transition-all">
            <div className="flex items-center gap-3 mb-6 border-b border-slate-100 pb-4">
                <div className="p-2 bg-teal-100 rounded-lg">
                    <BookOpen className="w-6 h-6 text-teal-700" />
                </div>
                <h2 className="text-2xl font-bold text-slate-900">{section.title}</h2>
            </div>

            {/* Visual Context Placeholder */}
            <ImageContext prompt={section.imagePrompt} />
            
            {/* Intro Content */}
            <div className="prose prose-slate max-w-none mb-8">
              {renderContent(section.introContent)}
            </div>

            {/* INTERACTIVE QUIZ SECTION */}
            {section.quiz && (
                <div className={`rounded-xl border-2 p-6 mb-8 transition-all duration-300 ${quizState === 'correct' ? 'border-green-100 bg-green-50/30' : 'border-indigo-100 bg-indigo-50/30'}`}>
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-lg font-bold text-slate-900">Checkpoint</h3>
                        {quizState === 'correct' ? <Unlock className="w-5 h-5 text-green-500" /> : <Lock className="w-5 h-5 text-indigo-300" />}
                    </div>
                    <p className="text-slate-800 font-medium mb-4">{section.quiz.question}</p>
                    
                    <div className="space-y-2">
                        {section.quiz.options.map((option, idx) => (
                        <button
                            key={idx}
                            onClick={() => handleQuizSubmit(idx)}
                            disabled={quizState === 'correct'}
                            className={`w-full text-left p-3 rounded-lg border text-sm transition-all duration-200 flex items-center justify-between group
                            ${quizState === 'unanswered' 
                                ? 'bg-white border-slate-200 hover:border-indigo-300 hover:shadow-sm' 
                                : idx === section.quiz?.correctIndex 
                                ? 'border-green-500 bg-green-100 text-green-900 font-medium' 
                                : selectedOption === idx 
                                    ? 'border-red-300 bg-red-100 text-red-900' 
                                    : 'bg-white border-slate-100 opacity-50'
                            }`}
                        >
                            <span>{option}</span>
                            {quizState !== 'unanswered' && idx === section.quiz?.correctIndex && <CheckCircle className="w-4 h-4 text-green-600" />}
                            {quizState === 'incorrect' && selectedOption === idx && <XCircle className="w-4 h-4 text-red-500" />}
                        </button>
                        ))}
                    </div>

                    {quizState === 'correct' && (
                        <div className="mt-4 p-3 bg-green-100 rounded-lg text-sm text-green-800 border border-green-200 animate-fadeIn">
                             <strong>Correct!</strong> {section.quiz.explanation}
                        </div>
                    )}
                    {quizState === 'incorrect' && (
                         <div className="mt-4 p-3 bg-red-100 rounded-lg text-sm text-red-800 border border-red-200 animate-fadeIn">
                             Incorrect. Try again.
                        </div>
                    )}
                </div>
            )}

            {/* Outro Content (Unlocked by Quiz) */}
            {quizState === 'correct' && (
                <div className="animate-fadeIn border-t border-slate-100 pt-6">
                     <div className="prose prose-slate max-w-none">
                        {renderContent(section.outroContent)}
                    </div>
                </div>
            )}
            
            {/* Key Concepts Footer */}
            {quizState === 'correct' && (
                 <div className="mt-8 bg-slate-50 p-4 rounded-lg border border-slate-200 animate-fadeIn">
                    <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Key Concepts Unlocked</h4>
                    <div className="flex flex-wrap gap-2">
                        {section.keyConcepts.map((concept) => (
                        <span key={concept} className="px-3 py-1 bg-white border border-slate-200 rounded-full text-xs font-medium text-teal-700 shadow-sm">
                            {concept}
                        </span>
                        ))}
                    </div>
                </div>
            )}
          </div>

           <div className="mt-4 flex justify-end">
            <button
                onClick={onNext}
                disabled={quizState !== 'correct' && !isLast} 
                className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all
                    ${quizState === 'correct' || !section.quiz 
                    ? 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-md hover:shadow-lg translate-y-0 hover:-translate-y-0.5' 
                    : 'bg-slate-200 text-slate-400 cursor-not-allowed'}`}
            >
                {isLast ? 'Finish Lesson' : 'Next Section'}
                <ChevronRight className="w-5 h-5" />
            </button>
          </div>

      </div>

      {/* Right Column: Interactive Playground */}
      <div className="hidden lg:block lg:sticky lg:top-24 h-[600px] w-full">
         <InteractivePlayground mode={section.playgroundMode} />
      </div>

       {/* Mobile Playground Fallback (Visible below text on small screens) */}
       <div className="lg:hidden h-[400px] w-full mt-8">
         <InteractivePlayground mode={section.playgroundMode} />
       </div>

    </div>
  );
};

export default LessonView;