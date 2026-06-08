import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Terminal, ChevronLeft, Rocket, Sparkles, BookOpen, Zap, RefreshCw, CodeXml, BarChart } from 'lucide-react';

const demoCases = [
  {
    id: 1,
    agentName: 'ming-dynasty-agent',
    platformName: 'XIAOHONGSHU',
    colorTheme: 'red',
    command: 'claude -p "读取素材，以\'朱元璋的童年\'写一篇小红书文章"',
    log1: '正在读取 CLAUDE.md 了解角色和规则...',
    fileRead: '素材/第一章-朱元璋的童年.md',
    log3: '分析内容并应用小红书排版模板（增加Emoji、调整字数）...',
    fileWrite: '输出/👑_朱元璋-从乞丐到皇帝的逆袭人生.md',
    title: '朱元璋：从乞丐到皇帝的逆袭人生 🚀',
    subtitle: '📌 中国历史上出身最卑微的皇帝，没有之一！',
    content: (
      <>
        朱元璋的童年，简直是"地狱模式"：<br/>
        📍 出生地：安徽凤阳的贫农家庭<br/>
        1344年，命运给了他致命一击：半个月内失去了4位亲人...
      </>
    ),
    quote: '"那时候，我连埋葬亲人的钱都没有。"',
    tags: ['#明朝', '#朱元璋', '#历史']
  },
  {
    id: 2,
    agentName: 'ming-dynasty-agent',
    platformName: 'XIAOHONGSHU',
    colorTheme: 'red',
    command: 'claude -p "读取素材，以\'鄱阳湖之战\'为主题写一篇分析笔记"',
    log1: '正在读取 CLAUDE.md 了解角色和规则...',
    fileRead: '素材/第四章-鄱阳湖之战.md',
    log3: '分析内容并应用小红书排版模板（增加Emoji、调整字数）...',
    fileWrite: '输出/⚔️_鄱阳湖之战-中国历史上最大的水战.md',
    title: '鄱阳湖之战：改变历史的36天 ⚔️',
    subtitle: '📌 这一场仗，决定了谁能统治中国！',
    content: (
      <>
        看起来朱元璋20万兵力对战陈友谅60万必输无疑？<br/>
        💡 转折点：朱元璋改用火攻战术！<br/>
        1. 准备满载火药的轻舟 🚢💥<br/>
        2. 趁东北风起时出击 🌬️
      </>
    ),
    quote: '"那一刻，鄱阳湖变成了火海。"',
    tags: ['#战争', '#以少胜多', '#军事分析']
  },
  {
    id: 3,
    agentName: 'ming-dynasty-agent',
    platformName: 'XIAOHONGSHU',
    colorTheme: 'red',
    command: 'claude -p "读取素材，总结\'高筑墙广积粮缓称王\'的职场启示"',
    log1: '正在读取 CLAUDE.md 了解角色和规则...',
    fileRead: '素材/第三章-九字真言.md',
    log3: '分析内容并应用小红书排版模板（增加Emoji、调整字数）...',
    fileWrite: '输出/💡_朱元璋的九字真言-高筑墙广积粮缓称王.md',
    title: '九字真言：职场和人生的顶级智慧 💡',
    subtitle: '📌 9个字，成就了一个王朝！',
    content: (
      <>
        🏰 高筑墙：建立核心竞争力<br/>
        🌾 广积粮：多元化积累资源<br/>
        🤫 缓称王：低调做人，高调做事<br/>
        朱元璋用12年的耐心证明了：慢，就是快。
      </>
    ),
    quote: '"枪打出头鸟，这不是懦弱，这是智慧。"',
    tags: ['#职场', '#战略思维', '#人生感悟']
  },
  {
    id: 4,
    agentName: 'frontend-expert-agent',
    platformName: 'VS CODE EDITOR',
    colorTheme: 'blue',
    command: 'claude -p "读取 src/App.tsx，修复所有的 ESLint 报错并优化动画性能"',
    log1: '正在读取项目 package.json 与 ESLint 规则...',
    fileRead: 'src/App.tsx',
    log3: '发现 useEffect 依赖缺失与渲染瓶颈，正在重构代码...',
    fileWrite: 'src/App.tsx',
    title: '✅ 代码重构与修复完成',
    subtitle: '⚙️ 共修复 3 个 Lint 警告，1 处性能瓶颈',
    content: (
      <>
        分析发现：<br/>
        1. <code>useEffect</code> 缺少 <code>timerRefs</code> 依赖<br/>
        2. 动画触发频繁导致 React 重新渲染掉帧<br/>
        已使用 <code>useCallback</code> 包装处理函数，并清理无用变量。
      </>
    ),
    quote: '"写代码最开心的事，就是终端里的 0 Errors, 0 Warnings。"',
    tags: ['#前端开发', '#性能优化', '#React']
  },
  {
    id: 5,
    agentName: 'data-analyst-agent',
    platformName: 'DATA REPORT',
    colorTheme: 'green',
    command: 'claude -p "读取 sales_Q3.csv，分析上季度数据并生成报告"',
    log1: '正在初始化沙箱环境，准备 pandas 数据分析库...',
    fileRead: 'data/sales_Q3.csv',
    log3: '清洗缺失值，计算环比增长率并生成数据透视表...',
    fileWrite: 'reports/Q3_Analysis.md',
    title: '📊 2026 Q3 销售数据洞察报告',
    subtitle: '📈 环比增长 24%，华东区表现亮眼！',
    content: (
      <>
        核心结论：<br/>
        1. 爆款单品转化率提升 15%<br/>
        2. 获客成本(CAC)下降了 8%<br/>
        建议 Q4 继续加大在下沉市场的内容投放力度，预计带来 30% 增长。
      </>
    ),
    quote: '"数据不会说谎，它只是在等待被正确地解读。"',
    tags: ['#数据分析', '#商业洞察', '#增长预测']
  }
];

const themeStyles: Record<string, any> = {
  red: { bg: 'bg-red-500/10', border: 'border-red-500/20', text: 'text-red-400', icon: BookOpen, gradient: 'from-white to-red-50', spinner: 'border-red-500' },
  blue: { bg: 'bg-blue-500/10', border: 'border-blue-500/20', text: 'text-blue-400', icon: CodeXml, gradient: 'from-white to-blue-50', spinner: 'border-blue-500' },
  green: { bg: 'bg-green-500/10', border: 'border-green-500/20', text: 'text-green-400', icon: BarChart, gradient: 'from-white to-green-50', spinner: 'border-green-500' }
};

export default function Stage6({ onPrev }: { onPrev: () => void }) {
  const [currentCaseIdx, setCurrentCaseIdx] = useState(0);
  const [running, setRunning] = useState(false);
  const [progress, setProgress] = useState(0);
  const timerRefs = useRef<ReturnType<typeof setTimeout>[]>([]);

  const currentCase = demoCases[currentCaseIdx];
  const themeStyle = themeStyles[currentCase.colorTheme || 'red'];

  const handleNextCase = () => {
    // Clear all timeouts
    timerRefs.current.forEach(clearTimeout);
    timerRefs.current = [];
    
    setCurrentCaseIdx((prev) => (prev + 1) % demoCases.length);
    setRunning(false);
    setProgress(0);
  };

  useEffect(() => {
    return () => {
      timerRefs.current.forEach(clearTimeout);
    };
  }, []);

  const startDemo = () => {
    // Clear existing timeouts
    timerRefs.current.forEach(clearTimeout);
    timerRefs.current = [];

    setRunning(true);
    setProgress(0);
    
    // Simulate progress
    const steps = [
      { p: 10, delay: 500 },
      { p: 30, delay: 1500 }, // Read files
      { p: 50, delay: 3000 }, // Analyze
      { p: 80, delay: 4500 }, // Write
      { p: 100, delay: 5500 } // Done
    ];

    steps.forEach(step => {
      const timer = setTimeout(() => {
        setProgress(step.p);
      }, step.delay);
      timerRefs.current.push(timer);
    });
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="w-full max-w-5xl mx-auto px-6 pb-24"
    >
      {/* Header */}
      <div className="text-center mb-16 pt-8 relative">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-red-500/30 bg-red-500/5 text-xs font-bold text-red-300 mb-4 tracking-wider uppercase">
          <Zap size={12} /> Level 06
        </div>
        <h2 className="text-3xl md:text-4xl font-bold mb-4">关卡 6：毕业典礼 🎓</h2>
        <p className="text-gray-400 text-lg max-w-xl mx-auto font-light leading-relaxed">
          来看看各类 Agent 在真实业务场景中是如何运转的！
        </p>
        
        <button 
          onClick={handleNextCase}
          className="absolute right-0 top-1/2 -translate-y-1/2 flex items-center gap-1.5 px-4 py-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-full text-sm font-medium transition-all border border-red-500/20 hover:-translate-y-0.5"
        >
          <RefreshCw size={14} /> 切换实战案例 ({currentCaseIdx + 1}/{demoCases.length})
        </button>
      </div>

      <div className="grid lg:grid-cols-2 gap-10 items-stretch mb-12">
        
        {/* Terminal / Agent View */}
        <div className="glass-panel card-highlight-top rounded-3xl overflow-hidden flex flex-col relative"
             style={{'--highlight-color': '#ef4444'} as React.CSSProperties}>
          
          {/* Terminal Header */}
          <div className="bg-black/60 backdrop-blur-sm px-5 py-3 border-b border-gray-800/80 flex items-center gap-2.5">
            <Terminal size={14} className="text-blue-400" />
            <span className="text-xs text-gray-400 font-mono">claude-code — {currentCase.agentName}</span>
            <div className="ml-auto flex gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-yellow-500"></div>
              <div className="w-2.5 h-2.5 rounded-full bg-green-500"></div>
              <div className="w-2.5 h-2.5 rounded-full bg-red-500"></div>
            </div>
          </div>
          
          <div className="p-5 font-mono text-sm flex-1 flex flex-col min-h-[340px] bg-black/30">
            <div className="text-blue-400 mb-3">
              $ <span className="text-white">{currentCase.command}</span>
            </div>
            
            {running && progress >= 10 && (
              <motion.div initial={{opacity:0}} animate={{opacity:1}} className="text-gray-400 mb-2 pl-2 border-l-2 border-blue-800 py-1">
                &gt; {currentCase.log1}
              </motion.div>
            )}
            
            {running && progress >= 30 && (
              <motion.div initial={{opacity:0}} animate={{opacity:1}} className="text-yellow-400 mb-2 pl-2 border-l-2 border-yellow-900/50 py-1">
                [Tool] Read: {currentCase.fileRead}
              </motion.div>
            )}
            
            {running && progress >= 50 && (
              <motion.div initial={{opacity:0}} animate={{opacity:1}} className="text-purple-400 mb-2 pl-2 border-l-2 border-purple-900/50 py-1">
                &gt; {currentCase.log3}
              </motion.div>
            )}
            
            {running && progress >= 80 && (
              <motion.div initial={{opacity:0}} animate={{opacity:1}} className="text-green-400 mb-2 pl-2 border-l-2 border-green-900/50 py-1">
                [Tool] Write: {currentCase.fileWrite}
              </motion.div>
            )}
            
            {running && progress >= 100 && (
              <motion.div initial={{opacity:0}} animate={{opacity:1}} className="text-white font-bold mt-4 pt-4 border-t border-gray-800 flex items-center gap-2">
                <Sparkles size={16} className="text-yellow-400" /> 已完成！文章已生成。
              </motion.div>
            )}

            {!running && (
              <div className="mt-auto pt-8 flex justify-center">
                <button onClick={startDemo} className="flex items-center gap-2 px-5 py-2.5 bg-blue-600/20 text-blue-400 border border-blue-500/30 rounded-xl hover:bg-blue-600/40 transition-all hover:-translate-y-0.5 shadow-[0_0_15px_rgba(59,130,246,0.1)] hover:shadow-[0_0_25px_rgba(59,130,246,0.2)]">
                  <Rocket size={16} /> 运行 Agent
                </button>
              </div>
            )}
          </div>

          {/* Footer Tag */}
          <div className="px-5 pb-5">
            <div className="flex items-center gap-2 text-gray-600 text-sm pt-4 border-t border-white/5">
              <div className="w-1.5 h-1.5 rounded-full bg-blue-500 pulse-ring"></div>
              终端实时输出 — Agent 工作流可视化
            </div>
          </div>
        </div>

        {/* Output View */}
        <div className="glass-panel card-highlight-top rounded-3xl overflow-hidden flex flex-col relative"
             style={{'--highlight-color': '#ef4444'} as React.CSSProperties}>
          
          {/* Output Header */}
          <div className={`${themeStyle.bg} px-5 py-3 border-b ${themeStyle.border} flex items-center gap-2.5 transition-colors duration-500`}>
            <themeStyle.icon size={14} className={themeStyle.text} />
            <span className={`text-xs ${themeStyle.text} font-bold tracking-widest uppercase`}>{currentCase.platformName}</span>
          </div>
          
          <div className={`p-6 flex-1 bg-gradient-to-br ${themeStyle.gradient} min-h-[340px] relative transition-colors duration-500`}>
            {progress < 80 ? (
              <div className="absolute inset-0 flex items-center justify-center text-gray-400">
                {progress > 0 ? (
                  <div className="flex flex-col items-center gap-3">
                    <div className={`w-7 h-7 border-2.5 ${themeStyle.spinner} border-t-transparent rounded-full animate-spin`}></div>
                    <span className="text-sm font-medium">Agent 正在执行任务...</span>
                  </div>
                ) : (
                  <div className="flex flex-col items-center gap-2 text-gray-500">
                    <themeStyle.icon size={28} className="opacity-30" />
                    <span className="text-sm">等待 Agent 输出...</span>
                  </div>
                )}
              </div>
            ) : (
              <motion.div initial={{opacity:0, scale:0.95}} animate={{opacity:1, scale:1}} transition={{duration: 0.5}} className="h-full">
                <h1 className="text-xl font-bold mb-3 text-gray-900 leading-tight">{currentCase.title}</h1>
                <p className={`${themeStyle.text.replace('400', '600')} font-semibold text-sm mb-4`}>{currentCase.subtitle}</p>
                <p className="text-sm text-gray-700 mb-3 leading-relaxed">
                  {currentCase.content}
                </p>
                <div className="bg-gray-100 p-3.5 rounded-lg border-l-4 mb-4 shadow-sm" style={{ borderColor: currentCase.colorTheme === 'red' ? '#fca5a5' : currentCase.colorTheme === 'blue' ? '#93c5fd' : '#86efac' }}>
                  <p className="text-sm italic text-gray-600">{currentCase.quote}</p>
                </div>
                <div className={`flex gap-2 text-xs font-bold ${currentCase.colorTheme === 'red' ? 'text-red-500' : currentCase.colorTheme === 'blue' ? 'text-blue-500' : 'text-emerald-600'}`}>
                  {currentCase.tags.map((tag, idx) => (
                    <span key={idx}>{tag}</span>
                  ))}
                </div>
              </motion.div>
            )}
          </div>

          {/* Footer Tag */}
          <div className="px-6 pb-5">
            <div className="flex items-center gap-2 text-gray-600 text-sm pt-4 border-t border-white/5">
              <div className="w-1.5 h-1.5 rounded-full bg-red-500/60"></div>
              小红书风格输出预览
            </div>
          </div>
        </div>

      </div>

      {/* Conclusion Section */}
      <div className="flex flex-col items-center gap-8 mt-16">
        <div className="glass-panel card-highlight-top p-8 md:p-10 rounded-3xl max-w-3xl w-full text-center relative overflow-hidden"
             style={{'--highlight-color': '#ef4444'} as React.CSSProperties}>
          
          {/* Decorative glow */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-64 bg-gradient-to-b from-red-500/10 to-transparent rounded-full blur-3xl pointer-events-none"></div>
          
          <div className="relative z-10">
            <h3 className="text-2xl md:text-3xl font-bold mb-6 text-gradient-blue">
              恭喜你完成了这段旅程！🎉
            </h3>
            <p className="text-gray-300 leading-relaxed text-[15px] max-w-2xl mx-auto">
              回顾一下：Agent 并不是什么魔法，它只是一个被赋予了<strong className="text-red-300">目标</strong>和<strong className="text-orange-300">工具</strong>的大语言模型，通过设定好的<strong className="text-purple-300">规则(记忆)</strong>，在"思考-行动-观察"的<strong className="text-green-300">循环</strong>中不断工作，直到达成目标。
            </p>
          </div>

          <div className="mt-auto pt-6 border-t border-white/5 mt-8 relative z-10">
            <div className="flex items-center justify-center gap-2 text-gray-500 text-sm">
              <Sparkles size={14} className="text-red-400" />
              你已经掌握了 Agent 的核心原理
            </div>
          </div>
        </div>
        
        <div className="flex gap-4 flex-wrap justify-center">
          <button onClick={onPrev} className="group flex items-center gap-2 px-6 py-3.5 bg-gray-800/80 hover:bg-gray-700 text-white rounded-full font-medium transition-all hover:-translate-y-0.5 shadow-lg hover:shadow-xl border border-gray-700">
            <ChevronLeft size={18} /> 再看一遍思考原理
          </button>
          <a href="#" onClick={(e) => {e.preventDefault(); window.location.reload();}} className="group flex items-center gap-2 px-6 py-3.5 bg-gradient-to-r from-red-600 to-pink-600 hover:from-red-500 hover:to-pink-500 text-white rounded-full font-bold transition-all shadow-[0_0_20px_rgba(239,68,68,0.35)] hover:shadow-[0_0_35px_rgba(239,68,68,0.5)] hover:-translate-y-0.5">
            <Zap size={16} /> 重新开始旅程
          </a>
        </div>
      </div>

    </motion.div>
  );
}
