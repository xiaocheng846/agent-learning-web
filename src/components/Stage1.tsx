import { useState } from 'react';
import { motion } from 'framer-motion';
import { Brain, Bot, CloudSun, AlertCircle, CheckCircle2, ChevronRight, MessageSquare, Zap, Sparkles } from 'lucide-react';

export default function Stage1({ onNext }: { onNext: () => void }) {
  const [step] = useState(0); // controls animation sequence

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="w-full max-w-5xl mx-auto px-6 pb-24"
    >
      
      {/* Header */}
      <div className="text-center mb-16 pt-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-blue-500/30 bg-blue-500/5 text-xs font-bold text-blue-400 mb-4 tracking-wider uppercase">
          <Zap size={12} /> Level 01
        </div>
        <h2 className="text-3xl md:text-4xl font-bold mb-4">什么是 Agent？</h2>
        <p className="text-gray-400 text-lg max-w-xl mx-auto font-light">
          对比一下"普通聊天机器人"和"Agent"面对同一个问题的不同反应。
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-10 items-stretch">
        
        {/* Left: Traditional LLM */}
        <div className="glass-panel card-highlight-top rounded-3xl p-8 flex flex-col relative group overflow-hidden"
             style={{'--highlight-color': '#6b7280'} as React.CSSProperties}>
          
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-xl font-bold text-gray-300 flex items-center gap-2">
                <Brain size={22} className="text-gray-500" /> 普通大语言模型
              </h3>
            </div>
            <span className="px-2 py-1 rounded-md bg-gray-800 text-[10px] font-bold text-gray-500 uppercase tracking-wider">Legacy</span>
          </div>

          {/* Chat Bubble */}
          <div className="flex-1 space-y-5">
            <div className="bg-blue-900/30 border border-blue-800/40 p-5 rounded-2xl ml-8 shadow-sm shadow-black/20 backdrop-blur-sm">
              <p className="text-blue-100/90 font-medium flex items-start gap-3 leading-relaxed">
                <MessageSquare size={18} className="mt-0.5 flex-shrink-0 text-blue-400" /> 
                "今天北京天气怎么样？"
              </p>
            </div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.7 }}
              className="bg-red-950/15 border border-red-900/25 p-5 rounded-2xl mr-8 backdrop-blur-sm"
            >
              <div className="flex items-start gap-4">
                <AlertCircle className="text-red-500/80 mt-0.5 flex-shrink-0" size={20} />
                <div className="space-y-2">
                  <p className="text-gray-300 text-[15px] leading-relaxed">
                    抱歉，我是一个语言模型，无法获取实时的网络信息。我的知识截止于 2024 年...
                  </p>
                  <div className="inline-block px-2 py-0.5 rounded bg-red-900/30 text-red-300 text-[11px] font-mono">
                    Error: No internet access
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
          
          {/* Footer Tag */}
          <div className="mt-auto pt-6 border-t border-white/5">
            <div className="flex items-center gap-2 text-gray-600 text-sm">
              <div className="w-1.5 h-1.5 rounded-full bg-red-500/50"></div>
              被锁在黑盒里的超级百科全书
            </div>
          </div>
        </div>

        {/* Right: Agent */}
        <div className="glass-panel card-highlight-top rounded-3xl p-8 flex flex-col relative overflow-hidden gradient-border"
             style={{'--highlight-color': '#3b82f6'} as React.CSSProperties}>
          
          {/* Glow effect on hover */}
          <div className="absolute -inset-[1px] rounded-3xl bg-gradient-to-br from-blue-500/5 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 pointer-events-none"></div>

          <div className="relative z-10 flex items-center justify-between mb-8">
            <div>
              <h3 className="text-xl font-bold text-blue-200 flex items-center gap-2">
                <Bot size={22} className="text-blue-400 drop-shadow-[0_0_8px_rgba(59,130,246,0.5)]" /> AI Agent (智能体)
              </h3>
            </div>
            <span className="px-2 py-1 rounded-md bg-blue-500/10 border border-blue-500/30 text-[10px] font-bold text-blue-300 uppercase tracking-wider flex items-center gap-1">
              <Sparkles size={10} /> Next Gen
            </span>
          </div>

          {/* Chat Bubble */}
          <div className="flex-1 space-y-5 z-10">
            <div className="bg-blue-900/30 border border-blue-700/40 p-5 rounded-2xl ml-8 shadow-sm shadow-blue-900/20 backdrop-blur-sm">
              <p className="text-blue-100/90 font-medium flex items-start gap-3 leading-relaxed">
                <MessageSquare size={18} className="mt-0.5 flex-shrink-0 text-blue-400" /> 
                "今天北京天气怎么样？"
              </p>
            </div>
            
            <div className="relative">
              {/* Tool Calling Animation */}
              {step >= 0 && (
                <motion.div 
                  initial={{ opacity: 0, height: 0, marginTop: 0 }}
                  animate={{ opacity: 1, height: 'auto', marginTop: 16 }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                  className="bg-purple-950/20 border border-purple-500/20 p-4 rounded-2xl backdrop-blur-sm"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-purple-300 font-mono flex items-center gap-2 font-medium">
                      <motion.span animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 2, ease: "linear" }} className="block w-3 h-3 border-2 border-purple-400 border-t-transparent rounded-full" />
                      调用工具: getWeather("北京")
                    </span>
                    <CloudSun size={16} className="text-purple-400" />
                  </div>
                </motion.div>
              )}

              {/* Final Response */}
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 2, type: "spring", stiffness: 150 }}
                className="bg-green-950/15 border border-green-800/30 p-5 rounded-2xl backdrop-blur-sm"
              >
                <div className="flex items-start gap-4">
                  <CheckCircle2 className="text-green-400 mt-0.5 flex-shrink-0 drop-shadow-[0_0_6px_rgba(34,197,94,0.5)]" size={20} />
                  <div className="space-y-2">
                    <p className="text-green-100/90 text-[15px] leading-relaxed font-medium">
                      今天北京是晴天，气温 25°C。
                    </p>
                    <p className="text-green-400/60 text-xs font-mono">
                      Data fetched successfully
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
          
          {/* Footer Tag */}
          <div className="mt-auto pt-6 border-t border-blue-500/10">
            <div className="flex items-center gap-2 text-blue-400/80 text-sm font-medium">
              <div className="w-1.5 h-1.5 rounded-full bg-blue-500 pulse-ring"></div>
              长了"手"和"脚"的大脑，能使用工具解决问题
            </div>
          </div>
        </div>
      </div>

      {/* Bottom CTA */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3.5 }}
        className="flex justify-center mt-12"
      >
        <button onClick={onNext} className="group btn-cta flex items-center justify-center gap-2 px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white rounded-full font-semibold text-[15px] transition-all shadow-[0_0_20px_rgba(59,130,246,0.3)] hover:shadow-[0_0_35px_rgba(59,130,246,0.4)] hover:-translate-y-0.5">
          懂了！看看 Agent 是由什么组成的 <ChevronRight size={18} />
        </button>
      </motion.div>
    </motion.div>
  );
}
