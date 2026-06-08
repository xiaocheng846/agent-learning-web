import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Database, ChevronRight, FileJson, ArrowRight, Zap } from 'lucide-react';

export default function Stage3({ onNext }: { onNext: () => void }) {
  const [step, setStep] = useState(0);

  const triggerProcess = () => {
    setStep(1);
    setTimeout(() => setStep(2), 2000); // Generate JSON
    setTimeout(() => setStep(3), 4000); // Send to API
    setTimeout(() => setStep(4), 6000); // Get result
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
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-yellow-500/30 bg-yellow-500/5 text-xs font-bold text-yellow-300 mb-4 tracking-wider uppercase">
          <Zap size={12} /> Level 03
        </div>
        <h2 className="text-3xl md:text-4xl font-bold mb-4">关卡 3：透视工具调用 (Function Calling)</h2>
        <p className="text-gray-400 text-lg max-w-xl mx-auto font-light leading-relaxed">
          大模型自己是不能上网的，它是怎么查资料的？点击按钮看"X光透视"。
        </p>
      </div>

      <div className="glass-panel card-highlight-top p-8 md:p-10 rounded-3xl relative overflow-hidden mb-12"
           style={{'--highlight-color': '#eab308'} as React.CSSProperties}>
        
        {/* Connection paths */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-15" preserveAspectRatio="none">
          <path d="M 25% 50% L 50% 50% L 75% 50%" stroke="#eab308" strokeWidth="2" strokeDasharray="5 5" fill="none" />
        </svg>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 items-stretch relative z-10">
          
          {/* Box 1: LLM Brain */}
          <div className="flex flex-col items-center">
            <div className="glass-panel card-highlight-top w-full bg-blue-900/10 border-blue-500/25 rounded-2xl p-8 flex flex-col items-center text-center h-56"
                 style={{'--highlight-color': '#3b82f6'} as React.CSSProperties}>
              <div className="bg-gradient-to-br from-blue-600 to-blue-500 p-3.5 rounded-xl mb-6 shadow-lg shadow-blue-500/25">
                <span className="font-bold text-lg text-white">LLM 大脑</span>
              </div>
              {step === 0 && (
                <button onClick={triggerProcess} className="px-5 py-2.5 bg-blue-500 hover:bg-blue-400 rounded-xl text-sm font-bold mt-4 animate-pulse transition-all shadow-[0_0_15px_rgba(59,130,246,0.3)] hover:shadow-[0_0_25px_rgba(59,130,246,0.4)]">
                  发送："帮我查学城文档"
                </button>
              )}
              {step >= 1 && (
                <div className="text-sm text-blue-300 mt-2 px-4 py-3 bg-blue-950/30 rounded-xl border border-blue-800/30">
                  <p className="leading-relaxed">思考：用户要查文档，我需要构造一个搜索指令...</p>
                </div>
              )}
            </div>
            {/* Footer tag */}
            <div className="mt-auto pt-4 w-full">
              <div className="flex items-center gap-2 text-gray-600 text-sm justify-center">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-500/60"></div>
                语言理解与指令生成
              </div>
            </div>
          </div>

          {/* Box 2: The Translation / JSON Flight */}
          <div className="flex flex-col items-center justify-center h-56 relative">
            <AnimatePresence mode="wait">
              {step === 2 && (
                <motion.div 
                  key="json-flight"
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.5 }}
                  className="bg-gray-800/90 backdrop-blur-sm border border-yellow-500/40 p-5 rounded-2xl shadow-2xl shadow-yellow-500/10 z-20 absolute"
                >
                  <div className="flex items-center gap-2 mb-3 text-yellow-400 border-b border-yellow-500/20 pb-2">
                    <FileJson size={16} /> <span className="text-xs font-bold font-mono tracking-wider">工具调用指令</span>
                  </div>
                  <pre className="text-xs text-green-400 font-mono text-left leading-relaxed">
{`{
  "tool": "search_km",
  "query": "学城文档"
}`}
                  </pre>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div 
                  key="send-json"
                  initial={{ x: -100, opacity: 1 }}
                  animate={{ x: 100, opacity: 0 }}
                  transition={{ duration: 1.5, ease: "easeInOut" }}
                  className="bg-gray-800/90 backdrop-blur-sm border border-gray-600 p-3 rounded-xl shadow-2xl z-20 absolute flex items-center gap-2"
                >
                  <FileJson size={18} className="text-yellow-400" />
                  <ArrowRight size={16} className="text-white" />
                </motion.div>
              )}

              {step === 4 && (
                <motion.div 
                  key="return-data"
                  initial={{ x: 100, opacity: 0 }}
                  animate={{ x: -100, opacity: 1 }}
                  transition={{ duration: 1.5, ease: "easeInOut" }}
                  className="bg-gray-800/90 backdrop-blur-sm border border-green-500/40 p-3 rounded-xl shadow-2xl shadow-green-500/10 z-20 absolute flex items-center gap-2"
                >
                  <span className="text-xs font-medium text-green-300">文档数据</span>
                  <ArrowRight size={16} className="text-white rotate-180" />
                </motion.div>
              )}
            </AnimatePresence>

            {step === 0 || step === 1 ? (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-gray-600 text-sm">等待数据传输...</div>
              </div>
            ) : null}
            
            {/* Footer tag */}
            <div className="mt-auto pt-4 w-full absolute -bottom-1 left-0 right-0">
              <div className="flex items-center gap-2 text-gray-600 text-sm justify-center">
                <div className="w-1.5 h-1.5 rounded-full bg-yellow-500/60"></div>
                JSON 格式化中间层
              </div>
            </div>
          </div>

          {/* Box 3: MCP Server / External World */}
          <div className="flex flex-col items-center">
            <div className={`glass-panel card-highlight-top w-full border rounded-2xl p-8 flex flex-col items-center text-center h-56 transition-all duration-500 ${step >= 3 ? 'bg-purple-900/10 border-purple-500/30' : 'bg-gray-900/30 border-gray-700/50'}`}
                 style={{'--highlight-color': step >= 3 ? '#a855f7' : '#374151'} as React.CSSProperties}>
              <div className={`p-3.5 rounded-xl mb-6 transition-all duration-500 ${step >= 3 ? 'bg-gradient-to-br from-purple-600 to-purple-500 shadow-lg shadow-purple-500/25' : 'bg-gray-700'}`}>
                <Database size={26} className={step >= 3 ? 'text-white' : 'text-gray-400'} />
              </div>
              <span className="font-bold text-lg mb-2 text-white">学城 API</span>
              
              {step === 3 && (
                <div className="text-sm text-purple-300 flex items-center gap-2 mt-3 px-4 py-2.5 bg-purple-950/30 rounded-xl border border-purple-800/30">
                  <Search size={14} className="animate-spin" /> 正在查询数据库...
                </div>
              )}
              {step >= 4 && (
                <div className="text-sm text-green-400 mt-3 px-4 py-2.5 bg-green-950/20 rounded-xl border border-green-800/30 font-medium">
                  ✓ 找到 15 篇相关文档
                </div>
              )}
            </div>
            {/* Footer tag */}
            <div className="mt-auto pt-4 w-full">
              <div className="flex items-center gap-2 text-gray-600 text-sm justify-center">
                <div className="w-1.5 h-1.5 rounded-full bg-purple-500/60 pulse-ring"></div>
                外部工具执行环境
              </div>
            </div>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {step >= 4 && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="flex flex-col items-center gap-8"
          >
            <div className="glass-panel card-highlight-top p-8 rounded-3xl max-w-2xl text-center"
                 style={{'--highlight-color': '#eab308'} as React.CSSProperties}>
              <p className="text-gray-300 text-[15px] leading-relaxed">
                这就是核心秘密！大模型不是自己去上网，而是<strong className="text-yellow-400">把人类语言翻译成一段 JSON 代码</strong>，交给外部的工具服务 (比如 MCP Server) 去执行，再把结果拿回来分析。
              </p>
              <div className="mt-auto pt-6 border-t border-white/5 mt-6">
                <div className="flex items-center justify-center gap-2 text-gray-500 text-sm">
                  <div className="w-1.5 h-1.5 rounded-full bg-yellow-500 pulse-ring"></div>
                  Function Calling 是 Agent 的核心桥梁
                </div>
              </div>
            </div>
            <button onClick={onNext} className="group btn-cta flex items-center justify-center gap-2 px-8 py-4 bg-yellow-600 hover:bg-yellow-500 text-white rounded-full font-semibold text-[15px] transition-all shadow-[0_0_20px_rgba(234,179,8,0.3)] hover:shadow-[0_0_35px_rgba(234,179,8,0.45)] hover:-translate-y-0.5">
              那它是怎么判断结果对不对的？ <ChevronRight size={18} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
