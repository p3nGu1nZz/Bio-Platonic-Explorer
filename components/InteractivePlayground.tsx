import React, { useRef, useEffect, useState } from 'react';
import { PlaygroundMode } from '../types';
import { Play, Pause, RefreshCw, MousePointer2 } from 'lucide-react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
  baseX?: number; // For form targeting
  baseY?: number;
}

interface InteractivePlaygroundProps {
  mode: PlaygroundMode;
}

const InteractivePlayground: React.FC<InteractivePlaygroundProps> = ({ mode }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const particlesRef = useRef<Particle[]>([]);
  const animationFrameRef = useRef<number>(0);
  const mouseRef = useRef<{ x: number; y: number; isDown: boolean }>({ x: 0, y: 0, isDown: false });

  // Init Particles
  const initParticles = (width: number, height: number) => {
    const particleCount = mode === 'NETWORK' ? 40 : mode === 'MATH' ? 100 : mode === 'REPAIR' ? 60 : 80;
    const newParticles: Particle[] = [];
    
    for (let i = 0; i < particleCount; i++) {
      let color = '#fbbf24'; // default amber
      if (mode === 'NETWORK') color = '#818cf8'; // indigo
      if (mode === 'AGGREGATION') color = '#14b8a6'; // teal
      if (mode === 'REPAIR') color = '#ec4899'; // pink/rose

      newParticles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 2,
        vy: (Math.random() - 0.5) * 2,
        radius: Math.random() * 3 + 2,
        color: color
      });
    }
    particlesRef.current = newParticles;
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    // Handle resizing
    const resizeObserver = new ResizeObserver(() => {
        if(containerRef.current && canvas){
            canvas.width = containerRef.current.clientWidth;
            canvas.height = containerRef.current.clientHeight;
            initParticles(canvas.width, canvas.height);
        }
    });
    
    if(containerRef.current) resizeObserver.observe(containerRef.current);

    return () => resizeObserver.disconnect();
  }, [mode]);


  const update = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const width = canvas.width;
    const height = canvas.height;

    ctx.clearRect(0, 0, width, height);

    // Mode Specific Logic
    
    // Draw Connections (Network Mode)
    if (mode === 'NETWORK') {
        ctx.strokeStyle = 'rgba(99, 102, 241, 0.2)';
        ctx.lineWidth = 1;
        for (let i = 0; i < particlesRef.current.length; i++) {
            for (let j = i + 1; j < particlesRef.current.length; j++) {
                const dx = particlesRef.current[i].x - particlesRef.current[j].x;
                const dy = particlesRef.current[i].y - particlesRef.current[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < 100) {
                    ctx.beginPath();
                    ctx.moveTo(particlesRef.current[i].x, particlesRef.current[i].y);
                    ctx.lineTo(particlesRef.current[j].x, particlesRef.current[j].y);
                    ctx.stroke();
                }
            }
        }
    }

    // Forms Logic (Define shape targets)
    let shapeTargets: {x: number, y: number}[] = [];
    if (mode === 'FORMS') {
        const cx = width / 2;
        const cy = height / 2;
        const size = 100;
        // Triangle
        shapeTargets = [
            { x: cx, y: cy - size },
            { x: cx + size, y: cy + size },
            { x: cx - size, y: cy + size }
        ];
    }

    // Repair Logic: Circle Target
    if (mode === 'REPAIR') {
        const cx = width / 2;
        const cy = height / 2;
        const radius = 120;
        // Draw the "Ghost" Target
        ctx.beginPath();
        ctx.arc(cx, cy, radius, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(236, 72, 153, 0.2)'; // Faint pink ring
        ctx.setLineDash([5, 5]);
        ctx.stroke();
        ctx.setLineDash([]);
        
        // Calculate targets for each particle distributed on circle
        for(let i=0; i<particlesRef.current.length; i++){
            const angle = (i / particlesRef.current.length) * Math.PI * 2;
            particlesRef.current[i].baseX = cx + Math.cos(angle) * radius;
            particlesRef.current[i].baseY = cy + Math.sin(angle) * radius;
        }
    }
    
    // Math Logic (Spiral)
    if (mode === 'MATH') {
        const cx = width / 2;
        const cy = height / 2;
        // Golden Angle
        const goldenAngle = Math.PI * (3 - Math.sqrt(5));
        for(let i=0; i<particlesRef.current.length; i++){
             const r = 15 * Math.sqrt(i);
             const theta = i * goldenAngle;
             particlesRef.current[i].baseX = cx + r * Math.cos(theta);
             particlesRef.current[i].baseY = cy + r * Math.sin(theta);
        }
    }


    particlesRef.current.forEach((p, index) => {
        // --- Physics ---
        
        // 1. Mouse Interaction (Repulsion)
        const dxMouse = p.x - mouseRef.current.x;
        const dyMouse = p.y - mouseRef.current.y;
        const distMouse = Math.sqrt(dxMouse * dxMouse + dyMouse * dyMouse);
        if (distMouse < 100) {
            const force = (100 - distMouse) / 100;
            const angle = Math.atan2(dyMouse, dxMouse);
            p.vx += Math.cos(angle) * force * 1; // Basic repulsion
            p.vy += Math.sin(angle) * force * 1;
        }

        // 2. Mode Specific Forces
        if (mode === 'AGGREGATION') {
            // Attraction to center (Cluster)
            const dx = (width / 2) - p.x;
            const dy = (height / 2) - p.y;
            p.vx += dx * 0.001;
            p.vy += dy * 0.001;
        } else if (mode === 'FORMS') {
             // Attraction to nearest vertex of shape
             // Use modulus to split particles among vertices
             const target = shapeTargets[index % shapeTargets.length];
             if(target) {
                 const dx = target.x - p.x;
                 const dy = target.y - p.y;
                 p.vx += dx * 0.02;
                 p.vy += dy * 0.02;
             }
        } else if (mode === 'MATH') {
             // Go to calculated spiral position
             if(p.baseX !== undefined && p.baseY !== undefined) {
                 const dx = p.baseX - p.x;
                 const dy = p.baseY - p.y;
                 p.vx += dx * 0.05; // Strong pull
                 p.vy += dy * 0.05;
             }
        } else if (mode === 'NETWORK') {
             // Slight random movement
             p.vx += (Math.random() - 0.5) * 0.2;
             p.vy += (Math.random() - 0.5) * 0.2;
        } else if (mode === 'REPAIR') {
             // Strong pull to target circle position (Homeostasis)
             if(p.baseX !== undefined && p.baseY !== undefined) {
                 const dx = p.baseX - p.x;
                 const dy = p.baseY - p.y;
                 // Spring force
                 p.vx += dx * 0.03;
                 p.vy += dy * 0.03;
             }
        }

        // 3. Friction
        p.vx *= 0.95;
        p.vy *= 0.95;

        // 4. Update Position
        if (isPlaying) {
            p.x += p.vx;
            p.y += p.vy;
        }

        // 5. Boundary Check (Bounce)
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        // --- Draw ---
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        
        if (mode === 'MATH' && p.baseX) {
             // Color based on distance from center for spiral effect
             const dist = Math.sqrt((p.x - width/2)**2 + (p.y - height/2)**2);
             ctx.fillStyle = `hsl(${dist}, 70%, 50%)`;
        } else {
             ctx.fillStyle = p.color;
        }
        
        ctx.fill();
    });

    animationFrameRef.current = requestAnimationFrame(update);
  };

  useEffect(() => {
    cancelAnimationFrame(animationFrameRef.current || 0);
    update();
    return () => cancelAnimationFrame(animationFrameRef.current || 0);
  }, [isPlaying, mode]);

  const getTitle = () => {
      switch(mode) {
          case 'AGGREGATION': return "Aggregation (Xenobots)";
          case 'FORMS': return "Platonic Forms (Attractors)";
          case 'NETWORK': return "Bioelectric Network";
          case 'MATH': return "Mathematical Order (Spiral)";
          case 'REPAIR': return "Morphostasis (Healing)";
          default: return "Playground";
      }
  };

  const getDescription = () => {
      switch(mode) {
          case 'AGGREGATION': return "Cells self-organizing into a cluster without central command.";
          case 'FORMS': return "Particles snapping to invisible 'ghost' shapes (Goals).";
          case 'NETWORK': return "Information sharing across a gap-junction network.";
          case 'MATH': return "Emergence of patterns defined by mathematical laws.";
          case 'REPAIR': return "Active restoration of a target pattern after disturbance.";
          default: return "";
      }
  };

  return (
    <div ref={containerRef} className="bg-slate-900 rounded-xl overflow-hidden shadow-xl border border-slate-700 flex flex-col h-full text-white">
      <div className="p-4 bg-slate-800 border-b border-slate-700 flex justify-between items-center">
        <div>
            <h3 className="font-bold text-indigo-400">{getTitle()}</h3>
            <p className="text-xs text-slate-400">{getDescription()}</p>
        </div>
        <div className="flex gap-2">
            <button onClick={() => initParticles(canvasRef.current?.width || 300, canvasRef.current?.height || 300)} className="p-2 hover:bg-slate-700 rounded-lg transition-colors" title="Reset">
                <RefreshCw className="w-4 h-4 text-slate-300" />
            </button>
            <button onClick={() => setIsPlaying(!isPlaying)} className="p-2 hover:bg-slate-700 rounded-lg transition-colors" title={isPlaying ? "Pause" : "Play"}>
                {isPlaying ? <Pause className="w-4 h-4 text-slate-300" /> : <Play className="w-4 h-4 text-green-400" />}
            </button>
        </div>
      </div>
      
      <div className="flex-1 relative bg-gradient-to-br from-slate-900 to-slate-800 cursor-crosshair">
         <canvas 
            ref={canvasRef} 
            className="absolute inset-0 w-full h-full"
            onMouseMove={(e) => {
                const rect = canvasRef.current?.getBoundingClientRect();
                if(rect) {
                    mouseRef.current = { x: e.clientX - rect.left, y: e.clientY - rect.top, isDown: true };
                }
            }}
            onMouseLeave={() => {
                mouseRef.current = { x: -1000, y: -1000, isDown: false };
            }}
         />
         <div className="absolute bottom-4 left-4 bg-black/50 backdrop-blur px-3 py-1 rounded-full text-xs text-slate-300 flex items-center gap-2 pointer-events-none select-none">
            <MousePointer2 className="w-3 h-3" />
            <span>Move mouse to disrupt</span>
         </div>
      </div>
    </div>
  );
};

export default InteractivePlayground;