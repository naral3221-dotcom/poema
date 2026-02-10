'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence, useMotionValue, useTransform, animate } from 'framer-motion';
import {
  BookOpen, Brain, Trophy, Flame, Play, CheckCircle, Circle,
  MessageSquare, X, Send, ChevronRight, ChevronDown, Star,
  Zap, Target, Award, Lock, Unlock, Sparkles, GraduationCap,
  Code2, BarChart3, Lightbulb, Layers, Timer, TrendingUp,
  Users, Clock, Shield, Database, Palette, Globe, MonitorSmartphone,
} from 'lucide-react';
import { useLocale } from 'next-intl';
import { cn } from '@/lib/utils';
import type { PrototypeComponentProps } from '../types';

// ---------------------------------------------------------------------------
// Data
// ---------------------------------------------------------------------------

interface CourseLesson {
  title: string;
  duration: string;
  completed: boolean;
}

interface Course {
  title: string;
  progress: number;
  lessons: number;
  completed: number;
  color: string;
  gradient: string;
  strokeColor: string;
  icon: React.FC<{ className?: string }>;
  lessonList: CourseLesson[];
  instructor: string;
  rating: number;
  reviews: number;
  difficulty: string;
  totalHours: string;
  certificateEarned: boolean;
}

function getCourses(t: (ko: string, en: string) => string): Course[] {
  return [
    {
      title: t('Python 마스터클래스', 'Python Masterclass'),
      progress: 100,
      lessons: 24,
      completed: 24,
      color: 'from-blue-500 to-cyan-400',
      gradient: 'from-blue-500/10 to-cyan-400/10',
      strokeColor: '#3b82f6',
      icon: Code2,
      instructor: t('김도현', 'Dohyun Kim'),
      rating: 4.9,
      reviews: 1243,
      difficulty: t('중급', 'Intermediate'),
      totalHours: t('18시간', '18h'),
      certificateEarned: true,
      lessonList: [
        { title: t('변수와 자료형', 'Variables & Data Types'), duration: t('12분', '12m'), completed: true },
        { title: t('조건문과 반복문', 'Conditionals & Loops'), duration: t('15분', '15m'), completed: true },
        { title: t('함수 정의하기', 'Defining Functions'), duration: t('18분', '18m'), completed: true },
        { title: t('클래스와 객체', 'Classes & Objects'), duration: t('20분', '20m'), completed: true },
        { title: t('모듈과 패키지', 'Modules & Packages'), duration: t('14분', '14m'), completed: true },
        { title: t('파일 입출력', 'File I/O'), duration: t('16분', '16m'), completed: true },
      ],
    },
    {
      title: t('React 완벽 가이드', 'React Complete Guide'),
      progress: 65,
      lessons: 32,
      completed: 21,
      color: 'from-cyan-500 to-blue-400',
      gradient: 'from-cyan-500/10 to-blue-400/10',
      strokeColor: '#06b6d4',
      icon: MonitorSmartphone,
      instructor: t('이서연', 'Seoyeon Lee'),
      rating: 4.8,
      reviews: 892,
      difficulty: t('중급', 'Intermediate'),
      totalHours: t('24시간', '24h'),
      certificateEarned: false,
      lessonList: [
        { title: t('JSX와 컴포넌트', 'JSX & Components'), duration: t('14분', '14m'), completed: true },
        { title: t('Props와 State', 'Props & State'), duration: t('18분', '18m'), completed: true },
        { title: t('Hooks 심화', 'Advanced Hooks'), duration: t('22분', '22m'), completed: true },
        { title: t('라우팅과 네비게이션', 'Routing & Navigation'), duration: t('20분', '20m'), completed: false },
        { title: t('상태 관리 패턴', 'State Management'), duration: t('25분', '25m'), completed: false },
        { title: t('성능 최적화', 'Performance Optimization'), duration: t('18분', '18m'), completed: false },
      ],
    },
    {
      title: t('자료구조 알고리즘', 'Data Structures & Algorithms'),
      progress: 45,
      lessons: 18,
      completed: 8,
      color: 'from-violet-500 to-purple-400',
      gradient: 'from-violet-500/10 to-purple-400/10',
      strokeColor: '#8b5cf6',
      icon: Layers,
      instructor: t('박준영', 'Junyoung Park'),
      rating: 4.7,
      reviews: 567,
      difficulty: t('고급', 'Advanced'),
      totalHours: t('15시간', '15h'),
      certificateEarned: false,
      lessonList: [
        { title: t('배열과 링크드 리스트', 'Arrays & Linked Lists'), duration: t('16분', '16m'), completed: true },
        { title: t('스택과 큐', 'Stacks & Queues'), duration: t('14분', '14m'), completed: true },
        { title: t('트리와 그래프', 'Trees & Graphs'), duration: t('22분', '22m'), completed: false },
        { title: t('정렬 알고리즘', 'Sorting Algorithms'), duration: t('25분', '25m'), completed: false },
        { title: t('탐색 알고리즘', 'Search Algorithms'), duration: t('20분', '20m'), completed: false },
      ],
    },
    {
      title: t('데이터 분석 입문', 'Intro to Data Analysis'),
      progress: 30,
      lessons: 20,
      completed: 6,
      color: 'from-emerald-500 to-teal-400',
      gradient: 'from-emerald-500/10 to-teal-400/10',
      strokeColor: '#10b981',
      icon: BarChart3,
      instructor: t('최은지', 'Eunji Choi'),
      rating: 4.6,
      reviews: 421,
      difficulty: t('초급', 'Beginner'),
      totalHours: t('12시간', '12h'),
      certificateEarned: false,
      lessonList: [
        { title: t('Pandas 기초', 'Pandas Basics'), duration: t('15분', '15m'), completed: true },
        { title: t('데이터 시각화', 'Data Visualization'), duration: t('20분', '20m'), completed: true },
        { title: t('통계 분석 기본', 'Basic Statistics'), duration: t('18분', '18m'), completed: false },
        { title: t('데이터 전처리', 'Data Preprocessing'), duration: t('22분', '22m'), completed: false },
        { title: t('실전 프로젝트', 'Practice Project'), duration: t('30분', '30m'), completed: false },
      ],
    },
    {
      title: t('딥러닝 입문', 'Intro to Deep Learning'),
      progress: 12,
      lessons: 30,
      completed: 4,
      color: 'from-amber-500 to-orange-400',
      gradient: 'from-amber-500/10 to-orange-400/10',
      strokeColor: '#f59e0b',
      icon: Lightbulb,
      instructor: t('정민수', 'Minsu Jung'),
      rating: 4.8,
      reviews: 753,
      difficulty: t('고급', 'Advanced'),
      totalHours: t('28시간', '28h'),
      certificateEarned: false,
      lessonList: [
        { title: t('딥러닝이란?', 'What is Deep Learning?'), duration: t('10분', '10m'), completed: true },
        { title: t('신경망 기초', 'Neural Network Basics'), duration: t('18분', '18m'), completed: true },
        { title: t('CNN 개념', 'CNN Concepts'), duration: t('22분', '22m'), completed: false },
        { title: t('RNN과 시계열', 'RNN & Time Series'), duration: t('24분', '24m'), completed: false },
        { title: t('전이 학습', 'Transfer Learning'), duration: t('16분', '16m'), completed: false },
      ],
    },
    {
      title: t('SQL 데이터베이스 마스터', 'SQL Database Mastery'),
      progress: 0,
      lessons: 22,
      completed: 0,
      color: 'from-rose-500 to-pink-400',
      gradient: 'from-rose-500/10 to-pink-400/10',
      strokeColor: '#f43f5e',
      icon: Database,
      instructor: t('한지우', 'Jiwoo Han'),
      rating: 4.5,
      reviews: 334,
      difficulty: t('초급', 'Beginner'),
      totalHours: t('14시간', '14h'),
      certificateEarned: false,
      lessonList: [
        { title: t('SQL 기본 문법', 'SQL Basic Syntax'), duration: t('12분', '12m'), completed: false },
        { title: t('테이블 설계', 'Table Design'), duration: t('16분', '16m'), completed: false },
        { title: t('JOIN과 서브쿼리', 'JOIN & Subqueries'), duration: t('20분', '20m'), completed: false },
        { title: t('인덱스와 최적화', 'Indexes & Optimization'), duration: t('18분', '18m'), completed: false },
        { title: t('트랜잭션 관리', 'Transaction Management'), duration: t('15분', '15m'), completed: false },
      ],
    },
    {
      title: t('UI/UX 디자인 원칙', 'UI/UX Design Principles'),
      progress: 0,
      lessons: 16,
      completed: 0,
      color: 'from-fuchsia-500 to-purple-400',
      gradient: 'from-fuchsia-500/10 to-purple-400/10',
      strokeColor: '#d946ef',
      icon: Palette,
      instructor: t('윤서현', 'Seohyun Yoon'),
      rating: 4.9,
      reviews: 612,
      difficulty: t('초급', 'Beginner'),
      totalHours: t('10시간', '10h'),
      certificateEarned: false,
      lessonList: [
        { title: t('디자인 씽킹', 'Design Thinking'), duration: t('14분', '14m'), completed: false },
        { title: t('색상과 타이포그래피', 'Color & Typography'), duration: t('18분', '18m'), completed: false },
        { title: t('레이아웃 원칙', 'Layout Principles'), duration: t('16분', '16m'), completed: false },
        { title: t('사용자 리서치', 'User Research'), duration: t('20분', '20m'), completed: false },
        { title: t('프로토타이핑', 'Prototyping'), duration: t('22분', '22m'), completed: false },
      ],
    },
    {
      title: t('웹 보안 기초', 'Web Security Fundamentals'),
      progress: 0,
      lessons: 14,
      completed: 0,
      color: 'from-slate-600 to-zinc-500',
      gradient: 'from-slate-600/10 to-zinc-500/10',
      strokeColor: '#475569',
      icon: Shield,
      instructor: t('송태민', 'Taemin Song'),
      rating: 4.4,
      reviews: 198,
      difficulty: t('중급', 'Intermediate'),
      totalHours: t('11시간', '11h'),
      certificateEarned: false,
      lessonList: [
        { title: t('OWASP Top 10', 'OWASP Top 10'), duration: t('15분', '15m'), completed: false },
        { title: t('XSS와 CSRF', 'XSS & CSRF'), duration: t('20분', '20m'), completed: false },
        { title: t('인증과 인가', 'Authentication & Authorization'), duration: t('18분', '18m'), completed: false },
        { title: t('HTTPS와 암호화', 'HTTPS & Encryption'), duration: t('16분', '16m'), completed: false },
        { title: t('보안 모범 사례', 'Security Best Practices'), duration: t('14분', '14m'), completed: false },
      ],
    },
  ];
}

interface QuizQuestion {
  question: string;
  options: string[];
  correct: number;
}

function getQuizQuestions(t: (ko: string, en: string) => string): QuizQuestion[] {
  return [
    {
      question: t('Binary Search의 시간 복잡도는 무엇인가요?', 'What is the time complexity of Binary Search?'),
      options: ['O(n)', 'O(log n)', 'O(n\u00B2)', 'O(1)'],
      correct: 1,
    },
    {
      question: t('Python에서 리스트의 특징으로 올바른 것은?', 'Which is a correct characteristic of Python lists?'),
      options: [
        t('변경 불가능', 'Immutable'),
        t('순서가 없음', 'Unordered'),
        t('변경 가능하고 순서가 있음', 'Mutable and ordered'),
        t('키-값 쌍', 'Key-value pairs'),
      ],
      correct: 2,
    },
    {
      question: t('Stack의 자료 접근 방식은?', 'What is the data access method of a Stack?'),
      options: ['FIFO', 'LIFO', 'Random', 'Priority'],
      correct: 1,
    },
  ];
}

interface Badge {
  icon: React.FC<{ className?: string }>;
  label: string;
  color: string;
}

function getBadges(t: (ko: string, en: string) => string): Badge[] {
  return [
    { icon: Flame, label: t('7일 연속', '7-Day Streak'), color: 'from-orange-400 to-red-500' },
    { icon: Zap, label: t('첫 퍼즉', 'First Quiz'), color: 'from-yellow-400 to-amber-500' },
    { icon: Star, label: t('퀴즈 마스터', 'Quiz Master'), color: 'from-blue-400 to-indigo-500' },
    { icon: Trophy, label: t('완주 챔피언', 'Course Champion'), color: 'from-emerald-400 to-teal-500' },
  ];
}

interface ChatMessage {
  role: 'user' | 'assistant';
  text: string;
}

function getInitialMessages(t: (ko: string, en: string) => string): ChatMessage[] {
  return [
    { role: 'assistant', text: t('안녕하세요! AI 학습 도우미입니다. 무엇을 도와드릴까요?', 'Hi! I\'m your AI learning assistant. How can I help you?') },
  ];
}

function getAiResponses(t: (ko: string, en: string) => string): string[] {
  return [
    t('좋은 질문이에요! Binary Search는 정렬된 배열에서 O(log n) 시간으로 탐색합니다.', 'Great question! Binary Search finds elements in O(log n) time in a sorted array.'),
    t('네, Stack은 LIFO(Last In First Out) 방식으로 동작해요.', 'Yes, a Stack operates in LIFO (Last In First Out) order.'),
    t('Python 리스트는 변경 가능(mutable)하고 순서가 있는 자료구조입니다.', 'Python lists are mutable and ordered data structures.'),
    t('딥러닝은 신경망을 여러 층으로 쌓아 복잡한 패턴을 학습하는 방법이에요!', 'Deep learning stacks neural network layers to learn complex patterns!'),
  ];
}

// ---------------------------------------------------------------------------
// Sub-components
// ---------------------------------------------------------------------------

/** Animated SVG progress ring with strokeDashoffset animation */
function ProgressRing({
  progress,
  size = 80,
  stroke = 6,
  color = '#6366f1',
}: {
  progress: number;
  size?: number;
  stroke?: number;
  color?: string;
}) {
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (progress / 100) * circumference;

  return (
    <svg width={size} height={size} className="-rotate-90">
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        fill="none"
        stroke="#e2e8f0"
        strokeWidth={stroke}
      />
      <motion.circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        fill="none"
        stroke={color}
        strokeWidth={stroke}
        strokeLinecap="round"
        strokeDasharray={circumference}
        initial={{ strokeDashoffset: circumference }}
        animate={{ strokeDashoffset: offset }}
        transition={{ duration: 1.4, ease: 'easeOut' }}
      />
    </svg>
  );
}

/** Geometric SVG icon for a course (no emoji) */
function CourseIcon({ icon: Icon, gradient }: { icon: React.FC<{ className?: string }>; gradient: string }) {
  return (
    <div className={cn('w-10 h-10 rounded-xl bg-gradient-to-br flex items-center justify-center', gradient)}>
      <Icon className="w-5 h-5 text-current opacity-80" />
    </div>
  );
}

/** Animated number counter with spring physics */
function AnimatedCounter({ value, suffix = '' }: { value: number; suffix?: string }) {
  const motionVal = useMotionValue(0);
  const rounded = useTransform(motionVal, (v) => Math.round(v));
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const controls = animate(motionVal, value, {
      type: 'spring',
      stiffness: 60,
      damping: 20,
      mass: 1,
    });
    const unsubscribe = rounded.on('change', (v) => setDisplay(v));
    return () => {
      controls.stop();
      unsubscribe();
    };
  }, [value, motionVal, rounded]);

  return (
    <span>
      {display}
      {suffix}
    </span>
  );
}

/** Typing indicator (three bouncing dots) */
function TypingIndicator() {
  return (
    <div className="flex items-center gap-1 px-3 py-2">
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className="w-1.5 h-1.5 rounded-full bg-slate-400"
          animate={{ y: [0, -4, 0] }}
          transition={{
            duration: 0.5,
            repeat: Infinity,
            delay: i * 0.15,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
}

/** Confetti burst particles */
function ConfettiBurst({ active }: { active: boolean }) {
  const particles = Array.from({ length: 18 }, (_, i) => {
    const angle = (i / 18) * 360;
    const rad = (angle * Math.PI) / 180;
    const distance = 40 + Math.random() * 30;
    const colors = ['#f59e0b', '#10b981', '#6366f1', '#ef4444', '#3b82f6', '#ec4899'];
    return {
      x: Math.cos(rad) * distance,
      y: Math.sin(rad) * distance,
      color: colors[i % colors.length],
      size: 3 + Math.random() * 3,
      rotation: Math.random() * 360,
    };
  });

  if (!active) return null;

  return (
    <div className="absolute inset-0 pointer-events-none flex items-center justify-center overflow-visible z-10">
      {particles.map((p, i) => (
        <motion.span
          key={i}
          className="absolute rounded-sm"
          style={{
            width: p.size,
            height: p.size,
            backgroundColor: p.color,
          }}
          initial={{ x: 0, y: 0, opacity: 1, scale: 1, rotate: 0 }}
          animate={{
            x: p.x,
            y: p.y,
            opacity: 0,
            scale: 0.3,
            rotate: p.rotation,
          }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        />
      ))}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Main Component
// ---------------------------------------------------------------------------

export function EdutechPlatform({ deviceMode }: PrototypeComponentProps) {
  const isMobile = deviceMode === 'mobile';
  const locale = useLocale();
  const t = (ko: string, en: string) => locale === 'ko' ? ko : en;

  // -- Locale-aware data --
  const courses = getCourses(t);
  const quizQuestions = getQuizQuestions(t);
  const badges = getBadges(t);
  const aiResponses = getAiResponses(t);

  // -- State --
  const [activeTab, setActiveTab] = useState<'dashboard' | 'courses'>('dashboard');
  const [expandedCourse, setExpandedCourse] = useState<number | null>(null);
  const [quizIndex, setQuizIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [correctBurst, setCorrectBurst] = useState(false);
  const [wrongShake, setWrongShake] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>(() => getInitialMessages(t));
  const [isTyping, setIsTyping] = useState(false);
  const [xp, setXp] = useState(680);
  const [streak, setStreak] = useState(7);
  const [unlockedBadges, setUnlockedBadges] = useState<Set<number>>(new Set([0, 1]));
  const [streakBounce, setStreakBounce] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);
  const aiResponseIdx = useRef(0);

  const xpForLevel = 1000;
  const currentLevel = Math.floor(xp / xpForLevel) + 1;
  const xpInLevel = xp % xpForLevel;
  const xpPercent = (xpInLevel / xpForLevel) * 100;
  const nearLevelUp = xpPercent > 80;

  // Scroll chat to bottom
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  // -- Handlers --
  const gainXp = useCallback(
    (amount: number) => {
      setXp((prev) => prev + amount);
      setStreak((prev) => prev + 1);
      setStreakBounce(true);
      setTimeout(() => setStreakBounce(false), 600);
    },
    [],
  );

  const handleAnswer = useCallback(
    (idx: number) => {
      if (showResult) return;
      setSelectedAnswer(idx);
      setShowResult(true);
      const isCorrect = idx === quizQuestions[quizIndex].correct;
      if (isCorrect) {
        setCorrectBurst(true);
        gainXp(25);
        setTimeout(() => setCorrectBurst(false), 800);
      } else {
        setWrongShake(true);
        setTimeout(() => setWrongShake(false), 500);
      }
    },
    [showResult, quizIndex, gainXp],
  );

  const handleNextQuestion = useCallback(() => {
    setQuizIndex((prev) => (prev + 1) % quizQuestions.length);
    setSelectedAnswer(null);
    setShowResult(false);
    setCorrectBurst(false);
  }, []);

  const handleChat = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      if (!chatInput.trim()) return;
      const userMsg = chatInput.trim();
      setChatInput('');
      setMessages((prev) => [...prev, { role: 'user', text: userMsg }]);
      setIsTyping(true);
      setTimeout(() => {
        setIsTyping(false);
        const response = aiResponses[aiResponseIdx.current % aiResponses.length];
        aiResponseIdx.current += 1;
        setMessages((prev) => [...prev, { role: 'assistant', text: response }]);
      }, 1200);
    },
    [chatInput],
  );

  const toggleBadge = useCallback(
    (idx: number) => {
      setUnlockedBadges((prev) => {
        const next = new Set(prev);
        if (next.has(idx)) {
          next.delete(idx);
        } else {
          next.add(idx);
          gainXp(50);
        }
        return next;
      });
    },
    [gainXp],
  );

  // -- Tab data for layoutId --
  const tabs = [
    { key: 'dashboard' as const, label: t('대시보드', 'Dashboard') },
    { key: 'courses' as const, label: t('코스', 'Courses') },
  ];

  const currentQuiz = quizQuestions[quizIndex];

  // =========================================================================
  // Render
  // =========================================================================

  return (
    <div className="bg-slate-50 font-sans text-slate-900 min-h-[600px] relative overflow-hidden select-none">
      {/* ----------------------------------------------------------------- */}
      {/* TOP NAV                                                            */}
      {/* ----------------------------------------------------------------- */}
      <nav
        className={cn(
          'flex items-center justify-between bg-white/80 backdrop-blur-md border-b border-slate-200/60 px-6 py-3 sticky top-0 z-30',
          isMobile && 'px-4 py-2.5',
        )}
      >
        {/* Brand */}
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-indigo-500 to-blue-500 flex items-center justify-center">
            <GraduationCap className="w-4 h-4 text-white" />
          </div>
          <span className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-blue-500 text-sm">
            EduLearn
          </span>
        </div>

        {/* Right side: streak, xp mini, avatar */}
        <div className="flex items-center gap-3">
          {/* Streak */}
          <motion.div
            className="flex items-center gap-1 text-sm text-amber-500 font-semibold"
            animate={streakBounce ? { scale: [1, 1.3, 1] } : {}}
            transition={{ duration: 0.4, ease: 'easeInOut' }}
          >
            <motion.div
              animate={{ rotate: [0, -8, 8, -4, 0] }}
              transition={{ duration: 0.6, repeat: Infinity, repeatDelay: 3, ease: 'easeInOut' }}
            >
              <Flame className="w-4 h-4 fill-amber-400 text-amber-500" />
            </motion.div>
            <AnimatedCounter value={streak} />
          </motion.div>

          {/* Avatar with level badge */}
          <div className="relative">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-white text-xs font-bold ring-2 ring-white">
              H
            </div>
            <div className="absolute -bottom-1 -right-1 bg-gradient-to-r from-amber-400 to-yellow-300 text-[9px] font-bold text-amber-900 rounded-full w-4 h-4 flex items-center justify-center ring-1 ring-white">
              {currentLevel}
            </div>
          </div>
        </div>
      </nav>

      {/* ----------------------------------------------------------------- */}
      {/* XP PROGRESS BAR                                                   */}
      {/* ----------------------------------------------------------------- */}
      <div className={cn('bg-white border-b border-slate-100 px-6 py-3', isMobile && 'px-4 py-2')}>
        <div className="flex items-center gap-3">
          <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider whitespace-nowrap">
            Lv.{currentLevel}
          </span>
          <div className="flex-1 relative h-3 rounded-full bg-slate-100 overflow-hidden">
            <motion.div
              className={cn(
                'absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-indigo-500 via-violet-500 to-purple-500',
                nearLevelUp && 'shadow-[0_0_12px_rgba(99,102,241,0.5)]',
              )}
              initial={{ width: '0%' }}
              animate={{ width: `${xpPercent}%` }}
              transition={{ type: 'spring', stiffness: 50, damping: 15 }}
            />
            {nearLevelUp && (
              <motion.div
                className="absolute inset-y-0 left-0 rounded-full bg-white/30"
                animate={{ width: [`${xpPercent - 5}%`, `${xpPercent}%`] }}
                transition={{ duration: 1, repeat: Infinity, ease: 'easeInOut' }}
              />
            )}
          </div>
          <span className="text-[10px] font-semibold text-slate-500 whitespace-nowrap">
            {xpInLevel}/{xpForLevel} XP
          </span>
          <motion.div
            className="w-6 h-6 rounded-full bg-gradient-to-br from-indigo-500 to-violet-500 flex items-center justify-center"
            animate={nearLevelUp ? { scale: [1, 1.15, 1] } : {}}
            transition={{ duration: 0.8, repeat: Infinity, ease: 'easeInOut' }}
          >
            <Sparkles className="w-3 h-3 text-white" />
          </motion.div>
        </div>
      </div>

      {/* ----------------------------------------------------------------- */}
      {/* TAB SWITCHER                                                      */}
      {/* ----------------------------------------------------------------- */}
      <div className={cn('bg-white px-6 border-b border-slate-100', isMobile && 'px-4')}>
        <div className="flex gap-1 relative">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={cn(
                'relative px-4 py-2.5 text-xs font-semibold transition-colors',
                activeTab === tab.key ? 'text-indigo-600' : 'text-slate-400 hover:text-slate-600',
              )}
            >
              {tab.label}
              {activeTab === tab.key && (
                <motion.div
                  layoutId="tab-indicator"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-500 rounded-full"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* ----------------------------------------------------------------- */}
      {/* MAIN CONTENT                                                      */}
      {/* ----------------------------------------------------------------- */}
      <div className={cn('p-6 pb-20', isMobile && 'p-4 pb-20')}>
        <AnimatePresence mode="wait">
          {activeTab === 'dashboard' ? (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.25 }}
            >
              {/* ----- STATS GRID ----- */}
              <h2 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">
                {t('학습 통계', 'Learning Stats')}
              </h2>
              <div className={cn('grid gap-3 mb-8', isMobile ? 'grid-cols-2' : 'grid-cols-4')}>
                {[
                  { icon: BookOpen, label: t('수강 중', 'In Progress'), value: 3, suffix: '', bg: 'bg-blue-50', iconColor: 'text-blue-500' },
                  { icon: CheckCircle, label: t('완료 레슨', 'Completed'), value: 31, suffix: '', bg: 'bg-emerald-50', iconColor: 'text-emerald-500' },
                  { icon: Award, label: t('획득 배지', 'Badges'), value: 8, suffix: t('개', ''), bg: 'bg-amber-50', iconColor: 'text-amber-500' },
                  { icon: Flame, label: t('연속 학습', 'Streak'), value: streak, suffix: t('일', 'd'), bg: 'bg-rose-50', iconColor: 'text-rose-500' },
                ].map((stat, i) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1, type: 'spring', stiffness: 120, damping: 14 }}
                    className="rounded-2xl bg-white p-4 border border-slate-100 shadow-sm hover:shadow-md transition-shadow"
                  >
                    <div className={cn('w-9 h-9 rounded-xl flex items-center justify-center mb-2.5', stat.bg)}>
                      <stat.icon className={cn('w-4 h-4', stat.iconColor)} />
                    </div>
                    <p className="text-xl font-bold text-slate-800">
                      <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                    </p>
                    <p className="text-[11px] text-slate-400 mt-0.5">{stat.label}</p>
                  </motion.div>
                ))}
              </div>

              {/* ----- DAILY QUIZ ----- */}
              <h2 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                <Play className="w-3.5 h-3.5 text-indigo-500" /> {t('오늘의 퀴즈', 'Daily Quiz')}
              </h2>
              <motion.div
                className="rounded-2xl bg-white border border-slate-100 shadow-sm p-5 mb-8 relative overflow-hidden"
                animate={wrongShake ? { x: [0, -8, 8, -6, 6, -3, 3, 0] } : {}}
                transition={{ duration: 0.4, ease: 'easeInOut' }}
              >
                <ConfettiBurst active={correctBurst} />
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-[10px] font-bold text-indigo-500 bg-indigo-50 px-2 py-0.5 rounded-full">
                    Q{quizIndex + 1}/{quizQuestions.length}
                  </span>
                  <span className="text-[10px] text-slate-400">+25 XP</span>
                </div>
                <p className="text-sm font-semibold text-slate-800 mb-4 mt-2">
                  {currentQuiz.question}
                </p>
                <div className="grid gap-2">
                  {currentQuiz.options.map((opt, i) => {
                    const isCorrect = i === currentQuiz.correct;
                    const isSelected = selectedAnswer === i;
                    return (
                      <motion.button
                        key={i}
                        onClick={() => handleAnswer(i)}
                        disabled={showResult}
                        whileHover={!showResult ? { scale: 1.01 } : {}}
                        whileTap={!showResult ? { scale: 0.98 } : {}}
                        animate={
                          showResult && isSelected && isCorrect
                            ? { scale: [1, 1.03, 1], backgroundColor: ['#f0fdf4', '#dcfce7', '#f0fdf4'] }
                            : {}
                        }
                        transition={{ duration: 0.4, ease: 'easeInOut' }}
                        className={cn(
                          'flex items-center gap-3 rounded-xl border p-3 text-left text-sm transition-all',
                          showResult && isCorrect && 'border-emerald-300 bg-emerald-50 text-emerald-700',
                          showResult && isSelected && !isCorrect && 'border-red-300 bg-red-50 text-red-700',
                          !showResult && 'border-slate-200 hover:border-indigo-300 hover:bg-indigo-50/50',
                          showResult && !isSelected && !isCorrect && 'border-slate-100 text-slate-300',
                        )}
                      >
                        {showResult && isCorrect ? (
                          <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
                        ) : showResult && isSelected && !isCorrect ? (
                          <X className="w-4 h-4 text-red-400 shrink-0" />
                        ) : (
                          <Circle className="w-4 h-4 text-slate-300 shrink-0" />
                        )}
                        {opt}
                      </motion.button>
                    );
                  })}
                </div>
                <AnimatePresence>
                  {showResult && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="mt-4 flex items-center justify-between"
                    >
                      <p
                        className={cn(
                          'text-sm font-semibold',
                          selectedAnswer === currentQuiz.correct ? 'text-emerald-600' : 'text-red-500',
                        )}
                      >
                        {selectedAnswer === currentQuiz.correct
                          ? t('정답입니다! +25 XP', 'Correct! +25 XP')
                          : `${t('아쉬워요! 정답:', 'Wrong! Answer:')} ${currentQuiz.options[currentQuiz.correct]}`}
                      </p>
                      <motion.button
                        onClick={handleNextQuestion}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex items-center gap-1 text-xs font-semibold text-indigo-600 bg-indigo-50 hover:bg-indigo-100 px-3 py-1.5 rounded-lg transition-colors"
                      >
                        {t('다음 문제', 'Next')} <ChevronRight className="w-3 h-3" />
                      </motion.button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>

              {/* ----- ACHIEVEMENT BADGES ----- */}
              <h2 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                <Trophy className="w-3.5 h-3.5 text-amber-500" /> {t('업적 배지', 'Achievements')}
              </h2>
              <div className={cn('grid gap-3 mb-8', isMobile ? 'grid-cols-2' : 'grid-cols-4')}>
                {badges.map((badge, i) => {
                  const unlocked = unlockedBadges.has(i);
                  return (
                    <motion.button
                      key={badge.label}
                      onClick={() => toggleBadge(i)}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.1 + i * 0.08, type: 'spring', stiffness: 200 }}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className={cn(
                        'rounded-2xl border p-4 flex flex-col items-center gap-2 transition-all relative overflow-hidden',
                        unlocked
                          ? 'bg-white border-amber-200 shadow-md'
                          : 'bg-slate-50 border-slate-100 grayscale',
                      )}
                    >
                      {/* Golden glow */}
                      <AnimatePresence>
                        {unlocked && (
                          <motion.div
                            initial={{ opacity: 0, scale: 0.5 }}
                            animate={{ opacity: 0.15, scale: 1.5 }}
                            exit={{ opacity: 0 }}
                            className="absolute inset-0 bg-gradient-to-br from-amber-300 to-yellow-200 rounded-2xl"
                          />
                        )}
                      </AnimatePresence>
                      <motion.div
                        animate={
                          unlocked
                            ? { scale: [1, 1.2, 1], rotate: [0, 5, -5, 0] }
                            : { scale: [1, 1.02, 1] }
                        }
                        transition={
                          unlocked
                            ? { duration: 0.5, ease: 'easeInOut' }
                            : { duration: 2, repeat: Infinity, ease: 'easeInOut' }
                        }
                        className={cn(
                          'relative z-10 w-10 h-10 rounded-full flex items-center justify-center',
                          unlocked
                            ? `bg-gradient-to-br ${badge.color} shadow-lg`
                            : 'bg-slate-200',
                        )}
                      >
                        {unlocked ? (
                          <badge.icon className="w-5 h-5 text-white" />
                        ) : (
                          <Lock className="w-4 h-4 text-slate-400" />
                        )}
                      </motion.div>
                      <span className={cn('text-[11px] font-semibold relative z-10', unlocked ? 'text-slate-700' : 'text-slate-400')}>
                        {badge.label}
                      </span>
                      {unlocked && (
                        <motion.span
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          className="text-[9px] font-bold text-amber-600 bg-amber-50 px-1.5 py-0.5 rounded relative z-10"
                        >
                          <Unlock className="w-2.5 h-2.5 inline mr-0.5" />
                          {t('해금됨', 'Unlocked')}
                        </motion.span>
                      )}
                    </motion.button>
                  );
                })}
              </div>
            </motion.div>
          ) : (
            /* ============================================================ */
            /* COURSES TAB                                                   */
            /* ============================================================ */
            <motion.div
              key="courses"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.25 }}
            >
              {/* ----- MY LEARNING PATH ----- */}
              <h2 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-indigo-500" /> {t('나의 학습 경로', 'My Learning Path')}
              </h2>
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ type: 'spring', stiffness: 120, damping: 14 }}
                className="rounded-2xl bg-gradient-to-r from-indigo-500 via-violet-500 to-purple-500 p-[1px] mb-6"
              >
                <div className={cn(
                  'rounded-2xl bg-white p-4',
                  isMobile ? 'space-y-4' : 'flex items-center gap-6',
                )}>
                  {/* Streak reminder */}
                  <div className="flex items-center gap-3 flex-1 min-w-0">
                    <motion.div
                      animate={{ scale: [1, 1.1, 1], rotate: [0, -5, 5, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 2, ease: 'easeInOut' }}
                      className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center shrink-0"
                    >
                      <Flame className="w-5 h-5 text-white" />
                    </motion.div>
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-slate-800">
                        <AnimatedCounter value={streak} /> {t('일 연속 학습 중!', '-day streak!')}
                      </p>
                      <p className="text-[11px] text-slate-400 truncate">{t('꾸준함이 실력을 만듭니다', 'Consistency builds mastery')}</p>
                    </div>
                  </div>

                  {/* Weekly goal ring */}
                  <div className="flex items-center gap-3 flex-shrink-0">
                    <div className="relative">
                      <ProgressRing progress={80} size={48} stroke={4} color="#6366f1" />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-[10px] font-bold text-indigo-600">4/5</span>
                      </div>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-slate-700">{t('주간 목표', 'Weekly Goal')}</p>
                      <p className="text-[10px] text-slate-400">{t('이번 주 4/5 코스 진행', '4/5 courses this week')}</p>
                    </div>
                  </div>

                  {/* Recommended next */}
                  <div className={cn(
                    'flex items-center gap-3 flex-shrink-0',
                    isMobile ? 'border-t border-slate-100 pt-3' : 'border-l border-slate-100 pl-6',
                  )}>
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500/10 to-teal-400/10 flex items-center justify-center shrink-0">
                      <Globe className="w-5 h-5 text-emerald-500 opacity-80" />
                    </div>
                    <div>
                      <p className="text-[10px] text-slate-400">{t('추천 다음 코스', 'Recommended Next')}</p>
                      <p className="text-xs font-semibold text-slate-700">{t('SQL 데이터베이스 마스터', 'SQL Database Mastery')}</p>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* ----- COURSE CATALOG ----- */}
              <h2 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5 text-indigo-500" /> {t('코스 카탈로그', 'Course Catalog')}
              </h2>
              <div className={cn('grid gap-4 mb-6', isMobile ? 'grid-cols-1' : 'grid-cols-2')}>
                {courses.map((course, i) => {
                  const isExpanded = expandedCourse === i;
                  const firstIncomplete = course.lessonList.findIndex((l) => !l.completed);
                  const difficultyColor =
                    course.difficulty === t('초급', 'Beginner')
                      ? 'text-emerald-600 bg-emerald-50'
                      : course.difficulty === t('중급', 'Intermediate')
                        ? 'text-amber-600 bg-amber-50'
                        : 'text-red-600 bg-red-50';

                  return (
                    <motion.div
                      key={course.title}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.06 * i, type: 'spring', stiffness: 120 }}
                      whileHover={{ y: -3, boxShadow: '0 8px 30px rgba(0,0,0,0.08)' }}
                      className="rounded-2xl bg-white border border-slate-100 overflow-hidden cursor-pointer group shadow-sm"
                      onClick={() => setExpandedCourse(isExpanded ? null : i)}
                    >
                      {/* Gradient thumbnail area */}
                      <div className={cn('h-24 bg-gradient-to-br relative overflow-hidden', course.color)}>
                        <div className="absolute inset-0 flex items-center justify-center opacity-20">
                          <course.icon className="w-20 h-20 text-white" />
                        </div>
                        {/* Completion badge for 100% courses */}
                        {course.progress === 100 && (
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ type: 'spring', stiffness: 200, delay: 0.2 + i * 0.05 }}
                            className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm rounded-full px-2 py-0.5 flex items-center gap-1"
                          >
                            <CheckCircle className="w-3 h-3 text-emerald-500" />
                            <span className="text-[9px] font-bold text-emerald-600">{t('완료', 'Done')}</span>
                          </motion.div>
                        )}
                        {/* Certificate badge */}
                        {course.certificateEarned && (
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ type: 'spring', stiffness: 200, delay: 0.3 + i * 0.05 }}
                            className="absolute top-2 left-2 bg-white/90 backdrop-blur-sm rounded-full px-2 py-0.5 flex items-center gap-1"
                          >
                            <Award className="w-3 h-3 text-amber-500" />
                            <span className="text-[9px] font-bold text-amber-600">{t('수료증', 'Certificate')}</span>
                          </motion.div>
                        )}
                        {/* Difficulty badge bottom-right */}
                        <div className="absolute bottom-2 right-2">
                          <span className={cn('text-[9px] font-bold px-2 py-0.5 rounded-full', difficultyColor)}>
                            {course.difficulty}
                          </span>
                        </div>
                      </div>

                      <div className="p-4">
                        {/* Title & instructor */}
                        <h3 className="font-semibold text-sm text-slate-800 truncate">{course.title}</h3>
                        <div className="flex items-center gap-1.5 mt-1 mb-2.5">
                          <Users className="w-3 h-3 text-slate-300" />
                          <span className="text-[11px] text-slate-400">{course.instructor}</span>
                        </div>

                        {/* Progress bar */}
                        <div className="h-1.5 rounded-full bg-slate-100 overflow-hidden mb-2">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${course.progress}%` }}
                            transition={{ duration: 1.2, delay: 0.15 + i * 0.08, ease: 'easeOut' }}
                            className={cn('h-full rounded-full bg-gradient-to-r', course.color)}
                          />
                        </div>
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-[10px] text-slate-400">
                            {course.completed}/{course.lessons} {t('레슨', 'lessons')}
                          </span>
                          <span className="text-[10px] font-bold text-indigo-500">{course.progress}%</span>
                        </div>

                        {/* Stats row */}
                        <div className="flex items-center gap-3 mb-2">
                          <div className="flex items-center gap-1 text-[10px] text-slate-400">
                            <BookOpen className="w-3 h-3" />
                            {course.lessons} {t('레슨', 'lessons')}
                          </div>
                          <div className="flex items-center gap-1 text-[10px] text-slate-400">
                            <Clock className="w-3 h-3" />
                            {course.totalHours}
                          </div>
                        </div>

                        {/* Rating */}
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-1">
                            <div className="flex items-center gap-0.5">
                              {Array.from({ length: 5 }, (_, si) => (
                                <Star
                                  key={si}
                                  className={cn(
                                    'w-3 h-3',
                                    si < Math.floor(course.rating)
                                      ? 'text-amber-400 fill-amber-400'
                                      : si < course.rating
                                        ? 'text-amber-400 fill-amber-200'
                                        : 'text-slate-200',
                                  )}
                                />
                              ))}
                            </div>
                            <span className="text-[10px] font-semibold text-slate-600">{course.rating}</span>
                            <span className="text-[10px] text-slate-300">({course.reviews.toLocaleString()})</span>
                          </div>
                          <motion.div
                            animate={{ rotate: isExpanded ? 180 : 0 }}
                            transition={{ duration: 0.2 }}
                          >
                            <ChevronDown className="w-4 h-4 text-slate-300" />
                          </motion.div>
                        </div>
                      </div>

                      {/* Expanded detail: lesson list + course stats */}
                      <AnimatePresence>
                        {isExpanded && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3, ease: 'easeInOut' }}
                            className="overflow-hidden"
                          >
                            <div className="border-t border-slate-100">
                              {/* Course stats bar */}
                              <div className="flex items-center gap-4 px-4 py-2.5 bg-slate-50/60">
                                <div className="flex items-center gap-1 text-[10px] text-slate-500">
                                  <Clock className="w-3 h-3" />
                                  {course.totalHours}
                                </div>
                                <div className="flex items-center gap-1 text-[10px] text-slate-500">
                                  <Target className="w-3 h-3" />
                                  {course.progress}% {t('완료', 'complete')}
                                </div>
                                <div className="flex items-center gap-1 text-[10px]">
                                  {course.certificateEarned ? (
                                    <>
                                      <Award className="w-3 h-3 text-amber-500" />
                                      <span className="text-amber-600 font-semibold">{t('수료증 발급', 'Certified')}</span>
                                    </>
                                  ) : (
                                    <>
                                      <Award className="w-3 h-3 text-slate-300" />
                                      <span className="text-slate-400">{t('수료증 미발급', 'Not certified')}</span>
                                    </>
                                  )}
                                </div>
                              </div>

                              {/* Lesson list */}
                              <div className="px-4 py-3 space-y-1">
                                {course.lessonList.map((lesson, li) => {
                                  const isCurrent = li === firstIncomplete;
                                  return (
                                    <motion.div
                                      key={lesson.title}
                                      initial={{ opacity: 0, x: -10 }}
                                      animate={{ opacity: 1, x: 0 }}
                                      transition={{ delay: li * 0.06 }}
                                      className={cn(
                                        'flex items-center gap-2.5 py-1.5 px-2 rounded-lg transition-colors',
                                        isCurrent && 'bg-indigo-50/70 ring-1 ring-indigo-200/60',
                                      )}
                                    >
                                      {lesson.completed ? (
                                        <CheckCircle className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                                      ) : isCurrent ? (
                                        <motion.div
                                          animate={{ scale: [1, 1.2, 1] }}
                                          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                                        >
                                          <Play className="w-3.5 h-3.5 text-indigo-500 fill-indigo-500 shrink-0" />
                                        </motion.div>
                                      ) : (
                                        <Circle className="w-3.5 h-3.5 text-slate-300 shrink-0" />
                                      )}
                                      <span
                                        className={cn(
                                          'text-xs flex-1',
                                          lesson.completed
                                            ? 'text-slate-400 line-through'
                                            : isCurrent
                                              ? 'text-indigo-700 font-semibold'
                                              : 'text-slate-600',
                                        )}
                                      >
                                        {lesson.title}
                                      </span>
                                      <div className="flex items-center gap-1 text-[10px] text-slate-300">
                                        <Timer className="w-3 h-3" />
                                        {lesson.duration}
                                      </div>
                                    </motion.div>
                                  );
                                })}
                              </div>

                              {/* Continue learning button */}
                              {course.progress > 0 && course.progress < 100 && (
                                <div className="px-4 pb-3">
                                  <motion.button
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    onClick={(e) => e.stopPropagation()}
                                    className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-indigo-500 to-blue-500 text-white text-xs font-semibold py-2.5 rounded-xl transition-shadow hover:shadow-lg hover:shadow-indigo-500/25"
                                  >
                                    <Play className="w-3.5 h-3.5 fill-white" />
                                    {t('이어서 학습하기', 'Continue Learning')}
                                  </motion.button>
                                </div>
                              )}
                              {course.progress === 0 && (
                                <div className="px-4 pb-3">
                                  <motion.button
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    onClick={(e) => e.stopPropagation()}
                                    className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-xs font-semibold py-2.5 rounded-xl transition-shadow hover:shadow-lg hover:shadow-emerald-500/25"
                                  >
                                    <Play className="w-3.5 h-3.5 fill-white" />
                                    {t('학습 시작하기', 'Start Learning')}
                                  </motion.button>
                                </div>
                              )}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  );
                })}
              </div>

              {/* ----- COURSE OVERVIEW STATS ----- */}
              <div className={cn('grid gap-3', isMobile ? 'grid-cols-1' : 'grid-cols-3')}>
                {[
                  { icon: Target, label: t('오늘의 목표', "Today's Goal"), value: t('3 레슨 완료', '3 Lessons Done'), color: 'text-indigo-500 bg-indigo-50' },
                  { icon: TrendingUp, label: t('주간 학습량', 'Weekly Progress'), value: t('+12 레슨', '+12 Lessons'), color: 'text-emerald-500 bg-emerald-50' },
                  { icon: BarChart3, label: t('평균 점수', 'Avg. Score'), value: t('87점', '87pts'), color: 'text-amber-500 bg-amber-50' },
                ].map((item, i) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 + i * 0.1 }}
                    className="rounded-2xl bg-white border border-slate-100 p-4 flex items-center gap-3 shadow-sm"
                  >
                    <div className={cn('w-9 h-9 rounded-xl flex items-center justify-center', item.color)}>
                      <item.icon className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-400">{item.label}</p>
                      <p className="text-sm font-bold text-slate-800">{item.value}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ----------------------------------------------------------------- */}
      {/* AI CHAT ASSISTANT (floating)                                      */}
      {/* ----------------------------------------------------------------- */}
      <div className={cn('fixed bottom-4 right-4 z-40 flex flex-col items-end gap-3', isMobile && 'bottom-3 right-3')}>
        <AnimatePresence>
          {chatOpen && (
            <motion.div
              initial={{ opacity: 0, scale: 0.85, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.85, y: 20 }}
              transition={{ type: 'spring', stiffness: 300, damping: 25 }}
              className={cn(
                'rounded-2xl overflow-hidden border border-white/20 shadow-2xl',
                'bg-white/70 backdrop-blur-xl',
                isMobile ? 'w-72' : 'w-80',
              )}
            >
              {/* Chat header */}
              <div className="flex items-center justify-between bg-gradient-to-r from-indigo-500 to-blue-500 text-white px-4 py-3">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center">
                    <Brain className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <span className="text-xs font-semibold">{t('AI 학습 도우미', 'AI Study Helper')}</span>
                    <div className="flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-300 animate-pulse" />
                      <span className="text-[9px] text-white/70">{t('온라인', 'Online')}</span>
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => setChatOpen(false)}
                  className="w-6 h-6 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Chat messages */}
              <div className="h-52 overflow-y-auto p-3 space-y-2 bg-white/50">
                {messages.map((msg, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2 }}
                    className={cn(
                      'max-w-[85%] rounded-2xl px-3 py-2 text-xs leading-relaxed',
                      msg.role === 'assistant'
                        ? 'bg-slate-100 text-slate-700 rounded-bl-sm'
                        : 'bg-gradient-to-r from-indigo-500 to-blue-500 text-white ml-auto rounded-br-sm',
                    )}
                  >
                    {msg.text}
                  </motion.div>
                ))}
                {isTyping && (
                  <div className="bg-slate-100 rounded-2xl rounded-bl-sm w-fit">
                    <TypingIndicator />
                  </div>
                )}
                <div ref={chatEndRef} />
              </div>

              {/* Chat input */}
              <form
                onSubmit={handleChat}
                className="flex items-center gap-2 border-t border-slate-100 bg-white px-3 py-2.5"
              >
                <input
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder={t('질문을 입력하세요...', 'Ask a question...')}
                  className="flex-1 text-xs outline-none bg-transparent placeholder:text-slate-300"
                />
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-7 h-7 rounded-full bg-gradient-to-r from-indigo-500 to-blue-500 flex items-center justify-center text-white shrink-0"
                >
                  <Send className="w-3 h-3" />
                </motion.button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Chat toggle button */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setChatOpen(!chatOpen)}
          className="w-12 h-12 rounded-full bg-gradient-to-r from-indigo-500 to-blue-500 text-white flex items-center justify-center shadow-xl shadow-indigo-500/25"
        >
          <AnimatePresence mode="wait">
            {chatOpen ? (
              <motion.div
                key="close"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.15 }}
              >
                <X className="w-5 h-5" />
              </motion.div>
            ) : (
              <motion.div
                key="open"
                initial={{ rotate: 90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: -90, opacity: 0 }}
                transition={{ duration: 0.15 }}
              >
                <MessageSquare className="w-5 h-5" />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.button>
      </div>
    </div>
  );
}
