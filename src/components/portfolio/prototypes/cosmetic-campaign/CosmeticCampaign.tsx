'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence, useMotionValue, useTransform } from 'framer-motion';
import {
  Leaf,
  Droplets,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  Star,
  Check,
  Play,
  ArrowRight,
  Mail,
} from 'lucide-react';
import { useLocale } from 'next-intl';
import { cn } from '@/lib/utils';
import type { PrototypeComponentProps } from '../types';

/* ──────────────────────────────────────────
   Data
   ────────────────────────────────────────── */

const ingredientsData = [
  {
    icon: Leaf,
    title: { ko: '와일드 보태니컬 블렌드', en: 'Wild Botanical Blend' },
    desc: {
      ko: '고산 지대 초원에서 직접 수확한 식물 활성 성분을 저온 압착하여 효능을 보존했습니다.',
      en: 'Hand-harvested plant actives from high-altitude meadows, cold-pressed to preserve potency.',
    },
    gradient: 'from-emerald-400 to-teal-500',
  },
  {
    icon: Droplets,
    title: { ko: '히알루론산 트리플 콤플렉스', en: 'Hyaluronic Tri-Complex' },
    desc: {
      ko: '세 가지 분자량의 히알루론산이 피부 모든 층에 침투하여 깊고 지속적인 보습을 제공합니다.',
      en: 'Three molecular weights of hyaluronic acid penetrate every layer for profound, lasting hydration.',
    },
    gradient: 'from-teal-400 to-cyan-500',
  },
  {
    icon: Sparkles,
    title: { ko: '바이오 레티놀 컨센트레이트', en: 'Bio-Retinol Concentrate' },
    desc: {
      ko: '바쿠치올 유래 천연 레티놀 대안으로 자극 없이 피부결을 매끄럽게 정돈합니다.',
      en: 'Bakuchiol-derived natural retinol alternative that refines texture without irritation.',
    },
    gradient: 'from-emerald-500 to-green-600',
  },
];

const press = [
  { name: 'Vogue', subtitle: 'Beauty' },
  { name: 'Allure', subtitle: 'Best Of' },
  { name: 'Harper\'s Bazaar', subtitle: 'Edit' },
  { name: 'Elle', subtitle: 'Green' },
  { name: 'GQ', subtitle: 'Grooming' },
];

const reviewsData = [
  {
    name: { ko: '김수진', en: 'Soojin K.' },
    role: { ko: '구매 인증 고객', en: 'Verified Buyer' },
    rating: 5,
    text: {
      ko: '피부가 이렇게 살아있는 느낌은 처음이에요. 보태니컬 세럼이 실크처럼 흡수되고 광채가 정말 눈에 보여요. 3주 만에 주변에서 뭘 바꿨냐고 물어봐요.',
      en: 'My skin has never felt this alive. The botanical serum absorbs like silk and the glow is absolutely real. Three weeks in and colleagues keep asking what I changed.',
    },
  },
  {
    name: { ko: 'Emily R.', en: 'Emily R.' },
    role: { ko: '뷰티 에디터', en: 'Beauty Editor' },
    rating: 5,
    text: {
      ko: '드디어 눈에 보이는 결과를 보여주는 클린 뷰티 브랜드를 찾았어요. 하이엔드 클리니컬 브랜드에 버금가는 포뮬러를 절반 가격에 만날 수 있어요.',
      en: 'Finally, a clean beauty brand that delivers measurable results. The formulation rivals high-end clinical brands at half the price. The scent alone is worth it.',
    },
  },
  {
    name: { ko: '박유나', en: 'Yuna P.' },
    role: { ko: '구매 인증 고객', en: 'Verified Buyer' },
    rating: 5,
    text: {
      ko: '친환경 패키지도 예쁘지만, 2주 만에 눈에 띄게 밝아진 피부톤에 완전히 반했어요. 색소침착이 확실히 옅어졌습니다.',
      en: 'The eco-conscious packaging is beautiful, but what truly won me over is the visible brightness after just two weeks. My hyperpigmentation has noticeably faded.',
    },
  },
];

/* ──────────────────────────────────────────
   Confetti Particle Component
   ────────────────────────────────────────── */

function ConfettiParticle({ index }: { index: number }) {
  const angle = (index / 12) * Math.PI * 2;
  const distance = 60 + Math.random() * 40;
  const size = 4 + Math.random() * 6;
  const colors = [
    'bg-emerald-400',
    'bg-teal-300',
    'bg-green-400',
    'bg-amber-300',
    'bg-emerald-300',
    'bg-sage-200',
  ];

  return (
    <motion.div
      className={cn('absolute rounded-full', colors[index % colors.length])}
      style={{ width: size, height: size }}
      initial={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      animate={{
        opacity: [1, 1, 0],
        x: Math.cos(angle) * distance,
        y: Math.sin(angle) * distance - 20,
        scale: [1, 1.2, 0],
      }}
      transition={{ duration: 0.8, ease: 'easeOut', type: 'tween' }}
    />
  );
}

/* ──────────────────────────────────────────
   Floating Botanical Element
   ────────────────────────────────────────── */

function FloatingBotanical({
  size,
  left,
  top,
  delay,
  gradient,
}: {
  size: number;
  left: string;
  top: string;
  delay: number;
  gradient: string;
}) {
  return (
    <motion.div
      className={cn('absolute rounded-full opacity-20 blur-sm', gradient)}
      style={{ width: size, height: size, left, top }}
      animate={{
        y: [0, -18, 0, 12, 0],
        x: [0, 8, 0, -6, 0],
        rotate: [0, 5, 0, -5, 0],
        scale: [1, 1.05, 1, 0.97, 1],
      }}
      transition={{
        duration: 8 + delay,
        repeat: Infinity,
        ease: 'easeInOut',
        type: 'tween',
        delay,
      }}
    />
  );
}

/* ──────────────────────────────────────────
   Main Component
   ────────────────────────────────────────── */

export function CosmeticCampaign({ deviceMode }: PrototypeComponentProps) {
  const isMobile = deviceMode === 'mobile';
  const locale = useLocale();
  const t = (ko: string, en: string) => locale === 'ko' ? ko : en;
  const l = (v: { ko: string; en: string }) => locale === 'ko' ? v.ko : v.en;

  const ingredients = ingredientsData.map((item) => ({
    ...item,
    title: l(item.title),
    desc: l(item.desc),
  }));

  const reviews = reviewsData.map((item) => ({
    ...item,
    name: l(item.name),
    role: l(item.role),
    text: l(item.text),
  }));

  // Review carousel state
  const [currentReview, setCurrentReview] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const autoPlayRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Email form state
  const [email, setEmail] = useState('');
  const [emailSubmitted, setEmailSubmitted] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  // Scroll state for nav glass morphism
  const [scrolled, setScrolled] = useState(false);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Active nav section state
  const [activeSection, setActiveSection] = useState<string>('collection');

  // Before/After slider
  const sliderContainerRef = useRef<HTMLDivElement>(null);
  const sliderX = useMotionValue(0.5);
  const sliderPercent = useTransform(sliderX, [0, 1], [0, 100]);

  // Gradient mesh animation phase
  const [gradientPhase, setGradientPhase] = useState(0);

  /* ── Gradient mesh cycling ── */
  useEffect(() => {
    const interval = setInterval(() => {
      setGradientPhase((p) => (p + 1) % 4);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const gradientStyles = [
    'from-emerald-100 via-teal-50 to-stone-100',
    'from-stone-100 via-emerald-50 to-teal-100',
    'from-teal-100 via-stone-50 to-emerald-100',
    'from-emerald-50 via-teal-100 to-stone-50',
  ];

  // Nav section IDs and labels
  const navSections = [
    { id: 'collection', label: t('컬렉션', 'Collection') },
    { id: 'story', label: t('브랜드 스토리', 'Story') },
    { id: 'ingredients', label: t('성분', 'Ingredients') },
    { id: 'journal', label: t('저널', 'Journal') },
  ];

  // Scroll to section handler
  const scrollToSection = useCallback((sectionId: string) => {
    setActiveSection(sectionId);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  /* ── Scroll detection ── */
  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;
    const onScroll = () => {
      setScrolled(container.scrollTop > 40);
    };
    container.addEventListener('scroll', onScroll, { passive: true });
    return () => container.removeEventListener('scroll', onScroll);
  }, []);

  /* ── IntersectionObserver for active section tracking ── */
  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const sectionIds = ['collection', 'story', 'ingredients', 'journal'];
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

  /* ── Review auto-advance ── */
  useEffect(() => {
    if (!isAutoPlaying) return;
    autoPlayRef.current = setInterval(() => {
      setCurrentReview((c) => (c + 1) % reviewsData.length);
    }, 4500);
    return () => {
      if (autoPlayRef.current) clearInterval(autoPlayRef.current);
    };
  }, [isAutoPlaying]);

  const goToReview = useCallback(
    (index: number) => {
      setCurrentReview(index);
      setIsAutoPlaying(false);
      // Resume auto-play after 8s
      if (autoPlayRef.current) clearInterval(autoPlayRef.current);
      setTimeout(() => setIsAutoPlaying(true), 8000);
    },
    [],
  );

  const prevReview = useCallback(() => {
    goToReview((currentReview - 1 + reviewsData.length) % reviewsData.length);
  }, [currentReview, goToReview]);

  const nextReview = useCallback(() => {
    goToReview((currentReview + 1) % reviewsData.length);
  }, [currentReview, goToReview]);

  /* ── Before/After drag handler ── */
  const handleSliderDrag = useCallback(
    (event: React.PointerEvent<HTMLDivElement> | PointerEvent) => {
      const container = sliderContainerRef.current;
      if (!container) return;
      const rect = container.getBoundingClientRect();
      const x = ('clientX' in event ? event.clientX : 0) - rect.left;
      const fraction = Math.max(0.05, Math.min(0.95, x / rect.width));
      sliderX.set(fraction);
    },
    [sliderX],
  );

  const [isDragging, setIsDragging] = useState(false);

  const onPointerDown = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      setIsDragging(true);
      handleSliderDrag(e);
      (e.target as HTMLElement).setPointerCapture(e.pointerId);
    },
    [handleSliderDrag],
  );

  const onPointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (!isDragging) return;
      handleSliderDrag(e);
    },
    [isDragging, handleSliderDrag],
  );

  const onPointerUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  /* ── Email submit ── */
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.includes('@') && email.includes('.')) {
      setEmailSubmitted(true);
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 1000);
    }
  };

  /* ──────────────────────────────────────────
     Render
     ────────────────────────────────────────── */

  return (
    <div
      ref={scrollContainerRef}
      className="relative bg-stone-50 font-sans text-stone-900 min-h-[500px] overflow-y-auto overflow-x-hidden"
      style={{ maxHeight: '100%' }}
    >
      {/* ═══════════════════════════════════════
          NAVIGATION
          ═══════════════════════════════════════ */}
      <motion.nav
        className={cn(
          'sticky top-0 z-50 transition-all duration-500',
          scrolled
            ? 'bg-stone-50/70 backdrop-blur-xl shadow-sm border-b border-stone-200/50'
            : 'bg-transparent',
        )}
      >
        <div
          className={cn(
            'flex items-center justify-between px-8 py-4',
            isMobile && 'px-5 py-3',
          )}
        >
          <span className="font-serif text-xl tracking-wide text-stone-800">
            Verdana
          </span>
          {!isMobile && (
            <div className="flex items-center gap-8">
              {navSections.map((section) => (
                <span
                  key={section.id}
                  onClick={() => scrollToSection(section.id)}
                  className={cn(
                    'text-sm cursor-pointer transition-colors duration-300 tracking-wide',
                    activeSection === section.id
                      ? 'text-emerald-700 font-medium'
                      : 'text-stone-500 hover:text-emerald-700',
                  )}
                >
                  {section.label}
                </span>
              ))}
            </div>
          )}
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="rounded-full bg-stone-900 px-5 py-2 text-xs font-medium text-white tracking-wider uppercase"
          >
            {t('쇼핑', 'Shop')}
          </motion.button>
        </div>
      </motion.nav>

      {/* ═══════════════════════════════════════
          HERO SECTION
          ═══════════════════════════════════════ */}
      <section
        id="collection"
        className={cn(
          'relative overflow-hidden',
          isMobile ? 'px-5 pt-12 pb-20' : 'px-10 pt-20 pb-28',
        )}
      >
        {/* Animated gradient mesh background */}
        <motion.div
          className={cn(
            'absolute inset-0 bg-gradient-to-br transition-all duration-[3000ms]',
            gradientStyles[gradientPhase],
          )}
          aria-hidden="true"
        />

        {/* Overlay mesh texture feel */}
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              'radial-gradient(ellipse at 20% 50%, rgba(5,150,105,0.15) 0%, transparent 50%), radial-gradient(ellipse at 80% 20%, rgba(20,184,166,0.12) 0%, transparent 50%), radial-gradient(ellipse at 50% 80%, rgba(214,211,209,0.2) 0%, transparent 50%)',
          }}
          aria-hidden="true"
        />

        {/* Floating botanical circles */}
        <FloatingBotanical
          size={120}
          left="5%"
          top="15%"
          delay={0}
          gradient="bg-gradient-to-br from-emerald-300 to-teal-400"
        />
        <FloatingBotanical
          size={80}
          left="75%"
          top="10%"
          delay={1.5}
          gradient="bg-gradient-to-br from-teal-200 to-emerald-300"
        />
        <FloatingBotanical
          size={60}
          left="85%"
          top="65%"
          delay={2.5}
          gradient="bg-gradient-to-br from-green-200 to-teal-300"
        />
        <FloatingBotanical
          size={100}
          left="10%"
          top="70%"
          delay={1}
          gradient="bg-gradient-to-br from-emerald-200 to-green-300"
        />
        {!isMobile && (
          <>
            <FloatingBotanical
              size={50}
              left="45%"
              top="5%"
              delay={3}
              gradient="bg-gradient-to-br from-teal-300 to-cyan-300"
            />
            <FloatingBotanical
              size={70}
              left="60%"
              top="75%"
              delay={2}
              gradient="bg-gradient-to-br from-green-300 to-emerald-400"
            />
          </>
        )}

        {/* Hero content */}
        <div className="relative z-10 max-w-3xl mx-auto text-center">
          {/* New Launch badge */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-8 inline-block"
          >
            <span className="relative inline-flex items-center gap-2 rounded-full bg-emerald-600/10 px-5 py-2 text-xs font-medium tracking-widest uppercase text-emerald-700 border border-emerald-200/50">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-600" />
              </span>
              {t('신제품 출시', 'New Launch')}
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className={cn(
              'font-serif font-light leading-[1.1] tracking-tight text-stone-900',
              isMobile ? 'text-4xl' : 'text-6xl',
            )}
          >
            {t('자연이 선사하는', 'Where Nature Meets')}
            <br />
            <span className="relative inline-block">
              <span className="text-emerald-700">{t('시간을 초월한 아름다움', 'Timeless Beauty')}</span>
              <motion.span
                className="absolute -bottom-1 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-emerald-500 to-transparent"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1, delay: 1.2 }}
              />
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.7 }}
            className={cn(
              'mt-6 leading-relaxed text-stone-500 max-w-lg mx-auto',
              isMobile ? 'text-sm' : 'text-lg',
            )}
          >
            {t(
              '야생에서 직접 채취한 원료로 만든 보태니컬 스킨케어 컬렉션. 과학이 증명하고, 자연이 인정한 포뮬러.',
              'A botanically-driven skincare collection crafted from wild-harvested ingredients. Science-backed. Earth-honored.',
            )}
          </motion.p>

          {/* CTA buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.9 }}
            className={cn(
              'mt-10 flex items-center justify-center gap-4',
              isMobile && 'flex-col gap-3',
            )}
          >
            <motion.button
              whileHover={{ scale: 1.04, boxShadow: '0 8px 30px rgba(5,150,105,0.25)' }}
              whileTap={{ scale: 0.97 }}
              className={cn(
                'group flex items-center gap-2 rounded-full bg-emerald-700 px-8 py-3.5 text-sm font-medium text-white tracking-wide transition-shadow',
                isMobile && 'w-full justify-center',
              )}
            >
              {t('컬렉션 구매하기', 'Shop the Collection')}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className={cn(
                'group flex items-center gap-2 rounded-full border border-stone-300 bg-white/60 backdrop-blur-sm px-8 py-3.5 text-sm font-medium text-stone-700 tracking-wide hover:border-emerald-300 hover:text-emerald-700 transition-colors',
                isMobile && 'w-full justify-center',
              )}
            >
              <Play className="h-4 w-4" />
              {t('브랜드 스토리 보기', 'Watch Our Story')}
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          INGREDIENT SHOWCASE
          ═══════════════════════════════════════ */}
      <section
        id="ingredients"
        className={cn(
          'relative',
          isMobile ? 'px-5 py-16' : 'px-10 py-24',
        )}
      >
        <div className="max-w-5xl mx-auto">
          {/* Section header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <span className="text-xs font-medium tracking-[0.25em] uppercase text-emerald-600 mb-3 block">
              {t('성분 과학', 'The Science')}
            </span>
            <h2
              className={cn(
                'font-serif font-light text-stone-900',
                isMobile ? 'text-3xl' : 'text-4xl',
              )}
            >
              {t('강력한 성분,', 'Potent Ingredients,')}
              <br />
              <span className="text-emerald-700">{t('목적 있는 포뮬러', 'Purposeful Formulation')}</span>
            </h2>
          </motion.div>

          {/* Ingredient cards */}
          <div
            className={cn(
              'grid gap-6',
              isMobile ? 'grid-cols-1' : 'grid-cols-3',
            )}
          >
            {ingredients.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                whileHover={{
                  y: -8,
                  transition: { duration: 0.3 },
                }}
                className="group relative cursor-pointer"
              >
                {/* Glass morphism card */}
                <div className="relative rounded-2xl border border-stone-200/60 bg-white/50 backdrop-blur-sm p-8 transition-all duration-500 group-hover:bg-white/80 group-hover:backdrop-blur-xl group-hover:shadow-xl group-hover:shadow-emerald-100/50 group-hover:border-emerald-200/60">
                  {/* Icon in gradient circle */}
                  <div
                    className={cn(
                      'w-14 h-14 rounded-full bg-gradient-to-br flex items-center justify-center mb-6 transition-transform duration-500 group-hover:scale-110',
                      item.gradient,
                    )}
                  >
                    <item.icon className="h-6 w-6 text-white" />
                  </div>

                  <h3 className="font-serif text-lg text-stone-900 mb-3">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-stone-500">
                    {item.desc}
                  </p>

                  {/* Subtle hover arrow */}
                  <motion.div
                    className="mt-5 flex items-center gap-1 text-xs font-medium text-emerald-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  >
                    {t('자세히 보기', 'Learn more')} <ArrowRight className="h-3 w-3" />
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          BEFORE / AFTER SLIDER
          ═══════════════════════════════════════ */}
      <section
        id="story"
        className={cn(
          'relative bg-stone-100',
          isMobile ? 'px-5 py-16' : 'px-10 py-24',
        )}
      >
        <div className="max-w-3xl mx-auto">
          {/* Section header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <span className="text-xs font-medium tracking-[0.25em] uppercase text-emerald-600 mb-3 block">
              {t('실제 결과', 'Real Results')}
            </span>
            <h2
              className={cn(
                'font-serif font-light text-stone-900',
                isMobile ? 'text-3xl' : 'text-4xl',
              )}
            >
              {t('놀라운 변화', 'The Transformation')}
            </h2>
            <p className="mt-3 text-sm text-stone-500">
              {t('드래그하여 비교하세요. 28일 꾸준한 사용 결과.', 'Drag to compare. 28 days of consistent use.')}
            </p>
          </motion.div>

          {/* Slider container */}
          <motion.div
            ref={sliderContainerRef}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className={cn(
              'relative rounded-2xl overflow-hidden cursor-ew-resize select-none touch-none',
              isMobile ? 'h-64' : 'h-80',
            )}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
          >
            {/* "Before" side (full width, underneath) */}
            <div className="absolute inset-0 bg-gradient-to-br from-stone-300 via-stone-200 to-stone-300">
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <div className="w-20 h-20 rounded-full bg-stone-400/30 mb-4" />
                <div className="w-32 h-3 rounded bg-stone-400/20 mb-2" />
                <div className="w-24 h-2 rounded bg-stone-400/15" />
              </div>
              {/* "Before" label */}
              <div className="absolute top-4 left-4 rounded-full bg-white/80 backdrop-blur-sm px-3 py-1 text-xs font-medium text-stone-600 shadow-sm">
                {t('전', 'Before')}
              </div>
            </div>

            {/* "After" side (clipped by slider position) */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-br from-emerald-100 via-teal-50 to-emerald-50"
              style={{ clipPath: useTransform(sliderPercent, (v) => `inset(0 ${100 - v}% 0 0)`) }}
            >
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-emerald-300 to-teal-300 mb-4 shadow-lg shadow-emerald-200/50" />
                <div className="w-32 h-3 rounded bg-emerald-300/40 mb-2" />
                <div className="w-24 h-2 rounded bg-emerald-200/30" />
                {/* Glow particles */}
                <motion.div
                  className="absolute w-3 h-3 rounded-full bg-emerald-300/40 blur-sm"
                  style={{ top: '30%', left: '35%' }}
                  animate={{ y: [0, -8, 0], opacity: [0.4, 0.8, 0.4] }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                />
                <motion.div
                  className="absolute w-2 h-2 rounded-full bg-teal-300/40 blur-sm"
                  style={{ top: '55%', right: '30%' }}
                  animate={{ y: [0, -6, 0], opacity: [0.3, 0.7, 0.3] }}
                  transition={{ duration: 2.5, repeat: Infinity, delay: 1, ease: 'easeInOut' }}
                />
              </div>
              {/* "After" label */}
              <div className="absolute top-4 right-4 rounded-full bg-emerald-600/90 backdrop-blur-sm px-3 py-1 text-xs font-medium text-white shadow-sm">
                {t('후', 'After')}
              </div>
            </motion.div>

            {/* Divider line */}
            <motion.div
              className="absolute top-0 bottom-0 w-[2px] bg-white shadow-lg z-10"
              style={{ left: useTransform(sliderPercent, (v) => `${v}%`) }}
            >
              {/* Handle */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white shadow-xl border-2 border-emerald-300 flex items-center justify-center">
                <div className="flex items-center gap-0.5">
                  <ChevronLeft className="h-3 w-3 text-emerald-600" />
                  <ChevronRight className="h-3 w-3 text-emerald-600" />
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          SOCIAL PROOF - "AS SEEN IN"
          ═══════════════════════════════════════ */}
      <section className={cn('py-16', isMobile ? 'px-5' : 'px-10')}>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-center text-xs tracking-[0.3em] uppercase text-stone-400 mb-10">
            {t('미디어 소개', 'As Featured In')}
          </p>
          <div
            className={cn(
              'flex items-center justify-center flex-wrap',
              isMobile ? 'gap-6' : 'gap-14',
            )}
          >
            {press.map((pub, i) => (
              <motion.div
                key={pub.name}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="relative text-center group cursor-pointer"
              >
                <span
                  className={cn(
                    'font-serif italic text-stone-300 transition-colors duration-300 group-hover:text-stone-500',
                    isMobile ? 'text-lg' : 'text-2xl',
                  )}
                >
                  {pub.name}
                </span>
                {/* Gradient underline on hover */}
                <span className="block mx-auto mt-1 h-[1px] w-0 group-hover:w-full bg-gradient-to-r from-transparent via-emerald-400 to-transparent transition-all duration-500" />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* ═══════════════════════════════════════
          REVIEW CAROUSEL
          ═══════════════════════════════════════ */}
      <section
        id="journal"
        className={cn(
          'relative bg-gradient-to-b from-stone-50 to-stone-100',
          isMobile ? 'px-5 py-16' : 'px-10 py-24',
        )}
      >
        <div className="max-w-2xl mx-auto">
          {/* Section header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-14"
          >
            <span className="text-xs font-medium tracking-[0.25em] uppercase text-emerald-600 mb-3 block">
              {t('고객 후기', 'Testimonials')}
            </span>
            <h2
              className={cn(
                'font-serif font-light text-stone-900',
                isMobile ? 'text-3xl' : 'text-4xl',
              )}
            >
              {t('수천 명이 사랑한 제품', 'Loved by Thousands')}
            </h2>
          </motion.div>

          {/* 3D rotating review cards */}
          <div className="relative" style={{ perspective: '1000px' }}>
            <AnimatePresence mode="wait">
              <motion.div
                key={currentReview}
                initial={{ opacity: 0, rotateY: 45, scale: 0.9 }}
                animate={{ opacity: 1, rotateY: 0, scale: 1 }}
                exit={{ opacity: 0, rotateY: -45, scale: 0.9 }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
                className="rounded-2xl border border-stone-200/60 bg-white/70 backdrop-blur-sm p-8 md:p-10 text-center shadow-sm"
              >
                {/* Stars */}
                <div className="flex items-center justify-center gap-1 mb-6">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.15 + i * 0.08, type: 'spring', stiffness: 400 }}
                    >
                      <Star
                        className={cn(
                          'h-4 w-4',
                          i < reviews[currentReview].rating
                            ? 'text-amber-400 fill-amber-400'
                            : 'text-stone-200',
                        )}
                      />
                    </motion.div>
                  ))}
                </div>

                {/* Quote */}
                <p
                  className={cn(
                    'font-serif italic leading-relaxed text-stone-700',
                    isMobile ? 'text-base' : 'text-lg',
                  )}
                >
                  &ldquo;{reviews[currentReview].text}&rdquo;
                </p>

                {/* Author */}
                <div className="mt-6">
                  <p className="text-sm font-medium text-stone-900">
                    {reviews[currentReview].name}
                  </p>
                  <p className="text-xs text-stone-400 mt-0.5">
                    {reviews[currentReview].role}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation arrows */}
            <button
              onClick={prevReview}
              className={cn(
                'absolute top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/80 backdrop-blur-sm border border-stone-200/60 flex items-center justify-center shadow-sm hover:bg-white hover:shadow-md transition-all',
                isMobile ? '-left-2' : '-left-5',
              )}
              aria-label="Previous review"
            >
              <ChevronLeft className="h-4 w-4 text-stone-600" />
            </button>
            <button
              onClick={nextReview}
              className={cn(
                'absolute top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/80 backdrop-blur-sm border border-stone-200/60 flex items-center justify-center shadow-sm hover:bg-white hover:shadow-md transition-all',
                isMobile ? '-right-2' : '-right-5',
              )}
              aria-label="Next review"
            >
              <ChevronRight className="h-4 w-4 text-stone-600" />
            </button>
          </div>

          {/* Dot indicators */}
          <div className="flex items-center justify-center gap-2 mt-8">
            {reviews.map((_, i) => (
              <button
                key={i}
                onClick={() => goToReview(i)}
                aria-label={`Go to review ${i + 1}`}
                className="relative p-1"
              >
                <motion.div
                  className={cn(
                    'h-2 rounded-full transition-colors duration-300',
                    currentReview === i
                      ? 'bg-emerald-600'
                      : 'bg-stone-300 hover:bg-stone-400',
                  )}
                  animate={{
                    width: currentReview === i ? 28 : 8,
                  }}
                  transition={{ duration: 0.3, ease: 'easeOut' }}
                />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          LIMITED OFFER CTA - EMAIL CAPTURE
          ═══════════════════════════════════════ */}
      <section
        className={cn(
          'relative overflow-hidden',
          isMobile ? 'px-5 py-16' : 'px-10 py-24',
        )}
      >
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-50 via-teal-50/60 to-stone-50" />

        {/* Decorative botanicals */}
        <FloatingBotanical
          size={90}
          left="8%"
          top="20%"
          delay={0.5}
          gradient="bg-gradient-to-br from-emerald-200 to-teal-300"
        />
        <FloatingBotanical
          size={60}
          left="85%"
          top="30%"
          delay={1.5}
          gradient="bg-gradient-to-br from-teal-200 to-emerald-200"
        />

        <div className="relative z-10 max-w-xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {/* Urgency label */}
            <span className="inline-block rounded-full bg-emerald-600/10 px-4 py-1.5 text-xs font-medium tracking-widest uppercase text-emerald-700 border border-emerald-200/50 mb-6">
              {t('한정 퍼스트 에디션', 'Limited First Edition')}
            </span>

            <h2
              className={cn(
                'font-serif font-light text-stone-900',
                isMobile ? 'text-3xl' : 'text-4xl',
              )}
            >
              {t('가장 먼저 만나보세요', 'Be Among the First')}
            </h2>
            <p className="mt-4 text-stone-500 leading-relaxed text-sm max-w-md mx-auto">
              {t(
                '런칭 리스트에 등록하고 20% 웰컴 혜택과 첫 주문 시 보태니컬 샘플을 무료로 받아보세요.',
                'Join our launch list for exclusive early access, a 20% welcome gift, and complimentary botanical samples with your first order.',
              )}
            </p>

            {/* Glass morphism form container */}
            <div className="mt-10 rounded-2xl border border-white/60 bg-white/40 backdrop-blur-xl p-6 md:p-8 shadow-xl shadow-emerald-100/20">
              <AnimatePresence mode="wait">
                {emailSubmitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4 }}
                    className="flex flex-col items-center gap-4 py-4"
                  >
                    {/* Success icon with confetti */}
                    <div className="relative">
                      <motion.div
                        initial={{ scale: 0, rotate: -180 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{
                          type: 'spring',
                          stiffness: 250,
                          damping: 15,
                        }}
                        className="w-14 h-14 rounded-full bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center shadow-lg shadow-emerald-300/30"
                      >
                        <Check className="h-6 w-6 text-white" strokeWidth={3} />
                      </motion.div>

                      {/* Confetti burst */}
                      {showConfetti &&
                        Array.from({ length: 12 }).map((_, i) => (
                          <ConfettiParticle key={i} index={i} />
                        ))}
                    </div>

                    <div>
                      <p className="font-serif text-lg text-stone-900">
                        {t('등록이 완료되었습니다!', 'You\u0027re on the list!')}
                      </p>
                      <p className="text-sm text-stone-500 mt-1">
                        {t('런칭 전에 연락드리겠습니다.', 'We\u0027ll be in touch before launch day.')}
                      </p>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                  >
                    <div className="flex items-center gap-2 mb-4 justify-center">
                      <Mail className="h-4 w-4 text-emerald-600" />
                      <span className="text-xs tracking-widest uppercase text-stone-500 font-medium">
                        {t('얼리 액세스', 'Early Access')}
                      </span>
                    </div>
                    <div
                      className={cn(
                        'flex gap-3',
                        isMobile && 'flex-col',
                      )}
                    >
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder={t('이메일 주소를 입력하세요', 'Enter your email address')}
                        className="flex-1 rounded-xl border border-stone-200/80 bg-white/70 px-5 py-3.5 text-sm text-stone-700 placeholder-stone-400 outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 transition-all"
                      />
                      <motion.button
                        type="submit"
                        whileHover={{
                          scale: 1.03,
                          boxShadow: '0 8px 25px rgba(5,150,105,0.2)',
                        }}
                        whileTap={{ scale: 0.97 }}
                        className={cn(
                          'rounded-xl bg-emerald-700 px-7 py-3.5 text-sm font-medium text-white tracking-wide whitespace-nowrap transition-shadow hover:bg-emerald-800',
                          isMobile && 'w-full',
                        )}
                      >
                        {t('얼리 액세스 신청', 'Get Early Access')}
                      </motion.button>
                    </div>
                    <p className="mt-4 text-xs text-stone-400">
                      {t('스팸 없음. 언제든 구독 해지 가능. 500명 한정.', 'No spam. Unsubscribe anytime. Only 500 spots available.')}
                    </p>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          FOOTER
          ═══════════════════════════════════════ */}
      <footer className="border-t border-stone-200/60 bg-stone-50">
        <div
          className={cn(
            'max-w-5xl mx-auto py-12',
            isMobile ? 'px-5' : 'px-10',
          )}
        >
          <div
            className={cn(
              'flex items-start justify-between',
              isMobile && 'flex-col gap-8',
            )}
          >
            <div>
              <span className="font-serif text-xl tracking-wide text-stone-800">
                Verdana
              </span>
              <p className="mt-2 text-xs text-stone-400 max-w-xs leading-relaxed">
                {t(
                  '보태니컬 기반 스킨케어. 정성을 담아, 과학으로 입증하고, 자연을 존중합니다.',
                  'Botanically-driven skincare. Crafted with intention, backed by science, honored by nature.',
                )}
              </p>
            </div>

            {!isMobile && (
              <div className="flex gap-16">
                <div>
                  <p className="text-xs font-medium tracking-widest uppercase text-stone-500 mb-3">
                    {t('쇼핑', 'Shop')}
                  </p>
                  {(locale === 'ko' ? ['세럼', '모이스처라이저', '클렌저', '세트'] : ['Serums', 'Moisturizers', 'Cleansers', 'Sets']).map(
                    (item) => (
                      <p
                        key={item}
                        className="text-sm text-stone-400 hover:text-emerald-600 cursor-pointer transition-colors mt-2"
                      >
                        {item}
                      </p>
                    ),
                  )}
                </div>
                <div>
                  <p className="text-xs font-medium tracking-widest uppercase text-stone-500 mb-3">
                    {t('회사 소개', 'Company')}
                  </p>
                  {(locale === 'ko' ? ['브랜드 스토리', '성분', '지속 가능성', '저널'] : ['Our Story', 'Ingredients', 'Sustainability', 'Journal']).map(
                    (item) => (
                      <p
                        key={item}
                        className="text-sm text-stone-400 hover:text-emerald-600 cursor-pointer transition-colors mt-2"
                      >
                        {item}
                      </p>
                    ),
                  )}
                </div>
              </div>
            )}
          </div>

          <div className="mt-10 pt-6 border-t border-stone-200/40 flex items-center justify-between">
            <p className="text-xs text-stone-300">
              {t('2025 Verdana Botanicals. All rights reserved.', '2025 Verdana Botanicals. All rights reserved.')}
            </p>
            <div className="flex items-center gap-4">
              {(locale === 'ko' ? ['개인정보처리방침', '이용약관'] : ['Privacy', 'Terms']).map((item) => (
                <span
                  key={item}
                  className="text-xs text-stone-300 hover:text-stone-500 cursor-pointer transition-colors"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
