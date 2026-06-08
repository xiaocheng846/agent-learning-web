import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Target, Wrench, Brain, RefreshCw, ChevronRight, Check, Zap } from 'lucide-react';

const elements = [
  { id: 'goal', name: '目标 (Goal)', icon: Target, desc: '比如："帮我读懂这本《明朝那些事儿》，并写一篇小红书风格的读后感。"', color: 'bg-red-500', colorText: 'text-red-400' },
  { id: 'tools', name: '工具 (Tools)', icon: Wrench, desc: '比如：【文件读取】看懂原书，【网络搜索】查生僻字，【终端执行】保存文章。', color: 'bg-yellow-500', colorText: 'text-yellow-400' },
  { id: 'memory', name: '记忆 (Memory)', icon: Brain, desc: '比如：小红书需要 Emoji、需要抓人眼球的标题、现在写到第几段了？', color: 'bg-purple-500', colorText: 'text-purple-400' },
  { id: 'loop', name: '循环 (Loop)', icon: RefreshCw, desc: '比如：读第一章 → 写草稿 → 发现字数不够 → 再补充细节 → 直到写出完美文章。', color: 'bg-green-500', colorText: 'text-green-400' },
];

export default function Stage2({ onNext }: { onNext: () => void }) {
  const [installed, setInstalled] = useState<string[]>([]);

  const handleInstall = (id: string) => {
    if (!installed.includes(id)) {
      setInstalled([...installed, id]);
    }
  };

  const isComplete = installed.length === 4;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="w-full max-w-5xl mx-auto px-6 pb-24"
    >
      {/* Header */}
      <div className="text-center mb-16 pt-8">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-purple-500/30 bg-purple-500/5 text-xs font-bold text-purple-300 mb-4 tracking-wider uppercase">
          <Zap size={12} /> Level 02
        </div>
        <h2 className="text-3xl md:text-4xl font-bold mb-4">关卡 2：组装你的 Agent</h2>
        <p className="text-gray-400 text-lg max-w-xl mx-auto font-light leading-relaxed">
          点击下方的"零件"，为一个普通的大语言模型赋予 Agent 的能力。
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-12 items-center justify-center mb-16">
        
        {/* The Robot / Agent visualization */}
        <div className="glass-panel card-highlight-top rounded-3xl relative w-72 h-[380px] flex flex-col items-center justify-center overflow-hidden"
             style={{'--highlight-color': '#a855f7'} as React.CSSProperties}>
          
          <div className="absolute top-4 text-gray-500 font-mono text-sm">Agent 核心骨架</div>
          
          {/* LLM Base Core */}
          <div className="w-24 h-24 bg-blue-900/50 rounded-full flex items-center justify-center border-4 border-blue-500/60 z-10 mb-10 shadow-lg shadow-blue-500/20">
            <span className="font-bold text-blue-200 text-lg">LLM</span>
          </div>

          {/* Slots */}
          <div className="absolute inset-0 w-full h-full">
            {/* Goal slot */}
            <div className={`absolute top-14 right-7 w-14 h-14 rounded-full flex items-center justify-center transition-all duration-500 backdrop-blur-sm ${installed.includes('goal') ? 'bg-red-500/20 border-2 border-red-400 text-red-400 shadow-lg shadow-red-500/20' : 'bg-gray-800/80 border border-gray-700 text-gray-600'}`}>
              <Target size={26} />
            </div>
            {/* Memory slot */}
            <div className={`absolute top-14 left-7 w-14 h-14 rounded-full flex items-center justify-center transition-all duration-500 backdrop-blur-sm ${installed.includes('memory') ? 'bg-purple-500/20 border-2 border-purple-400 text-purple-400 shadow-lg shadow-purple-500/20' : 'bg-gray-800/80 border border-gray-700 text-gray-600'}`}>
              <Brain size={26} />
            </div>
            {/* Tools slot */}
            <div className={`absolute bottom-20 right-7 w-14 h-14 rounded-full flex items-center justify-center transition-all duration-500 backdrop-blur-sm ${installed.includes('tools') ? 'bg-yellow-500/20 border-2 border-yellow-400 text-yellow-400 shadow-lg shadow-yellow-500/20' : 'bg-gray-800/80 border border-gray-700 text-gray-600'}`}>
              <Wrench size={26} />
            </div>
            {/* Loop slot */}
            <div className={`absolute bottom-20 left-7 w-14 h-14 rounded-full flex items-center justify-center transition-all duration-500 backdrop-blur-sm ${installed.includes('loop') ? 'bg-green-500/20 border-2 border-green-400 text-green-400 shadow-lg shadow-green-500/20' : 'bg-gray-800/80 border border-gray-700 text-gray-600'}`}>
              <RefreshCw size={26} className={installed.includes('loop') ? "animate-spin-slow" : ""} />
            </div>

            {/* Connecting lines */}
            <svg className="absolute inset-0 w-full h-full -z-10" pointerEvents="none">
              <path d="M 72 72 L 144 144" stroke={installed.includes('memory') ? '#a855f7' : '#374151'} strokeWidth="2" strokeDasharray="4 4" />
              <path d="M 216 72 L 144 144" stroke={installed.includes('goal') ? '#ef4444' : '#374151'} strokeWidth="2" strokeDasharray="4 4" />
              <path d="M 72 288 L 144 200" stroke={installed.includes('loop') ? '#22c55e' : '#374151'} strokeWidth="2" strokeDasharray="4 4" />
              <path d="M 216 288 L 144 200" stroke={installed.includes('tools') ? '#eab308' : '#374151'} strokeWidth="2" strokeDasharray="4 4" />
            </svg>
          </div>

          {isComplete && (
            <motion.div 
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="absolute bottom-6 bg-gradient-to-r from-purple-500 to-blue-500 text-white px-6 py-2.5 rounded-full font-bold shadow-lg shadow-purple-500/30 whitespace-nowrap z-10"
            >
              ✨ Agent 组装完毕！
            </motion.div>
          )}
        </div>

        {/* Elements to pick */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 flex-1 w-full max-w-xl">
          {elements.map((el) => {
            const isInstalled = installed.includes(el.id);
            const Icon = el.icon;
            
            return (
              <button
                key={el.id}
                onClick={() => handleInstall(el.id)}
                disabled={isInstalled}
                className={`glass-panel card-highlight-top text-left p-6 rounded-2xl transition-all duration-300 relative overflow-hidden group ${
                  isInstalled 
                    ? 'opacity-50 cursor-default' 
                    : 'cursor-pointer hover:-translate-y-1'
                }`}
                style={{'--highlight-color': isInstalled ? '#4b5563' : '#a855f7'} as React.CSSProperties}
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className={`p-2.5 rounded-xl ${isInstalled ? 'bg-gray-700 text-gray-500' : `${el.color}/20 text-white`}`}>
                    <Icon size={22} />
                  </div>
                  <h4 className="font-bold text-lg text-white">{el.name}</h4>
                </div>
                <div className={`text-sm leading-relaxed p-3 rounded-lg border ${isInstalled ? 'bg-gray-800 border-gray-700 text-gray-500' : `bg-black/30 border-white/5 text-gray-300`}`}>
                  {el.desc}
                </div>
                
                {isInstalled && (
                  <div className="absolute top-5 right-5 text-green-400">
                    <Check size={22} />
                  </div>
                )}
              </button>
            )
          })}
        </div>
      </div>

      <AnimatePresence>
        {isComplete && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="flex flex-col items-center gap-8"
          >
            <div className="glass-panel card-highlight-top p-8 rounded-3xl max-w-4xl text-left"
                 style={{'--highlight-color': '#a855f7'} as React.CSSProperties}>
              <h3 className="text-xl font-bold text-white mb-4 text-center">🎯 四大要素是如何配合工作的？</h3>
              
              <div className="bg-black/30 border border-white/5 rounded-xl p-6 space-y-4">
                <p className="text-gray-300 leading-relaxed text-sm">
                  想象你要做一道丰盛的晚餐：<br/><br/>
                  <strong className="text-red-400">【目标】</strong> 是"做出一顿好吃的红烧肉"。<br/>
                  <strong className="text-purple-400">【记忆】</strong> 记住了"昨天买的五花肉在冰箱第三层"、"我不吃香菜"。<br/>
                  <strong className="text-green-400">【循环】</strong> 是你一边炒菜一边尝味道："哎呀不够咸（观察）→ 再加点酱油（行动）→ 再尝一口（观察）"。<br/>
                  <strong className="text-yellow-400">【工具】</strong> 就是你用的菜刀、铁锅和煤气灶。
                </p>
                <p className="text-gray-300 leading-relaxed text-sm border-t border-gray-800 pt-4">
                  同理，当你告诉 Agent <strong>"帮我写一篇《明朝那些事儿》小红书文章"</strong> 时：<br/>
                  它会在脑海里记住小红书的排版规范<strong>（记忆）</strong>，然后使用文件读取和网络搜索功能<strong>（工具）</strong>查阅资料，写完一段后检查字数够不够<strong>（循环的观察）</strong>，不够就继续写<strong>（循环的行动）</strong>，直到达成最终的<strong>（目标）</strong>！
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-white/5">
                <div className="flex items-center justify-center gap-2 text-gray-500 text-sm">
                  <div className="w-1.5 h-1.5 rounded-full bg-purple-500 pulse-ring"></div>
                  四大核心组件就位，Agent 已激活
                </div>
              </div>
            </div>
            <button onClick={onNext} className="group btn-cta flex items-center justify-center gap-2 px-8 py-4 bg-purple-600 hover:bg-purple-500 text-white rounded-full font-semibold text-[15px] transition-all shadow-[0_0_20px_rgba(168,85,247,0.3)] hover:shadow-[0_0_35px_rgba(168,85,247,0.45)] hover:-translate-y-0.5">
              那么，它是怎么使用"工具"的？ <ChevronRight size={18} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
