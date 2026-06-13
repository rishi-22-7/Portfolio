import React, { useState, useEffect, useRef } from 'react';
import { Terminal, Cpu, Globe, Link2, Award, ExternalLink, Code, Layers, MessageSquare, RefreshCw, Radio, Phone, Mail, MapPin, FileText } from 'lucide-react';

export function GithubIcon({ size = 24, ...props }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

export function NeuralGridBackground() {
  const canvasRef = useRef(null);
  const mouseRef = useRef({ x: null, y: null });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const handleMouseMove = (e) => {
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;
    };

    const handleMouseLeave = () => {
      mouseRef.current.x = null;
      mouseRef.current.y = null;
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);

    // Starfield nodes properties (increased by another 20% to 96 nodes)
    const nodeCount = 96;
    const nodes = [];
    const starColors = [
      'rgba(6, 182, 212, ',   // Cyber-cyan (50% frequency)
      'rgba(6, 182, 212, ',
      'rgba(255, 255, 255, ', // White (30% frequency)
      'rgba(255, 255, 255, ',
      'rgba(147, 197, 253, ', // Blue-white
      'rgba(251, 191, 36, '   // Solar yellow
    ];

    for (let i = 0; i < nodeCount; i++) {
      nodes.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.165, // speed increased by 10%
        vy: (Math.random() - 0.5) * 0.165,
        radius: Math.random() * 1.65 + 0.55, // varying star sizes (increased by 10%)
        baseOpacity: Math.random() * (0.35 - 0.12) + 0.12,
        twinkleSpeed: Math.random() * 0.018 + 0.005,
        twinklePhase: Math.random() * Math.PI * 2,
        colorTemplate: starColors[Math.floor(Math.random() * starColors.length)]
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = '#020205'; // obsidian base
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw extremely soft, faint space nebula layers in the background
      const nebulaCyan = ctx.createRadialGradient(canvas.width * 0.85, canvas.height * 0.15, 0, canvas.width * 0.85, canvas.height * 0.15, 450);
      nebulaCyan.addColorStop(0, 'rgba(6, 182, 212, 0.035)');
      nebulaCyan.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = nebulaCyan;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const nebulaPurple = ctx.createRadialGradient(canvas.width * 0.15, canvas.height * 0.85, 0, canvas.width * 0.15, canvas.height * 0.85, 550);
      nebulaPurple.addColorStop(0, 'rgba(168, 85, 247, 0.015)');
      nebulaPurple.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = nebulaPurple;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw and move space nodes (twinkling stars)
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        
        // Twinkle update
        n.twinklePhase += n.twinkleSpeed;
        const starAlpha = n.baseOpacity + Math.sin(n.twinklePhase) * 0.07;
        
        ctx.fillStyle = `${n.colorTemplate}${Math.max(0.1, Math.min(0.5, starAlpha))})`;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 2);
        ctx.fill();

        n.x += n.vx;
        n.y += n.vy;

        // Wrap around borders
        if (n.x < 0) n.x = canvas.width;
        if (n.x > canvas.width) n.x = 0;
        if (n.y < 0) n.y = canvas.height;
        if (n.y > canvas.height) n.y = 0;
      }

      // Draw faint connections between close nodes
      const maxDistance = 110;
      ctx.lineWidth = 0.5;
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const n1 = nodes[i];
          const n2 = nodes[j];
          const dx = n1.x - n2.x;
          const dy = n1.y - n2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < maxDistance) {
            const alpha = (1 - dist / maxDistance) * 0.12;
            ctx.strokeStyle = `rgba(6, 182, 212, ${alpha})`;
            ctx.beginPath();
            ctx.moveTo(n1.x, n1.y);
            ctx.lineTo(n2.x, n2.y);
            ctx.stroke();
          }
        }
      }

      // Draw mouse node connections
      const m = mouseRef.current;
      if (m.x !== null && m.y !== null) {
        ctx.fillStyle = 'rgba(6, 182, 212, 0.4)';
        ctx.beginPath();
        ctx.arc(m.x, m.y, 2.5, 0, Math.PI * 2);
        ctx.fill();

        for (let i = 0; i < nodes.length; i++) {
          const n = nodes[i];
          const dx = n.x - m.x;
          const dy = n.y - m.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 180) {
            const alpha = (1 - dist / 180) * 0.15;
            ctx.strokeStyle = `rgba(6, 182, 212, ${alpha})`;
            ctx.beginPath();
            ctx.moveTo(m.x, m.y);
            ctx.lineTo(n.x, n.y);
            ctx.stroke();
          }
        }
      }

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas 
      ref={canvasRef} 
      className="fixed inset-0 w-screen h-screen pointer-events-none z-0 bg-[#020205]" 
    />
  );
}

export default function App() {
  const [text, setText] = useState('');
  const fullText = "System.init(): Majeti NagaSai Rishi_";
  
  // Terminal commands state
  const [terminalInput, setTerminalInput] = useState('');
  const [terminalHistory, setTerminalHistory] = useState([
    { type: 'system', text: 'MAJETI_OS [Version 2.0.42]' },
    { type: 'system', text: '(c) 2026 Majeti Corporation. All rights reserved.' },
    { type: 'output', text: 'Initializing secure connection to cognitive core...' },
    { type: 'output', text: 'Connection established. Welcome guest@rishi.dev' },
    { type: 'output', text: 'Type "help" to display available directive subroutines.' }
  ]);
  const terminalContainerRef = useRef(null);

  // CPU and RAM diagnostics state
  const [cpuUsage, setCpuUsage] = useState(24);
  const [ramUsage, setRamUsage] = useState(62);
  const [activeThreads, setActiveThreads] = useState(14);
  const [networkPing, setNetworkPing] = useState(42);

  // Active section for highlighting nav
  const [activeSection, setActiveSection] = useState('about');

  useEffect(() => {
    let index = 0;
    const timer = setInterval(() => {
      setText(fullText.substring(0, index));
      index++;
      if (index > fullText.length) clearInterval(timer);
    }, 100);
    return () => clearInterval(timer);
  }, []);

  // Diagnostics ticks simulation
  useEffect(() => {
    const interval = setInterval(() => {
      setCpuUsage(Math.floor(Math.random() * (45 - 12) + 12));
      setRamUsage(prev => {
        const delta = Math.floor(Math.random() * 3) - 1;
        const newUsage = prev + delta;
        return Math.max(55, Math.min(75, newUsage));
      });
      setActiveThreads(Math.floor(Math.random() * (18 - 12) + 12));
      setNetworkPing(Math.floor(Math.random() * (55 - 35) + 35));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  // Auto scroll terminal (only within the container to prevent screen jumping)
  useEffect(() => {
    if (terminalContainerRef.current) {
      terminalContainerRef.current.scrollTop = terminalContainerRef.current.scrollHeight;
    }
  }, [terminalHistory]);

  // Section observer for scrollspy
  useEffect(() => {
    const sections = ['about', 'experience', 'projects', 'certifications', 'contact'];
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200;
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleCommand = (e) => {
    e.preventDefault();
    const cmd = terminalInput.trim().toLowerCase();
    if (!cmd) return;

    let response = [];
    switch (cmd) {
      case 'help':
        response = [
          { type: 'output', text: 'Available commands:' },
          { type: 'output', text: '  about          - Display core identity specifications' },
          { type: 'output', text: '  skills         - List key intelligence tech-stack nodes' },
          { type: 'output', text: '  projects       - Display deployment metrics of project modules' },
          { type: 'output', text: '  exp            - Reveal cognitive professional timeline' },
          { type: 'output', text: '  clear          - Flush console logs buffer' },
          { type: 'output', text: '  system         - Read server diagnostic registers' }
        ];
        break;
      case 'about':
        response = [
          { type: 'output', text: 'IDENTITY: Majeti NagaSai Rishi' },
          { type: 'output', text: 'ROLE: Full-Stack Engineer & Python Developer' },
          { type: 'output', text: 'ACADEMICS: SRM University AP (9.79/10.00 CGPA)' },
          { type: 'output', text: 'SPECIALTIES: Scalable MERN Apps, custom REST APIs, and Google Cloud Python integration.' }
        ];
        break;
      case 'skills':
        response = [
          { type: 'output', text: 'Active Tech-Stack Matrix:' },
          { type: 'output', text: '  [Frontend] : React.js, HTML5, CSS3, Javascript (ES6+)' },
          { type: 'output', text: '  [Backend]  : Node.js, Express.js, REST APIs, JWT, Flask' },
          { type: 'output', text: '  [Languages]: Python, C++, SQL, Javascript' },
          { type: 'output', text: '  [Database] : MongoDB Atlas, Mongoose, MySQL' }
        ];
        break;
      case 'projects':
        response = [
          { type: 'output', text: 'Active Projects Hub:' },
          { type: 'output', text: '  1. CareSync Medication Hub - Twilio & REST API notification layer' },
          { type: 'output', text: '  2. Trip Planner Ecosystem - Secure JWT & MongoDB state flow' },
          { type: 'output', text: '  3. Shrinkr Link Utility - High-performance custom Base62 URL shortener' },
          { type: 'output', text: '  4. Pulse Architecture - Flask & SQL normalized tracking application' }
        ];
        break;
      case 'exp':
        response = [
          { type: 'output', text: 'EXPERIENCE MATRIX:' },
          { type: 'output', text: '  - Google Cloud Generative AI Intern at APSCHE SMARTBRIDGE' },
          { type: 'output', text: '    Period: May 2026 - Present' },
          { type: 'output', text: '    Core: Working with GCP, Python, and foundational LLM integrations.' }
        ];
        break;
      case 'system':
        response = [
          { type: 'output', text: 'DIAGNOSTICS METER:' },
          { type: 'output', text: `  CPU Core Load : ${cpuUsage}%` },
          { type: 'output', text: `  RAM Allocation: ${ramUsage}% [Allocated: 9.92 GB / 16 GB]` },
          { type: 'output', text: `  Thread Count  : ${activeThreads} active worker daemon pools` },
          { type: 'output', text: `  Latency Ping  : ${networkPing}ms [Signal state: OPTIMAL]` }
        ];
        break;
      case 'clear':
        setTerminalHistory([]);
        setTerminalInput('');
        return;
      default:
        response = [
          { type: 'error', text: `Subroutine "${cmd}" unrecognized. Type "help" to map directives.` }
        ];
    }

    setTerminalHistory(prev => [
      ...prev,
      { type: 'input', text: `guest@rishi.dev:~$ ${terminalInput}` },
      ...response
    ]);
    setTerminalInput('');
  };

  return (
    <div className="min-h-screen bg-[#020205] text-slate-100 font-mono selection:bg-cyan-500 selection:text-black relative overflow-x-hidden">
      
      {/* BACKGROUND EFFECTS: Interactive Neural Constellation Grid & clean subtle dark-grey grid lines */}
      <NeuralGridBackground />
      <div className="fixed inset-0 bg-[linear-gradient(to_right,#111827_1px,transparent_1px),linear-gradient(to_bottom,#111827_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-25 pointer-events-none z-1" />

      {/* HEADER / NAVIGATION BAR */}
      <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-md px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-cyan-400 animate-pulse shadow-[0_0_8px_rgba(34,211,238,0.7)]" />
          <span className="font-bold text-sm tracking-widest text-cyan-400 hover:text-cyan-300 transition-colors">RISHI//SYS.CORE</span>
        </div>
        <nav className="hidden md:flex gap-8 text-xs tracking-wider text-slate-400">
          <a href="#about" className={`hover:text-cyan-400 transition-colors ${activeSection === 'about' ? 'text-cyan-400 font-bold border-b border-cyan-400/30 pb-1' : ''}`}>// IDENTITY</a>
          <a href="#experience" className={`hover:text-cyan-400 transition-colors ${activeSection === 'experience' ? 'text-cyan-400 font-bold border-b border-cyan-400/30 pb-1' : ''}`}>// COGNITIVE_EXP</a>
          <a href="#projects" className={`hover:text-cyan-400 transition-colors ${activeSection === 'projects' ? 'text-cyan-400 font-bold border-b border-cyan-400/30 pb-1' : ''}`}>// DEPLOYED_PROJECTS</a>
          <a href="#certifications" className={`hover:text-cyan-400 transition-colors ${activeSection === 'certifications' ? 'text-cyan-400 font-bold border-b border-cyan-400/30 pb-1' : ''}`}>// VALIDATIONS</a>
          <a href="#contact" className={`hover:text-cyan-400 transition-colors ${activeSection === 'contact' ? 'text-cyan-400 font-bold border-b border-cyan-400/30 pb-1' : ''}`}>// CONTACT</a>
        </nav>
        <div className="flex items-center gap-4">
          <a href="https://github.com/rishi-22-7" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-cyan-400 transition-colors" aria-label="GitHub profile link">
            <GithubIcon size={18} />
          </a>
          <a href="https://www.linkedin.com/in/rishi-majeti-a3042733b/" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-cyan-400 transition-colors" aria-label="LinkedIn profile link">
            <Layers size={18} />
          </a>
          <a 
            href="https://drive.google.com/file/d/1ZxnlAGMp5PR72zHkZYcqg8Cw_B6q2Puz/view?usp=sharing" 
            target="_blank" 
            rel="noreferrer"
            className="text-[10px] border border-cyan-400/40 hover:border-cyan-400 hover:bg-cyan-500/10 px-2 py-1 rounded text-cyan-400 flex items-center gap-1 transition-all"
          >
            <FileText size={10} /> RESUME
          </a>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-12 relative z-10 space-y-24">
        
        {/* HERO SECTION / CYBER TERMINAL */}
        <section id="about" className="pt-8">
          <div className="grid lg:grid-cols-3 gap-8 items-start">
            
            {/* Main Terminal Column */}
            <div className="lg:col-span-2 border border-slate-800 bg-slate-900/40 p-6 rounded-xl backdrop-blur-sm relative group hover:border-cyan-500/50 transition-all duration-500 shadow-xl shadow-black/40">
              <div className="absolute top-0 right-6 -translate-y-1/2 bg-slate-950 border border-slate-800 px-3 py-1 rounded-full text-[10px] text-slate-500 uppercase tracking-widest">
                Core Status: Active
              </div>
              
              <div className="flex items-center justify-between mb-4 border-b border-slate-800 pb-3 text-xs text-slate-500">
                <div className="flex items-center gap-2">
                  <Terminal size={14} className="text-cyan-400" />
                  <span>bash - guest@rishi.dev</span>
                </div>
                <div className="flex gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-slate-800" />
                  <span className="w-2.5 h-2.5 rounded-full bg-slate-800" />
                  <span className="w-2.5 h-2.5 rounded-full bg-slate-850" />
                </div>
              </div>

              <h1 className="text-xs md:text-sm font-bold text-cyan-400 min-h-[20px] mb-2 font-mono">
                {text}
              </h1>
              
              <h2 className="text-4xl md:text-6xl font-black tracking-tight text-white font-sans mt-2">
                Majeti NagaSai Rishi
              </h2>
              <p className="text-xl text-cyan-400 font-medium mt-2 tracking-wide font-sans">
                Full-Stack Engineer & Python Developer
              </p>
              
              <p className="mt-6 text-slate-400 max-w-2xl text-sm leading-relaxed font-sans">
                Computer Science undergraduate student pulling a <span className="text-cyan-400 font-mono">9.79 CGPA</span>. Specialized in deploying highly scalable MERN stack apps, custom REST API backend logic, and integrating modern Google Cloud Python environments.
              </p>

              <div className="mt-8 flex flex-wrap gap-3 items-center">
                <span className="px-3 py-1 bg-slate-950 border border-slate-800 rounded text-xs text-slate-300 flex items-center gap-1.5 hover:border-cyan-400 transition-colors"><Cpu size={12} className="text-cyan-400"/> React.js</span>
                <span className="px-3 py-1 bg-slate-950 border border-slate-800 rounded text-xs text-slate-300 flex items-center gap-1.5 hover:border-cyan-400 transition-colors"><Cpu size={12} className="text-cyan-400"/> Node.js</span>
                <span className="px-3 py-1 bg-slate-950 border border-slate-800 rounded text-xs text-slate-300 flex items-center gap-1.5 hover:border-cyan-400 transition-colors"><Cpu size={12} className="text-cyan-400"/> REST APIs</span>
                <span className="px-3 py-1 bg-slate-950 border border-slate-800 rounded text-xs text-slate-300 flex items-center gap-1.5 hover:border-cyan-400 transition-colors"><Cpu size={12} className="text-cyan-400"/> Python</span>
                <span className="px-3 py-1 bg-slate-950 border border-slate-800 rounded text-xs text-slate-300 flex items-center gap-1.5 hover:border-cyan-400 transition-colors"><Cpu size={12} className="text-cyan-400"/> MongoDB</span>
                
                <a 
                  href="https://drive.google.com/file/d/1ZxnlAGMp5PR72zHkZYcqg8Cw_B6q2Puz/view?usp=sharing"
                  target="_blank" 
                  rel="noreferrer"
                  className="ml-auto px-4 py-1.5 bg-cyan-500/10 border border-cyan-400/50 hover:bg-cyan-500/20 hover:border-cyan-400 rounded text-xs text-cyan-400 flex items-center gap-2 transition-all font-sans font-bold"
                >
                  <FileText size={14} /> View Full Resume
                </a>
              </div>
            </div>

            {/* Diagnostics Side Panel */}
            <div className="border border-slate-800 bg-slate-900/40 p-6 rounded-xl backdrop-blur-sm shadow-xl shadow-black/40 space-y-6">
              <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
                <Radio size={14} className="text-cyan-400 animate-pulse" />
                <span className="text-xs uppercase tracking-wider text-slate-400 font-bold">System Diagnostics</span>
              </div>
              
              <div className="space-y-4 text-xs">
                {/* CPU */}
                <div>
                  <div className="flex justify-between text-[10px] text-slate-400 mb-1">
                    <span>CPU LOAD</span>
                    <span className="text-cyan-400 font-bold">{cpuUsage}%</span>
                  </div>
                  <div className="h-1.5 w-full bg-slate-950 rounded overflow-hidden">
                    <div className="h-full bg-cyan-400 transition-all duration-1000" style={{ width: `${cpuUsage}%` }} />
                  </div>
                </div>

                {/* RAM */}
                <div>
                  <div className="flex justify-between text-[10px] text-slate-400 mb-1">
                    <span>RAM ALLOCATION</span>
                    <span className="text-cyan-400 font-bold">{ramUsage}%</span>
                  </div>
                  <div className="h-1.5 w-full bg-slate-950 rounded overflow-hidden">
                    <div className="h-full bg-cyan-400 transition-all duration-1000" style={{ width: `${ramUsage}%` }} />
                  </div>
                </div>

                {/* Grid diagnostics summary */}
                <div className="grid grid-cols-2 gap-4 pt-2">
                  <div className="bg-slate-950/60 border border-slate-800/80 p-2.5 rounded text-center">
                    <div className="text-[9px] text-slate-500 uppercase">Threads</div>
                    <div className="text-base font-bold text-white mt-0.5">{activeThreads}</div>
                  </div>
                  <div className="bg-slate-950/60 border border-slate-800/80 p-2.5 rounded text-center">
                    <div className="text-[9px] text-slate-500 uppercase">Latency</div>
                    <div className="text-base font-bold text-cyan-400 mt-0.5">{networkPing}ms</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* INTERACTIVE TERMINAL SECTION */}
        <section className="space-y-6">
          <div className="flex items-center gap-3">
            <div className="h-px flex-1 bg-slate-800" />
            <h3 className="text-xs uppercase tracking-[0.3em] text-cyan-400 font-bold">// SECURE_SHELL</h3>
            <div className="h-px w-12 bg-slate-800" />
          </div>

          <div className="border border-slate-800 bg-slate-950 rounded-xl overflow-hidden shadow-2xl shadow-black/80 flex flex-col h-72">
            <div className="bg-slate-900/60 px-4 py-2 border-b border-slate-800 flex justify-between items-center text-xs text-slate-400">
              <div className="flex items-center gap-2">
                <Terminal size={14} className="text-cyan-400" />
                <span>Console Module // Interactive Terminal</span>
              </div>
              <button 
                onClick={() => setTerminalHistory([{ type: 'system', text: 'Terminal history flushed. Ready.' }])}
                className="hover:text-white transition-colors"
                title="Reset log"
              >
                <RefreshCw size={12} />
              </button>
            </div>

            {/* Scrollable Command History */}
            <div 
              ref={terminalContainerRef}
              className="p-4 flex-1 overflow-y-auto text-xs space-y-2 text-slate-300 font-mono scroll-smooth"
            >
              {terminalHistory.map((item, index) => (
                <div key={index} className="leading-relaxed">
                  {item.type === 'input' && (
                    <span className="text-slate-400">{item.text}</span>
                  )}
                  {item.type === 'system' && (
                    <span className="text-slate-500 font-semibold">{item.text}</span>
                  )}
                  {item.type === 'output' && (
                    <span className="text-cyan-400/90 whitespace-pre-wrap">{item.text}</span>
                  )}
                  {item.type === 'error' && (
                    <span className="text-red-400 font-bold">{item.text}</span>
                  )}
                </div>
              ))}
            </div>

            {/* Form Input */}
            <form onSubmit={handleCommand} className="border-t border-slate-800 bg-slate-900/40 p-3 flex items-center">
              <span className="text-xs text-slate-400 font-mono mr-2">guest@rishi.dev:~$</span>
              <input
                type="text"
                value={terminalInput}
                onChange={(e) => setTerminalInput(e.target.value)}
                className="flex-1 bg-transparent border-none outline-none text-xs text-cyan-400 font-mono focus:ring-0 p-0"
                placeholder='Type a command (e.g. "help", "skills", "projects")...'
                autoComplete="off"
                autoCorrect="off"
                autoCapitalize="off"
                spellCheck="false"
              />
            </form>
          </div>
        </section>

        {/* ACTIVE INTEL / EXPERIENCE */}
        <section id="experience" className="space-y-6">
          <div className="flex items-center gap-3">
            <div className="h-px flex-1 bg-slate-800" />
            <h3 className="text-xs uppercase tracking-[0.3em] text-cyan-400 font-bold">// COGNITIVE_EXP</h3>
            <div className="h-px w-12 bg-slate-800" />
          </div>

          <div className="border border-slate-800 bg-slate-900/20 rounded-xl p-6 relative overflow-hidden group hover:bg-slate-900/40 hover:border-cyan-500/30 transition-all duration-300">
            <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4">
              <div>
                <span className="text-xs font-bold text-cyan-400 uppercase tracking-wider block mb-1">Google Cloud Generative AI Intern</span>
                <h4 className="text-lg font-bold text-white font-sans">APSCHE SMARTBRIDGE</h4>
              </div>
              <span className="text-xs bg-slate-950 border border-slate-800 px-3 py-1 rounded text-slate-400 whitespace-nowrap font-mono">
                May 2026 - PRESENT
              </span>
            </div>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-400 font-sans list-none">
              <li className="flex gap-2"><span className="text-cyan-400 font-mono">▸</span> Working with Google Cloud Platform (GCP), Python, and Large Language Models (LLMs) to develop AI-powered applications.</li>
              <li className="flex gap-2"><span className="text-cyan-400 font-mono">▸</span> Exploring prompt engineering, Generative AI workflows, and cloud-based deployment practices through hands-on projects.</li>
              <li className="flex gap-2"><span className="text-cyan-400 font-mono">▸</span> Building practical knowledge of machine learning pipelines, AI model integration, and scalable cloud infrastructure.</li>
            </ul>
          </div>
        </section>

        {/* PROJECTS MATRIX */}
        <section id="projects" className="space-y-6">
          <div className="flex items-center gap-3">
            <div className="h-px flex-1 bg-slate-800" />
            <h3 className="text-xs uppercase tracking-[0.3em] text-cyan-400 font-bold">// DEPLOYED_PROJECTS</h3>
            <div className="h-px w-12 bg-slate-800" />
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            
            {/* PROJECT 1: CARE SYNC */}
            <div className="border border-slate-800 bg-slate-900/20 rounded-xl p-6 flex flex-col justify-between group hover:border-cyan-500/40 hover:shadow-[0_0_15px_rgba(6,182,212,0.1)] transition-all duration-300">
              <div>
                <div className="flex justify-between items-start mb-4">
                  <div className="p-2 bg-slate-950 border border-slate-800 rounded text-cyan-400 group-hover:text-cyan-300 group-hover:border-cyan-500/30 transition-colors">
                    <Code size={20} />
                  </div>
                  <div className="flex gap-3 text-slate-500">
                    <a href="https://github.com/rishi-22-7/CareSync" target="_blank" rel="noreferrer" className="hover:text-cyan-400 transition-colors" aria-label="CareSync GitHub link"><GithubIcon size={16} /></a>
                    <a href="https://medication-caresync.vercel.app/" target="_blank" rel="noreferrer" className="hover:text-cyan-400 transition-colors" aria-label="CareSync Live link"><ExternalLink size={16} /></a>
                  </div>
                </div>
                <h4 className="text-lg font-bold text-white font-sans group-hover:text-cyan-400 transition-colors">CareSync — Smart Medication Reminder System</h4>
                <ul className="mt-4 space-y-2.5 text-xs text-slate-400 font-sans list-none">
                  <li className="flex gap-2"><span className="text-cyan-400 font-mono">▸</span> Developed a full-stack healthcare application using FastAPI, React.js, and MySQL for medication tracking and automated reminder management.</li>
                  <li className="flex gap-2"><span className="text-cyan-400 font-mono">▸</span> Designed RESTful APIs and integrated APScheduler-based automation for scheduled medication notifications.</li>
                  <li className="flex gap-2"><span className="text-cyan-400 font-mono">▸</span> Implemented Twilio WhatsApp messaging and Deep Translator APIs to deliver multilingual reminders for improved accessibility.</li>
                </ul>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-800/60 flex flex-wrap gap-2 text-[10px] text-slate-400 font-mono">
                <span className="bg-slate-950 px-2 py-0.5 rounded border border-slate-800">Python</span>
                <span className="bg-slate-950 px-2 py-0.5 rounded border border-slate-800">FastAPI</span>
                <span className="bg-slate-950 px-2 py-0.5 rounded border border-slate-800">React.js</span>
                <span className="bg-slate-950 px-2 py-0.5 rounded border border-slate-800">MySQL</span>
                <span className="bg-slate-950 px-2 py-0.5 rounded border border-slate-800">Twilio API</span>
                <span className="bg-slate-950 px-2 py-0.5 rounded border border-slate-800">Deep Translator</span>
              </div>
            </div>

            {/* PROJECT 2: TRIP PLANNER */}
            <div className="border border-slate-800 bg-slate-900/20 rounded-xl p-6 flex flex-col justify-between group hover:border-cyan-500/40 hover:shadow-[0_0_15px_rgba(6,182,212,0.1)] transition-all duration-300">
              <div>
                <div className="flex justify-between items-start mb-4">
                  <div className="p-2 bg-slate-950 border border-slate-800 rounded text-cyan-400 group-hover:text-cyan-300 group-hover:border-cyan-500/30 transition-colors">
                    <Globe size={20} />
                  </div>
                  <div className="flex gap-3 text-slate-500">
                    <a href="https://github.com/rishi-22-7/Trip-Planner" target="_blank" rel="noreferrer" className="hover:text-cyan-400 transition-colors" aria-label="Trip Planner GitHub link"><GithubIcon size={16} /></a>
                    <a href="https://my-trip-planner-web.vercel.app/" target="_blank" rel="noreferrer" className="hover:text-cyan-400 transition-colors" aria-label="Trip Planner Live link"><ExternalLink size={16} /></a>
                  </div>
                </div>
                <h4 className="text-lg font-bold text-white font-sans group-hover:text-cyan-400 transition-colors">Trip Planner — Full-Stack Travel Platform</h4>
                <ul className="mt-4 space-y-2.5 text-xs text-slate-400 font-sans list-none">
                  <li className="flex gap-2"><span className="text-cyan-400 font-mono">▸</span> Developed a MERN-stack travel management platform with JWT-based authentication and protected routes.</li>
                  <li className="flex gap-2"><span className="text-cyan-400 font-mono">▸</span> Built responsive user interfaces using React.js and integrated MongoDB Atlas for real-time trip data management.</li>
                  <li className="flex gap-2"><span className="text-cyan-400 font-mono">▸</span> Designed and implemented REST APIs for itinerary planning and booking workflows.</li>
                </ul>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-800/60 flex flex-wrap gap-2 text-[10px] text-slate-400 font-mono">
                <span className="bg-slate-950 px-2 py-0.5 rounded border border-slate-800">React.js</span>
                <span className="bg-slate-950 px-2 py-0.5 rounded border border-slate-800">Node.js</span>
                <span className="bg-slate-950 px-2 py-0.5 rounded border border-slate-800">Express.js</span>
                <span className="bg-slate-950 px-2 py-0.5 rounded border border-slate-800">MongoDB Atlas</span>
                <span className="bg-slate-950 px-2 py-0.5 rounded border border-slate-800">JWT</span>
              </div>
            </div>

            {/* PROJECT 3: SHRINKR */}
            <div className="border border-slate-800 bg-slate-900/20 rounded-xl p-6 flex flex-col justify-between group hover:border-cyan-500/40 hover:shadow-[0_0_15px_rgba(6,182,212,0.1)] transition-all duration-300">
              <div>
                <div className="flex justify-between items-start mb-4">
                  <div className="p-2 bg-slate-950 border border-slate-800 rounded text-cyan-400 group-hover:text-cyan-300 group-hover:border-cyan-500/30 transition-colors">
                    <Link2 size={20} />
                  </div>
                  <div className="flex gap-3 text-slate-500">
                    <a href="https://github.com/rishi-22-7/Shrinkr" target="_blank" rel="noreferrer" className="hover:text-cyan-400 transition-colors" aria-label="Shrinkr GitHub link"><GithubIcon size={16} /></a>
                    <a href="https://url-shrinkr-web.vercel.app/" target="_blank" rel="noreferrer" className="hover:text-cyan-400 transition-colors" aria-label="Shrinkr Live link"><ExternalLink size={16} /></a>
                  </div>
                </div>
                <h4 className="text-lg font-bold text-white font-sans group-hover:text-cyan-400 transition-colors">Shrinkr — Base62 URL Shortener</h4>
                <ul className="mt-4 space-y-2.5 text-xs text-slate-400 font-sans list-none">
                  <li className="flex gap-2"><span className="text-cyan-400 font-mono">▸</span> Built a scalable URL shortening service using the MERN stack and a custom Base62 encoding algorithm.</li>
                  <li className="flex gap-2"><span className="text-cyan-400 font-mono">▸</span> Developed RESTful APIs for URL generation, storage, and redirection while ensuring collision-free mappings.</li>
                  <li className="flex gap-2"><span className="text-cyan-400 font-mono">▸</span> Designed MongoDB-backed persistence layers for efficient URL retrieval and management.</li>
                </ul>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-800/60 flex flex-wrap gap-2 text-[10px] text-slate-400 font-mono">
                <span className="bg-slate-950 px-2 py-0.5 rounded border border-slate-800">MongoDB</span>
                <span className="bg-slate-950 px-2 py-0.5 rounded border border-slate-800">Express.js</span>
                <span className="bg-slate-950 px-2 py-0.5 rounded border border-slate-800">React.js</span>
                <span className="bg-slate-950 px-2 py-0.5 rounded border border-slate-800">Node.js (MERN)</span>
                <span className="bg-slate-950 px-2 py-0.5 rounded border border-slate-800">Custom Base62</span>
              </div>
            </div>

            {/* PROJECT 4: PULSE PHARMACY */}
            <div className="border border-slate-800 bg-slate-900/20 rounded-xl p-6 flex flex-col justify-between group hover:border-cyan-500/40 hover:shadow-[0_0_15px_rgba(6,182,212,0.1)] transition-all duration-300">
              <div>
                <div className="flex justify-between items-start mb-4">
                  <div className="p-2 bg-slate-950 border border-slate-800 rounded text-cyan-400 group-hover:text-cyan-300 group-hover:border-cyan-500/30 transition-colors">
                    <MessageSquare size={20} />
                  </div>
                  <div className="flex gap-3 text-slate-500">
                    <a href="https://github.com/rishi-22-7/Pharmacy-Management-System" target="_blank" rel="noreferrer" className="hover:text-cyan-400 transition-colors" aria-label="Pulse Pharmacy GitHub link"><GithubIcon size={16} /></a>
                    <a href="https://github.com/rishi-22-7/Pharmacy-Management-System" target="_blank" rel="noreferrer" className="hover:text-cyan-400 transition-colors" aria-label="Pulse Pharmacy Live link"><ExternalLink size={16} /></a>
                  </div>
                </div>
                <h4 className="text-lg font-bold text-white font-sans group-hover:text-cyan-400 transition-colors">Pulse Pharmacy — Pharmacy Management System</h4>
                <ul className="mt-4 space-y-2.5 text-xs text-slate-400 font-sans list-none">
                  <li className="flex gap-2"><span className="text-cyan-400 font-mono">▸</span> Developed a pharmacy management system using Flask and SQL to automate inventory management and medicine tracking.</li>
                  <li className="flex gap-2"><span className="text-cyan-400 font-mono">▸</span> Designed normalized relational database schemas and implemented CRUD operations for efficient data handling.</li>
                  <li className="flex gap-2"><span className="text-cyan-400 font-mono">▸</span> Created SQL triggers for automated low-stock monitoring and medicine expiry alerts.</li>
                </ul>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-800/60 flex flex-wrap gap-2 text-[10px] text-slate-400 font-mono">
                <span className="bg-slate-950 px-2 py-0.5 rounded border border-slate-800">Python</span>
                <span className="bg-slate-950 px-2 py-0.5 rounded border border-slate-800">Flask</span>
                <span className="bg-slate-950 px-2 py-0.5 rounded border border-slate-800">SQL</span>
                <span className="bg-slate-950 px-2 py-0.5 rounded border border-slate-800">HTML</span>
                <span className="bg-slate-950 px-2 py-0.5 rounded border border-slate-800">CSS</span>
              </div>
            </div>

          </div>
        </section>

        {/* VALIDATIONS & MILESTONES */}
        <section id="certifications" className="space-y-6">
          <div className="flex items-center gap-3">
            <div className="h-px flex-1 bg-slate-800" />
            <h3 className="text-xs uppercase tracking-[0.3em] text-cyan-400 font-bold">// SECURE_VALIDATIONS</h3>
            <div className="h-px w-12 bg-slate-800" />
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <a 
              href="https://drive.google.com/file/d/19cdVxpoyQoFLQglgkEr1CBMZ2bRMHF-k/view?usp=sharing"
              target="_blank"
              rel="noreferrer"
              className="p-4 bg-slate-900/30 border border-slate-800 rounded-lg flex items-center gap-3 hover:border-cyan-400/40 hover:bg-slate-900/50 hover:shadow-[0_0_10px_rgba(6,182,212,0.05)] transition-all duration-300 group"
            >
              <Award className="text-cyan-400 flex-shrink-0 group-hover:scale-110 transition-transform" size={20} />
              <div className="flex-1">
                <div className="flex justify-between items-center">
                  <h5 className="text-sm font-bold text-slate-200 font-sans group-hover:text-cyan-400 transition-colors">MongoDB Associate Developer</h5>
                  <ExternalLink size={12} className="text-slate-500 group-hover:text-cyan-400 transition-colors" />
                </div>
                <p className="text-[11px] text-slate-500 mt-0.5">Issued Apr 2026 • Production-grade architecture alignment</p>
              </div>
            </a>

            <a 
              href="https://drive.google.com/file/d/1m9VdORPQ4WRerF7i6gqrtq1a4_qVFNN-/view?usp=sharing"
              target="_blank"
              rel="noreferrer"
              className="p-4 bg-slate-900/30 border border-slate-800 rounded-lg flex items-center gap-3 hover:border-cyan-400/40 hover:bg-slate-900/50 hover:shadow-[0_0_10px_rgba(6,182,212,0.05)] transition-all duration-300 group"
            >
              <Award className="text-cyan-400 flex-shrink-0 group-hover:scale-110 transition-transform" size={20} />
              <div className="flex-1">
                <div className="flex justify-between items-center">
                  <h5 className="text-sm font-bold text-slate-200 font-sans group-hover:text-cyan-400 transition-colors">Dean's List Certificate</h5>
                  <ExternalLink size={12} className="text-slate-500 group-hover:text-cyan-400 transition-colors" />
                </div>
                <p className="text-[11px] text-slate-500 mt-0.5">SRM University AP • Academic Elite Standout (10/10 GPA)</p>
              </div>
            </a>

            <div className="p-4 bg-slate-900/30 border border-slate-800 rounded-lg flex items-center gap-3 hover:border-cyan-400/40 hover:bg-slate-900/50 transition-all duration-300">
              <Award className="text-cyan-400 flex-shrink-0" size={20} />
              <div className="flex-1">
                <div className="flex justify-between items-start">
                  <h5 className="text-sm font-bold text-slate-200 font-sans">2nd Prize: E-Waste Quest</h5>
                  <a 
                    href="https://drive.google.com/file/d/1ocBZhZbc-I4rTvCIFAV6dwa3uFhVPUHl/view?usp=sharing"
                    target="_blank"
                    rel="noreferrer"
                    className="text-slate-500 hover:text-cyan-400 transition-colors"
                  >
                    <ExternalLink size={12} />
                  </a>
                </div>
                <p className="text-[11px] text-slate-500 mt-0.5">Nov 2024 • Tech-driven sustainable presentation systems</p>
              </div>
            </div>

            <div className="p-4 bg-slate-900/30 border border-slate-800 rounded-lg flex items-center gap-3 hover:border-cyan-400/40 hover:bg-slate-900/50 transition-all duration-300">
              <Award className="text-cyan-400 flex-shrink-0" size={20} />
              <div className="flex-1">
                <div className="flex justify-between items-start">
                  <h5 className="text-sm font-bold text-slate-200 font-sans">Hackathon Competitor</h5>
                  <div className="flex gap-2">
                    <a 
                      href="https://drive.google.com/file/d/1ThMdvwZoXVwypwSM-XhXKyANmum4FCMr/view?usp=sharing"
                      target="_blank"
                      rel="noreferrer"
                      className="text-[10px] text-slate-400 hover:text-cyan-400 flex items-center gap-0.5 transition-colors"
                    >
                      [Link 1]
                    </a>
                    <a 
                      href="https://drive.google.com/file/d/1-Fp1dtHrESJvJIoclQW9D8qbxzYZXFMf/view?usp=sharing"
                      target="_blank"
                      rel="noreferrer"
                      className="text-[10px] text-slate-400 hover:text-cyan-400 flex items-center gap-0.5 transition-colors"
                    >
                      [Link 2]
                    </a>
                  </div>
                </div>
                <p className="text-[11px] text-slate-500 mt-0.5">Hack MSC 2.0 & Amaravati Quantum Valley</p>
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section id="contact" className="space-y-6 pb-12">
          <div className="flex items-center gap-3">
            <div className="h-px flex-1 bg-slate-800" />
            <h3 className="text-xs uppercase tracking-[0.3em] text-cyan-400 font-bold">// SECURE_COMMUNICATIONS</h3>
            <div className="h-px w-12 bg-slate-800" />
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            
            {/* Left side details */}
            <div className="md:col-span-2 border border-slate-800 bg-slate-900/20 rounded-xl p-6 space-y-6">
              <div>
                <h4 className="text-lg font-bold text-white font-sans">Establish Secure Channel</h4>
                <p className="text-xs text-slate-400 mt-1">Direct contact nodes to reach Majeti NagaSai Rishi. Response latency optimal.</p>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                
                {/* LinkedIn link */}
                <a 
                  href="https://www.linkedin.com/in/rishi-majeti-a3042733b/"
                  target="_blank"
                  rel="noreferrer"
                  className="p-4 bg-slate-950 border border-slate-850 rounded-lg flex items-center gap-3 hover:border-cyan-400/50 hover:shadow-[0_0_10px_rgba(6,182,212,0.05)] transition-all group"
                >
                  <Layers className="text-cyan-400 group-hover:scale-110 transition-transform" size={18} />
                  <div>
                    <span className="text-[10px] text-slate-500 block uppercase font-mono">LinkedIn</span>
                    <span className="text-xs text-slate-300 font-bold group-hover:text-cyan-400 transition-colors">in/rishimajeti</span>
                  </div>
                </a>

                {/* Email link */}
                <a 
                  href="mailto:rishi_majeti@srmap.edu.in"
                  className="p-4 bg-slate-950 border border-slate-850 rounded-lg flex items-center gap-3 hover:border-cyan-400/50 hover:shadow-[0_0_10px_rgba(6,182,212,0.05)] transition-all group"
                >
                  <Mail className="text-cyan-400 group-hover:scale-110 transition-transform" size={18} />
                  <div>
                    <span className="text-[10px] text-slate-500 block uppercase font-mono">Email Address</span>
                    <span className="text-xs text-slate-300 font-bold group-hover:text-cyan-400 transition-colors">rishi_majeti@srmap.edu.in</span>
                  </div>
                </a>

                {/* Phone link */}
                <a 
                  href="tel:+919866900980"
                  className="p-4 bg-slate-950 border border-slate-850 rounded-lg flex items-center gap-3 hover:border-cyan-400/50 hover:shadow-[0_0_10px_rgba(6,182,212,0.05)] transition-all group"
                >
                  <Phone className="text-cyan-400 group-hover:scale-110 transition-transform" size={18} />
                  <div>
                    <span className="text-[10px] text-slate-500 block uppercase font-mono">Phone Node</span>
                    <span className="text-xs text-slate-300 font-bold group-hover:text-cyan-400 transition-colors">+91 9866900980</span>
                  </div>
                </a>

                {/* Location */}
                <div className="p-4 bg-slate-950 border border-slate-850 rounded-lg flex items-center gap-3">
                  <MapPin className="text-cyan-400" size={18} />
                  <div>
                    <span className="text-[10px] text-slate-500 block uppercase font-mono">Operations Base</span>
                    <span className="text-xs text-slate-300 font-bold">Andhra Pradesh, India</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right side Resume card */}
            <div className="border border-slate-800 bg-slate-900/40 p-6 rounded-xl flex flex-col justify-between shadow-xl shadow-black/40">
              <div className="space-y-4">
                <div className="p-3 bg-slate-950 border border-slate-800 rounded-lg w-fit text-cyan-400">
                  <FileText size={24} />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white font-sans">Document Cache // Resume</h4>
                  <p className="text-xs text-slate-400 mt-1.5 leading-relaxed font-sans">
                    Read the fully compiled professional curriculum vitae containing detailed academic records, CS fundamentals, and complete technical projects metrics.
                  </p>
                </div>
              </div>

              <div className="pt-6">
                <a 
                  href="https://drive.google.com/file/d/1ZxnlAGMp5PR72zHkZYcqg8Cw_B6q2Puz/view?usp=sharing"
                  target="_blank" 
                  rel="noreferrer"
                  className="w-full text-center block px-4 py-2 bg-cyan-500/10 border border-cyan-400/60 hover:bg-cyan-500/25 hover:border-cyan-400 rounded text-xs text-cyan-400 font-bold transition-all"
                >
                  Retrieve Resume PDF
                </a>
              </div>
            </div>

          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="border-t border-slate-900 bg-slate-950 py-6 text-center text-[10px] text-slate-600 tracking-widest">
        &copy; 2026 MAJETI NAGA SAI RISHI. ALL RIGHTS RESERVED. // TERMINAL_V2.0
      </footer>
    </div>
  );
}
