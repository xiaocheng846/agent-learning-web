import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Triangle, AlertTriangle, CheckCircle, HelpCircle, ChevronRight, Zap } from 'lucide-react';

export default function Stage4({ onNext }: { onNext: () => void }) {
  const [scenario, setScenario] = useState<number>(0); 
  // 0: Initial, 1: Checking L1, 2: Checking L2, 3: Checking L3, 4: Result

  const runScenario = () => {
    setScenario(1);
    setTimeout(() => setScenario(2), 1500);
    setTimeout(() => setScenario(3), 3000);
    setTimeout(() => setScenario(4), 4500);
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
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-green-500/30 bg-green-500/5 text-xs font-bold text-green-300 mb-4 tracking-wider uppercase">
          <Zap size={12} /> Level 04
        </div>
        <h2 className="text-3xl md:text-4xl font-bold mb-4">关卡 4：Agent 的判断金字塔</h2>
        <p className="text-gray-400 text-lg max-w-xl mx-auto font-light leading-relaxed">
          工具返回结果后，Agent 怎么知道做没做完？它有一套严密的判断逻辑。
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-10 items-stretch mb-12">
        {/* Left: Event Source */}
        <div className="glass-panel card-highlight-top p-8 rounded-3xl flex flex-col justify-between"
             style={{'--highlight-color': '#22c55e'} as React.CSSProperties}>
          <div>
            <h3 className="text-xl font-bold mb-6 text-gray-200 flex items-center gap-2">
              <Triangle size={22} className="text-green-400" /> 场景模拟
            </h3>
            <div className="bg-gray-900/60 backdrop-blur-sm p-6 rounded-2xl text-gray-300 border border-gray-700/50 space-y-4">
              <p className="leading-relaxed">
                <strong className="text-white">Agent 任务：</strong>"写一篇不少于 800 字的《明朝那些事儿》小红书文章"
              </p>
              <p className="leading-relaxed">
                <strong className="text-blue-300">刚刚执行的行动：</strong>调用“写文件”工具保存了文章草稿
              </p>
              <p className="leading-relaxed">
                <strong className="text-yellow-300">工具返回结果：</strong>
                <span className="block mt-2 px-3 py-2 bg-black/40 rounded-lg text-green-400 font-mono text-sm border border-green-500/20">
                  {`{ "success": true, "wordCount": 350 }`}
                </span>
              </p>
            </div>
          </div>
          
          {scenario === 0 ? (
            <button onClick={runScenario} className="w-full py-3.5 mt-6 bg-green-600 hover:bg-green-500 rounded-xl font-bold transition-all shadow-[0_0_15px_rgba(34,197,94,0.25)] hover:shadow-[0_0_25px_rgba(34,197,94,0.35)] hover:-translate-y-0.5">
              交给 Agent 判断
            </button>
          ) : (
            <div className="w-full py-3.5 mt-6 bg-gray-800/80 text-center rounded-xl text-gray-500 font-medium flex items-center justify-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
              Agent 正在思考中...
            </div>
          )}

          {/* Footer Tag */}
          <div className="mt-auto pt-6 border-t border-white/5 mt-6">
            <div className="flex items-center gap-2 text-gray-600 text-sm">
              <div className="w-1.5 h-1.5 rounded-full bg-green-500/60"></div>
              模拟真实场景中的异常处理流程
            </div>
          </div>
        </div>

        {/* Right: The Pyramid */}
        <div className="glass-panel card-highlight-top p-8 rounded-3xl flex flex-col justify-center items-center min-h-[380px] relative"
             style={{'--highlight-color': '#22c55e'} as React.CSSProperties}>
          <h3 className="text-lg font-bold text-gray-300 mb-8 self-start">判断金字塔</h3>
          
          <div className="flex flex-col justify-center items-center w-full relative">
            
            {/* Layer 3: Task Complete? */}
            <motion.div 
              animate={{ 
                opacity: scenario >= 3 ? 1 : 0.3,
                backgroundColor: scenario === 3 ? "rgba(234, 179, 8, 0.15)" : "rgba(31, 41, 55, 0.6)",
                borderColor: scenario === 3 ? "rgb(234, 179, 8)" : "rgb(75, 85, 99)",
                boxShadow: scenario === 3 ? "0 0 20px rgba(234,179,8,0.15)" : "none"
              }}
              className="w-36 h-18 border-2 border-b-0 rounded-t-2xl flex items-center justify-center relative z-30 transition-all duration-500 backdrop-blur-sm"
            >
              <span className="text-xs font-bold text-center leading-snug px-2">
                Layer 3<br/>目标达成？
              </span>
              {scenario === 3 && (
                <motion.div initial={{scale:0}} animate={{scale:1}} className="absolute -right-14">
                  <HelpCircle size={20} className="text-yellow-400 drop-shadow-[0_0_6px_rgba(234,179,8,0.5)]"/>
                </motion.div>
              )}
            </motion.div>

            {/* Layer 2: Result Valid? */}
            <motion.div 
              animate={{ 
                opacity: scenario >= 2 ? 1 : 0.3,
                backgroundColor: scenario === 2 ? "rgba(239, 68, 68, 0.15)" : scenario > 2 ? "rgba(239, 68, 68, 0.08)" : "rgba(31, 41, 55, 0.6)",
                borderColor: scenario >= 2 ? "rgb(239, 68, 68)" : "rgb(75, 85, 99)",
                boxShadow: scenario === 2 ? "0 0 20px rgba(239,68,68,0.15)" : "none"
              }}
              className="w-52 h-18 border-2 border-b-0 flex items-center justify-center relative z-20 transition-all duration-500 backdrop-blur-sm"
            >
              <span className="text-sm font-bold text-center leading-snug px-2">
                Layer 2<br/>结果有用吗？
              </span>
              {scenario === 2 && (
                <motion.div initial={{scale:0}} animate={{scale:1}} className="absolute -right-14">
                  <AlertTriangle size={20} className="text-red-400 drop-shadow-[0_0_6px_rgba(239,68,68,0.5)]"/>
                </motion.div>
              )}
            </motion.div>

            {/* Layer 1: Execution Success? */}
            <motion.div 
              animate={{ 
                opacity: scenario >= 1 ? 1 : 0.3,
                backgroundColor: scenario >= 1 ? "rgba(34, 197, 94, 0.12)" : "rgba(31, 41, 55, 0.6)",
                borderColor: scenario >= 1 ? "rgb(34, 197, 94)" : "rgb(75, 85, 99)",
                boxShadow: scenario >= 1 ? "0 0 20px rgba(34,197,94,0.15)" : "none"
              }}
              className="w-72 h-18 border-2 rounded-b-2xl flex items-center justify-center relative z-10 transition-all duration-500 backdrop-blur-sm"
            >
              <span className="font-bold text-center leading-snug px-2">
                Layer 1<br/>执行没报错吗？
              </span>
              {scenario >= 1 && (
                <motion.div initial={{scale:0}} animate={{scale:1}} className="absolute -right-14">
                  <CheckCircle size={20} className="text-green-400 drop-shadow-[0_0_6px_rgba(34,197,94,0.5)]"/>
                </motion.div>
              )}
            </motion.div>

          </div>

          {/* Footer Tag */}
          <div className="mt-auto pt-6 border-t border-white/5 w-full mt-6">
            <div className="flex items-center gap-2 text-gray-600 text-sm">
              <div className="w-1.5 h-1.5 rounded-full bg-green-500 pulse-ring"></div>
              自底向上的三层判断机制
            </div>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {scenario >= 4 && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="flex flex-col items-center gap-8"
          >
            <div className="glass-panel card-highlight-top p-8 rounded-3xl max-w-2xl w-full"
                 style={{'--highlight-color': '#22c55e'} as React.CSSProperties}>
              <h4 className="text-green-400 font-bold mb-4 flex items-center gap-2 text-lg">
                <CheckCircle size={20} /> Agent 最终决策：继续循环！
              </h4>
              <p className="text-gray-300 text-[15px] leading-relaxed">
                "虽然写文件工具执行成功了，也没报错（Layer 1），草稿也确实存下来了（Layer 2）。但是字数只有 350 字，没有达到要求的 800 字（Layer 3）。我不能就这么结束，我应该<strong className="text-green-300">继续搜集资料，扩写这篇文章</strong>。"
              </p>
              <div className="mt-auto pt-6 border-t border-white/5 mt-6">
                <div className="flex items-center gap-2 text-gray-500 text-sm">
                  <div className="w-1.5 h-1.5 rounded-full bg-green-500 pulse-ring"></div>
                  Agent 的自主决策能力体现于此
                </div>
              </div>
            </div>
            <button onClick={onNext} className="group btn-cta flex items-center justify-center gap-2 px-8 py-4 bg-green-600 hover:bg-green-500 text-white rounded-full font-semibold text-[15px] transition-all shadow-[0_0_20px_rgba(34,197,94,0.3)] hover:shadow-[0_0_35px_rgba(34,197,94,0.45)] hover:-translate-y-0.5">
              懂了！那它是怎么进行"深度思考"的？ <ChevronRight size={18} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
