import React from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Legend } from 'recharts';

const ConceptMap: React.FC = () => {
    // Data for Visualizing "Information Source"
    const sourceData = [
        { name: 'Genome (Hardcoded)', value: 30, color: '#94a3b8' }, // Slate 400
        { name: 'Environment (Physics)', value: 20, color: '#64748b' }, // Slate 500
        { name: 'Platonic Space (Math)', value: 50, color: '#4f46e5' }, // Indigo 600
    ];

    // Data for Emergence vs Teleology
    const processData = [
        {
            name: 'Darwinian Evolution',
            Explanation: 20,
            "Historical Accident": 80,
            "Goal Directed": 10
        },
        {
            name: 'Levin/Resnik View',
            Explanation: 90,
            "Historical Accident": 30,
            "Goal Directed": 90
        }
    ];

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                <h3 className="text-lg font-bold text-slate-800 mb-2">Sources of Morphological Form</h3>
                <p className="text-sm text-slate-500 mb-6">Where do Xenobots get their shape? The Platonic view argues that the genome is insufficient.</p>
                <div className="h-64 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            <Pie
                                data={sourceData}
                                cx="50%"
                                cy="50%"
                                innerRadius={60}
                                outerRadius={80}
                                paddingAngle={5}
                                dataKey="value"
                            >
                                {sourceData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={entry.color} />
                                ))}
                            </Pie>
                            <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                            <Legend verticalAlign="bottom" height={36}/>
                        </PieChart>
                    </ResponsiveContainer>
                </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                <h3 className="text-lg font-bold text-slate-800 mb-2">Accident vs. Design</h3>
                <p className="text-sm text-slate-500 mb-6">Comparing the weight given to chance vs. goal-directedness (Teleology) in different theories.</p>
                <div className="h-64 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart
                            data={processData}
                            margin={{
                                top: 5,
                                right: 30,
                                left: 20,
                                bottom: 5,
                            }}
                        >
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} dy={10} />
                            <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                            <Tooltip cursor={{fill: '#f1f5f9'}} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                            <Legend />
                            <Bar dataKey="Historical Accident" fill="#94a3b8" radius={[4, 4, 0, 0]} />
                            <Bar dataKey="Goal Directed" fill="#4f46e5" radius={[4, 4, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>
            
             <div className="md:col-span-2 bg-gradient-to-r from-teal-900 to-indigo-900 p-8 rounded-xl text-white shadow-lg">
                <h3 className="text-xl font-bold mb-4">The Landscape Analogy</h3>
                <div className="flex flex-col md:flex-row gap-8 items-center">
                    <div className="flex-1 space-y-4">
                        <p className="leading-relaxed opacity-90">
                            Imagine a ball rolling down a hill. 
                        </p>
                        <ul className="space-y-2 text-sm opacity-80">
                            <li className="flex items-start gap-2">
                                <span className="font-bold text-teal-300">Waddington's Landscape:</span>
                                The ball (cell) rolls into valleys (fates) defined by genes/physics. It's passive.
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="font-bold text-indigo-300">Levin's Platonic Space:</span>
                                The ball has an engine and a map. It actively traverses the landscape towards a specific coordinate (form) defined by math.
                            </li>
                        </ul>
                    </div>
                    <div className="flex-1 flex justify-center">
                         {/* Simple CSS Art for the analogy */}
                         <div className="relative w-64 h-32 bg-white/10 rounded-lg overflow-hidden border border-white/20">
                            <div className="absolute bottom-0 left-0 w-full h-16 bg-white/5 skew-y-6 origin-bottom-left"></div>
                            <div className="absolute bottom-0 right-0 w-full h-24 bg-white/5 -skew-y-6 origin-bottom-right"></div>
                             {/* The Ball */}
                            <div className="absolute top-10 left-1/2 -translate-x-1/2 w-6 h-6 bg-yellow-400 rounded-full shadow-[0_0_15px_rgba(250,204,21,0.6)] animate-bounce"></div>
                            {/* The Grid/Math */}
                            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.1)_1px,transparent_1px)] bg-[size:20px_20px]"></div>
                         </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ConceptMap;