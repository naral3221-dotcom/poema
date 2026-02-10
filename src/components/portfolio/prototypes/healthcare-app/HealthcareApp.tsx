'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence, useMotionValue, useTransform, animate } from 'framer-motion';
import {
  Heart,
  Clock,
  Star,
  Video,
  Calendar,
  ChevronRight,
  Phone,
  User,
  Shield,
  Check,
  Activity,
  Footprints,
  Moon,
  Mic,
  MicOff,
  MessageSquare,
  FileText,
  Camera,
  CameraOff,
} from 'lucide-react';
import { useLocale } from 'next-intl';
import { cn } from '@/lib/utils';
import type { PrototypeComponentProps } from '../types';

// ---------------------------------------------------------------------------
// Data
// ---------------------------------------------------------------------------

function getDoctors(t: (ko: string, en: string) => string) {
  return [
    {
      name: t('김정훈', 'Dr. Kim'),
      initials: t('김', 'K'),
      specialty: t('내과', 'Internal Medicine'),
      rating: 4.9,
      reviews: 234,
      available: true,
      gradient: 'from-teal-400 to-cyan-500',
    },
    {
      name: t('이수빈', 'Dr. Lee'),
      initials: t('이', 'L'),
      specialty: t('피부과', 'Dermatology'),
      rating: 4.8,
      reviews: 187,
      available: true,
      gradient: 'from-violet-400 to-purple-500',
    },
    {
      name: t('박현우', 'Dr. Park'),
      initials: t('박', 'P'),
      specialty: t('정형외과', 'Orthopedics'),
      rating: 4.7,
      reviews: 156,
      available: false,
      gradient: 'from-amber-400 to-orange-500',
    },
  ];
}

const timeSlots = [
  '09:00',
  '09:30',
  '10:00',
  '10:30',
  '11:00',
  '14:00',
  '14:30',
  '15:00',
  '15:30',
];
const unavailableSlots = new Set(['09:00', '10:30', '14:00']);

function getAppointments(t: (ko: string, en: string) => string) {
  return [
    {
      doctor: t('김정훈', 'Dr. Kim'),
      initials: t('김', 'K'),
      specialty: t('내과', 'Internal Medicine'),
      date: t('오늘 14:30', 'Today 14:30'),
      type: t('화상진료', 'Video Consult'),
      typeKey: 'video' as const,
      gradient: 'from-teal-400 to-cyan-500',
      isToday: true,
    },
    {
      doctor: t('이수빈', 'Dr. Lee'),
      initials: t('이', 'L'),
      specialty: t('피부과', 'Dermatology'),
      date: t('3월 15일 10:00', 'Mar 15 10:00'),
      type: t('대면진료', 'In-Person'),
      typeKey: 'inperson' as const,
      gradient: 'from-violet-400 to-purple-500',
      isToday: false,
    },
  ];
}

type Tab = 'home' | 'booking' | 'consult';

function getTabs(t: (ko: string, en: string) => string): { key: Tab; label: string }[] {
  return [
    { key: 'home', label: t('홈', 'Home') },
    { key: 'booking', label: t('예약하기', 'Book') },
    { key: 'consult', label: t('화상진료', 'Consult') },
  ];
}

// ---------------------------------------------------------------------------
// Tiny sub-components
// ---------------------------------------------------------------------------

/** Gradient circle avatar with initials (never emoji). */
function DoctorAvatar({
  initials,
  gradient,
  size = 'md',
}: {
  initials: string;
  gradient: string;
  size?: 'sm' | 'md' | 'lg';
}) {
  const sizeClasses = {
    sm: 'w-9 h-9 text-xs',
    md: 'w-12 h-12 text-sm',
    lg: 'w-20 h-20 text-2xl',
  };
  return (
    <div
      className={cn(
        'rounded-full bg-gradient-to-br flex items-center justify-center text-white font-bold shrink-0 shadow-sm',
        gradient,
        sizeClasses[size],
      )}
    >
      {initials}
    </div>
  );
}

/** Pulsing green availability dot. */
function AvailabilityDot() {
  return (
    <span className="relative flex h-2.5 w-2.5">
      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
      <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
    </span>
  );
}

/** Animated counter for health metrics. */
function AnimatedNumber({ target, duration = 1.2 }: { target: number; duration?: number }) {
  const motionVal = useMotionValue(0);
  const rounded = useTransform(motionVal, (v) => Math.round(v));
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const controls = animate(motionVal, target, {
      duration,
      ease: 'easeOut',
    });
    const unsub = rounded.on('change', (v) => setDisplay(v));
    return () => {
      controls.stop();
      unsub();
    };
  }, [target, duration, motionVal, rounded]);

  return <span>{display.toLocaleString()}</span>;
}

/** SVG animated checkmark for booking confirmation. */
function AnimatedCheckmark() {
  return (
    <motion.div
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 0.1 }}
      className="w-20 h-20 rounded-full bg-gradient-to-br from-teal-400 to-cyan-500 flex items-center justify-center mx-auto shadow-lg shadow-teal-200"
    >
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
        <motion.path
          d="M10 20 L17 27 L30 13"
          stroke="white"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.5, delay: 0.35, ease: 'easeOut' }}
        />
      </svg>
    </motion.div>
  );
}

/** Breathing dots for "connecting" state. */
function ConnectingDots() {
  return (
    <div className="flex items-center justify-center gap-1.5 mt-4">
      {[0, 1, 2].map((i) => (
        <motion.div
          key={i}
          className="w-2.5 h-2.5 rounded-full bg-teal-400"
          animate={{
            scale: [1, 1.5, 1],
            opacity: [0.5, 1, 0.5],
          }}
          transition={{
            repeat: Infinity,
            duration: 1.4,
            delay: i * 0.2,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
}

/** Star rating display. */
function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={cn(
            'h-3 w-3',
            i < Math.round(rating)
              ? 'text-amber-400 fill-amber-400'
              : 'text-slate-200 fill-slate-200',
          )}
        />
      ))}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Step indicator for booking flow
// ---------------------------------------------------------------------------

function StepIndicator({ currentStep, totalSteps, labels }: { currentStep: number; totalSteps: number; labels: string[] }) {

  return (
    <div className="mb-6">
      {/* Progress bar */}
      <div className="relative h-1.5 rounded-full bg-slate-100 overflow-hidden mb-4">
        <motion.div
          className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-teal-500 to-cyan-400"
          initial={false}
          animate={{ width: `${((currentStep + 1) / totalSteps) * 100}%` }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        />
      </div>
      {/* Step labels */}
      <div className="flex justify-between">
        {labels.map((label, i) => (
          <div key={i} className="flex items-center gap-1.5">
            <motion.div
              className={cn(
                'w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold transition-colors duration-300',
                i <= currentStep
                  ? 'bg-teal-500 text-white'
                  : 'bg-slate-100 text-slate-400',
              )}
              animate={i === currentStep ? { scale: [1, 1.15, 1] } : {}}
              transition={{ duration: 0.4, ease: 'easeInOut' }}
            >
              {i < currentStep ? <Check className="h-3 w-3" /> : i + 1}
            </motion.div>
            <span
              className={cn(
                'text-[11px] font-medium hidden sm:inline',
                i <= currentStep ? 'text-teal-700' : 'text-slate-400',
              )}
            >
              {label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Health score ring (SVG)
// ---------------------------------------------------------------------------

function HealthScoreRing({ score }: { score: number }) {
  const radius = 17;
  const circumference = 2 * Math.PI * radius;
  const progress = (score / 100) * circumference;

  return (
    <div className="relative w-10 h-10">
      <svg width="40" height="40" viewBox="0 0 40 40" className="-rotate-90">
        <circle
          cx="20"
          cy="20"
          r={radius}
          fill="none"
          stroke="#e2e8f0"
          strokeWidth="3"
        />
        <motion.circle
          cx="20"
          cy="20"
          r={radius}
          fill="none"
          stroke="url(#healthGrad)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: circumference - progress }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
        />
        <defs>
          <linearGradient id="healthGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0d9488" />
            <stop offset="100%" stopColor="#14b8a6" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-[9px] font-bold text-teal-700">{score}</span>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Slide transition variants
// ---------------------------------------------------------------------------

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 60 : -60,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    x: direction > 0 ? -60 : 60,
    opacity: 0,
  }),
};

const staggerContainer = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
};

const staggerItem = {
  hidden: { opacity: 0, y: 14 },
  show: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring' as const, stiffness: 300, damping: 24 },
  },
};

// ---------------------------------------------------------------------------
// Main component
// ---------------------------------------------------------------------------

export function HealthcareApp({ deviceMode }: PrototypeComponentProps) {
  const isMobile = deviceMode === 'mobile';
  const locale = useLocale();
  const t = (ko: string, en: string) => locale === 'ko' ? ko : en;

  // -- Locale-aware data --
  const doctors = getDoctors(t);
  const appointments = getAppointments(t);
  const tabs = getTabs(t);
  const stepLabels = [t('의사 선택', 'Select Doctor'), t('시간 선택', 'Select Time'), t('예약 확인', 'Confirm')];

  // Tab
  const [activeTab, setActiveTab] = useState<Tab>('home');
  const [tabDirection, setTabDirection] = useState(0);
  const prevTabRef = useRef<Tab>('home');

  // Booking flow
  const [bookingStep, setBookingStep] = useState(0);
  const [stepDirection, setStepDirection] = useState(1);
  const [selectedDoctor, setSelectedDoctor] = useState<number | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [booked, setBooked] = useState(false);

  // Consult
  const [cameraOn, setCameraOn] = useState(true);
  const [micOn, setMicOn] = useState(true);
  const [chatOpen, setChatOpen] = useState(false);

  // Health metrics (animate on mount)
  const [metricsAnimated, setMetricsAnimated] = useState(false);
  useEffect(() => {
    if (activeTab === 'home') {
      const timer = setTimeout(() => setMetricsAnimated(true), 300);
      return () => {
        clearTimeout(timer);
        setMetricsAnimated(false);
      };
    }
  }, [activeTab]);

  // Tab switching with direction tracking
  const handleTabChange = useCallback(
    (tab: Tab) => {
      const order: Tab[] = ['home', 'booking', 'consult'];
      const prevIdx = order.indexOf(prevTabRef.current);
      const nextIdx = order.indexOf(tab);
      setTabDirection(nextIdx > prevIdx ? 1 : -1);
      prevTabRef.current = tab;
      setActiveTab(tab);
      // Reset booking when leaving booking tab
      if (tab !== 'booking') {
        setBookingStep(0);
        setSelectedDoctor(null);
        setSelectedTime(null);
        setBooked(false);
      }
    },
    [],
  );

  // Booking flow helpers
  const goToStep = useCallback(
    (step: number) => {
      setStepDirection(step > bookingStep ? 1 : -1);
      setBookingStep(step);
    },
    [bookingStep],
  );

  const handleDoctorSelect = useCallback(
    (idx: number) => {
      setSelectedDoctor(idx);
      // auto-advance after a brief moment
      setTimeout(() => goToStep(1), 350);
    },
    [goToStep],
  );

  const handleTimeSelect = useCallback((time: string) => {
    setSelectedTime(time);
  }, []);

  const handleConfirmBooking = useCallback(() => {
    if (selectedDoctor !== null && selectedTime) {
      setBooked(true);
      setTimeout(() => {
        setBooked(false);
        setBookingStep(0);
        setSelectedDoctor(null);
        setSelectedTime(null);
        handleTabChange('home');
      }, 3000);
    }
  }, [selectedDoctor, selectedTime, handleTabChange]);

  // -----------------------------------------------------------------------
  // Render
  // -----------------------------------------------------------------------

  return (
    <div className="bg-slate-50 font-sans text-slate-800 min-h-[520px] select-none overflow-hidden">
      {/* ================================================================ */}
      {/* Header                                                           */}
      {/* ================================================================ */}
      <header
        className={cn(
          'bg-white/80 backdrop-blur-md border-b border-slate-100 px-6 py-3 flex items-center justify-between sticky top-0 z-30',
          isMobile && 'px-4',
        )}
      >
        {/* Brand */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-teal-500 to-cyan-400 flex items-center justify-center shadow-sm">
            <Heart className="h-4 w-4 text-white" fill="white" />
          </div>
          <span className="font-bold text-[15px] tracking-tight bg-gradient-to-r from-teal-700 to-cyan-600 bg-clip-text text-transparent">
            MediConnect
          </span>
        </div>

        {/* Right side */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1 text-[11px] text-slate-400 bg-slate-50 rounded-full px-2.5 py-1">
            <Shield className="h-3 w-3 text-teal-500" />
            <span className="font-medium">{t('보안연결', 'Secured')}</span>
          </div>
          <HealthScoreRing score={87} />
        </div>
      </header>

      {/* ================================================================ */}
      {/* Tab navigation with layoutId underline                           */}
      {/* ================================================================ */}
      <div className="bg-white border-b border-slate-100">
        <nav className={cn('flex', isMobile ? 'px-4' : 'px-6')}>
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => handleTabChange(tab.key)}
              className={cn(
                'relative px-5 py-3 text-sm font-medium transition-colors duration-200',
                activeTab === tab.key ? 'text-teal-700' : 'text-slate-400 hover:text-slate-600',
              )}
            >
              {tab.label}
              {activeTab === tab.key && (
                <motion.div
                  layoutId="tab-underline"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-teal-500 to-cyan-400 rounded-full"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
            </button>
          ))}
        </nav>
      </div>

      {/* ================================================================ */}
      {/* Tab content with directional slide                               */}
      {/* ================================================================ */}
      <AnimatePresence mode="wait" custom={tabDirection}>
        {/* -------------------------------------------------------------- */}
        {/* HOME TAB                                                        */}
        {/* -------------------------------------------------------------- */}
        {activeTab === 'home' && (
          <motion.div
            key="home"
            custom={tabDirection}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className={cn('p-6', isMobile && 'p-4')}
          >
            {/* Greeting + health summary */}
            <div className="mb-6">
              <h2 className="text-lg font-bold text-slate-800">
                {t('안녕하세요, 지영님', 'Hello, Jiyoung')}
              </h2>
              <p className="text-sm text-slate-500 mt-0.5">
                {t('오늘 예정된 진료가 1건 있어요. 건강점수 87점!', 'You have 1 appointment today. Health score: 87!')}
              </p>
            </div>

            {/* Quick action cards */}
            <motion.div
              className={cn('grid gap-3 mb-8', isMobile ? 'grid-cols-2' : 'grid-cols-3')}
              variants={staggerContainer}
              initial="hidden"
              animate="show"
            >
              {[
                {
                  icon: Video,
                  label: t('화상진료', 'Video Consult'),
                  desc: t('바로 연결', 'Connect Now'),
                  bg: 'bg-teal-50',
                  iconColor: 'text-teal-600',
                  tab: 'consult' as Tab,
                },
                {
                  icon: Calendar,
                  label: t('예약하기', 'Book Appointment'),
                  desc: t('간편 예약', 'Easy Booking'),
                  bg: 'bg-blue-50',
                  iconColor: 'text-blue-600',
                  tab: 'booking' as Tab,
                },
                {
                  icon: FileText,
                  label: t('건강기록', 'Health Records'),
                  desc: t('기록 조회', 'View Records'),
                  bg: 'bg-purple-50',
                  iconColor: 'text-purple-600',
                  tab: null,
                },
              ].map((action, i) => (
                <motion.button
                  key={i}
                  variants={staggerItem}
                  whileHover={{ y: -3, boxShadow: '0 8px 24px rgba(0,0,0,0.06)' }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => action.tab && handleTabChange(action.tab)}
                  className="rounded-2xl bg-white border border-slate-100 p-4 flex flex-col items-center gap-2.5 text-center shadow-sm transition-shadow"
                >
                  <div
                    className={cn(
                      'w-11 h-11 rounded-xl flex items-center justify-center',
                      action.bg,
                    )}
                  >
                    <action.icon className={cn('h-5 w-5', action.iconColor)} />
                  </div>
                  <div>
                    <span className="block text-xs font-semibold text-slate-700">
                      {action.label}
                    </span>
                    <span className="block text-[10px] text-slate-400 mt-0.5">
                      {action.desc}
                    </span>
                  </div>
                </motion.button>
              ))}
            </motion.div>

            {/* Upcoming appointments */}
            <h3 className="font-semibold text-sm text-slate-700 mb-3">{t('예정된 진료', 'Upcoming Appointments')}</h3>
            <motion.div
              className="space-y-3 mb-8"
              variants={staggerContainer}
              initial="hidden"
              animate="show"
            >
              {appointments.map((apt, i) => (
                <motion.div
                  key={i}
                  variants={staggerItem}
                  className="rounded-2xl bg-white border border-slate-100 p-4 flex items-center gap-4 shadow-sm"
                >
                  <DoctorAvatar initials={apt.initials} gradient={apt.gradient} />
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-sm text-slate-700">
                      {apt.doctor}
                      <span className="font-normal text-slate-400 ml-1.5 text-xs">
                        {apt.specialty}
                      </span>
                    </p>
                    <div className="flex items-center gap-2 mt-1">
                      <Clock className="h-3 w-3 text-slate-400" />
                      <span className="text-xs text-slate-500">{apt.date}</span>
                      <span
                        className={cn(
                          'text-[10px] font-medium px-2 py-0.5 rounded-full',
                          apt.typeKey === 'video'
                            ? 'bg-teal-50 text-teal-600'
                            : 'bg-blue-50 text-blue-600',
                        )}
                      >
                        {apt.type}
                      </span>
                    </div>
                  </div>
                  {apt.isToday && (
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleTabChange('consult')}
                      className="flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-teal-500 to-cyan-500 text-white px-4 py-2 text-xs font-semibold shadow-sm shadow-teal-200"
                    >
                      <AvailabilityDot />
                      {t('입장', 'Join')}
                    </motion.button>
                  )}
                  {!apt.isToday && (
                    <ChevronRight className="h-4 w-4 text-slate-300 shrink-0" />
                  )}
                </motion.div>
              ))}
            </motion.div>

            {/* Health metrics */}
            <h3 className="font-semibold text-sm text-slate-700 mb-3">{t('건강 지표', 'Health Metrics')}</h3>
            <div className={cn('grid gap-3', isMobile ? 'grid-cols-3' : 'grid-cols-3')}>
              {[
                {
                  icon: Activity,
                  label: t('심박수', 'Heart Rate'),
                  value: 72,
                  unit: 'BPM',
                  color: 'text-rose-500',
                  bg: 'bg-rose-50',
                },
                {
                  icon: Footprints,
                  label: t('걸음 수', 'Steps'),
                  value: 8432,
                  unit: t('걸음', 'steps'),
                  color: 'text-teal-500',
                  bg: 'bg-teal-50',
                },
                {
                  icon: Moon,
                  label: t('수면', 'Sleep'),
                  value: 7,
                  unit: t('시간', 'hrs'),
                  color: 'text-indigo-500',
                  bg: 'bg-indigo-50',
                },
              ].map((metric, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={
                    metricsAnimated
                      ? { opacity: 1, y: 0 }
                      : { opacity: 0, y: 10 }
                  }
                  transition={{ duration: 0.4, delay: i * 0.12, ease: 'easeOut' }}
                  className="rounded-2xl bg-white border border-slate-100 p-3.5 shadow-sm"
                >
                  <div className={cn('w-8 h-8 rounded-lg flex items-center justify-center mb-2', metric.bg)}>
                    <metric.icon className={cn('h-4 w-4', metric.color)} />
                  </div>
                  <p className="text-[10px] text-slate-400 font-medium">{metric.label}</p>
                  <p className={cn('text-lg font-bold', metric.color)}>
                    {metricsAnimated ? (
                      <AnimatedNumber target={metric.value} />
                    ) : (
                      '—'
                    )}
                  </p>
                  <p className="text-[10px] text-slate-400">{metric.unit}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* -------------------------------------------------------------- */}
        {/* BOOKING TAB                                                     */}
        {/* -------------------------------------------------------------- */}
        {activeTab === 'booking' && (
          <motion.div
            key="booking"
            custom={tabDirection}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className={cn('p-6', isMobile && 'p-4')}
          >
            <AnimatePresence mode="wait">
              {booked ? (
                /* ---- Booking confirmed ---- */
                <motion.div
                  key="confirmed"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="py-14 text-center"
                >
                  <AnimatedCheckmark />
                  <motion.p
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                    className="font-bold text-lg text-slate-800 mt-5"
                  >
                    {t('예약이 완료되었습니다!', 'Booking Confirmed!')}
                  </motion.p>
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.85 }}
                    className="text-sm text-slate-500 mt-1.5"
                  >
                    {t('예약 확인 알림을 보내드렸어요.', 'A confirmation has been sent to you.')}
                  </motion.p>
                </motion.div>
              ) : (
                /* ---- Multi-step booking ---- */
                <motion.div
                  key="steps"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <StepIndicator currentStep={bookingStep} totalSteps={3} labels={stepLabels} />

                  <AnimatePresence mode="wait" custom={stepDirection}>
                    {/* STEP 0 — Doctor selection */}
                    {bookingStep === 0 && (
                      <motion.div
                        key="step0"
                        custom={stepDirection}
                        variants={slideVariants}
                        initial="enter"
                        animate="center"
                        exit="exit"
                        transition={{ duration: 0.28, ease: 'easeOut' }}
                      >
                        <h2 className="font-semibold text-sm mb-4 text-slate-700">
                          {t('담당 의사를 선택해주세요', 'Select your doctor')}
                        </h2>
                        <motion.div
                          className="space-y-3"
                          variants={staggerContainer}
                          initial="hidden"
                          animate="show"
                        >
                          {doctors.map((doc, i) => (
                            <motion.button
                              key={i}
                              variants={staggerItem}
                              whileTap={{ scale: 0.98 }}
                              onClick={() => handleDoctorSelect(i)}
                              className={cn(
                                'w-full rounded-2xl border p-4 flex items-center gap-4 text-left transition-all duration-200',
                                selectedDoctor === i
                                  ? 'border-teal-300 bg-teal-50/60 shadow-sm shadow-teal-100'
                                  : 'border-slate-100 bg-white hover:border-slate-200 hover:shadow-sm',
                              )}
                            >
                              <DoctorAvatar initials={doc.initials} gradient={doc.gradient} />
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2 mb-0.5">
                                  <span className="font-semibold text-sm text-slate-700">
                                    {doc.name}
                                  </span>
                                  <span className="text-xs text-slate-400">
                                    {doc.specialty}
                                  </span>
                                </div>
                                <div className="flex items-center gap-2">
                                  <StarRating rating={doc.rating} />
                                  <span className="text-[11px] text-slate-500">
                                    {doc.rating} ({doc.reviews}{t('건', '')})
                                  </span>
                                </div>
                              </div>
                              <div className="flex items-center gap-1.5">
                                {doc.available && <AvailabilityDot />}
                                <span
                                  className={cn(
                                    'text-[11px] font-medium px-2.5 py-1 rounded-full',
                                    doc.available
                                      ? 'bg-emerald-50 text-emerald-600'
                                      : 'bg-slate-100 text-slate-400',
                                  )}
                                >
                                  {doc.available ? t('진료 가능', 'Available') : t('대기', 'Busy')}
                                </span>
                              </div>
                            </motion.button>
                          ))}
                        </motion.div>
                      </motion.div>
                    )}

                    {/* STEP 1 — Time slot selection */}
                    {bookingStep === 1 && (
                      <motion.div
                        key="step1"
                        custom={stepDirection}
                        variants={slideVariants}
                        initial="enter"
                        animate="center"
                        exit="exit"
                        transition={{ duration: 0.28, ease: 'easeOut' }}
                      >
                        {selectedDoctor !== null && (
                          <div className="flex items-center gap-3 mb-5 p-3 rounded-xl bg-teal-50/60 border border-teal-100">
                            <DoctorAvatar
                              initials={doctors[selectedDoctor].initials}
                              gradient={doctors[selectedDoctor].gradient}
                              size="sm"
                            />
                            <div>
                              <p className="text-sm font-semibold text-slate-700">
                                {doctors[selectedDoctor].name}
                              </p>
                              <p className="text-[11px] text-slate-500">
                                {doctors[selectedDoctor].specialty}
                              </p>
                            </div>
                            <button
                              onClick={() => goToStep(0)}
                              className="ml-auto text-[11px] text-teal-600 font-medium hover:underline"
                            >
                              {t('변경', 'Change')}
                            </button>
                          </div>
                        )}

                        <h2 className="font-semibold text-sm mb-4 text-slate-700">
                          {t('진료 시간을 선택해주세요', 'Select appointment time')}
                        </h2>

                        <div
                          className={cn(
                            'grid gap-2.5 mb-6',
                            isMobile ? 'grid-cols-3' : 'grid-cols-4',
                          )}
                        >
                          {timeSlots.map((time) => {
                            const isUnavailable = unavailableSlots.has(time);
                            const isSelected = selectedTime === time;
                            return (
                              <motion.button
                                key={time}
                                whileTap={!isUnavailable ? { scale: 0.95 } : undefined}
                                disabled={isUnavailable}
                                onClick={() => handleTimeSelect(time)}
                                className={cn(
                                  'rounded-xl border py-3 text-sm font-medium transition-all duration-200',
                                  isUnavailable
                                    ? 'border-slate-50 bg-slate-50 text-slate-300 cursor-not-allowed line-through'
                                    : isSelected
                                      ? 'border-teal-400 bg-gradient-to-br from-teal-500 to-cyan-500 text-white shadow-sm shadow-teal-200'
                                      : 'border-slate-200 bg-white text-slate-600 hover:border-teal-300 hover:bg-teal-50/40',
                                )}
                              >
                                {time}
                              </motion.button>
                            );
                          })}
                        </div>

                        <div className="flex gap-3">
                          <motion.button
                            whileTap={{ scale: 0.98 }}
                            onClick={() => goToStep(0)}
                            className="rounded-xl border border-slate-200 bg-white text-slate-600 px-5 py-3 text-sm font-medium hover:bg-slate-50 transition-colors"
                          >
                            {t('이전', 'Back')}
                          </motion.button>
                          <motion.button
                            whileHover={selectedTime ? { scale: 1.01 } : undefined}
                            whileTap={selectedTime ? { scale: 0.98 } : undefined}
                            onClick={() => selectedTime && goToStep(2)}
                            disabled={!selectedTime}
                            className={cn(
                              'flex-1 rounded-xl py-3 text-sm font-semibold transition-all duration-200',
                              selectedTime
                                ? 'bg-gradient-to-r from-teal-500 to-cyan-500 text-white shadow-sm shadow-teal-200'
                                : 'bg-slate-100 text-slate-400 cursor-not-allowed',
                            )}
                          >
                            {t('다음 단계', 'Next Step')}
                          </motion.button>
                        </div>
                      </motion.div>
                    )}

                    {/* STEP 2 — Confirmation */}
                    {bookingStep === 2 && (
                      <motion.div
                        key="step2"
                        custom={stepDirection}
                        variants={slideVariants}
                        initial="enter"
                        animate="center"
                        exit="exit"
                        transition={{ duration: 0.28, ease: 'easeOut' }}
                      >
                        <h2 className="font-semibold text-sm mb-4 text-slate-700">
                          {t('예약 정보를 확인해주세요', 'Confirm your appointment')}
                        </h2>

                        <div className="rounded-2xl bg-white border border-slate-100 p-5 shadow-sm mb-6 space-y-4">
                          {selectedDoctor !== null && (
                            <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
                              <DoctorAvatar
                                initials={doctors[selectedDoctor].initials}
                                gradient={doctors[selectedDoctor].gradient}
                              />
                              <div>
                                <p className="font-semibold text-sm text-slate-700">
                                  {doctors[selectedDoctor].name}
                                </p>
                                <p className="text-xs text-slate-500">
                                  {doctors[selectedDoctor].specialty}
                                </p>
                              </div>
                            </div>
                          )}

                          <div className="space-y-3 text-sm">
                            <div className="flex justify-between">
                              <span className="text-slate-400">{t('진료 일시', 'Date & Time')}</span>
                              <span className="font-medium text-slate-700">
                                {t('오늘', 'Today')} {selectedTime}
                              </span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-slate-400">{t('진료 유형', 'Type')}</span>
                              <span className="font-medium text-slate-700">{t('화상진료', 'Video Consultation')}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-slate-400">{t('예상 시간', 'Duration')}</span>
                              <span className="font-medium text-slate-700">{t('약 15분', '~15 min')}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-slate-400">{t('진료비', 'Fee')}</span>
                              <span className="font-semibold text-teal-600">
                                {t('15,000원', '₩15,000')}
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className="flex gap-3">
                          <motion.button
                            whileTap={{ scale: 0.98 }}
                            onClick={() => goToStep(1)}
                            className="rounded-xl border border-slate-200 bg-white text-slate-600 px-5 py-3 text-sm font-medium hover:bg-slate-50 transition-colors"
                          >
                            {t('이전', 'Back')}
                          </motion.button>
                          <motion.button
                            whileHover={{ scale: 1.01 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={handleConfirmBooking}
                            className="flex-1 rounded-xl py-3 text-sm font-semibold bg-gradient-to-r from-teal-500 to-cyan-500 text-white shadow-sm shadow-teal-200"
                          >
                            {t('예약 확정하기', 'Confirm Booking')}
                          </motion.button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}

        {/* -------------------------------------------------------------- */}
        {/* CONSULTATION TAB                                                */}
        {/* -------------------------------------------------------------- */}
        {activeTab === 'consult' && (
          <motion.div
            key="consult"
            custom={tabDirection}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.3, ease: 'easeOut' }}
          >
            {/* Video area */}
            <div
              className={cn(
                'relative bg-gradient-to-br from-slate-800 via-slate-900 to-slate-950 flex items-center justify-center overflow-hidden',
                isMobile ? 'aspect-[3/4]' : 'aspect-video',
              )}
            >
              {/* Subtle animated gradient overlay */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-tr from-teal-900/20 to-transparent"
                animate={{ opacity: [0.3, 0.6, 0.3] }}
                transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
              />

              {/* Doctor info — glassmorphism overlay */}
              <div className="relative z-10 text-center">
                <DoctorAvatar initials={t('김', 'K')} gradient="from-teal-400 to-cyan-500" size="lg" />
                <div className="mt-3 backdrop-blur-md bg-white/10 rounded-2xl px-5 py-3 border border-white/10">
                  <p className="text-white font-semibold text-sm">{t('김정훈', 'Dr. Kim')}</p>
                  <p className="text-white/60 text-xs mt-0.5">{t('내과 전문의', 'Internal Medicine')}</p>
                </div>
                <motion.p
                  className="text-teal-300/80 text-xs mt-3 font-medium"
                  animate={{ opacity: [0.6, 1, 0.6] }}
                  transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
                >
                  {t('연결 대기중...', 'Connecting...')}
                </motion.p>
                <ConnectingDots />
              </div>

              {/* Self-view camera */}
              <motion.div
                className={cn(
                  'absolute bottom-4 right-4 rounded-2xl overflow-hidden border-2 border-white/20 shadow-lg flex items-center justify-center',
                  cameraOn
                    ? 'bg-gradient-to-br from-slate-600 to-slate-700'
                    : 'bg-slate-800',
                  isMobile ? 'w-20 h-28' : 'w-28 h-36',
                )}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 }}
              >
                {cameraOn ? (
                  <User className="h-6 w-6 text-slate-400" />
                ) : (
                  <CameraOff className="h-5 w-5 text-slate-500" />
                )}
                <div className="absolute bottom-1.5 left-1.5">
                  <span className="text-[9px] text-white/60 font-medium backdrop-blur-sm bg-black/20 rounded px-1 py-0.5">
                    {t('나', 'Me')}
                  </span>
                </div>
              </motion.div>

              {/* Duration badge */}
              <div className="absolute top-4 left-4 backdrop-blur-md bg-white/10 rounded-full px-3 py-1 border border-white/10">
                <div className="flex items-center gap-1.5">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-red-500" />
                  </span>
                  <span className="text-[11px] text-white/80 font-medium">00:00</span>
                </div>
              </div>
            </div>

            {/* Call controls */}
            <div className="bg-white border-t border-slate-100 py-4 px-6">
              <div className="flex items-center justify-center gap-3">
                {/* Camera toggle */}
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setCameraOn(!cameraOn)}
                  className={cn(
                    'w-12 h-12 rounded-full flex items-center justify-center transition-colors duration-200',
                    cameraOn
                      ? 'bg-slate-100 text-slate-600'
                      : 'bg-slate-200 text-slate-400',
                  )}
                >
                  {cameraOn ? (
                    <Camera className="h-5 w-5" />
                  ) : (
                    <CameraOff className="h-5 w-5" />
                  )}
                </motion.button>

                {/* Mic toggle */}
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setMicOn(!micOn)}
                  className={cn(
                    'w-12 h-12 rounded-full flex items-center justify-center transition-colors duration-200',
                    micOn
                      ? 'bg-slate-100 text-slate-600'
                      : 'bg-slate-200 text-slate-400',
                  )}
                >
                  {micOn ? (
                    <Mic className="h-5 w-5" />
                  ) : (
                    <MicOff className="h-5 w-5" />
                  )}
                </motion.button>

                {/* End call */}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.92 }}
                  className="w-14 h-14 rounded-full bg-gradient-to-br from-red-500 to-rose-600 flex items-center justify-center text-white shadow-lg shadow-red-200"
                >
                  <Phone className="h-5 w-5 rotate-[135deg]" />
                </motion.button>

                {/* Chat toggle */}
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setChatOpen(!chatOpen)}
                  className={cn(
                    'w-12 h-12 rounded-full flex items-center justify-center transition-colors duration-200 relative',
                    chatOpen
                      ? 'bg-teal-100 text-teal-600'
                      : 'bg-slate-100 text-slate-600',
                  )}
                >
                  <MessageSquare className="h-5 w-5" />
                  {!chatOpen && (
                    <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-teal-500 text-white text-[9px] font-bold flex items-center justify-center">
                      2
                    </span>
                  )}
                </motion.button>
              </div>
            </div>

            {/* Chat panel (collapsible) */}
            <AnimatePresence>
              {chatOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: 'easeOut' }}
                  className="overflow-hidden bg-white border-t border-slate-100"
                >
                  <div className={cn('p-4 space-y-3', isMobile && 'p-3')}>
                    {/* Doctor message */}
                    <div className="flex items-start gap-2.5">
                      <DoctorAvatar initials={t('김', 'K')} gradient="from-teal-400 to-cyan-500" size="sm" />
                      <div className="bg-slate-50 rounded-2xl rounded-tl-sm px-3.5 py-2.5 max-w-[75%]">
                        <p className="text-xs text-slate-700">
                          {t('안녕하세요, 곧 진료를 시작하겠습니다.', 'Hello, we will begin your consultation shortly.')}
                        </p>
                        <p className="text-[10px] text-slate-400 mt-1">14:28</p>
                      </div>
                    </div>
                    {/* Doctor message 2 */}
                    <div className="flex items-start gap-2.5">
                      <DoctorAvatar initials={t('김', 'K')} gradient="from-teal-400 to-cyan-500" size="sm" />
                      <div className="bg-slate-50 rounded-2xl rounded-tl-sm px-3.5 py-2.5 max-w-[75%]">
                        <p className="text-xs text-slate-700">
                          {t('혈압 기록을 미리 확인했습니다. 잠시만 기다려주세요.', 'I\'ve reviewed your blood pressure records. Please wait a moment.')}
                        </p>
                        <p className="text-[10px] text-slate-400 mt-1">14:29</p>
                      </div>
                    </div>
                    {/* Input */}
                    <div className="flex gap-2 mt-2">
                      <div className="flex-1 rounded-xl bg-slate-50 border border-slate-200 px-3.5 py-2.5 text-xs text-slate-400">
                        {t('메시지를 입력하세요...', 'Type a message...')}
                      </div>
                      <button className="w-9 h-9 rounded-xl bg-gradient-to-r from-teal-500 to-cyan-500 flex items-center justify-center text-white shrink-0">
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Patient info panel */}
            <div className={cn('p-6 bg-slate-50', isMobile && 'p-4')}>
              <h3 className="text-sm font-semibold text-slate-700 mb-3">{t('진료 정보', 'Consultation Info')}</h3>
              <div className="rounded-2xl bg-white border border-slate-100 p-4 shadow-sm">
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-400">{t('담당의', 'Doctor')}</span>
                    <span className="font-medium text-slate-700">{t('김정훈 (내과)', 'Dr. Kim (Internal Medicine)')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">{t('진료 유형', 'Type')}</span>
                    <span className="font-medium text-slate-700">{t('화상진료', 'Video Consultation')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">{t('접수 시간', 'Check-in')}</span>
                    <span className="font-medium text-slate-700">14:30</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">{t('대기 순서', 'Queue')}</span>
                    <span className="font-semibold text-teal-600">{t('1번', '#1')}</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
