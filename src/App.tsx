import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useMotionValue } from 'framer-motion';
import { BrainCircuit, Cpu, Zap, Activity, CodeXml, Trophy, ChevronRight, Sparkles } from 'lucide-react';

// Stages import
import Stage1 from './components/Stage1';
import Stage2 from './components/Stage2';
import Stage3 from './components/Stage3';
import Stage4 from './components/Stage4';
import Stage5 from './components/Stage5';
import Stage6 from './components/Stage6';

const stages = [
  { id: 1, title: '认知 Agent', icon: BrainCircuit, color: '#3b82f6', glowColor: 'rgba(59,130,246,0.5)' },
  { id: 2, title: '四大要素', icon: Cpu, color: '#a855f7', glowColor: 'rgba(168,85,247,0.5)' },
  { id: 3, title: '工具调用', icon: Zap, color: '#eab308', glowColor: 'rgba(234,179,8,0.5)' },
  { id: 4, title: '观察判断', icon: Activity, color: '#22c55e', glowColor: 'rgba(34,197,94,0.5)' },
  { id: 5, title: '深度思考', icon: CodeXml, color: '#f97316', glowColor: 'rgba(249,115,22,0.5)' },
  { id: 6, title: '实战演练', icon: Trophy, color: '#ef4444', glowColor: 'rgba(239,68,68,0.5)' },
];

function App() {
  const [currentStage, setCurrentStage] = useState(0);
  const { scrollYProgress } = useScroll();
  
  // Parallax effect for background blobs
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX / window.innerWidth);
      mouseY.set(e.clientY / window.innerHeight);
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <div className="min-h-screen text-white font-sans selection:bg-blue-500/30 relative overflow-hidden">
      
      {/* --- Floating Background Blobs (Parallax) --- */}
      <motion.div 
        className="fixed top-[-20%] left-[-10%] w-[50vw] h-[50vw] rounded-full blur-[120px] opacity-30 pointer-events-none z-0"
        style={{ 
          background: 'radial-gradient(circle, rgba(59,130,246,0.15), transparent)',
          x: scrollYProgress.get() * -100,
        }}
      />
      <motion.div 
        className="fixed bottom-[-20%] right-[-10%] w-[40vw] h-[40vw] rounded-full blur-[100px] opacity-30 pointer-events-none z-0"
        style={{ 
          background: 'radial-gradient(circle, rgba(139,92,246,0.15), transparent)',
          x: scrollYProgress.get() * 100,
        }}
      />

      {/* --- Navigation (Segmented Progress Bar) --- */}
      <nav className="fixed top-6 inset-x-0 z-50 flex justify-center w-full px-4">
        <div className="w-full max-w-4xl glass-panel rounded-full px-2 py-2 flex items-center justify-between gap-1">
          {/* Logo Area */}
          <div 
            onClick={() => setCurrentStage(0)}
            className="flex items-center gap-2 px-3 py-1.5 cursor-pointer group"
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-blue-500 to-purple-600 flex items-center justify-center font-bold text-sm shadow-lg shadow-blue-500/30 transition-transform group-hover:scale-110">
              A
            </div>
            <span className="font-bold text-base tracking-tight hidden sm:block text-gray-200">Agent 奇妙之旅</span>
          </div>
          
          {/* Progress Steps */}
          <div className="hidden md:flex items-center gap-1">
            {stages.map((stage, idx) => {
              const Icon = stage.icon;
              const isActive = currentStage === stage.id;
              const isDone = currentStage > stage.id;
              
              return (
                <button
                  key={stage.id}
                  onClick={() => setCurrentStage(stage.id)}
                  className={`relative flex items-center gap-2 pl-3 pr-4 py-1.5 rounded-full transition-all duration-300 ${
                    isActive ? 'bg-white/10 shadow-[0_0_15px_rgba(255,255,255,0.05)]' : isDone ? '' : 'hover:bg-white/5'
                  }`}
                >
                  {/* Connector Line */}
                  {idx !== stages.length - 1 && (
                    <div className={`absolute left-full w-4 h-[2px] -ml-2 ${isDone || isActive ? 'bg-gray-600' : 'bg-gray-800'}`} />
                  )}
                  
                  {/* Icon Circle */}
                  <div 
                    className={`w-6 h-6 rounded-full flex items-center justify-center transition-all duration-300 ${
                      isDone ? 'bg-green-500/20 border border-green-500/50' : 
                      isActive ? `border-2 shadow-[0_0_10px_${stage.glowColor}]` : 'border border-gray-700'
                    }`}
                    style={{ borderColor: isActive ? stage.color : undefined }}
                  >
                    {isDone ? (
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="#22c55e" strokeWidth="2"><path d="M2 6l3.5 3.5L10 2" /></svg>
                    ) : (
                      <Icon size={14} className={isActive ? '' : 'text-gray-500'} style={{ color: isActive ? stage.color : undefined }} />
                    )}
                  </div>

                  <span className={`text-xs font-medium ${isActive ? 'text-white' : isDone ? 'text-green-400/80' : 'text-gray-500'}`}>
                    {stage.title}
                  </span>
                </button>
              )
            })}
          </div>

          {/* Mobile Menu Indicator (Simple Dot) */}
          <div className="md:hidden flex items-center gap-1.5">
             {stages.map((s) => (
               <button 
                 onClick={() => setCurrentStage(s.id)} 
                 className={`w-2 h-2 rounded-full transition-colors ${currentStage === s.id ? 'bg-blue-500 scale-125' : 'bg-gray-600'}`}
               />
             ))}
          </div>
        </div>
      </nav>

      {/* --- Main Content Area --- */}
      <main className="pt-28 min-h-screen flex flex-col items-center">
        <AnimatePresence mode="wait">
          
          {currentStage === 0 && (
            <motion.div 
              key="welcome"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              className="flex-1 flex flex-col items-center justify-center max-w-4xl mx-auto px-6 py-32 relative"
            >
              
              {/* Decorative Floating Elements */}
              <div className="absolute top-10 right-10 md:right-40 animate-float opacity-20">
                <div className="w-16 h-16 border border-blue-500/30 rounded-xl rotate-12"></div>
              </div>
              <div className="absolute bottom-20 left-10 md:left-40 animate-float opacity-20" style={{animationDelay: '1s'}}>
                <div className="w-12 h-12 border border-purple-500/30 rounded-full"></div>
              </div>

              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-blue-500/30 bg-blue-500/5 backdrop-blur-sm mb-8">
                <Sparkles size={14} className="text-blue-400" />
                <span className="text-sm font-medium text-blue-300 tracking-wide">写给小白的硬核科普</span>
              </div>

              <h1 className="text-5xl sm:text-7xl lg:text-8xl font-black tracking-tight mb-8 text-center leading-[0.95]">
                从<span className="text-gradient-blue">"聊天机器人"</span><br/>
                到<span className="text-gradient-purple">"全能数字员工"</span>
              </h1>
              
              <p className="text-lg md:text-xl text-gray-400 mb-14 max-w-2xl leading-relaxed text-center font-light">
                6 个关卡，带你零代码看懂 AI 领域最火的词 —— <strong className="text-white">Agent (智能体)</strong> 是如何运作的。
              </p>
              
              <button 
                onClick={() => setCurrentStage(1)}
                className="group btn-cta px-10 py-5 bg-white text-black font-bold rounded-full text-lg flex items-center gap-3 shadow-[0_0_40px_rgba(59,130,246,0.35)] hover:shadow-[0_0_60px_rgba(59,130,246,0.45)] transition-all duration-300"
              >
                <span className="relative z-10">开始探索之旅</span>
                <ChevronRight size={20} className="relative z-10 group-hover:translate-x-1 transition-transform" />
              </button>
            </motion.div>
          )}

          {currentStage === 1 && <Stage1 key="s1" onNext={() => setCurrentStage(2)} />}
          {currentStage === 2 && <Stage2 key="s2" onNext={() => setCurrentStage(3)} />}
          {currentStage === 3 && <Stage3 key="s3" onNext={() => setCurrentStage(4)} />}
          {currentStage === 4 && <Stage4 key="s4" onNext={() => setCurrentStage(5)} />}
          {currentStage === 5 && <Stage5 key="s5" onNext={() => setCurrentStage(6)} />}
          {currentStage === 6 && <Stage6 key="s6" onPrev={() => setCurrentStage(5)} />}

        </AnimatePresence>
      </main>
      
    </div>
  );
}

export default App;
