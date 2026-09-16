import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Zap, Skull, Sparkles } from 'lucide-react';

export default function StartScreen({ onStart }) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 scanline-bg relative">
      {/* 背景扫描线动效 */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute left-0 right-0 h-32 bg-gradient-to-b from-transparent via-idol-pink/5 to-transparent animate-scan" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center z-10"
      >
        <div className="mb-4 flex justify-center gap-2 text-idol-pink">
          <Sparkles size={20} />
          <Sparkles size={28} />
          <Sparkles size={20} />
        </div>

        <h1 className="text-5xl md:text-7xl font-black mb-3 glitch-text text-idol-pink tracking-tight">
          地下偶像
        </h1>
        <h2 className="text-3xl md:text-5xl font-black mb-2 text-idol-neon tracking-widest">
          生存法则
        </h2>
        <p className="text-gray-400 font-cyber text-sm mb-1 tracking-wider">
          IDOL SURVIVAL &amp; PERSONA TEST
        </p>
        <p className="text-gray-500 text-xs mb-10 font-cyber">
          // 负预期收益 · 慢性死亡 · 你能活几周？
        </p>

        {/* 三维资源说明 */}
        <div className="flex justify-center gap-6 mb-10 text-xs">
          <div className="flex items-center gap-1.5 text-yellow-400">
            <span className="text-base">¥</span> 金钱
          </div>
          <div className="flex items-center gap-1.5 text-pink-400">
            <Heart size={14} /> 精神
          </div>
          <div className="flex items-center gap-1.5 text-idol-neon">
            <Zap size={14} /> 体力
          </div>
        </div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
          onClick={onStart}
          className="px-10 py-4 bg-idol-pink text-black font-black text-lg rounded-md shadow-neon-pink btn-press tracking-widest"
        >
          入 场
        </motion.button>

        <div className="mt-10 max-w-md mx-auto text-gray-500 text-xs leading-relaxed border border-idol-dim rounded p-4 bg-idol-panel/50">
          <p className="text-idol-pink font-bold mb-2 flex items-center gap-1">
            <Skull size={12} /> 警告
          </p>
          <p>这是一个负预期收益的游戏。任何选择都会消耗你，没有任何选项是「正确答案」。</p>
          <p className="mt-2 text-gray-600">任一资源归零即暴毙退圈。系统会根据你的选择，生成一张专属的「身份诊断书」。</p>
        </div>

        <p className="mt-8 text-gray-700 text-[10px] font-cyber">
          // TIGER! FIRE! CYBER! FIBER! DIVER! VIBER! JAJA!
        </p>
      </motion.div>
    </div>
  );
}
