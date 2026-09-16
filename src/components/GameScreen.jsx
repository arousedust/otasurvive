import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Zap, DollarSign, Tag } from 'lucide-react';

const TAG_LABELS = {
  debt:       { label: '负债',     color: 'bg-red-500/20 text-red-300 border-red-500/40' },
  sick:       { label: '生病',     color: 'bg-yellow-500/20 text-yellow-300 border-yellow-500/40' },
  broke:      { label: '破产',     color: 'bg-red-700/20 text-red-200 border-red-700/40' },
  warned:     { label: '被警告',   color: 'bg-orange-500/20 text-orange-300 border-orange-500/40' },
  bruised:    { label: '带伤',     color: 'bg-purple-500/20 text-purple-300 border-purple-500/40' },
  scalper:    { label: '黄牛',     color: 'bg-gray-500/20 text-gray-300 border-gray-500/40' },
  asshole:    { label: '缺德',     color: 'bg-rose-700/20 text-rose-200 border-rose-700/40' }
};

function ResourceBar({ icon, value, color }) {
  const pct = Math.max(0, Math.min(100, value));
  const isLow = pct <= 25;
  return (
    <div className="flex-1">
      <div className="flex items-center justify-between mb-1">
        <span className={`flex items-center gap-1 text-xs ${isLow ? 'text-red-400 animate-pulse' : 'text-gray-400'}`}>
          {icon} <span className="font-cyber">{Math.round(value)}</span>
        </span>
      </div>
      <div className="h-2 bg-idol-dim rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-500 ${isLow ? 'bg-red-500' : color}`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

// 旁白弹窗 toast
function NarrationToast({ toast }) {
  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          key={toast.id}
          initial={{ opacity: 0, y: 20, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -10, scale: 0.98 }}
          transition={{ duration: 0.3 }}
          className="fixed left-1/2 -translate-x-1/2 bottom-24 z-50 w-[90%] max-w-md"
        >
          <div className="relative bg-idol-bg/95 border border-idol-pink/50 rounded-lg px-4 py-3 shadow-neon-pink backdrop-blur-sm">
            <div className="absolute left-0 top-0 bottom-0 w-1 bg-idol-pink rounded-l-lg" />
            <p className="text-sm text-gray-200 leading-relaxed font-cn pl-2 italic">
              {toast.message}
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function GameScreen({ turn, stats, tags, currentEvent, onOptionClick, toast }) {
  return (
    <div className="min-h-screen flex flex-col px-4 py-5 scanline-bg relative max-w-2xl mx-auto">
      {/* 旁白弹窗 */}
      <NarrationToast toast={toast} />

      {/* 顶部：周数 */}
      <div className="flex items-center justify-between mb-3 z-10">
        <span className="text-xs font-cyber text-gray-500">SURVIVAL</span>
        <span className="text-2xl font-black text-idol-pink">
          第 <span className="text-4xl">{turn}</span> 周
        </span>
        <span className="text-xs font-cyber text-gray-500">WEEK</span>
      </div>

      {/* 资源栏 */}
      <div className="flex gap-3 mb-3 bg-idol-panel/60 rounded-lg p-3 border border-idol-dim z-10">
        <ResourceBar icon={<DollarSign size={14} className="text-yellow-400" />} value={stats.money} color="bg-yellow-400" />
        <ResourceBar icon={<Heart size={14} className="text-pink-400" />} value={stats.mental} color="bg-pink-400" />
        <ResourceBar icon={<Zap size={14} className="text-idol-neon" />} value={stats.energy} color="bg-idol-neon" />
      </div>

      {/* 状态标签 */}
      {tags.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mb-3 z-10">
          {tags.map(t => {
            const meta = TAG_LABELS[t] || { label: t, color: 'bg-gray-700 text-gray-300 border-gray-600' };
            return (
              <span key={t} className={`text-[10px] px-2 py-0.5 rounded-full border ${meta.color} flex items-center gap-1`}>
                <Tag size={8} /> {meta.label}
              </span>
            );
          })}
        </div>
      )}

      {/* 事件文本 + 选项 */}
      <div className="flex-1 flex flex-col justify-center z-10 mt-4">
        <AnimatePresence mode="wait">
          {currentEvent && (
            <motion.div
              key={currentEvent.id + turn}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.25 }}
            >
              {/* 事件标记 */}
              {currentEvent.isChainEvent && (
                <div className="mb-2 inline-block text-[10px] font-cyber text-idol-cyan border border-idol-cyan/40 px-2 py-0.5 rounded">
                  ▸ CHAIN EVENT
                </div>
              )}

              <p className="text-lg md:text-xl leading-relaxed mb-6 text-gray-100 font-cn">
                {currentEvent.text}
              </p>

              <div className="space-y-3">
                {currentEvent.options.map((opt, i) => (
                  <motion.button
                    key={i}
                    whileHover={{ x: 4 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => onOptionClick(opt)}
                    className="w-full text-left px-4 py-3 bg-idol-panel hover:bg-idol-pink/10 border border-idol-dim hover:border-idol-pink/60 rounded-md transition-all btn-press group"
                  >
                    <span className="text-gray-100 group-hover:text-idol-pink transition-colors">
                      <span className="text-idol-pink font-cyber mr-2 text-xs">{'>'}</span>
                      {opt.text}
                    </span>
                    {opt.nextEventId && (
                      <span className="ml-2 text-[10px] text-idol-cyan font-cyber">↻</span>
                    )}
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="mt-4 text-center text-[10px] text-gray-700 font-cyber z-10">
        // 资源归零即退圈 · 慎重选择
      </div>
    </div>
  );
}
