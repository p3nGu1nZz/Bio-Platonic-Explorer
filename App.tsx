import React, { useState } from 'react';
import { LESSON_DATA } from './constants';
import { Tab } from './types';
import LessonView from './components/LessonView';
import SocraticTutor from './components/SocraticTutor';
import ConceptMap from './components/ConceptMap';
import { BookOpen, MessageCircle, BarChart2, Dna, ArrowRight } from 'lucide-react';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>(Tab.LESSON);
  const [currentLessonIndex, setCurrentLessonIndex] = useState(0);

  const handleNextLesson = () => {
    if (currentLessonIndex < LESSON_DATA.length - 1) {
      setCurrentLessonIndex(prev => prev + 1);
      window.scrollTo(0, 0);
    } else {
        // Finished
        alert("You have completed the introductory module on Platonic Space in Biology!");
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans text-slate-900 bg-slate-50">
      {/* Navigation Bar */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
                <Dna className="text-white w-5 h-5" />
            </div>
            <span className="font-bold text-lg tracking-tight text-slate-800 hidden sm:block">Bio-Platonic<span className="text-indigo-600">Explorer</span></span>
          </div>

          <div className="flex gap-1 p-1 bg-slate-100 rounded-lg">
            <button 
                onClick={() => setActiveTab(Tab.LESSON)}
                className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all
                ${activeTab === Tab.LESSON ? 'bg-white text-indigo-700 shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}
            >
                <BookOpen className="w-4 h-4" />
                Lesson
            </button>
            <button 
                 onClick={() => setActiveTab(Tab.VISUALIZATION)}
                 className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all
                 ${activeTab === Tab.VISUALIZATION ? 'bg-white text-indigo-700 shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}
            >
                <BarChart2 className="w-4 h-4" />
                Visuals
            </button>
            <button 
                 onClick={() => setActiveTab(Tab.TUTOR)}
                 className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all
                 ${activeTab === Tab.TUTOR ? 'bg-white text-indigo-700 shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}
            >
                <MessageCircle className="w-4 h-4" />
                AI Tutor
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="flex-1 w-full max-w-6xl mx-auto px-4 py-8">
        
        {/* Progress Bar (Only for Lesson Tab) */}
        {activeTab === Tab.LESSON && (
            <div className="max-w-3xl mx-auto mb-8">
                <div className="flex justify-between text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                    <span>Progress</span>
                    <span>{Math.round(((currentLessonIndex + 1) / LESSON_DATA.length) * 100)}%</span>
                </div>
                <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                    <div 
                        className="h-full bg-indigo-600 transition-all duration-500 ease-out"
                        style={{ width: `${((currentLessonIndex + 1) / LESSON_DATA.length) * 100}%` }}
                    ></div>
                </div>
                <div className="flex justify-between mt-4 overflow-x-auto pb-2 scrollbar-hide">
                    {LESSON_DATA.map((lesson, idx) => (
                        <button 
                            key={lesson.id}
                            onClick={() => setCurrentLessonIndex(idx)}
                            className={`flex-shrink-0 text-xs px-3 py-1 rounded-full mr-2 transition-colors
                                ${idx === currentLessonIndex ? 'bg-indigo-100 text-indigo-700 font-bold' : 
                                  idx < currentLessonIndex ? 'text-green-600' : 'text-slate-400'}`}
                        >
                            {idx + 1}. {lesson.title.split(' ')[0]}...
                        </button>
                    ))}
                </div>
            </div>
        )}

        {activeTab === Tab.LESSON && (
            <div className="animate-fadeIn">
                <LessonView 
                    section={LESSON_DATA[currentLessonIndex]} 
                    onNext={handleNextLesson}
                    isLast={currentLessonIndex === LESSON_DATA.length - 1}
                />
            </div>
        )}

        {activeTab === Tab.VISUALIZATION && (
            <div className="max-w-4xl mx-auto animate-fadeIn">
                 <div className="text-center mb-10">
                    <h2 className="text-3xl font-bold text-slate-900 mb-4">Visualizing the Invisible</h2>
                    <p className="text-slate-600 text-lg max-w-2xl mx-auto">
                        How does the Platonic view differ from traditional biology? These charts explore the source of information and the nature of causality.
                    </p>
                </div>
                <ConceptMap />
                <div className="bg-amber-50 border border-amber-200 rounded-lg p-6 mt-8">
                    <h4 className="font-bold text-amber-800 mb-2">Why this matters</h4>
                    <p className="text-amber-900/80">
                        Understanding these visualizations helps explain why Dr. Levin believes we can create "morphoceuticals"—drugs that treat disease by rewriting the bioelectric *goal* of the tissue, rather than micromanaging individual protein pathways.
                    </p>
                </div>
            </div>
        )}

        {activeTab === Tab.TUTOR && (
            <div className="max-w-3xl mx-auto animate-fadeIn">
                <div className="mb-6">
                     <h2 className="text-2xl font-bold text-slate-900">Ask the Philosopher</h2>
                     <p className="text-slate-600">
                        Struggling with "Platonic Space" or "Bioelectric computation"? Ask the AI tutor. It is trained on the concepts of Levin and Resnik.
                     </p>
                </div>
                <SocraticTutor />
            </div>
        )}

      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-8 mt-auto">
        <div className="max-w-6xl mx-auto px-4 text-center text-slate-400 text-sm">
          <p>Based on the talk "Platonic Space in Biology" by David Resnik.</p>
          <p className="mt-2">Explore the intersection of Philosophy, Math, and Biology.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;