import { useState, useCallback, useRef } from 'react';
import { EVENT_DICT, RANDOM_POOL, HIDDEN_TAGS } from '../data/events.js';
import { generatePersona, DEATH_CAUSE } from '../data/persona.js';

const INITIAL_STATS = { money: 60, mental: 60, energy: 60 };
const INITIAL_TRAITS = { gui: 0, brahmin: 0, gachi: 0, sugarDaddy: 0, ekkai: 0 };

export function useGame() {
  const [gameState, setGameState] = useState('START'); // 'START' | 'PLAYING' | 'ENDING'
  const [turn, setTurn] = useState(1);
  const [stats, setStats] = useState(INITIAL_STATS);
  const [tags, setTags] = useState([]);
  const [traits, setTraits] = useState(INITIAL_TRAITS);
  const [currentEvent, setCurrentEvent] = useState(null);
  const [deathCause, setDeathCause] = useState('');
  const [toast, setToast] = useState(null); // { message, id }
  const [history, setHistory] = useState([]); // 已触发过的随机事件ID，避免重复

  const forcedNextId = useRef(null);
  const toastTimer = useRef(null);

  // 显示旁白 toast，持续指定秒数后自动消失
  const showToast = useCallback((message, duration = 3000) => {
    if (toastTimer.current) clearTimeout(toastTimer.current);
    const id = Date.now() + Math.random();
    setToast({ message, id });
    toastTimer.current = setTimeout(() => {
      setToast(prev => (prev && prev.id === id ? null : prev));
    }, duration);
  }, []);

  // 开始新游戏
  const startGame = useCallback(() => {
    if (toastTimer.current) clearTimeout(toastTimer.current);
    setGameState('PLAYING');
    setTurn(1);
    setStats(INITIAL_STATS);
    setTags([]);
    setTraits(INITIAL_TRAITS);
    setDeathCause('');
    setToast(null);
    setHistory([]);
    forcedNextId.current = null;
    drawEvent([], 1);
  }, []);

  // 抽取事件
  const drawEvent = useCallback((currentTags, currentTurn) => {
    // 强制跳转
    if (forcedNextId.current && EVENT_DICT[forcedNextId.current]) {
      const nextId = forcedNextId.current;
      forcedNextId.current = null;
      setCurrentEvent({ ...EVENT_DICT[nextId], id: nextId });
      return;
    }

    // 过滤可抽取的事件
    const candidates = RANDOM_POOL.filter(id => {
      const ev = EVENT_DICT[id];
      if (!ev.condition) return true;
      try {
        return ev.condition(currentTags, currentTurn);
      } catch {
        return true;
      }
    });

    if (candidates.length === 0) {
      // 兜底：用第一个事件
      const fallback = RANDOM_POOL[0];
      setCurrentEvent({ ...EVENT_DICT[fallback], id: fallback });
      return;
    }

    // 优先抽未触发过的，减少重复
    const fresh = candidates.filter(id => !history.includes(id));
    const pool = fresh.length > 0 ? fresh : candidates;

    const pickedId = pool[Math.floor(Math.random() * pool.length)];
    setHistory(prev => [...new Set([...prev, pickedId])]);
    setCurrentEvent({ ...EVENT_DICT[pickedId], id: pickedId });
  }, [history]);

  // 处理选项点击
  const handleOptionClick = useCallback((option) => {
    if (!currentEvent) return;

    // 1. 应用资源变化
    let newStats = { ...stats };
    if (option.effects) {
      for (const key of Object.keys(option.effects)) {
        newStats[key] = (newStats[key] || 0) + option.effects[key];
      }
    }

    // 2. 标签突变
    let newTags = [...tags];
    if (option.addTags) {
      for (const t of option.addTags) {
        if (!newTags.includes(t)) newTags.push(t);
      }
    }
    if (option.removeTags) {
      newTags = newTags.filter(t => !option.removeTags.includes(t));
    }

    // 3. 隐性维度累加
    let newTraits = { ...traits };
    if (option.traits) {
      for (const key of Object.keys(option.traits)) {
        newTraits[key] = (newTraits[key] || 0) + option.traits[key];
      }
    }

    // 3.5 旁白弹窗（如果有）
    if (option.toast) {
      showToast(option.toast, option.toastDuration || 3200);
    }

    // 4. 暴毙判定
    let dead = false;
    let cause = '';
    if (newStats.money <= 0) { dead = true; cause = DEATH_CAUSE.money; }
    else if (newStats.mental <= 0) { dead = true; cause = DEATH_CAUSE.mental; }
    else if (newStats.energy <= 0) { dead = true; cause = DEATH_CAUSE.energy; }

    if (dead) {
      setStats(newStats);
      setTags(newTags);
      setTraits(newTraits);
      setDeathCause(cause);
      setGameState('ENDING');
      setCurrentEvent(null);
      return;
    }

    // 5. 推进回合
    const newTurn = turn + 1;
    setStats(newStats);
    setTags(newTags);
    setTraits(newTraits);
    setTurn(newTurn);

    // 6. 事件抽卡
    if (option.nextEventId && EVENT_DICT[option.nextEventId]) {
      forcedNextId.current = option.nextEventId;
    } else {
      forcedNextId.current = null;
    }
    drawEvent(newTags, newTurn);
  }, [currentEvent, stats, tags, traits, turn, drawEvent, showToast]);

  // 生成结算身份
  const getEnding = useCallback(() => {
    const persona = generatePersona(traits);
    return { persona, turn, deathCause, traits, stats };
  }, [traits, turn, deathCause, stats]);

  // 仅返回需要显示的标签（过滤掉隐藏标签）
  const visibleTags = tags.filter(t => !HIDDEN_TAGS.includes(t));

  return {
    gameState,
    turn,
    stats,
    tags: visibleTags,
    traits,
    currentEvent,
    deathCause,
    toast,
    startGame,
    handleOptionClick,
    getEnding
  };
}
