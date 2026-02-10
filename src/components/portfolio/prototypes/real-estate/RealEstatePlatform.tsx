'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Building2,
  MapPin,
  Maximize,
  Bed,
  Bath,
  Car,
  Ruler,
  Phone,
  User,
  Calendar,
  Check,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Dumbbell,
  Waves,
  ShieldCheck,
  TreePine,
  Wifi,
  Coffee,
  Menu,
  X,
  Eye,
  Move,
} from 'lucide-react';
import { useLocale } from 'next-intl';
import { cn } from '@/lib/utils';
import type { PrototypeComponentProps } from '../types';

/* ─────────────────────────── DATA ─────────────────────────── */

const tourRoomsData = [
  {
    label: { ko: '거실', en: 'Living Room' },
    gradient: 'from-amber-100 via-orange-50 to-yellow-100',
    accentLine: '#d97706',
    hotspots: [
      { x: 25, y: 35, targetRoom: 1 },
      { x: 72, y: 55, targetRoom: 3 },
    ],
  },
  {
    label: { ko: '주방', en: 'Kitchen' },
    gradient: 'from-slate-200 via-zinc-100 to-slate-100',
    accentLine: '#64748b',
    hotspots: [
      { x: 18, y: 60, targetRoom: 0 },
      { x: 80, y: 30, targetRoom: 2 },
    ],
  },
  {
    label: { ko: '안방', en: 'Master Bedroom' },
    gradient: 'from-indigo-100 via-violet-50 to-blue-100',
    accentLine: '#6366f1',
    hotspots: [
      { x: 30, y: 70, targetRoom: 1 },
      { x: 65, y: 25, targetRoom: 3 },
    ],
  },
  {
    label: { ko: '발코니', en: 'Balcony' },
    gradient: 'from-emerald-100 via-teal-50 to-cyan-100',
    accentLine: '#059669',
    hotspots: [
      { x: 40, y: 45, targetRoom: 0 },
      { x: 75, y: 65, targetRoom: 2 },
    ],
  },
];

const floorPlansData = [
  {
    name: '59A',
    area: '59',
    rooms: { ko: '2룸', en: '2 Room' },
    price: { ko: '4.8', en: '480' },
    priceUnit: { ko: '억~', en: 'K~' },
    svgPattern: 'plan-a',
  },
  {
    name: '84B',
    area: '84',
    rooms: { ko: '3룸', en: '3 Room' },
    price: { ko: '6.2', en: '620' },
    priceUnit: { ko: '억~', en: 'K~' },
    svgPattern: 'plan-b',
  },
  {
    name: '112C',
    area: '112',
    rooms: { ko: '4룸', en: '4 Room' },
    price: { ko: '8.5', en: '850' },
    priceUnit: { ko: '억~', en: 'K~' },
    svgPattern: 'plan-c',
  },
];

const propertyFeaturesData = [
  { icon: Bed, label: { ko: '침실 3개', en: '3 Bedrooms' }, value: '3' },
  { icon: Bath, label: { ko: '욕실 2개', en: '2 Bathrooms' }, value: '2' },
  { icon: Car, label: { ko: '주차 1대', en: '1 Parking' }, value: '1' },
  { icon: Ruler, label: { ko: '84m2', en: '84m2' }, value: '84' },
];

const amenitiesData = [
  { icon: Dumbbell, label: { ko: '피트니스', en: 'Fitness' } },
  { icon: Waves, label: { ko: '수영장', en: 'Pool' } },
  { icon: Car, label: { ko: '주차장', en: 'Parking' } },
  { icon: ShieldCheck, label: { ko: '보안', en: 'Security' } },
  { icon: TreePine, label: { ko: '공원', en: 'Park' } },
  { icon: Wifi, label: { ko: '스마트홈', en: 'Smart Home' } },
  { icon: Coffee, label: { ko: '카페', en: 'Cafe' } },
  { icon: Building2, label: { ko: '커뮤니티', en: 'Community' } },
];

/* ─────────────────── ARCHITECTURAL SVG PATTERNS ─────────────────── */

function ArchitecturalLines({ color = '#6366f1' }: { color?: string }) {
  return (
    <svg
      className="absolute inset-0 w-full h-full opacity-[0.12]"
      viewBox="0 0 400 300"
      fill="none"
      preserveAspectRatio="none"
    >
      {/* Perspective lines */}
      <line x1="200" y1="120" x2="0" y2="0" stroke={color} strokeWidth="0.8" />
      <line x1="200" y1="120" x2="400" y2="0" stroke={color} strokeWidth="0.8" />
      <line x1="200" y1="120" x2="0" y2="300" stroke={color} strokeWidth="0.8" />
      <line x1="200" y1="120" x2="400" y2="300" stroke={color} strokeWidth="0.8" />
      {/* Floor grid */}
      <line x1="50" y1="200" x2="350" y2="200" stroke={color} strokeWidth="0.5" />
      <line x1="30" y1="230" x2="370" y2="230" stroke={color} strokeWidth="0.5" />
      <line x1="10" y1="260" x2="390" y2="260" stroke={color} strokeWidth="0.5" />
      {/* Ceiling rectangle */}
      <rect x="100" y="30" width="200" height="80" stroke={color} strokeWidth="0.6" fill="none" />
      {/* Vertical pillar lines */}
      <line x1="100" y1="30" x2="50" y2="200" stroke={color} strokeWidth="0.5" />
      <line x1="300" y1="30" x2="350" y2="200" stroke={color} strokeWidth="0.5" />
      {/* Window frame */}
      <rect x="140" y="45" width="120" height="50" stroke={color} strokeWidth="0.8" fill="none" rx="1" />
      <line x1="200" y1="45" x2="200" y2="95" stroke={color} strokeWidth="0.5" />
      <line x1="140" y1="70" x2="260" y2="70" stroke={color} strokeWidth="0.5" />
    </svg>
  );
}

function FloorPlanSVG({ variant }: { variant: string }) {
  const plans: Record<string, React.ReactNode> = {
    'plan-a': (
      <svg viewBox="0 0 200 140" fill="none" className="w-full h-full">
        <rect x="10" y="10" width="180" height="120" stroke="#6366f1" strokeWidth="1.5" fill="none" opacity="0.3" />
        <rect x="10" y="10" width="90" height="70" stroke="#6366f1" strokeWidth="1" fill="none" opacity="0.2" />
        <rect x="100" y="10" width="90" height="70" stroke="#6366f1" strokeWidth="1" fill="none" opacity="0.2" />
        <rect x="10" y="80" width="100" height="50" stroke="#6366f1" strokeWidth="1" fill="none" opacity="0.2" />
        <rect x="110" y="80" width="80" height="50" stroke="#6366f1" strokeWidth="1" fill="none" opacity="0.2" />
        <line x1="55" y1="10" x2="55" y2="80" stroke="#6366f1" strokeWidth="0.5" opacity="0.15" />
        <text x="35" y="45" fontSize="7" fill="#6366f1" opacity="0.4" textAnchor="middle">Room 1</text>
        <text x="145" y="45" fontSize="7" fill="#6366f1" opacity="0.4" textAnchor="middle">Room 2</text>
        <text x="60" y="108" fontSize="7" fill="#6366f1" opacity="0.4" textAnchor="middle">Living</text>
        <text x="150" y="108" fontSize="7" fill="#6366f1" opacity="0.4" textAnchor="middle">Kitchen</text>
      </svg>
    ),
    'plan-b': (
      <svg viewBox="0 0 200 140" fill="none" className="w-full h-full">
        <rect x="10" y="10" width="180" height="120" stroke="#6366f1" strokeWidth="1.5" fill="none" opacity="0.3" />
        <rect x="10" y="10" width="60" height="60" stroke="#6366f1" strokeWidth="1" fill="none" opacity="0.2" />
        <rect x="70" y="10" width="60" height="60" stroke="#6366f1" strokeWidth="1" fill="none" opacity="0.2" />
        <rect x="130" y="10" width="60" height="60" stroke="#6366f1" strokeWidth="1" fill="none" opacity="0.2" />
        <rect x="10" y="70" width="120" height="60" stroke="#6366f1" strokeWidth="1" fill="none" opacity="0.2" />
        <rect x="130" y="70" width="60" height="60" stroke="#6366f1" strokeWidth="1" fill="none" opacity="0.2" />
        <text x="40" y="44" fontSize="6" fill="#6366f1" opacity="0.4" textAnchor="middle">Room 1</text>
        <text x="100" y="44" fontSize="6" fill="#6366f1" opacity="0.4" textAnchor="middle">Room 2</text>
        <text x="160" y="44" fontSize="6" fill="#6366f1" opacity="0.4" textAnchor="middle">Room 3</text>
        <text x="70" y="104" fontSize="6" fill="#6366f1" opacity="0.4" textAnchor="middle">Living</text>
        <text x="160" y="104" fontSize="6" fill="#6366f1" opacity="0.4" textAnchor="middle">Kitchen</text>
      </svg>
    ),
    'plan-c': (
      <svg viewBox="0 0 200 140" fill="none" className="w-full h-full">
        <rect x="10" y="10" width="180" height="120" stroke="#6366f1" strokeWidth="1.5" fill="none" opacity="0.3" />
        <rect x="10" y="10" width="45" height="55" stroke="#6366f1" strokeWidth="1" fill="none" opacity="0.2" />
        <rect x="55" y="10" width="45" height="55" stroke="#6366f1" strokeWidth="1" fill="none" opacity="0.2" />
        <rect x="100" y="10" width="45" height="55" stroke="#6366f1" strokeWidth="1" fill="none" opacity="0.2" />
        <rect x="145" y="10" width="45" height="55" stroke="#6366f1" strokeWidth="1" fill="none" opacity="0.2" />
        <rect x="10" y="65" width="110" height="65" stroke="#6366f1" strokeWidth="1" fill="none" opacity="0.2" />
        <rect x="120" y="65" width="70" height="65" stroke="#6366f1" strokeWidth="1" fill="none" opacity="0.2" />
        <text x="32" y="42" fontSize="5.5" fill="#6366f1" opacity="0.4" textAnchor="middle">R1</text>
        <text x="77" y="42" fontSize="5.5" fill="#6366f1" opacity="0.4" textAnchor="middle">R2</text>
        <text x="122" y="42" fontSize="5.5" fill="#6366f1" opacity="0.4" textAnchor="middle">R3</text>
        <text x="167" y="42" fontSize="5.5" fill="#6366f1" opacity="0.4" textAnchor="middle">R4</text>
        <text x="65" y="102" fontSize="6" fill="#6366f1" opacity="0.4" textAnchor="middle">Living</text>
        <text x="155" y="102" fontSize="6" fill="#6366f1" opacity="0.4" textAnchor="middle">Kitchen</text>
      </svg>
    ),
  };
  return <>{plans[variant] ?? plans['plan-a']}</>;
}

/* ─────────────────── ANIMATED COUNTER HOOK ─────────────────── */

function useAnimatedCounter(target: number, duration: number = 1500) {
  const [value, setValue] = useState(0);
  const hasAnimated = useRef(false);

  const startAnimation = useCallback(() => {
    if (hasAnimated.current) return;
    hasAnimated.current = true;
    const startTime = Date.now();
    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(target * eased * 10) / 10);
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [target, duration]);

  return { value, startAnimation };
}

/* ─────────────────── FLOATING LABEL INPUT ─────────────────── */

function FloatingInput({
  label,
  value,
  onChange,
  type = 'text',
  icon: Icon,
}: {
  label: string;
  value: string;
  onChange: (val: string) => void;
  type?: string;
  icon: React.ElementType;
}) {
  const [focused, setFocused] = useState(false);
  const isActive = focused || value.length > 0;

  return (
    <div className="relative group">
      <Icon
        className={cn(
          'absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 transition-colors duration-200',
          isActive ? 'text-indigo-500' : 'text-slate-400'
        )}
      />
      <motion.label
        className={cn(
          'absolute left-10 pointer-events-none text-sm transition-colors duration-200 origin-left',
          isActive ? 'text-indigo-500' : 'text-slate-400'
        )}
        animate={{
          y: isActive ? -22 : 0,
          scale: isActive ? 0.8 : 1,
          x: isActive ? -28 : 0,
        }}
        transition={{ type: 'spring', stiffness: 300, damping: 25 }}
      >
        {label}
      </motion.label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        className={cn(
          'w-full rounded-xl border bg-white/80 backdrop-blur-sm pl-10 pr-4 pt-4 pb-2 text-sm outline-none transition-all duration-200',
          isActive
            ? 'border-indigo-400 shadow-[0_0_0_3px_rgba(99,102,241,0.08)]'
            : 'border-slate-200 hover:border-slate-300'
        )}
      />
    </div>
  );
}

function FloatingSelect({
  label,
  value,
  onChange,
  options,
  icon: Icon,
}: {
  label: string;
  value: string;
  onChange: (val: string) => void;
  options: { value: string; label: string }[];
  icon: React.ElementType;
}) {
  const [focused, setFocused] = useState(false);
  const isActive = focused || value.length > 0;

  return (
    <div className="relative group">
      <Icon
        className={cn(
          'absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 transition-colors duration-200 z-10',
          isActive ? 'text-indigo-500' : 'text-slate-400'
        )}
      />
      <motion.label
        className={cn(
          'absolute left-10 pointer-events-none text-sm transition-colors duration-200 origin-left z-10',
          isActive ? 'text-indigo-500' : 'text-slate-400'
        )}
        animate={{
          y: isActive ? -22 : 0,
          scale: isActive ? 0.8 : 1,
          x: isActive ? -28 : 0,
        }}
        transition={{ type: 'spring', stiffness: 300, damping: 25 }}
      >
        {label}
      </motion.label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        className={cn(
          'w-full rounded-xl border bg-white/80 backdrop-blur-sm pl-10 pr-4 pt-4 pb-2 text-sm outline-none transition-all duration-200 appearance-none cursor-pointer',
          isActive
            ? 'border-indigo-400 shadow-[0_0_0_3px_rgba(99,102,241,0.08)]'
            : 'border-slate-200 hover:border-slate-300',
          !value && !focused && 'text-transparent'
        )}
      >
        <option value="">{label}</option>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      <ChevronRight className="absolute right-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 rotate-90 pointer-events-none" />
    </div>
  );
}

/* ─────────────────── SVG CHECKMARK ─────────────────── */

function AnimatedCheckmark() {
  return (
    <motion.div
      initial={{ scale: 0, rotate: -180 }}
      animate={{ scale: 1, rotate: 0 }}
      transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.1 }}
      className="w-16 h-16 rounded-full bg-gradient-to-br from-indigo-500 to-violet-500 flex items-center justify-center mx-auto shadow-lg shadow-indigo-200"
    >
      <svg
        viewBox="0 0 40 40"
        className="w-8 h-8"
        fill="none"
        stroke="white"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <motion.path
          d="M10 20 L17 27 L30 14"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.5, delay: 0.4, ease: 'easeOut' }}
        />
      </svg>
    </motion.div>
  );
}

/* ─────────────────── PULSING HOTSPOT ─────────────────── */

function Hotspot({
  x,
  y,
  onClick,
  label,
}: {
  x: number;
  y: number;
  onClick: () => void;
  label: string;
}) {
  return (
    <button
      onClick={onClick}
      className="absolute z-10 group"
      style={{ left: `${x}%`, top: `${y}%`, transform: 'translate(-50%, -50%)' }}
    >
      {/* Outer pulse ring */}
      <motion.span
        className="absolute inset-0 rounded-full bg-white/30"
        animate={{ scale: [1, 2.2, 1], opacity: [0.6, 0, 0.6] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut', type: 'tween' }}
        style={{ width: 20, height: 20, marginLeft: -10, marginTop: -10, left: '50%', top: '50%' }}
      />
      {/* Inner dot */}
      <motion.span
        className="relative block w-3.5 h-3.5 rounded-full bg-white shadow-lg shadow-black/20 border-2 border-indigo-400"
        animate={{ scale: [1, 1.15, 1] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut', type: 'tween' }}
      />
      {/* Hover tooltip hint */}
      <span className="absolute -top-7 left-1/2 -translate-x-1/2 whitespace-nowrap bg-black/70 text-white text-[10px] rounded px-1.5 py-0.5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none backdrop-blur-sm">
        {label}
      </span>
    </button>
  );
}

/* ═══════════════════════════════════════════════════════════════
   MAIN COMPONENT
   ═══════════════════════════════════════════════════════════════ */

export function RealEstatePlatform({ deviceMode }: PrototypeComponentProps) {
  const isMobile = deviceMode === 'mobile';
  const locale = useLocale();
  const t = (ko: string, en: string) => locale === 'ko' ? ko : en;
  const l = (v: { ko: string; en: string }) => locale === 'ko' ? v.ko : v.en;

  const tourRooms = tourRoomsData.map((item) => ({
    ...item,
    label: l(item.label),
  }));

  const floorPlans = floorPlansData.map((item) => ({
    ...item,
    rooms: l(item.rooms),
    price: l(item.price),
    priceUnit: l(item.priceUnit),
  }));

  const propertyFeatures = propertyFeaturesData.map((item) => ({
    ...item,
    label: l(item.label),
  }));

  const amenities = amenitiesData.map((item) => ({
    ...item,
    label: l(item.label),
  }));

  /* ── State ── */
  const [tourIndex, setTourIndex] = useState(0);
  const [selectedPlan, setSelectedPlan] = useState(1);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', phone: '', time: '' });
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formErrors, setFormErrors] = useState<{ name?: boolean; phone?: boolean }>({});
  const [hoveredFeature, setHoveredFeature] = useState<number | null>(null);
  const [kenBurnsPhase, setKenBurnsPhase] = useState(0);

  // Active nav section state
  const [activeSection, setActiveSection] = useState<string>('complex');
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Nav section IDs and labels
  const navSections = [
    { id: 'complex', label: t('단지 안내', 'Complex') },
    { id: 'unit-types', label: t('타입별 안내', 'Unit Types') },
    { id: 'community', label: t('커뮤니티', 'Community') },
    { id: 'location', label: t('입지 환경', 'Location') },
  ];

  // Scroll to section handler
  const scrollToSection = useCallback((sectionId: string) => {
    setActiveSection(sectionId);
    setMobileMenuOpen(false);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  /* ── Animated price counter ── */
  const priceCounter = useAnimatedCounter(
    parseFloat(l(floorPlansData[selectedPlan].price)),
    1200
  );
  const priceRef = useRef<HTMLDivElement>(null);

  /* ── Ken Burns cycling ── */
  useEffect(() => {
    const interval = setInterval(() => {
      setKenBurnsPhase((prev) => (prev + 1) % 4);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  /* ── Trigger price counter on mount ── */
  useEffect(() => {
    priceCounter.startAnimation();
  }, [priceCounter.startAnimation]);

  /* ── IntersectionObserver for active section tracking ── */
  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const sectionIds = ['complex', 'unit-types', 'community', 'location'];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      {
        root: container,
        rootMargin: '-20% 0px -60% 0px',
        threshold: 0,
      }
    );

    for (const id of sectionIds) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  /* ── Tour navigation ── */
  const goToRoom = useCallback((idx: number) => {
    setTourIndex(idx);
  }, []);

  const prevRoom = useCallback(() => {
    setTourIndex((c) => (c - 1 + tourRoomsData.length) % tourRoomsData.length);
  }, []);

  const nextRoom = useCallback(() => {
    setTourIndex((c) => (c + 1) % tourRoomsData.length);
  }, []);

  /* ── Form ── */
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errors: { name?: boolean; phone?: boolean } = {};
    if (!formData.name.trim()) errors.name = true;
    if (!formData.phone.trim() || formData.phone.trim().length < 8) errors.phone = true;
    setFormErrors(errors);
    if (Object.keys(errors).length === 0) {
      setFormSubmitted(true);
    }
  };

  /* ── Ken Burns transforms ── */
  const kenBurnsTransforms = [
    'scale(1.08) translate(1%, -1%)',
    'scale(1.12) translate(-1.5%, 1%)',
    'scale(1.06) translate(0.5%, 1.5%)',
    'scale(1.1) translate(-1%, -0.5%)',
  ];

  const currentRoom = tourRooms[tourIndex];

  return (
    <div ref={scrollContainerRef} className="bg-white font-sans text-slate-900 min-h-[600px] overflow-y-auto overflow-x-hidden" style={{ maxHeight: '100%' }}>
      {/* ═══════════════════ HEADER ═══════════════════ */}
      <header
        className={cn(
          'sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-100',
          isMobile ? 'px-4 py-3' : 'px-8 py-3.5'
        )}
      >
        <div className="flex items-center justify-between max-w-6xl mx-auto">
          {/* Brand */}
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-violet-500 flex items-center justify-center shadow-sm">
              <Building2 className="h-4 w-4 text-white" />
            </div>
            <div>
              <span className="font-bold text-base tracking-tight bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
                LivingPark
              </span>
              {!isMobile && (
                <span className="text-[10px] text-slate-400 ml-1.5 font-medium tracking-widest uppercase">
                  Premium
                </span>
              )}
            </div>
          </div>

          {/* Desktop Nav */}
          {!isMobile && (
            <nav className="flex items-center gap-6 text-sm font-medium">
              {navSections.map((section) => (
                <span
                  key={section.id}
                  onClick={() => scrollToSection(section.id)}
                  className={cn(
                    'cursor-pointer transition-colors',
                    activeSection === section.id
                      ? 'text-indigo-600 font-semibold'
                      : 'text-slate-500 hover:text-indigo-600',
                  )}
                >
                  {section.label}
                </span>
              ))}
            </nav>
          )}

          {/* CTA + Mobile Menu */}
          <div className="flex items-center gap-3">
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className={cn(
                'rounded-full bg-gradient-to-r from-indigo-500 to-violet-500 font-semibold text-white shadow-md shadow-indigo-200/50 transition-shadow hover:shadow-lg hover:shadow-indigo-200/60',
                isMobile ? 'px-4 py-1.5 text-xs' : 'px-5 py-2 text-sm'
              )}
            >
              {isMobile ? t('상담', 'Consult') : t('상담 신청', 'Book Consultation')}
            </motion.button>
            {isMobile && (
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="w-8 h-8 flex items-center justify-center text-slate-600"
              >
                {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            )}
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        <AnimatePresence>
          {isMobile && mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden mt-3 border-t border-slate-100 pt-3"
            >
              <nav className="flex flex-col gap-2.5 text-sm font-medium pb-2">
                {navSections.map((section) => (
                  <span
                    key={section.id}
                    onClick={() => scrollToSection(section.id)}
                    className={cn(
                      'cursor-pointer transition-colors',
                      activeSection === section.id
                        ? 'text-indigo-600 font-semibold'
                        : 'text-slate-600 hover:text-indigo-600',
                    )}
                  >
                    {section.label}
                  </span>
                ))}
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* ═══════════════════ 3D TOUR VIEWER ═══════════════════ */}
      <section id="complex" className="relative">
        <div
          className={cn(
            'relative overflow-hidden',
            isMobile ? 'h-56' : 'h-80'
          )}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={tourIndex}
              initial={{ opacity: 0, scale: 1.06 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.5, ease: 'easeInOut' }}
              className={cn(
                'absolute inset-0 bg-gradient-to-br',
                currentRoom.gradient
              )}
              style={{
                transform: kenBurnsTransforms[kenBurnsPhase],
                transition: 'transform 6s cubic-bezier(0.25, 0.1, 0.25, 1)',
              }}
            >
              {/* Architectural line overlay */}
              <ArchitecturalLines color={currentRoom.accentLine} />

              {/* Ambient light effect */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-white/20" />
            </motion.div>
          </AnimatePresence>

          {/* Hotspots */}
          {currentRoom.hotspots.map((hs, i) => (
            <Hotspot
              key={`${tourIndex}-${i}`}
              x={hs.x}
              y={hs.y}
              onClick={() => goToRoom(hs.targetRoom)}
              label={tourRooms[hs.targetRoom].label}
            />
          ))}

          {/* Glass nav arrows */}
          <motion.button
            onClick={prevRoom}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className={cn(
              'absolute top-1/2 -translate-y-1/2 rounded-full bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center shadow-lg transition-colors hover:bg-white/40',
              isMobile ? 'left-2 w-8 h-8' : 'left-4 w-10 h-10'
            )}
          >
            <ChevronLeft className={cn('text-white', isMobile ? 'h-4 w-4' : 'h-5 w-5')} />
          </motion.button>
          <motion.button
            onClick={nextRoom}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className={cn(
              'absolute top-1/2 -translate-y-1/2 rounded-full bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center shadow-lg transition-colors hover:bg-white/40',
              isMobile ? 'right-2 w-8 h-8' : 'right-4 w-10 h-10'
            )}
          >
            <ChevronRight className={cn('text-white', isMobile ? 'h-4 w-4' : 'h-5 w-5')} />
          </motion.button>

          {/* Top-left room label overlay */}
          <div className="absolute top-3 left-3 bg-black/30 backdrop-blur-md rounded-lg px-3 py-1.5 flex items-center gap-2 border border-white/10">
            <Eye className="h-3 w-3 text-white/70" />
            <span className="text-xs font-medium text-white">{currentRoom.label}</span>
          </div>

          {/* Top-right tour counter */}
          <div className="absolute top-3 right-3 bg-black/30 backdrop-blur-md rounded-lg px-3 py-1.5 border border-white/10">
            <span className="text-xs font-medium text-white/90">
              {tourIndex + 1} / {tourRooms.length}
            </span>
          </div>

          {/* Bottom fullscreen hint */}
          <div className="absolute bottom-3 right-3 bg-black/30 backdrop-blur-md rounded-lg px-2.5 py-1 flex items-center gap-1.5 border border-white/10 cursor-pointer hover:bg-black/40 transition-colors">
            <Move className="h-3 w-3 text-white/60" />
            <span className="text-[10px] text-white/60">{t('360 뷰', '360 View')}</span>
          </div>
        </div>

        {/* Room indicator dots */}
        <div className="flex items-center justify-center gap-2 py-3.5 bg-gradient-to-b from-slate-50 to-white">
          {tourRooms.map((room, i) => (
            <button
              key={i}
              onClick={() => goToRoom(i)}
              className="flex items-center gap-1.5 group"
            >
              <motion.span
                className={cn(
                  'block rounded-full transition-all duration-300',
                  tourIndex === i
                    ? 'w-7 h-2 bg-gradient-to-r from-indigo-500 to-violet-500'
                    : 'w-2 h-2 bg-slate-300 group-hover:bg-slate-400'
                )}
                layout
                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              />
            </button>
          ))}
        </div>
      </section>

      {/* ═══════════════════ PROPERTY INFO ═══════════════════ */}
      <section className={cn('py-6', isMobile ? 'px-4' : 'px-8')}>
        <div className="max-w-6xl mx-auto">
          <div className={cn('flex', isMobile ? 'flex-col gap-4' : 'items-start justify-between')}>
            {/* Left: Property details */}
            <div>
              <motion.h1
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className={cn(
                  'font-bold tracking-tight',
                  isMobile ? 'text-xl' : 'text-2xl'
                )}
              >
                LivingPark{' '}
                <span className="bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
                  Central City
                </span>
              </motion.h1>
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="flex items-center gap-1.5 mt-2"
              >
                <MapPin className="h-3.5 w-3.5 text-indigo-500" />
                <span className="text-sm text-slate-500">
                  {t('서울특별시 강남구 삼성동 123', 'Seoul Gangnam-gu Samseong-dong 123')}
                </span>
              </motion.div>
            </div>

            {/* Right: Price */}
            <motion.div
              ref={priceRef}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className={cn('text-right', isMobile && 'text-left')}
            >
              <p className="text-xs text-slate-400 font-medium tracking-wide uppercase mb-0.5">
                {t('분양가', 'Starting Price')}
              </p>
              <div className="flex items-baseline gap-1">
                {locale === 'ko' ? (
                  <>
                    <span
                      className={cn(
                        'font-bold bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent',
                        isMobile ? 'text-2xl' : 'text-3xl'
                      )}
                    >
                      {priceCounter.value.toFixed(1)}
                    </span>
                    <span className="text-lg font-semibold text-indigo-600/70">
                      억~
                    </span>
                  </>
                ) : (
                  <>
                    <span className="text-lg font-semibold text-indigo-600/70">
                      $
                    </span>
                    <span
                      className={cn(
                        'font-bold bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent',
                        isMobile ? 'text-2xl' : 'text-3xl'
                      )}
                    >
                      {priceCounter.value.toFixed(0)}
                    </span>
                    <span className="text-lg font-semibold text-indigo-600/70">
                      K~
                    </span>
                  </>
                )}
              </div>
            </motion.div>
          </div>

          {/* Feature pills */}
          <div
            className={cn(
              'mt-6 flex flex-wrap gap-2.5',
              isMobile && 'gap-2'
            )}
          >
            {propertyFeatures.map((feat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.1 * i }}
                onMouseEnter={() => setHoveredFeature(i)}
                onMouseLeave={() => setHoveredFeature(null)}
                className={cn(
                  'flex items-center gap-2 rounded-xl px-4 py-2.5 border transition-all duration-200 cursor-default',
                  hoveredFeature === i
                    ? 'bg-indigo-50 border-indigo-200 shadow-sm'
                    : 'bg-slate-50/80 border-slate-100'
                )}
              >
                <feat.icon
                  className={cn(
                    'h-4 w-4 transition-colors',
                    hoveredFeature === i ? 'text-indigo-500' : 'text-slate-400'
                  )}
                />
                <span
                  className={cn(
                    'text-sm font-medium transition-colors',
                    hoveredFeature === i ? 'text-indigo-700' : 'text-slate-600'
                  )}
                >
                  {feat.label}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════ FLOOR PLAN SELECTOR ═══════════════════ */}
      <section
        id="unit-types"
        className={cn(
          'py-8 bg-gradient-to-b from-slate-50/50 to-white',
          isMobile ? 'px-4' : 'px-8'
        )}
      >
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-6"
          >
            <h2 className="text-lg font-bold tracking-tight">
              {t('평면도', 'Floor Plan')}
            </h2>
            <p className="text-sm text-slate-400 mt-0.5">
              {t('선호하는 타입을 선택하세요', 'Select a preferred unit type')}
            </p>
          </motion.div>

          <div
            className={cn(
              'grid gap-4',
              isMobile ? 'grid-cols-1' : 'grid-cols-3'
            )}
          >
            {floorPlans.map((plan, i) => (
              <motion.button
                key={i}
                onClick={() => setSelectedPlan(i)}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: 0.1 * i,
                  type: 'spring',
                  stiffness: 200,
                  damping: 25,
                }}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                whileTap={{ scale: 0.98 }}
                className={cn(
                  'rounded-2xl border-2 p-5 text-left transition-all duration-300 relative overflow-hidden',
                  selectedPlan === i
                    ? 'border-indigo-400 bg-gradient-to-br from-indigo-50/60 to-violet-50/40 shadow-lg shadow-indigo-100/40'
                    : 'border-slate-150 bg-white hover:border-slate-250 hover:shadow-md'
                )}
              >
                {/* Selected indicator */}
                {selectedPlan === i && (
                  <motion.div
                    layoutId="planSelector"
                    className="absolute top-3 right-3 w-5 h-5 rounded-full bg-gradient-to-br from-indigo-500 to-violet-500 flex items-center justify-center"
                    transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                  >
                    <Check className="h-3 w-3 text-white" />
                  </motion.div>
                )}

                {/* Floor plan SVG */}
                <div
                  className={cn(
                    'rounded-xl h-24 mb-4 flex items-center justify-center p-3 transition-colors',
                    selectedPlan === i
                      ? 'bg-indigo-100/50'
                      : 'bg-slate-50'
                  )}
                >
                  <FloorPlanSVG variant={plan.svgPattern} />
                </div>

                {/* Plan details */}
                <div className="flex items-end justify-between">
                  <div>
                    <p className="font-bold text-base">
                      {plan.name}
                      <span className="text-slate-400 font-normal text-sm ml-0.5">
                        {t('타입', 'Type')}
                      </span>
                    </p>
                    <p className="text-xs text-slate-400 mt-1 flex items-center gap-2">
                      <span>{plan.area}m2</span>
                      <span className="w-0.5 h-0.5 rounded-full bg-slate-300" />
                      <span>{plan.rooms}</span>
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-slate-400">{t('가격', 'Price')}</p>
                    <p className="font-bold text-indigo-600">
                      {locale === 'ko' ? '' : '$'}{plan.price}
                      <span className="text-xs font-medium ml-0.5">{plan.priceUnit}</span>
                    </p>
                  </div>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════ AMENITIES ═══════════════════ */}
      <section id="community" className={cn('py-8', isMobile ? 'px-4' : 'px-8')}>
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-6"
          >
            <h2 className="text-lg font-bold tracking-tight">
              {t('프리미엄 커뮤니티', 'Premium Amenities')}
            </h2>
            <p className="text-sm text-slate-400 mt-0.5">
              {t('입주민 전용 편의시설', 'Exclusive resident facilities')}
            </p>
          </motion.div>

          <div
            className={cn(
              isMobile
                ? 'flex gap-4 overflow-x-auto pb-3 -mx-4 px-4 scrollbar-hide'
                : 'grid grid-cols-4 gap-4'
            )}
            style={isMobile ? { scrollbarWidth: 'none', msOverflowStyle: 'none' } : undefined}
          >
            {amenities.map((amenity, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.06 * i }}
                whileHover={{ y: -3, transition: { duration: 0.2 } }}
                className={cn(
                  'flex flex-col items-center gap-2.5 rounded-2xl bg-slate-50/80 border border-slate-100 py-5 cursor-default transition-all hover:shadow-md hover:border-indigo-100 hover:bg-indigo-50/30 group',
                  isMobile ? 'min-w-[100px] px-5' : 'px-4'
                )}
              >
                <div className="w-10 h-10 rounded-xl bg-white shadow-sm flex items-center justify-center group-hover:shadow-md transition-all group-hover:bg-gradient-to-br group-hover:from-indigo-50 group-hover:to-violet-50">
                  <amenity.icon className="h-4.5 w-4.5 text-slate-500 group-hover:text-indigo-500 transition-colors" />
                </div>
                <span className="text-xs font-medium text-slate-500 group-hover:text-indigo-600 transition-colors">
                  {amenity.label}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════ LEAD CAPTURE FORM ═══════════════════ */}
      <section id="location" className={cn('py-8 pb-12', isMobile ? 'px-4' : 'px-8')}>
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className={cn(
              'rounded-3xl relative overflow-hidden',
              'bg-gradient-to-br from-indigo-50/80 via-white to-violet-50/60',
              'border border-indigo-100/60',
              'shadow-xl shadow-indigo-50/40',
              isMobile ? 'p-5' : 'p-10'
            )}
          >
            {/* Decorative background elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-indigo-100/30 to-transparent rounded-full -translate-y-1/2 translate-x-1/3 blur-2xl" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-gradient-to-tr from-violet-100/30 to-transparent rounded-full translate-y-1/3 -translate-x-1/4 blur-2xl" />

            <div className="relative z-10 max-w-md mx-auto">
              <div className="text-center mb-8">
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-500 flex items-center justify-center mx-auto mb-4 shadow-lg shadow-indigo-200/50"
                >
                  <Phone className="h-5 w-5 text-white" />
                </motion.div>
                <h2
                  className={cn(
                    'font-bold tracking-tight',
                    isMobile ? 'text-lg' : 'text-xl'
                  )}
                >
                  <span className="bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
                    VIP
                  </span>
                  {' '}{t('상담 신청', 'Consultation Registration')}
                </h2>
                <p className="text-sm text-slate-400 mt-2 leading-relaxed">
                  {t('상담을 신청하시면 사전 분양 혜택과', 'Register for a consultation to receive')}
                  <br />
                  {t('우선 관람 기회를 드립니다.', 'exclusive pre-sale benefits and priority viewing.')}
                </p>
              </div>

              <AnimatePresence mode="wait">
                {formSubmitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="py-8 text-center"
                  >
                    <AnimatedCheckmark />
                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.6 }}
                      className="font-semibold text-base mt-5"
                    >
                      {t('신청이 완료되었습니다', 'Registration Complete')}
                    </motion.p>
                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.8 }}
                      className="text-sm text-slate-400 mt-2"
                    >
                      {t('담당 상담사가 곧 연락드리겠습니다.', 'Our consultant will contact you shortly.')}
                    </motion.p>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    onSubmit={handleSubmit}
                    className="space-y-5"
                  >
                    <div>
                      <FloatingInput
                        label={t('이름', 'Name')}
                        value={formData.name}
                        onChange={(val) => {
                          setFormData((p) => ({ ...p, name: val }));
                          if (formErrors.name) setFormErrors((e) => ({ ...e, name: false }));
                        }}
                        icon={User}
                      />
                      {formErrors.name && (
                        <motion.p
                          initial={{ opacity: 0, y: -4 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="text-xs text-red-500 mt-1.5 ml-1"
                        >
                          {t('이름을 입력해 주세요.', 'Please enter your name.')}
                        </motion.p>
                      )}
                    </div>

                    <div>
                      <FloatingInput
                        label={t('전화번호', 'Phone')}
                        value={formData.phone}
                        onChange={(val) => {
                          setFormData((p) => ({ ...p, phone: val }));
                          if (formErrors.phone) setFormErrors((e) => ({ ...e, phone: false }));
                        }}
                        type="tel"
                        icon={Phone}
                      />
                      {formErrors.phone && (
                        <motion.p
                          initial={{ opacity: 0, y: -4 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="text-xs text-red-500 mt-1.5 ml-1"
                        >
                          {t('올바른 전화번호를 입력해 주세요.', 'Please enter a valid phone number.')}
                        </motion.p>
                      )}
                    </div>

                    <FloatingSelect
                      label={t('희망 상담 시간', 'Preferred Time')}
                      value={formData.time}
                      onChange={(val) => setFormData((p) => ({ ...p, time: val }))}
                      icon={Calendar}
                      options={[
                        { value: 'morning', label: t('오전 (09-12)', 'Morning (09-12)') },
                        { value: 'afternoon', label: t('오후 (13-17)', 'Afternoon (13-17)') },
                        { value: 'evening', label: t('저녁 (18-20)', 'Evening (18-20)') },
                      ]}
                    />

                    <motion.button
                      type="submit"
                      whileHover={{ scale: 1.01, boxShadow: '0 8px 30px rgba(99, 102, 241, 0.3)' }}
                      whileTap={{ scale: 0.98 }}
                      className={cn(
                        'w-full rounded-xl bg-gradient-to-r from-indigo-500 via-indigo-600 to-violet-500',
                        'py-3.5 text-sm font-semibold text-white',
                        'flex items-center justify-center gap-2',
                        'shadow-lg shadow-indigo-200/50',
                        'transition-shadow'
                      )}
                    >
                      {t('상담 신청하기', 'Request Consultation')}
                      <ArrowRight className="h-4 w-4" />
                    </motion.button>

                    <p className="text-[10px] text-slate-400 text-center leading-relaxed">
                      {t('신청 시 개인정보처리방침에 동의하게 됩니다.', 'By submitting, you agree to our privacy policy.')}
                      <br />
                      {t('고객님의 정보는 안전하게 보호됩니다.', 'Your information is securely protected.')}
                    </p>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════ FOOTER ═══════════════════ */}
      <footer
        className={cn(
          'border-t border-slate-100 bg-slate-50/50',
          isMobile ? 'px-4 py-5' : 'px-8 py-6'
        )}
      >
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md bg-gradient-to-br from-indigo-500 to-violet-500 flex items-center justify-center">
              <Building2 className="h-3 w-3 text-white" />
            </div>
            <span className="text-xs font-semibold text-slate-400">
              LivingPark Premium
            </span>
          </div>
          <p className="text-[10px] text-slate-400">
            {t('가상 투어 프로토타입', 'Virtual Tour Prototype')}
          </p>
        </div>
      </footer>
    </div>
  );
}
