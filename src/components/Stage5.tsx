import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lightbulb, ChevronRight, XCircle, CheckCircle2, Zap, RefreshCw } from 'lucide-react';

const testExamples = [
  {
    id: 1,
    question: "小明有 5 个网球，他又买了 2 罐，每罐 3 个。请问他现在有几个网球？",
    fastAns: "10",
    fastReason: "错误！(直接5+2+3)",
    cotSteps: [
      "小明最初有 5 个网球。",
      "他又买了 2 罐...",
      "每罐 3 个，所以买了 2 × 3 = 6 个。",
      "总计：5 + 6 = 11 个。",
      "得出最终答案：11"
    ]
  },
  {
    id: 2,
    question: "树上有10只鸟，猎人开枪打死了一只，树上还剩几只鸟？",
    fastAns: "9只",
    fastReason: "错误！(机械减法10-1)",
    cotSteps: [
      "分析场景：树上有10只鸟，开枪打死1只。",
      "常识补充：猎枪声音非常大。",
      "行为推理：剩下的9只活鸟听到枪声会受惊飞走。",
      "因此，活着的鸟都飞走了，树上只留下那只死鸟（或0只活鸟）。",
      "得出最终答案：0只活鸟"
    ]
  },
  {
    id: 3,
    question: "单词 'strawberry' 中一共有几个字母 'r'？",
    fastAns: "2个",
    fastReason: "错误！(直觉扫描遗漏)",
    cotSteps: [
      "让我逐个字母拆解 s-t-r-a-w-b-e-r-r-y",
      "1. s, t, r (找到第 1 个 r)",
      "2. a, w, b, e",
      "3. r (找到第 2 个 r)",
      "4. r (找到第 3 个 r), y",
      "得出最终答案：3个"
    ]
  }
];

export default function Stage5({ onNext }: { onNext: () => void }) {
  const [currentExIdx, setCurrentExIdx] = useState(0);
  const [running, setRunning] = useState(false);
  const [fastDone, setFastDone] = useState(false);
  const [cotIndex, setCotIndex] = useState(-1);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const currentEx = testExamples[currentExIdx];

  const handleNextQuestion = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    setCurrentExIdx((prev) => (prev + 1) % testExamples.length);
    setRunning(false);
    setFastDone(false);
    setCotIndex(-1);
  };

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const startSimulation = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    setRunning(true);
    setFastDone(false);
    setCotIndex(-1);

    // Fast LLM finishes almost instantly
    setTimeout(() => setFastDone(true), 500);

    // CoT LLM thinks step by step
    let i = 0;
    timerRef.current = setInterval(() => {
      setCotIndex(i);
      i++;
      if (i >= currentEx.cotSteps.length) {
        if (timerRef.current) clearInterval(timerRef.current);
      }
    }, 800);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="w-full max-w-5xl mx-auto px-6 pb-24"
    >
      {/* Header */}
      <div className="text-center mb-16 pt-8">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-orange-500/30 bg-orange-500/5 text-xs font-bold text-orange-300 mb-4 tracking-wider uppercase">
          <Zap size={12} /> Level 05
        </div>
        <h2 className="text-3xl md:text-4xl font-bold mb-4">关卡 5：为什么能"深度思考"？</h2>
        <p className="text-gray-400 text-lg max-w-xl mx-auto font-light leading-relaxed">
          大模型本质是"文字接龙"。如果不经过大脑直接说，很容易错；如果给它"草稿纸"一步步推导，就能奇迹般地变聪明。
        </p>
      </div>

      {/* Question Card */}
      <div className="glass-panel card-highlight-top p-6 rounded-2xl mb-10 border-orange-500/20 relative"
           style={{'--highlight-color': '#f97316'} as React.CSSProperties}>
        <div className="absolute top-4 right-4">
          <button 
            onClick={handleNextQuestion}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-orange-500/10 hover:bg-orange-500/20 text-orange-400 rounded-lg text-sm font-medium transition-colors border border-orange-500/20"
          >
            <RefreshCw size={14} /> 换一题 ({currentExIdx + 1}/{testExamples.length})
          </button>
        </div>
        <div className="flex items-center justify-center gap-3 mb-3">
          <Lightbulb size={18} className="text-orange-400" />
          <strong className="text-white text-lg">测试题</strong>
        </div>
        <p className="text-gray-300 text-[15px] leading-relaxed max-w-2xl mx-auto text-center min-h-[44px] flex items-center justify-center">
          {currentEx.question}
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-10 items-stretch mb-12">
        
        {/* Fast LLM */}
        <div className="glass-panel card-highlight-top rounded-3xl p-8 flex flex-col relative overflow-hidden"
             style={{'--highlight-color': '#ef4444'} as React.CSSProperties}>
          
          <div className="flex items-center gap-3 mb-6">
            <div className="w-4 h-4 bg-red-500 rounded-full shadow-lg shadow-red-500/40 animate-pulse"></div>
            <h3 className="font-bold text-gray-200 text-lg">普通直觉回答（不思考）</h3>
          </div>
          
          <div className="flex-1 bg-black/40 backdrop-blur-sm rounded-2xl p-6 min-h-[240px] flex flex-col justify-center items-center relative border border-red-900/20">
            {!running && !fastDone && (
              <span className="text-gray-600">等待执行...</span>
            )}
            {fastDone && (
              <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="text-center">
                <span className="text-5xl font-bold text-white mb-3 block tracking-tight">{currentEx.fastAns}</span>
                <div className="flex items-center gap-2 text-red-400 justify-center mt-2">
                  <XCircle size={18} /> <span className="text-sm font-medium">{currentEx.fastReason}</span>
                </div>
              </motion.div>
            )}
            
            {/* Visual jump */}
            {fastDone && (
              <svg className="absolute w-full h-full inset-0 pointer-events-none opacity-15" viewBox="0 0 100 100" preserveAspectRatio="none">
                <path d="M 10 90 Q 50 10 90 90" fill="none" stroke="#ef4444" strokeWidth="2.5" />
              </svg>
            )}
          </div>

          {/* Footer Tag */}
          <div className="mt-auto pt-6 border-t border-white/5 mt-6">
            <div className="flex items-center gap-2 text-gray-600 text-sm">
              <div className="w-1.5 h-1.5 rounded-full bg-red-500/50"></div>
              缺乏推理过程，容易产生幻觉
            </div>
          </div>
        </div>

        {/* CoT LLM */}
        <div className="glass-panel card-highlight-top rounded-3xl p-8 flex flex-col relative overflow-hidden"
             style={{'--highlight-color': '#f97316'} as React.CSSProperties}>
          
          <div className="flex items-center gap-3 mb-6">
            <div className="w-4 h-4 bg-orange-500 rounded-full shadow-lg shadow-orange-500/40 animate-pulse"></div>
            <h3 className="font-bold text-orange-200 text-lg">思维链 (Chain of Thought)</h3>
          </div>
          
          <div className="flex-1 bg-black/40 backdrop-blur-sm rounded-2xl p-6 min-h-[240px] flex flex-col justify-start border border-orange-900/20">
            {!running && cotIndex === -1 && (
              <div className="h-full flex items-center justify-center text-gray-600">等待执行...</div>
            )}
            
            <div className="space-y-3">
              <AnimatePresence mode="popLayout">
                {currentEx.cotSteps.map((stepText, idx) => (
                  cotIndex >= idx && (
                    <motion.div
                      key={`${currentEx.id}-${idx}`}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3 }}
                      className={`text-sm ${idx === currentEx.cotSteps.length - 1 ? 'text-green-400 font-bold mt-5 text-base border-t border-orange-500/20 pt-4' : 'text-gray-400 font-mono border-l-2 border-orange-500/30 pl-4 py-1.5 leading-relaxed'}`}
                    >
                      {stepText}
                    </motion.div>
                  )
                ))}
              </AnimatePresence>
            </div>
            
            {cotIndex === currentEx.cotSteps.length - 1 && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-2 text-green-400 mt-3">
                <CheckCircle2 size={18} /> <span className="text-sm font-medium">正确！✓</span>
              </motion.div>
          )}
          </div>

          {/* Footer Tag */}
          <div className="mt-auto pt-6 border-t border-white/5 mt-6">
            <div className="flex items-center gap-2 text-gray-600 text-sm">
              <div className="w-1.5 h-1.5 rounded-full bg-orange-500 pulse-ring"></div>
              分步推理，Token 预算驱动深度思考
            </div>
          </div>
        </div>

      </div>

      <div className="flex flex-col items-center gap-8">
        {!running || (fastDone && cotIndex === currentEx.cotSteps.length - 1) ? (
          <button onClick={startSimulation} className="group px-7 py-3 bg-gray-700 hover:bg-gray-600 rounded-xl font-medium transition-all hover:-translate-y-0.5 shadow-lg hover:shadow-xl">
            {fastDone ? '🔄 重新演示' : '▶ 开始对比测试'}
          </button>
        ) : (
          <div className="px-7 py-3 bg-gray-800/80 text-gray-500 rounded-xl flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-orange-500 animate-pulse"></div>
            正在演示中...
          </div>
        )}

        <AnimatePresence>
          {cotIndex === currentEx.cotSteps.length - 1 && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="flex flex-col items-center gap-8 mt-4 w-full"
            >
              <div className="glass-panel card-highlight-top p-8 rounded-3xl max-w-2xl w-full text-center"
                   style={{'--highlight-color': '#f97316'} as React.CSSProperties}>
                <h4 className="text-orange-400 font-bold mb-4 flex items-center justify-center gap-2 text-lg">
                  <Lightbulb size={20} /> 秘密就在于"预算"
                </h4>
                <p className="text-gray-300 text-[15px] leading-relaxed">
                  所谓"深度思考"模型（如 Claude 3.7 Extended Thinking 或 DeepSeek-R1），其实就是<strong className="text-orange-300">在输出最终答案前，强制分配了大量的 Token 预算用于内部打草稿</strong>。它依然是"文字接龙"，只不过接的步数足够多，就"涌现"出了推理能力！
                </p>
                <div className="mt-auto pt-6 border-t border-white/5 mt-6">
                  <div className="flex items-center justify-center gap-2 text-gray-500 text-sm">
                    <div className="w-1.5 h-1.5 rounded-full bg-orange-500 pulse-ring"></div>
                    更多 Token = 更强推理能力
                  </div>
                </div>
              </div>
              <button onClick={onNext} className="group btn-cta flex items-center justify-center gap-2 px-8 py-4 bg-orange-600 hover:bg-orange-500 text-white rounded-full font-semibold text-[15px] transition-all shadow-[0_0_20px_rgba(249,115,22,0.3)] hover:shadow-[0_0_35px_rgba(249,115,22,0.45)] hover:-translate-y-0.5">
                最后，看看真正的实战案例！ <ChevronRight size={18} />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

    </motion.div>
  );
}
