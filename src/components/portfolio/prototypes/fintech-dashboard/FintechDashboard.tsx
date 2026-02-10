'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useTransform,
  animate,
} from 'framer-motion';
import {
  Bell,
  ArrowUpRight,
  ArrowDownRight,
  Send,
  CreditCard,
  PiggyBank,
  Wallet,
  TrendingUp,
  BarChart3,
  ChevronDown,
  Check,
  Clock,
  ShoppingCart,
  Coffee,
  Briefcase,
  Home,
  Repeat,
  X,
  Shield,
  Smartphone,
  Mail,
  MessageSquare,
  Globe,
  Moon,
  Building2,
  Lock,
  Snowflake,
  AlertTriangle,
  Gauge,
  Utensils,
  Car,
  Film,
  Zap,
  User,
} from 'lucide-react';
import { useLocale } from 'next-intl';
import { cn } from '@/lib/utils';
import type { PrototypeComponentProps } from '../types';

/* ─────────────────────────── Types ─────────────────────────── */

type NavKey = 'Dashboard' | 'Analytics' | 'Cards' | 'Settings';
type Tab = 'personal' | 'business';

interface KpiStat {
  label: string;
  value: number;
  prefix?: string;
  suffix?: string;
  delta: number;
  icon: React.ElementType;
}

interface Transaction {
  id: string;
  label: string;
  category: string;
  amount: number;
  status: 'completed' | 'pending';
  icon: React.ElementType;
  time: string;
}

/* ─────────────────────────── Data ─────────────────────────── */

type TFn = (ko: string, en: string) => string;

function getKpiData(t: TFn): Record<Tab, KpiStat[]> {
  return {
    personal: [
      { label: t('총 잔액', 'Total Balance'), value: 48250.75, prefix: '$', delta: 12.4, icon: Wallet },
      { label: t('월 수입', 'Monthly Income'), value: 8430.0, prefix: '$', delta: 5.2, icon: TrendingUp },
      { label: t('투자', 'Investments'), value: 23180.5, prefix: '$', delta: -2.1, icon: BarChart3 },
      { label: t('저축 목표', 'Savings Goal'), value: 76, suffix: '%', delta: 8.3, icon: PiggyBank },
    ],
    business: [
      { label: t('매출', 'Revenue'), value: 124800.0, prefix: '$', delta: 18.7, icon: Wallet },
      { label: t('월 거래량', 'Monthly Volume'), value: 342500.0, prefix: '$', delta: 11.3, icon: TrendingUp },
      { label: t('활성 고객', 'Active Clients'), value: 1284, delta: 6.8, icon: BarChart3 },
      { label: t('성장률', 'Growth Rate'), value: 23.5, suffix: '%', delta: 4.1, icon: PiggyBank },
    ],
  };
}

function getTransactionsData(t: TFn): Transaction[] {
  return [
    { id: 't1', label: 'Apple Store', category: t('쇼핑', 'Shopping'), amount: -249.99, status: 'completed', icon: ShoppingCart, time: t('2분 전', '2m ago') },
    { id: 't2', label: t('급여 입금', 'Salary Deposit'), category: t('수입', 'Income'), amount: 4215.0, status: 'completed', icon: Briefcase, time: t('1시간 전', '1h ago') },
    { id: 't3', label: 'Starbucks', category: t('식음료', 'Food'), amount: -6.5, status: 'completed', icon: Coffee, time: t('3시간 전', '3h ago') },
    { id: 't4', label: t('월세 납부', 'Rent Payment'), category: t('주거', 'Housing'), amount: -1850.0, status: 'pending', icon: Home, time: t('5시간 전', '5h ago') },
    { id: 't5', label: t('프리랜서 입금', 'Freelance Payment'), category: t('수입', 'Income'), amount: 1200.0, status: 'completed', icon: Briefcase, time: t('1일 전', '1d ago') },
    { id: 't6', label: 'Netflix', category: t('구독', 'Subscription'), amount: -15.99, status: 'pending', icon: Repeat, time: t('1일 전', '1d ago') },
  ];
}

const chartPoints = [
  32, 28, 35, 42, 38, 52, 48, 61, 55, 68, 72, 65, 78, 85, 80, 92,
];

/* ─────────────────────────── Animated Counter (Spring) ─────────────────────────── */

function AnimatedCounter({
  value,
  prefix = '',
  suffix = '',
}: {
  value: number;
  prefix?: string;
  suffix?: string;
}) {
  const motionValue = useMotionValue(0);
  const [display, setDisplay] = useState('0');

  useEffect(() => {
    const controls = animate(motionValue, value, {
      type: 'spring',
      stiffness: 50,
      damping: 20,
      mass: 1,
    });

    const unsubscribe = motionValue.on('change', (latest) => {
      if (value >= 1000) {
        setDisplay(latest.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }));
      } else if (value % 1 !== 0) {
        setDisplay(latest.toFixed(1));
      } else {
        setDisplay(Math.round(latest).toLocaleString());
      }
    });

    return () => {
      controls.stop();
      unsubscribe();
    };
  }, [value, motionValue]);

  return (
    <span className="tabular-nums">
      {prefix}{display}{suffix}
    </span>
  );
}

/* ─────────────────────────── SVG Area Chart ─────────────────────────── */

function PortfolioChart({
  isMobile,
  data,
}: {
  isMobile: boolean;
  data: number[];
}) {
  const [hoveredPoint, setHoveredPoint] = useState<number | null>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const [pathReady, setPathReady] = useState(false);

  const width = isMobile ? 340 : 560;
  const height = isMobile ? 160 : 200;
  const paddingX = 24;
  const paddingY = 20;
  const chartW = width - paddingX * 2;
  const chartH = height - paddingY * 2;

  const maxVal = Math.max(...data);
  const minVal = Math.min(...data);
  const range = maxVal - minVal || 1;

  const points = data.map((v, i) => ({
    x: paddingX + (i / (data.length - 1)) * chartW,
    y: paddingY + chartH - ((v - minVal) / range) * chartH,
    value: v,
  }));

  const linePath = points
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`)
    .join(' ');

  const areaPath = `${linePath} L ${points[points.length - 1].x} ${height} L ${points[0].x} ${height} Z`;

  useEffect(() => {
    const path = pathRef.current;
    if (!path) return;
    const length = path.getTotalLength();
    path.style.strokeDasharray = `${length}`;
    path.style.strokeDashoffset = `${length}`;

    const timer = setTimeout(() => {
      path.style.transition = 'stroke-dashoffset 1.8s cubic-bezier(0.65, 0, 0.35, 1)';
      path.style.strokeDashoffset = '0';
      setPathReady(true);
    }, 300);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative w-full overflow-hidden">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full"
        style={{ height: isMobile ? 160 : 200 }}
      >
        <defs>
          <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#06b6d4" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="lineGradient" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#06b6d4" />
            <stop offset="100%" stopColor="#3b82f6" />
          </linearGradient>
        </defs>

        {/* Grid lines */}
        {[0.25, 0.5, 0.75].map((ratio) => (
          <line
            key={ratio}
            x1={paddingX}
            x2={width - paddingX}
            y1={paddingY + chartH * ratio}
            y2={paddingY + chartH * ratio}
            stroke="rgba(255,255,255,0.05)"
            strokeDasharray="4 4"
          />
        ))}

        {/* Area fill */}
        <motion.path
          d={areaPath}
          fill="url(#chartGradient)"
          initial={{ opacity: 0 }}
          animate={{ opacity: pathReady ? 1 : 0 }}
          transition={{ duration: 0.8 }}
        />

        {/* Line */}
        <path
          ref={pathRef}
          d={linePath}
          fill="none"
          stroke="url(#lineGradient)"
          strokeWidth={2.5}
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Data points */}
        {pathReady &&
          points.map((p, i) => (
            <g
              key={i}
              onMouseEnter={() => setHoveredPoint(i)}
              onMouseLeave={() => setHoveredPoint(null)}
              className="cursor-pointer"
            >
              <circle cx={p.x} cy={p.y} r={12} fill="transparent" />
              <motion.circle
                cx={p.x}
                cy={p.y}
                r={hoveredPoint === i ? 5 : 3}
                fill={hoveredPoint === i ? '#06b6d4' : '#3b82f6'}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.05 * i, type: 'spring', stiffness: 200 }}
              />
              {hoveredPoint === i && (
                <motion.circle
                  cx={p.x}
                  cy={p.y}
                  r={10}
                  fill="transparent"
                  stroke="#06b6d4"
                  strokeWidth={1.5}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 0.5 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                />
              )}
            </g>
          ))}

        {/* Tooltip */}
        {hoveredPoint !== null && (
          <g>
            <rect
              x={points[hoveredPoint].x - 30}
              y={points[hoveredPoint].y - 36}
              width={60}
              height={24}
              rx={6}
              fill="rgba(6,182,212,0.9)"
            />
            <text
              x={points[hoveredPoint].x}
              y={points[hoveredPoint].y - 20}
              textAnchor="middle"
              fill="white"
              fontSize={11}
              fontWeight={600}
            >
              ${(points[hoveredPoint].value * 100).toLocaleString()}
            </text>
          </g>
        )}
      </svg>
    </div>
  );
}

/* ─────────────────────────── Floating Credit Card (3D Tilt) ─────────────────────────── */

function FloatingCreditCard({ isMobile, t }: { isMobile: boolean; t: TFn }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const shimmerX = useMotionValue(50);

  const background = useTransform(
    [rotateX, rotateY],
    ([rx, ry]: number[]) =>
      `linear-gradient(${135 + ry * 2}deg, #3b82f6 0%, #7c3aed 50%, #6366f1 100%)`
  );

  const shimmerGradient = useTransform(
    shimmerX,
    (x: number) =>
      `linear-gradient(105deg, transparent ${x - 30}%, rgba(255,255,255,0.12) ${x - 10}%, rgba(255,255,255,0.2) ${x}%, rgba(255,255,255,0.12) ${x + 10}%, transparent ${x + 30}%)`
  );

  useEffect(() => {
    const controls = animate(shimmerX, [0, 100], {
      duration: 3,
      repeat: Infinity,
      repeatType: 'loop',
      ease: 'linear',
    });
    return () => controls.stop();
  }, [shimmerX]);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (isMobile) return;
      const card = cardRef.current;
      if (!card) return;
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rY = ((x - centerX) / centerX) * 15;
      const rX = ((centerY - y) / centerY) * 15;
      rotateX.set(rX);
      rotateY.set(rY);
    },
    [isMobile, rotateX, rotateY]
  );

  const handleMouseLeave = useCallback(() => {
    animate(rotateX, 0, { type: 'spring', stiffness: 100, damping: 15 });
    animate(rotateY, 0, { type: 'spring', stiffness: 100, damping: 15 });
  }, [rotateX, rotateY]);

  return (
    <div style={{ perspective: 800 }} className={cn('flex justify-center', isMobile && 'px-4')}>
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          background: background as unknown as string,
        }}
        className={cn(
          'relative rounded-2xl p-6 text-white shadow-2xl overflow-hidden select-none',
          isMobile ? 'w-[280px] h-[170px]' : 'w-[360px] h-[210px]'
        )}
        whileHover={{ scale: 1.02 }}
        transition={{ type: 'spring', stiffness: 200, damping: 20 }}
      >
        {/* Holographic shimmer overlay */}
        <motion.div
          className="pointer-events-none absolute inset-0 rounded-2xl"
          style={{ background: shimmerGradient as unknown as string }}
        />

        {/* Card chip */}
        <div className="flex items-center justify-between">
          <div className={cn(
            'rounded-md bg-gradient-to-br from-yellow-300/80 to-yellow-500/60',
            isMobile ? 'h-7 w-9' : 'h-8 w-11'
          )}>
            <div className="ml-1 mt-1.5 h-3 w-4 rounded-sm border border-yellow-600/30" />
          </div>
          <span className={cn('font-semibold tracking-wider opacity-80', isMobile ? 'text-xs' : 'text-sm')}>
            NOVA
          </span>
        </div>

        {/* Card number */}
        <div className={cn(
          'mt-5 font-mono tracking-[0.2em] opacity-90',
          isMobile ? 'text-sm mt-3' : 'text-lg'
        )}>
          4829 &bull;&bull;&bull;&bull; &bull;&bull;&bull;&bull; 7156
        </div>

        {/* Card details */}
        <div className={cn('flex justify-between', isMobile ? 'mt-3' : 'mt-5')}>
          <div>
            <div className="text-[10px] uppercase tracking-wider opacity-50">{t('카드 소유자', 'Cardholder')}</div>
            <div className={cn('font-medium', isMobile ? 'text-xs' : 'text-sm')}>Alex Morgan</div>
          </div>
          <div className="text-right">
            <div className="text-[10px] uppercase tracking-wider opacity-50">{t('만료일', 'Expires')}</div>
            <div className={cn('font-medium', isMobile ? 'text-xs' : 'text-sm')}>09/28</div>
          </div>
        </div>

        {/* Decorative circles */}
        <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-white/10" />
        <div className="absolute -right-2 top-4 h-16 w-16 rounded-full bg-white/5" />
      </motion.div>
    </div>
  );
}

/* ─────────────────────────── Transaction Item ─────────────────────────── */

function TransactionItem({
  tx,
  index,
  expanded,
  onToggle,
  t,
}: {
  tx: Transaction;
  index: number;
  expanded: boolean;
  onToggle: () => void;
  t: TFn;
}) {
  const Icon = tx.icon;
  const isPositive = tx.amount > 0;

  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{
        type: 'spring',
        stiffness: 120,
        damping: 18,
        delay: index * 0.08,
      }}
      onClick={onToggle}
      className="cursor-pointer rounded-xl border border-white/5 bg-white/[0.03] p-3 transition-colors hover:bg-white/[0.06]"
    >
      <div className="flex items-center gap-3">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/[0.06]">
          <Icon className="h-4 w-4 text-slate-400" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between">
            <span className="truncate text-sm font-medium text-white/90">{tx.label}</span>
            <span
              className={cn(
                'ml-2 whitespace-nowrap text-sm font-semibold tabular-nums',
                isPositive ? 'text-emerald-400' : 'text-white/80'
              )}
            >
              {isPositive ? '+' : ''}{tx.amount < 0 ? '-' : ''}${Math.abs(tx.amount).toLocaleString('en-US', { minimumFractionDigits: 2 })}
            </span>
          </div>
          <div className="flex items-center gap-2 mt-0.5">
            <span className="text-xs text-white/40">{tx.category}</span>
            <span className="text-white/20">&middot;</span>
            <span className="text-xs text-white/40">{tx.time}</span>
            <div className="ml-auto flex items-center gap-1">
              <div
                className={cn(
                  'h-1.5 w-1.5 rounded-full',
                  tx.status === 'completed' ? 'bg-emerald-400' : 'bg-amber-400'
                )}
              />
              <span className="text-[10px] capitalize text-white/30">{tx.status === 'completed' ? t('완료', 'completed') : t('대기중', 'pending')}</span>
            </div>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 200, damping: 25 }}
            className="overflow-hidden"
          >
            <div className="mt-3 rounded-lg bg-white/[0.03] p-3 text-xs text-white/50">
              <div className="flex justify-between">
                <span>{t('거래 ID', 'Transaction ID')}</span>
                <span className="font-mono text-white/60">{tx.id.toUpperCase()}-{Math.random().toString(36).slice(2, 8).toUpperCase()}</span>
              </div>
              <div className="mt-2 flex justify-between">
                <span>{t('상태', 'Status')}</span>
                <span className={cn(
                  'font-medium capitalize',
                  tx.status === 'completed' ? 'text-emerald-400' : 'text-amber-400'
                )}>
                  {tx.status === 'completed' ? <Check className="inline h-3 w-3 mr-1" /> : <Clock className="inline h-3 w-3 mr-1" />}
                  {tx.status === 'completed' ? t('완료', 'completed') : t('대기중', 'pending')}
                </span>
              </div>
              <div className="mt-2 flex justify-between">
                <span>{t('수수료', 'Fee')}</span>
                <span className="text-white/60">$0.00</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

/* ─────────────────────────── Notification Dropdown ─────────────────────────── */

function NotificationDropdown({ onClose, t }: { onClose: () => void; t: TFn }) {
  const notifications = [
    { title: t('입금 완료', 'Payment received'), desc: t('고용주로부터 +$4,215.00', '+$4,215.00 from employer'), time: t('1시간 전', '1h ago') },
    { title: t('카드 결제', 'Card transaction'), desc: 'Apple Store - $249.99', time: t('2시간 전', '2h ago') },
    { title: t('보안 알림', 'Security alert'), desc: t('새 기기 로그인 감지됨', 'New device login detected'), time: t('5시간 전', '5h ago') },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: -8, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -8, scale: 0.95 }}
      transition={{ type: 'spring', stiffness: 300, damping: 25 }}
      className="absolute right-0 top-full z-50 mt-2 w-72 overflow-hidden rounded-xl border border-white/10 bg-slate-900/95 shadow-2xl backdrop-blur-xl"
    >
      <div className="flex items-center justify-between border-b border-white/5 px-4 py-3">
        <span className="text-sm font-semibold text-white/90">{t('알림', 'Notifications')}</span>
        <button onClick={onClose} className="rounded-md p-0.5 text-white/40 hover:text-white/70">
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
      {notifications.map((n, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.06, type: 'spring', stiffness: 200 }}
          className="border-b border-white/5 px-4 py-3 last:border-0 hover:bg-white/[0.03] transition-colors cursor-pointer"
        >
          <div className="text-sm font-medium text-white/80">{n.title}</div>
          <div className="mt-0.5 text-xs text-white/40">{n.desc}</div>
          <div className="mt-1 text-[10px] text-white/25">{n.time}</div>
        </motion.div>
      ))}
    </motion.div>
  );
}

/* ─────────────────────────── Quick Action Button ─────────────────────────── */

function QuickAction({
  icon: Icon,
  label,
  gradientFrom,
  gradientTo,
  delay,
}: {
  icon: React.ElementType;
  label: string;
  gradientFrom: string;
  gradientTo: string;
  delay: number;
}) {
  return (
    <motion.button
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, type: 'spring', stiffness: 120, damping: 16 }}
      whileHover={{ scale: 1.05, boxShadow: `0 0 30px ${gradientFrom}30` }}
      whileTap={{ scale: 0.95 }}
      className="flex flex-1 flex-col items-center gap-2.5 rounded-2xl border border-white/[0.08] bg-white/[0.04] px-4 py-5 backdrop-blur-sm transition-colors hover:border-white/15 hover:bg-white/[0.06]"
    >
      <div
        className="flex h-11 w-11 items-center justify-center rounded-xl"
        style={{ background: `linear-gradient(135deg, ${gradientFrom}, ${gradientTo})` }}
      >
        <Icon className="h-5 w-5 text-white" />
      </div>
      <span className="text-xs font-medium text-white/70">{label}</span>
    </motion.button>
  );
}

/* ─────────────────────────── Animated Background ─────────────────────────── */

function AuroraBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <motion.div
        className="absolute -left-1/4 -top-1/4 h-[600px] w-[600px] rounded-full opacity-[0.07]"
        style={{ background: 'radial-gradient(circle, #06b6d4 0%, transparent 70%)' }}
        animate={{
          x: [0, 60, -30, 0],
          y: [0, -40, 30, 0],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
      />
      <motion.div
        className="absolute -bottom-1/4 -right-1/4 h-[500px] w-[500px] rounded-full opacity-[0.06]"
        style={{ background: 'radial-gradient(circle, #7c3aed 0%, transparent 70%)' }}
        animate={{
          x: [0, -50, 40, 0],
          y: [0, 50, -20, 0],
        }}
        transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
      />
      <motion.div
        className="absolute left-1/3 top-1/2 h-[400px] w-[400px] rounded-full opacity-[0.04]"
        style={{ background: 'radial-gradient(circle, #3b82f6 0%, transparent 70%)' }}
        animate={{
          x: [0, 30, -60, 0],
          y: [0, -60, 20, 0],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
      />
    </div>
  );
}

/* ─────────────────────────── Analytics Content ─────────────────────────── */

function AnalyticsContent({ isMobile, t }: { isMobile: boolean; t: TFn }) {
  const spendingCategories = [
    { label: t('식비', 'Food'), pct: 30, amount: 1245.0, color: '#06b6d4' },
    { label: t('교통', 'Transport'), pct: 15, amount: 622.5, color: '#3b82f6' },
    { label: t('쇼핑', 'Shopping'), pct: 25, amount: 1037.5, color: '#8b5cf6' },
    { label: t('엔터테인먼트', 'Entertainment'), pct: 12, amount: 498.0, color: '#f59e0b' },
    { label: t('공과금', 'Utilities'), pct: 10, amount: 415.0, color: '#10b981' },
    { label: t('기타', 'Others'), pct: 8, amount: 332.0, color: '#ef4444' },
  ];

  const monthlyData = [
    { month: t('9월', 'Sep'), income: 7800, spending: 5200 },
    { month: t('10월', 'Oct'), income: 8100, spending: 5800 },
    { month: t('11월', 'Nov'), income: 7500, spending: 6100 },
    { month: t('12월', 'Dec'), income: 8430, spending: 5500 },
    { month: t('1월', 'Jan'), income: 8900, spending: 6200 },
    { month: t('2월', 'Feb'), income: 9200, spending: 5900 },
  ];

  const budgetItems = [
    { label: t('식비', 'Food'), icon: Utensils, budget: 1500, actual: 1245, color: '#06b6d4' },
    { label: t('교통', 'Transport'), icon: Car, budget: 800, actual: 622, color: '#3b82f6' },
    { label: t('쇼핑', 'Shopping'), icon: ShoppingCart, budget: 1000, actual: 1037, color: '#8b5cf6' },
    { label: t('엔터테인먼트', 'Entertainment'), icon: Film, budget: 500, actual: 498, color: '#f59e0b' },
  ];

  const maxIncome = Math.max(...monthlyData.map((d) => d.income));

  /* Donut segments */
  const donutRadius = 60;
  const donutStroke = 18;
  const circumference = 2 * Math.PI * donutRadius;
  let cumulativeOffset = 0;

  return (
    <div className={cn('relative z-10 p-6 space-y-6', isMobile && 'p-4 space-y-4')}>
      {/* Page title */}
      <div>
        <h1 className={cn('font-semibold text-white/90', isMobile ? 'text-base' : 'text-lg')}>
          {t('지출 분석', 'Spending Analytics')}
        </h1>
        <p className="mt-0.5 text-xs text-white/35">
          {t('지출 패턴과 예산 현황을 확인하세요', 'Review your spending patterns and budget status')}
        </p>
      </div>

      {/* Spending Breakdown + Monthly Trend */}
      <div className={cn('gap-4', isMobile ? 'flex flex-col' : 'grid grid-cols-2')}>
        {/* Donut Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 150, damping: 20 }}
          className="rounded-2xl border border-white/[0.08] bg-white/[0.04] p-5 backdrop-blur-xl"
        >
          <h2 className="text-sm font-semibold text-white/80 mb-4">{t('지출 비율', 'Spending Breakdown')}</h2>
          <div className="flex items-center justify-center">
            <svg width={160} height={160} viewBox="0 0 160 160">
              {spendingCategories.map((cat, i) => {
                const segmentLength = (cat.pct / 100) * circumference;
                const offset = cumulativeOffset;
                cumulativeOffset += segmentLength;
                return (
                  <motion.circle
                    key={i}
                    cx={80}
                    cy={80}
                    r={donutRadius}
                    fill="none"
                    stroke={cat.color}
                    strokeWidth={donutStroke}
                    strokeDasharray={`${segmentLength} ${circumference - segmentLength}`}
                    strokeDashoffset={-offset}
                    strokeLinecap="round"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.1 * i, duration: 0.5 }}
                    transform="rotate(-90 80 80)"
                  />
                );
              })}
              <text x={80} y={76} textAnchor="middle" fill="white" fontSize={18} fontWeight={700}>
                $4,150
              </text>
              <text x={80} y={94} textAnchor="middle" fill="rgba(255,255,255,0.4)" fontSize={10}>
                {t('이번 달 총 지출', 'Total this month')}
              </text>
            </svg>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-2">
            {spendingCategories.map((cat, i) => (
              <div key={i} className="flex items-center gap-2 text-xs">
                <div className="h-2 w-2 rounded-full shrink-0" style={{ backgroundColor: cat.color }} />
                <span className="text-white/50">{cat.label}</span>
                <span className="ml-auto text-white/70 font-medium">{cat.pct}%</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Monthly Income vs Spending */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 150, damping: 20, delay: 0.08 }}
          className="rounded-2xl border border-white/[0.08] bg-white/[0.04] p-5 backdrop-blur-xl"
        >
          <h2 className="text-sm font-semibold text-white/80 mb-1">{t('월별 추이', 'Monthly Trend')}</h2>
          <div className="flex items-center gap-4 mb-4">
            <div className="flex items-center gap-1.5 text-[10px]">
              <div className="h-2 w-2 rounded-full bg-cyan-400" />
              <span className="text-white/40">{t('수입', 'Income')}</span>
            </div>
            <div className="flex items-center gap-1.5 text-[10px]">
              <div className="h-2 w-2 rounded-full bg-violet-400" />
              <span className="text-white/40">{t('지출', 'Spending')}</span>
            </div>
          </div>
          <div className="flex items-end gap-2 h-32">
            {monthlyData.map((d, i) => (
              <div key={i} className="flex flex-1 flex-col items-center gap-1">
                <div className="flex w-full gap-0.5 items-end" style={{ height: 100 }}>
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${(d.income / maxIncome) * 100}%` }}
                    transition={{ delay: 0.08 * i, type: 'spring', stiffness: 120, damping: 16 }}
                    className="flex-1 rounded-t bg-cyan-400/60"
                  />
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${(d.spending / maxIncome) * 100}%` }}
                    transition={{ delay: 0.08 * i + 0.04, type: 'spring', stiffness: 120, damping: 16 }}
                    className="flex-1 rounded-t bg-violet-400/60"
                  />
                </div>
                <span className="text-[9px] text-white/30">{d.month}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Top Spending Categories */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 150, damping: 20, delay: 0.16 }}
        className="rounded-2xl border border-white/[0.08] bg-white/[0.04] p-5 backdrop-blur-xl"
      >
        <h2 className="text-sm font-semibold text-white/80 mb-4">{t('지출 카테고리 순위', 'Top Spending Categories')}</h2>
        <div className="space-y-3">
          {spendingCategories.map((cat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.06 * i, type: 'spring', stiffness: 150, damping: 18 }}
              className="flex items-center gap-3"
            >
              <div className="w-24 text-xs text-white/60 shrink-0">{cat.label}</div>
              <div className="flex-1 h-2 rounded-full bg-white/[0.06] overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${cat.pct}%` }}
                  transition={{ delay: 0.1 * i, duration: 0.6, ease: 'easeOut' }}
                  className="h-full rounded-full"
                  style={{ backgroundColor: cat.color }}
                />
              </div>
              <div className="w-20 text-right text-xs font-medium text-white/70 tabular-nums">
                ${cat.amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Budget vs Actual */}
      <div>
        <h2 className="text-sm font-semibold text-white/80 mb-3">{t('예산 대비 실제', 'Budget vs Actual')}</h2>
        <div className={cn('grid gap-3', isMobile ? 'grid-cols-2' : 'grid-cols-4')}>
          {budgetItems.map((item, i) => {
            const Icon = item.icon;
            const ratio = item.actual / item.budget;
            const overBudget = ratio > 1;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: 0.06 * i, type: 'spring', stiffness: 150, damping: 18 }}
                className="rounded-2xl border border-white/[0.08] bg-white/[0.04] p-4 backdrop-blur-xl"
              >
                <div className="flex items-center gap-2 mb-3">
                  <div
                    className="flex h-8 w-8 items-center justify-center rounded-lg"
                    style={{ background: `${item.color}20` }}
                  >
                    <Icon className="h-4 w-4" style={{ color: item.color }} />
                  </div>
                  <span className="text-xs font-medium text-white/70">{item.label}</span>
                </div>
                <div className="mb-2">
                  <div className="flex justify-between text-[10px] text-white/40 mb-1">
                    <span>${item.actual.toLocaleString()}</span>
                    <span>${item.budget.toLocaleString()}</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-white/[0.06] overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${Math.min(ratio * 100, 100)}%` }}
                      transition={{ delay: 0.1 * i, duration: 0.6, ease: 'easeOut' }}
                      className="h-full rounded-full"
                      style={{ backgroundColor: overBudget ? '#ef4444' : item.color }}
                    />
                  </div>
                </div>
                <div className={cn(
                  'text-[10px] font-medium',
                  overBudget ? 'text-red-400' : 'text-emerald-400'
                )}>
                  {overBudget
                    ? t('예산 초과', 'Over budget')
                    : `${Math.round((1 - ratio) * 100)}% ${t('여유', 'remaining')}`}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────── Cards Content ─────────────────────────── */

function CardsContent({ isMobile, t }: { isMobile: boolean; t: TFn }) {
  const [selectedCard, setSelectedCard] = useState(0);

  const cards = [
    {
      name: t('프라임 카드', 'Prime Card'),
      type: t('신용카드', 'Credit Card'),
      number: '4829 •••• •••• 7156',
      expiry: '09/28',
      gradientFrom: '#06b6d4',
      gradientTo: '#3b82f6',
      limit: 10000,
      used: 3248,
      transactions: [
        { label: 'Apple Store', amount: -249.99, time: t('2분 전', '2m ago'), icon: ShoppingCart },
        { label: 'Starbucks', amount: -6.50, time: t('3시간 전', '3h ago'), icon: Coffee },
        { label: t('주유소', 'Gas Station'), amount: -45.00, time: t('1일 전', '1d ago'), icon: Car },
      ],
    },
    {
      name: t('트래블 카드', 'Travel Card'),
      type: t('직불카드', 'Debit Card'),
      number: '5213 •••• •••• 8934',
      expiry: '12/27',
      gradientFrom: '#8b5cf6',
      gradientTo: '#ec4899',
      limit: 5000,
      used: 1820,
      transactions: [
        { label: t('항공권 예약', 'Flight Booking'), amount: -680.00, time: t('2일 전', '2d ago'), icon: Send },
        { label: t('호텔 결제', 'Hotel Payment'), amount: -320.00, time: t('3일 전', '3d ago'), icon: Home },
        { label: t('환전', 'Currency Exchange'), amount: -500.00, time: t('5일 전', '5d ago'), icon: Repeat },
      ],
    },
    {
      name: t('저축 카드', 'Savings Card'),
      type: t('직불카드', 'Debit Card'),
      number: '6011 •••• •••• 4521',
      expiry: '03/29',
      gradientFrom: '#10b981',
      gradientTo: '#14b8a6',
      limit: 3000,
      used: 450,
      transactions: [
        { label: t('식료품', 'Groceries'), amount: -85.30, time: t('1시간 전', '1h ago'), icon: ShoppingCart },
        { label: t('전기 요금', 'Electric Bill'), amount: -120.00, time: t('2일 전', '2d ago'), icon: Zap },
        { label: t('정기 적금', 'Auto Savings'), amount: -200.00, time: t('1주 전', '1w ago'), icon: PiggyBank },
      ],
    },
  ];

  const current = cards[selectedCard];
  const usageRatio = current.used / current.limit;

  return (
    <div className={cn('relative z-10 p-6 space-y-6', isMobile && 'p-4 space-y-4')}>
      {/* Page title */}
      <div>
        <h1 className={cn('font-semibold text-white/90', isMobile ? 'text-base' : 'text-lg')}>
          {t('내 카드', 'My Cards')}
        </h1>
        <p className="mt-0.5 text-xs text-white/35">
          {t('카드를 관리하고 거래 내역을 확인하세요', 'Manage your cards and view transactions')}
        </p>
      </div>

      {/* Cards Grid */}
      <div className={cn('grid gap-4', isMobile ? 'grid-cols-1' : 'grid-cols-3')}>
        {cards.map((card, i) => (
          <motion.button
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 * i, type: 'spring', stiffness: 150, damping: 18 }}
            onClick={() => setSelectedCard(i)}
            className={cn(
              'relative overflow-hidden rounded-2xl p-5 text-left transition-all',
              selectedCard === i
                ? 'border-2 border-cyan-400/40 ring-1 ring-cyan-400/20'
                : 'border border-white/[0.08]'
            )}
            style={{
              background: selectedCard === i
                ? `linear-gradient(135deg, ${card.gradientFrom}15, ${card.gradientTo}10)`
                : 'rgba(255,255,255,0.04)',
            }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            {/* Card chip + brand */}
            <div className="flex items-center justify-between mb-4">
              <div
                className="h-7 w-9 rounded-md"
                style={{ background: `linear-gradient(135deg, ${card.gradientFrom}, ${card.gradientTo})` }}
              >
                <div className="ml-1 mt-1.5 h-3 w-4 rounded-sm border border-white/30" />
              </div>
              <span className="text-[10px] font-medium text-white/40">{card.type}</span>
            </div>

            {/* Card number */}
            <div className="font-mono text-sm tracking-wider text-white/80 mb-3">{card.number}</div>

            {/* Card name + expiry */}
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-white/70">{card.name}</span>
              <span className="text-[10px] text-white/40">{card.expiry}</span>
            </div>

            {/* Decorative */}
            <div
              className="absolute -right-4 -top-4 h-20 w-20 rounded-full opacity-20"
              style={{ background: `radial-gradient(circle, ${card.gradientFrom}, transparent)` }}
            />
          </motion.button>
        ))}
      </div>

      {/* Card Details + Transactions Row */}
      <div className={cn('gap-4', isMobile ? 'flex flex-col' : 'grid grid-cols-5')}>
        {/* Card Details */}
        <motion.div
          key={`detail-${selectedCard}`}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ type: 'spring', stiffness: 150, damping: 20 }}
          className={cn(
            'rounded-2xl border border-white/[0.08] bg-white/[0.04] p-5 backdrop-blur-xl',
            isMobile ? 'w-full' : 'col-span-2'
          )}
        >
          <h2 className="text-sm font-semibold text-white/80 mb-4">{t('카드 상세', 'Card Details')}</h2>
          <div className="space-y-3">
            <div className="flex justify-between text-xs">
              <span className="text-white/40">{t('카드 번호', 'Card Number')}</span>
              <span className="font-mono text-white/70">{current.number}</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-white/40">{t('만료일', 'Expiry Date')}</span>
              <span className="text-white/70">{current.expiry}</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-white/40">{t('한도', 'Spending Limit')}</span>
              <span className="text-white/70 font-medium">${current.limit.toLocaleString()}</span>
            </div>
            <div>
              <div className="flex justify-between text-xs mb-1.5">
                <span className="text-white/40">{t('사용량', 'Usage')}</span>
                <span className="text-white/60">${current.used.toLocaleString()} / ${current.limit.toLocaleString()}</span>
              </div>
              <div className="h-2 rounded-full bg-white/[0.06] overflow-hidden">
                <motion.div
                  key={`usage-${selectedCard}`}
                  initial={{ width: 0 }}
                  animate={{ width: `${usageRatio * 100}%` }}
                  transition={{ duration: 0.6, ease: 'easeOut' }}
                  className="h-full rounded-full"
                  style={{
                    background: `linear-gradient(90deg, ${current.gradientFrom}, ${current.gradientTo})`,
                  }}
                />
              </div>
              <div className="mt-1 text-[10px] text-white/30">{Math.round(usageRatio * 100)}% {t('사용됨', 'used')}</div>
            </div>
          </div>

          {/* Card Actions */}
          <div className="mt-5">
            <h3 className="text-xs font-medium text-white/50 mb-2">{t('빠른 작업', 'Quick Actions')}</h3>
            <div className="grid grid-cols-2 gap-2">
              {[
                { icon: Snowflake, label: t('카드 정지', 'Freeze Card'), color: '#06b6d4' },
                { icon: Gauge, label: t('한도 설정', 'Set Limit'), color: '#3b82f6' },
                { icon: AlertTriangle, label: t('분실 신고', 'Report Lost'), color: '#ef4444' },
                { icon: Lock, label: t('PIN 변경', 'Change PIN'), color: '#8b5cf6' },
              ].map((action, i) => {
                const ActionIcon = action.icon;
                return (
                  <motion.button
                    key={i}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    className="flex items-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.03] p-2.5 transition-colors hover:bg-white/[0.06]"
                  >
                    <ActionIcon className="h-3.5 w-3.5" style={{ color: action.color }} />
                    <span className="text-[10px] font-medium text-white/60">{action.label}</span>
                  </motion.button>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* Recent Transactions for selected card */}
        <motion.div
          key={`txn-${selectedCard}`}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ type: 'spring', stiffness: 150, damping: 20 }}
          className={cn(
            'rounded-2xl border border-white/[0.08] bg-white/[0.04] p-5 backdrop-blur-xl',
            isMobile ? 'w-full' : 'col-span-3'
          )}
        >
          <h2 className="text-sm font-semibold text-white/80 mb-4">
            {t('최근 거래', 'Recent Transactions')} — {current.name}
          </h2>
          <div className="space-y-3">
            {current.transactions.map((tx, i) => {
              const TxIcon = tx.icon;
              const isPositive = tx.amount > 0;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.06 * i, type: 'spring', stiffness: 150, damping: 18 }}
                  className="flex items-center gap-3 rounded-xl border border-white/5 bg-white/[0.03] p-3"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/[0.06]">
                    <TxIcon className="h-4 w-4 text-slate-400" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium text-white/90 truncate">{tx.label}</div>
                    <div className="text-xs text-white/40">{tx.time}</div>
                  </div>
                  <span
                    className={cn(
                      'text-sm font-semibold tabular-nums',
                      isPositive ? 'text-emerald-400' : 'text-white/80'
                    )}
                  >
                    {isPositive ? '+' : '-'}${Math.abs(tx.amount).toLocaleString('en-US', { minimumFractionDigits: 2 })}
                  </span>
                </motion.div>
              );
            })}
          </div>

          {/* Monthly Spending Summary for this card */}
          <div className="mt-5 rounded-xl border border-white/5 bg-white/[0.03] p-4">
            <h3 className="text-xs font-medium text-white/50 mb-3">{t('이번 달 카드 요약', 'This Month Summary')}</h3>
            <div className="grid grid-cols-3 gap-3">
              <div className="text-center">
                <div className="text-lg font-bold text-white/90 tabular-nums">
                  ${current.used.toLocaleString()}
                </div>
                <div className="text-[10px] text-white/35">{t('총 지출', 'Total Spent')}</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-bold text-emerald-400 tabular-nums">
                  ${(current.limit - current.used).toLocaleString()}
                </div>
                <div className="text-[10px] text-white/35">{t('잔여 한도', 'Remaining')}</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-bold text-cyan-400 tabular-nums">
                  {current.transactions.length}
                </div>
                <div className="text-[10px] text-white/35">{t('거래 건수', 'Transactions')}</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

/* ─────────────────────────── Settings Content ─────────────────────────── */

function ToggleSwitch({ enabled, onToggle }: { enabled: boolean; onToggle: () => void }) {
  return (
    <button
      onClick={onToggle}
      className={cn(
        'relative h-5 w-9 rounded-full transition-colors',
        enabled ? 'bg-cyan-500' : 'bg-white/10'
      )}
    >
      <motion.div
        className="absolute top-0.5 h-4 w-4 rounded-full bg-white shadow"
        animate={{ left: enabled ? 18 : 2 }}
        transition={{ type: 'spring', stiffness: 300, damping: 25 }}
      />
    </button>
  );
}

function SettingsContent({ isMobile, t }: { isMobile: boolean; t: TFn }) {
  const [twoFA, setTwoFA] = useState(true);
  const [biometric, setBiometric] = useState(false);
  const [pushNotif, setPushNotif] = useState(true);
  const [emailNotif, setEmailNotif] = useState(true);
  const [smsNotif, setSmsNotif] = useState(false);

  const linkedBanks = [
    { name: t('국민은행', 'KB Bank'), acct: '••• 4521', gradientFrom: '#f59e0b', gradientTo: '#ef4444' },
    { name: t('신한은행', 'Shinhan Bank'), acct: '••• 7832', gradientFrom: '#3b82f6', gradientTo: '#06b6d4' },
    { name: t('하나은행', 'Hana Bank'), acct: '••• 1193', gradientFrom: '#10b981', gradientTo: '#14b8a6' },
  ];

  return (
    <div className={cn('relative z-10 p-6 space-y-6', isMobile && 'p-4 space-y-4')}>
      {/* Page title */}
      <div>
        <h1 className={cn('font-semibold text-white/90', isMobile ? 'text-base' : 'text-lg')}>
          {t('설정', 'Settings')}
        </h1>
        <p className="mt-0.5 text-xs text-white/35">
          {t('계정 및 앱 설정을 관리하세요', 'Manage your account and app preferences')}
        </p>
      </div>

      <div className={cn('gap-4', isMobile ? 'flex flex-col' : 'grid grid-cols-2')}>
        {/* Left Column */}
        <div className="space-y-4">
          {/* Profile Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 150, damping: 20 }}
            className="rounded-2xl border border-white/[0.08] bg-white/[0.04] p-5 backdrop-blur-xl"
          >
            <h2 className="text-sm font-semibold text-white/80 mb-4">{t('프로필', 'Profile')}</h2>
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500 text-lg font-bold text-white">
                AM
              </div>
              <div>
                <div className="text-sm font-semibold text-white/90">Alex Morgan</div>
                <div className="text-xs text-white/40">alex.morgan@email.com</div>
                <div className="mt-1 flex items-center gap-1">
                  <div className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  <span className="text-[10px] text-emerald-400">{t('활성', 'Active')}</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Security */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 150, damping: 20, delay: 0.08 }}
            className="rounded-2xl border border-white/[0.08] bg-white/[0.04] p-5 backdrop-blur-xl"
          >
            <div className="flex items-center gap-2 mb-4">
              <Shield className="h-4 w-4 text-cyan-400" />
              <h2 className="text-sm font-semibold text-white/80">{t('보안', 'Security')}</h2>
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xs font-medium text-white/70">{t('2단계 인증', 'Two-Factor Auth')}</div>
                  <div className="text-[10px] text-white/30">{t('SMS 인증 코드를 통한 보안', 'Security via SMS verification code')}</div>
                </div>
                <ToggleSwitch enabled={twoFA} onToggle={() => setTwoFA(!twoFA)} />
              </div>
              <div className="h-px bg-white/[0.06]" />
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xs font-medium text-white/70">{t('생체 인증', 'Biometric Login')}</div>
                  <div className="text-[10px] text-white/30">{t('지문 또는 Face ID', 'Fingerprint or Face ID')}</div>
                </div>
                <ToggleSwitch enabled={biometric} onToggle={() => setBiometric(!biometric)} />
              </div>
            </div>
          </motion.div>

          {/* Notifications */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 150, damping: 20, delay: 0.16 }}
            className="rounded-2xl border border-white/[0.08] bg-white/[0.04] p-5 backdrop-blur-xl"
          >
            <div className="flex items-center gap-2 mb-4">
              <Bell className="h-4 w-4 text-cyan-400" />
              <h2 className="text-sm font-semibold text-white/80">{t('알림', 'Notifications')}</h2>
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Smartphone className="h-3.5 w-3.5 text-white/40" />
                  <span className="text-xs text-white/70">{t('푸시 알림', 'Push Notifications')}</span>
                </div>
                <ToggleSwitch enabled={pushNotif} onToggle={() => setPushNotif(!pushNotif)} />
              </div>
              <div className="h-px bg-white/[0.06]" />
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Mail className="h-3.5 w-3.5 text-white/40" />
                  <span className="text-xs text-white/70">{t('이메일 알림', 'Email Notifications')}</span>
                </div>
                <ToggleSwitch enabled={emailNotif} onToggle={() => setEmailNotif(!emailNotif)} />
              </div>
              <div className="h-px bg-white/[0.06]" />
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <MessageSquare className="h-3.5 w-3.5 text-white/40" />
                  <span className="text-xs text-white/70">{t('SMS 알림', 'SMS Notifications')}</span>
                </div>
                <ToggleSwitch enabled={smsNotif} onToggle={() => setSmsNotif(!smsNotif)} />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right Column */}
        <div className="space-y-4">
          {/* Appearance */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 150, damping: 20, delay: 0.24 }}
            className="rounded-2xl border border-white/[0.08] bg-white/[0.04] p-5 backdrop-blur-xl"
          >
            <div className="flex items-center gap-2 mb-4">
              <Moon className="h-4 w-4 text-cyan-400" />
              <h2 className="text-sm font-semibold text-white/80">{t('외관', 'Appearance')}</h2>
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xs font-medium text-white/70">{t('다크 모드', 'Dark Mode')}</div>
                  <div className="text-[10px] text-white/30">{t('항상 활성화됨', 'Always enabled')}</div>
                </div>
                <div className="flex h-5 w-9 items-center justify-end rounded-full bg-cyan-500 pr-0.5">
                  <div className="h-4 w-4 rounded-full bg-white shadow" />
                </div>
              </div>
              <div className="h-px bg-white/[0.06]" />
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Globe className="h-3.5 w-3.5 text-white/40" />
                  <span className="text-xs text-white/70">{t('언어', 'Language')}</span>
                </div>
                <div className="flex items-center gap-1 rounded-lg border border-white/[0.08] bg-white/[0.04] px-2.5 py-1">
                  <span className="text-xs text-white/60">{t('한국어', 'English')}</span>
                  <ChevronDown className="h-3 w-3 text-white/30" />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Linked Accounts */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 150, damping: 20, delay: 0.32 }}
            className="rounded-2xl border border-white/[0.08] bg-white/[0.04] p-5 backdrop-blur-xl"
          >
            <div className="flex items-center gap-2 mb-4">
              <Building2 className="h-4 w-4 text-cyan-400" />
              <h2 className="text-sm font-semibold text-white/80">{t('연결된 계좌', 'Linked Accounts')}</h2>
            </div>
            <div className="space-y-3">
              {linkedBanks.map((bank, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.06 * i + 0.32, type: 'spring', stiffness: 150, damping: 18 }}
                  className="flex items-center gap-3 rounded-xl border border-white/5 bg-white/[0.03] p-3"
                >
                  <div
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[10px] font-bold text-white"
                    style={{ background: `linear-gradient(135deg, ${bank.gradientFrom}, ${bank.gradientTo})` }}
                  >
                    {bank.name.charAt(0)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-xs font-medium text-white/80">{bank.name}</div>
                    <div className="text-[10px] text-white/35 font-mono">{bank.acct}</div>
                  </div>
                  <div className="flex items-center gap-1 rounded-full bg-emerald-500/10 px-2 py-0.5">
                    <Check className="h-2.5 w-2.5 text-emerald-400" />
                    <span className="text-[10px] text-emerald-400">{t('연결됨', 'Connected')}</span>
                  </div>
                </motion.div>
              ))}
            </div>
            <button className="mt-3 w-full rounded-xl border border-dashed border-white/10 py-2.5 text-xs font-medium text-white/30 transition-colors hover:border-white/20 hover:text-white/50">
              + {t('계좌 추가', 'Add Account')}
            </button>
          </motion.div>

          {/* Account Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 150, damping: 20, delay: 0.4 }}
            className="rounded-2xl border border-white/[0.08] bg-white/[0.04] p-5 backdrop-blur-xl"
          >
            <div className="flex items-center gap-2 mb-4">
              <User className="h-4 w-4 text-cyan-400" />
              <h2 className="text-sm font-semibold text-white/80">{t('계정', 'Account')}</h2>
            </div>
            <div className="space-y-2">
              <button className="w-full rounded-xl border border-white/[0.08] bg-white/[0.03] py-2.5 text-xs font-medium text-white/50 transition-colors hover:bg-white/[0.06] hover:text-white/70">
                {t('비밀번호 변경', 'Change Password')}
              </button>
              <button className="w-full rounded-xl border border-white/[0.08] bg-white/[0.03] py-2.5 text-xs font-medium text-white/50 transition-colors hover:bg-white/[0.06] hover:text-white/70">
                {t('데이터 내보내기', 'Export Data')}
              </button>
              <button className="w-full rounded-xl border border-red-500/20 bg-red-500/5 py-2.5 text-xs font-medium text-red-400/70 transition-colors hover:bg-red-500/10 hover:text-red-400">
                {t('계정 삭제', 'Delete Account')}
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════ Main Component ═══════════════════════════ */

export function FintechDashboard({ deviceMode }: PrototypeComponentProps) {
  const isMobile = deviceMode === 'mobile';
  const locale = useLocale();
  const t = (ko: string, en: string) => locale === 'ko' ? ko : en;

  const [activeNav, setActiveNav] = useState<NavKey>('Dashboard');
  const [activeTab, setActiveTab] = useState<Tab>('personal');
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [expandedTx, setExpandedTx] = useState<string | null>(null);

  const kpiData = getKpiData(t);
  const transactionsData = getTransactionsData(t);
  const currentStats = kpiData[activeTab];

  return (
    <div
      className="relative min-h-[600px] overflow-hidden font-sans"
      style={{ background: 'linear-gradient(145deg, #0a0a1a 0%, #0f172a 50%, #0a0a1a 100%)' }}
    >
      <AuroraBackground />

      {/* ──── Top Navigation ──── */}
      <nav
        className={cn(
          'relative z-20 flex items-center justify-between border-b border-white/[0.06] px-6 py-3.5 backdrop-blur-md',
          isMobile && 'px-4 py-3'
        )}
        style={{ background: 'rgba(10,10,26,0.6)' }}
      >
        <div className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-400 to-blue-500">
            <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 text-white" fill="currentColor">
              <path d="M2 4l6-3 6 3v2l-6 3-6-3V4zm0 4l6 3 6-3v2l-6 3-6-3V8z" />
            </svg>
          </div>
          <span className="text-sm font-bold tracking-wide text-white/90">NovaPay</span>
        </div>

        {!isMobile && (
          <div className="flex items-center gap-6">
            {([
              { key: 'Dashboard' as NavKey, label: t('대시보드', 'Dashboard') },
              { key: 'Analytics' as NavKey, label: t('분석', 'Analytics') },
              { key: 'Cards' as NavKey, label: t('카드', 'Cards') },
              { key: 'Settings' as NavKey, label: t('설정', 'Settings') },
            ]).map((link) => (
              <button
                key={link.key}
                onClick={() => setActiveNav(link.key)}
                className={cn(
                  'cursor-pointer text-xs font-medium transition-colors',
                  link.key === activeNav ? 'text-cyan-400' : 'text-white/40 hover:text-white/70'
                )}
              >
                {link.label}
              </button>
            ))}
          </div>
        )}

        <div className="flex items-center gap-3">
          {/* Notification bell */}
          <div className="relative">
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => setNotificationsOpen(!notificationsOpen)}
              className="relative rounded-lg p-1.5 text-white/50 transition-colors hover:bg-white/[0.06] hover:text-white/80"
            >
              <Bell className="h-4 w-4" />
              <motion.span
                className="absolute right-1 top-1 h-2 w-2 rounded-full bg-cyan-400"
                animate={{ scale: [1, 1.3, 1] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              />
            </motion.button>

            <AnimatePresence>
              {notificationsOpen && (
                <NotificationDropdown onClose={() => setNotificationsOpen(false)} t={t} />
              )}
            </AnimatePresence>
          </div>

          {/* Avatar */}
          <div className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500 text-[10px] font-bold text-white">
            AM
          </div>
        </div>
      </nav>

      {/* ──── Mobile Nav (bottom tabs) ──── */}
      {isMobile && (
        <div
          className="relative z-20 flex items-center justify-around border-b border-white/[0.06] px-2 py-2"
          style={{ background: 'rgba(10,10,26,0.6)' }}
        >
          {([
            { key: 'Dashboard' as NavKey, label: t('대시보드', 'Dashboard'), icon: Home },
            { key: 'Analytics' as NavKey, label: t('분석', 'Analytics'), icon: BarChart3 },
            { key: 'Cards' as NavKey, label: t('카드', 'Cards'), icon: CreditCard },
            { key: 'Settings' as NavKey, label: t('설정', 'Settings'), icon: User },
          ]).map((link) => {
            const NavIcon = link.icon;
            return (
              <button
                key={link.key}
                onClick={() => setActiveNav(link.key)}
                className={cn(
                  'flex flex-col items-center gap-0.5 px-3 py-1 rounded-lg transition-colors',
                  link.key === activeNav
                    ? 'text-cyan-400'
                    : 'text-white/30 hover:text-white/60'
                )}
              >
                <NavIcon className="h-4 w-4" />
                <span className="text-[9px] font-medium">{link.label}</span>
              </button>
            );
          })}
        </div>
      )}

      {/* ──── Content ──── */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeNav}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ type: 'spring', stiffness: 200, damping: 25 }}
        >
          {activeNav === 'Dashboard' && (
            <div className={cn('relative z-10 p-6', isMobile && 'p-4')}>
              {/* Tab Switcher */}
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <h1 className={cn('font-semibold text-white/90', isMobile ? 'text-base' : 'text-lg')}>
                    {t('좋은 아침이에요, Alex', 'Good morning, Alex')}
                  </h1>
                  <p className="mt-0.5 text-xs text-white/35">{t('재정 현황을 확인하세요', 'Here is your financial overview')}</p>
                </div>

                <div className="flex rounded-xl border border-white/[0.08] bg-white/[0.04] p-1">
                  {(['personal', 'business'] as Tab[]).map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={cn(
                        'relative rounded-lg px-3 py-1.5 text-xs font-medium capitalize transition-colors',
                        activeTab === tab ? 'text-white' : 'text-white/35 hover:text-white/60'
                      )}
                    >
                      {activeTab === tab && (
                        <motion.div
                          layoutId="tabIndicator"
                          className="absolute inset-0 rounded-lg bg-white/[0.1] border border-white/[0.08]"
                          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                        />
                      )}
                      <span className="relative z-10">{tab === 'personal' ? t('개인', 'personal') : t('비즈니스', 'business')}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* ──── KPI Cards ──── */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ type: 'spring', stiffness: 200, damping: 25 }}
                  className={cn(
                    'grid gap-3',
                    isMobile ? 'grid-cols-2' : 'grid-cols-4'
                  )}
                >
                  {currentStats.map((stat, i) => {
                    const Icon = stat.icon;
                    const isUp = stat.delta > 0;
                    return (
                      <motion.div
                        key={`${activeTab}-${i}`}
                        initial={{ opacity: 0, y: 20, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{
                          type: 'spring',
                          stiffness: 150,
                          damping: 18,
                          delay: i * 0.06,
                        }}
                        className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.04] p-4 backdrop-blur-xl"
                      >
                        {/* Bottom glow */}
                        <div
                          className="pointer-events-none absolute bottom-0 left-1/2 h-px w-3/4 -translate-x-1/2 opacity-40 transition-opacity group-hover:opacity-80"
                          style={{ background: 'linear-gradient(90deg, transparent, #06b6d4, #3b82f6, transparent)' }}
                        />

                        <div className="flex items-center justify-between">
                          <div
                            className="flex h-8 w-8 items-center justify-center rounded-lg"
                            style={{ background: 'linear-gradient(135deg, rgba(6,182,212,0.2), rgba(59,130,246,0.2))' }}
                          >
                            <Icon className="h-4 w-4 text-cyan-400" />
                          </div>
                          <div
                            className={cn(
                              'flex items-center gap-0.5 rounded-full px-1.5 py-0.5 text-[10px] font-medium',
                              isUp
                                ? 'bg-emerald-500/10 text-emerald-400'
                                : 'bg-red-500/10 text-red-400'
                            )}
                          >
                            {isUp ? (
                              <ArrowUpRight className="h-2.5 w-2.5" />
                            ) : (
                              <ArrowDownRight className="h-2.5 w-2.5" />
                            )}
                            {Math.abs(stat.delta)}%
                          </div>
                        </div>

                        <div className={cn(
                          'mt-3 font-bold',
                          isMobile ? 'text-lg' : 'text-xl'
                        )}>
                          <span
                            className="bg-gradient-to-r from-white to-white/70 bg-clip-text text-transparent"
                          >
                            <AnimatedCounter
                              key={`${activeTab}-counter-${i}`}
                              value={stat.value}
                              prefix={stat.prefix}
                              suffix={stat.suffix}
                            />
                          </span>
                        </div>
                        <div className="mt-1 text-[11px] text-white/35">{stat.label}</div>
                      </motion.div>
                    );
                  })}
                </motion.div>
              </AnimatePresence>

              {/* ──── Chart + Credit Card Row ──── */}
              <div
                className={cn(
                  'mt-6 gap-4',
                  isMobile ? 'flex flex-col' : 'grid grid-cols-5'
                )}
              >
                {/* Portfolio Chart */}
                <div
                  className={cn(
                    'overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.04] p-4 backdrop-blur-xl',
                    isMobile ? 'w-full' : 'col-span-3'
                  )}
                >
                  <div className="mb-3 flex items-center justify-between">
                    <div>
                      <h2 className="text-sm font-semibold text-white/80">{t('포트폴리오 가치', 'Portfolio Value')}</h2>
                      <div className="mt-0.5 flex items-center gap-2">
                        <span className="text-lg font-bold text-white">$48,250.75</span>
                        <span className="flex items-center gap-0.5 text-xs font-medium text-emerald-400">
                          <ArrowUpRight className="h-3 w-3" />
                          12.4%
                        </span>
                      </div>
                    </div>
                    <div className="flex gap-1">
                      {['1D', '1W', '1M', '1Y'].map((period, i) => (
                        <button
                          key={period}
                          className={cn(
                            'rounded-md px-2 py-1 text-[10px] font-medium transition-colors',
                            i === 2
                              ? 'bg-cyan-500/15 text-cyan-400'
                              : 'text-white/25 hover:text-white/50'
                          )}
                        >
                          {period}
                        </button>
                      ))}
                    </div>
                  </div>
                  <PortfolioChart isMobile={isMobile} data={chartPoints} />
                </div>

                {/* Credit Card */}
                <div
                  className={cn(
                    'flex flex-col items-center justify-center rounded-2xl border border-white/[0.08] bg-white/[0.04] p-5 backdrop-blur-xl',
                    isMobile ? 'w-full' : 'col-span-2'
                  )}
                >
                  <h2 className="mb-4 text-sm font-semibold text-white/80 self-start">{t('내 카드', 'Your Card')}</h2>
                  <FloatingCreditCard isMobile={isMobile} t={t} />
                  <div className="mt-4 flex w-full gap-2">
                    <button className="flex-1 rounded-lg border border-white/[0.08] bg-white/[0.04] py-2 text-[11px] font-medium text-white/50 transition-colors hover:bg-white/[0.08] hover:text-white/70">
                      {t('정지', 'Freeze')}
                    </button>
                    <button className="flex-1 rounded-lg border border-white/[0.08] bg-white/[0.04] py-2 text-[11px] font-medium text-white/50 transition-colors hover:bg-white/[0.08] hover:text-white/70">
                      {t('상세 정보', 'Details')}
                    </button>
                  </div>
                </div>
              </div>

              {/* ──── Quick Actions + Transactions ──── */}
              <div
                className={cn(
                  'mt-6 gap-4',
                  isMobile ? 'flex flex-col' : 'grid grid-cols-5'
                )}
              >
                {/* Quick Actions */}
                <div className={cn(isMobile ? 'w-full' : 'col-span-2')}>
                  <h2 className="mb-3 text-sm font-semibold text-white/80">{t('빠른 실행', 'Quick Actions')}</h2>
                  <div className="flex gap-3">
                    <QuickAction
                      icon={Send}
                      label={t('보내기', 'Send')}
                      gradientFrom="#06b6d4"
                      gradientTo="#3b82f6"
                      delay={0}
                    />
                    <QuickAction
                      icon={CreditCard}
                      label={t('결제', 'Pay')}
                      gradientFrom="#8b5cf6"
                      gradientTo="#6366f1"
                      delay={0.06}
                    />
                    <QuickAction
                      icon={PiggyBank}
                      label={t('저축', 'Save')}
                      gradientFrom="#f59e0b"
                      gradientTo="#ef4444"
                      delay={0.12}
                    />
                  </div>
                </div>

                {/* Transactions */}
                <div className={cn(isMobile ? 'w-full' : 'col-span-3')}>
                  <div className="mb-3 flex items-center justify-between">
                    <h2 className="text-sm font-semibold text-white/80">{t('최근 거래', 'Recent Transactions')}</h2>
                    <button className="flex items-center gap-1 text-[10px] font-medium text-cyan-400/70 hover:text-cyan-400 transition-colors">
                      {t('전체 보기', 'View All')} <ChevronDown className="h-3 w-3" />
                    </button>
                  </div>
                  <div className="space-y-2">
                    {transactionsData.map((tx, i) => (
                      <TransactionItem
                        key={tx.id}
                        tx={tx}
                        index={i}
                        expanded={expandedTx === tx.id}
                        onToggle={() =>
                          setExpandedTx(expandedTx === tx.id ? null : tx.id)
                        }
                        t={t}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeNav === 'Analytics' && (
            <AnalyticsContent isMobile={isMobile} t={t} />
          )}

          {activeNav === 'Cards' && (
            <CardsContent isMobile={isMobile} t={t} />
          )}

          {activeNav === 'Settings' && (
            <SettingsContent isMobile={isMobile} t={t} />
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
