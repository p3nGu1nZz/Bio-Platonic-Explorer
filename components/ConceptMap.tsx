import React from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Legend } from 'recharts';

const ConceptMap: React.FC = () => {
    // Data for Visualizing "Ingression" components
    const sourceData = [
        { name: 'Genetics (Material)', value: 25, color: '#94a3b8' }, // Slate 400
        { name: 'Biophysics (Efficient)', value: 25, color: '#64748b' }, // Slate 500
        { name: 'Platonic Goal (Final)', value: 50, color: '#4f46e5' }, // Indigo 600
    ];

    // Data for Causality Types
    const processData = [
        {
            name: 'Standard View',
            "Material/Efficient": 100,
            "Formal/Final (Ingression)": 0
        },
        {
            name: 'Levin/Resnik View',
            "Material/Efficient": 50,
            "Formal/Final (Ingression)": 50
        }
    ];

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                <h3 className="text-lg font-bold text-slate-800 mb-2">The Components of Ingression</h3>
                <p className="text-sm text-slate-500 mb-6">What builds an organism? It's a mix of physical materials and "ingressing" goals.</p>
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
                <h3 className="text-lg font-bold text-slate-800 mb-2">Restoring the Four Causes</h3>
                <p className="text-sm text-slate-500 mb-6">Comparing the scope of causality in standard biology vs. the Platonic Space hypothesis.</p>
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
                            <Bar dataKey="Material/Efficient" fill="#94a3b8" radius={[4, 4, 0, 0]} />
                            <Bar dataKey="Formal/Final (Ingression)" fill="#4f46e5" radius={[4, 4, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>
            
             <div className="md:col-span-2 bg-gradient-to-r from-teal-900 to-indigo-900 p-8 rounded-xl text-white shadow-lg">
                <h3 className="text-xl font-bold mb-4">The Body as a Pointer</h3>
                <div className="flex flex-col md:flex-row gap-8 items-center">
                    <div className="flex-1 space-y-4">
                        <p className="leading-relaxed opacity-90">
                            Dr. Levin argues that physical bodies don't <em>create</em> minds. 
                        </p>
                        <blockquote className="border-l-4 border-indigo-400 pl-4 italic opacity-80 my-4">
                            "Minds are the patterns, with their ingressions into the physical world enabled by the **pointers** of natural or synthetic bodies."
                        </blockquote>
                        <p className="text-sm opacity-80">
                            Think of the body as a radio antenna. It doesn't generate the radio waves; it acts as an interface to tune into a specific station (pattern) that already exists in the air (Platonic Space).
                        </p>
                    </div>
                    <div className="flex-1 flex justify-center">
                         {/* Visualization of Ingression */}
                         <div className="relative w-64 h-48 bg-white/10 rounded-lg overflow-hidden border border-white/20 p-4 flex flex-col items-center justify-between">
                            {/* Platonic Form */}
                            <div className="text-yellow-300 font-bold text-xs tracking-widest uppercase mb-1">Platonic Space</div>
                            <div className="w-12 h-12 border-2 border-yellow-300 rounded-full flex items-center justify-center shadow-[0_0_15px_rgba(253,224,71,0.5)]">
                                <div className="w-8 h-8 border border-yellow-300 rounded-full"></div>
                            </div>
                            
                            {/* Ingression Arrow */}
                            <div className="h-12 w-0.5 bg-gradient-to-b from-yellow-300 to-teal-400 relative">
                                <div className="absolute top-1/2 left-2 text-[10px] text-white/60 -translate-y-1/2">Ingression</div>
                            </div>

                            {/* Physical Body */}
                            <div className="w-16 h-8 bg-teal-500/50 rounded-lg backdrop-blur flex items-center justify-center border border-teal-400/50">
                                <span className="text-[10px] text-teal-100">Body/Pointer</span>
                            </div>
                            <div className="text-teal-300 font-bold text-xs tracking-widest uppercase mt-1">Physical World</div>
                         </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ConceptMap;