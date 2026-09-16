import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer
} from 'recharts';
import { TRAIT_META, RARITY_STYLE } from '../data/persona.js';
import { RotateCcw, Skull, Heart } from 'lucide-react';

export default function EndingScreen({ ending, onRestart }) {
  const { persona, turn, deathCause, traits } = ending;
  const rarity = RARITY_STYLE[persona.rarity] || RARITY_STYLE['R'];

  // 雷达图数据
  const radarData = useMemo(() => {
    const maxVal = Math.max(...Object.values(traits), 50);
    return Object.keys(TRAIT_META).map(k => ({
      trait: TRAIT_META[k].name,
      value: traits[k] || 0,
      fullMark: maxVal
    }));
  }, [traits]);

  return (
    <div className="min-h-screen py-8 px-4 scanline-bg">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-md mx-auto"
      >
        {/* 票根外框 */}
        <div className="relative bg-idol-panel border-2 border-idol-pink/40 rounded-2xl overflow-hidden shadow-neon-pink">
          {/* 票根顶部锯齿 */}
          <div className="absolute top-0 left-0 right-0 h-2 flex">
            {Array.from({ length: 20 }).map((_, i) => (
              <div key={i} className="flex-1 bg-idol-bg" style={{ clipPath: 'polygon(50% 0, 100% 100%, 0 100%)' }} />
            ))}
          </div>

          {/* ========== 上半部分：客观生存报告 ========== */}
          <div className="pt-8 px-6 pb-6 border-b-2 border-dashed border-idol-dim">
            <div className="text-center mb-4">
              <p className="text-[10px] font-cyber text-gray-500 tracking-widest mb-1">SURVIVAL REPORT</p>
              <h3 className="text-lg font-bold text-gray-300 tracking-wider">客观生存报告</h3>
            </div>

            <div className="bg-idol-bg/60 rounded-lg p-4 border border-idol-dim">
              <div className="flex items-start gap-2 mb-3">
                <Skull size={16} className="text-red-400 mt-0.5 flex-shrink-0" />
                <p className="text-sm text-gray-300 leading-relaxed font-cn">
                  你在地偶圈艰难存活了
                  <span className="text-3xl font-black text-idol-pink mx-2">{turn}</span>
                  周，<br />最终因为
                  <span className="text-red-400 font-bold mx-1">{deathCause}</span>
                  而被迫退圈。
                </p>
              </div>
              <div className="text-center text-[10px] font-cyber text-gray-600 mt-2">
                — END OF RECORD —
              </div>
            </div>
          </div>

          {/* ========== 下半部分：主观身份审判 ========== */}
          <div className="px-6 py-6">
            <div className="text-center mb-4">
              <p className="text-[10px] font-cyber text-gray-500 tracking-widest mb-1">PERSONA VERDICT</p>
              <h3 className="text-lg font-bold text-idol-neon tracking-wider">主观身份审判</h3>
            </div>

            {/* 稀有度 */}
            <div className="text-center mb-2">
              <span
                className="inline-block text-xs font-cyber font-bold px-3 py-1 rounded-full border-2"
                style={{
                  color: rarity.color,
                  borderColor: rarity.color,
                  boxShadow: `0 0 12px ${rarity.glow}`
                }}
              >
                {persona.rarity}
              </span>
            </div>

            {/* 身份标签 */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.3, type: 'spring' }}
              className="text-center mb-4"
            >
              <h2
                className="text-4xl md:text-5xl font-black mb-1"
                style={{ color: rarity.color, textShadow: `0 0 20px ${rarity.glow}` }}
              >
                {persona.title}
              </h2>
              {persona.combo && (
                <p className="text-[10px] font-cyber text-idol-cyan">⬡ COMBO TITLE ⬡</p>
              )}
            </motion.div>

            {/* 雷达图 */}
            <div className="bg-idol-bg/40 rounded-lg p-3 mb-4">
              <ResponsiveContainer width="100%" height={220}>
                <RadarChart data={radarData} outerRadius="70%">
                  <PolarGrid stroke="#2a2a3a" />
                  <PolarAngleAxis
                    dataKey="trait"
                    tick={{ fill: '#9ca3af', fontSize: 11 }}
                  />
                  <PolarRadiusAxis
                    angle={90}
                    domain={[0, 'dataMax']}
                    tick={{ fill: '#4a4a5a', fontSize: 8 }}
                    stroke="#2a2a3a"
                  />
                  <Radar
                    name="Traits"
                    dataKey="value"
                    stroke="#ff2d95"
                    fill="#ff2d95"
                    fillOpacity={0.4}
                    strokeWidth={2}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>

            {/* 五维数值 */}
            <div className="grid grid-cols-5 gap-1 mb-4 text-center">
              {Object.keys(TRAIT_META).map(k => {
                const isTop = persona.topTraits?.includes(k);
                return (
                  <div key={k} className={`p-1.5 rounded ${isTop ? 'bg-idol-pink/15' : ''}`}>
                    <div className="text-[10px] text-gray-500">{TRAIT_META[k].name}</div>
                    <div className={`text-sm font-cyber font-bold ${isTop ? 'text-idol-pink' : 'text-gray-300'}`}>
                      {traits[k] || 0}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* 扎心评语 */}
            <div className="bg-idol-bg/60 rounded-lg p-4 border-l-4 border-idol-pink">
              <div className="flex items-start gap-2">
                <Heart size={14} className="text-idol-pink mt-0.5 flex-shrink-0 fill-idol-pink" />
                <p className="text-sm text-gray-200 leading-relaxed italic font-cn">
                  「{persona.quote}」
                </p>
              </div>
            </div>
          </div>

          {/* 票根底部锯齿 */}
          <div className="absolute bottom-0 left-0 right-0 h-2 flex rotate-180">
            {Array.from({ length: 20 }).map((_, i) => (
              <div key={i} className="flex-1 bg-idol-bg" style={{ clipPath: 'polygon(50% 0, 100% 100%, 0 100%)' }} />
            ))}
          </div>
        </div>

        {/* 底部操作 */}
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={onRestart}
          className="w-full mt-6 py-4 bg-idol-neon text-black font-black text-lg rounded-md shadow-neon-green btn-press flex items-center justify-center gap-2"
        >
          <RotateCcw size={18} /> 再活一次
        </motion.button>

        <p className="text-center text-[10px] text-gray-600 font-cyber mt-4">
          // セーノー! —— 再来一次!
        </p>
      </motion.div>
    </div>
  );
}
