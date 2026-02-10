'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MapPin,
  ShoppingBag,
  Plus,
  Minus,
  X,
  Clock,
  ChevronDown,
  Check,
  Flame,
  Star,
  Sparkles,
  ChefHat,
  UtensilsCrossed,
} from 'lucide-react';
import { useLocale } from 'next-intl';
import { cn } from '@/lib/utils';
import type { PrototypeComponentProps } from '../types';

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

type MenuCategory = 'popular' | 'burger' | 'side' | 'drink' | 'dessert';

interface MenuItem {
  id: string;
  name: { ko: string; en: string };
  price: number;
  desc: { ko: string; en: string };
  badge?: 'BEST' | 'NEW';
  gradient: [string, string]; // thumbnail gradient pair
}

// ---------------------------------------------------------------------------
// Data
// ---------------------------------------------------------------------------

const menuData: Record<MenuCategory, MenuItem[]> = {
  popular: [
    {
      id: 'sig-burger',
      name: { ko: '시그니처 버거', en: 'Signature Burger' },
      price: 12900,
      desc: { ko: '180g 앵거스 패티, 트러플 소스', en: '180g Angus patty, truffle sauce' },
      badge: 'BEST',
      gradient: ['#f97316', '#ea580c'],
    },
    {
      id: 'crispy-chicken',
      name: { ko: '크리스피 치킨 버거', en: 'Crispy Chicken Burger' },
      price: 10900,
      desc: { ko: '바삭한 치킨 패티, 매콤 스리라차', en: 'Crispy chicken patty, spicy sriracha' },
      badge: 'NEW',
      gradient: ['#fbbf24', '#f59e0b'],
    },
    {
      id: 'double-cheese',
      name: { ko: '더블 치즈 버거', en: 'Double Cheese Burger' },
      price: 14900,
      desc: { ko: '더블 패티, 체다 & 모짜렐라', en: 'Double patty, cheddar & mozzarella' },
      gradient: ['#ef4444', '#dc2626'],
    },
    {
      id: 'bbq-pulled',
      name: { ko: 'BBQ 풀드포크 버거', en: 'BBQ Pulled Pork Burger' },
      price: 13500,
      desc: { ko: '12시간 훈연 풀드포크, 코울슬로', en: '12-hour smoked pulled pork, coleslaw' },
      gradient: ['#b45309', '#92400e'],
    },
  ],
  burger: [
    {
      id: 'sig-burger',
      name: { ko: '시그니처 버거', en: 'Signature Burger' },
      price: 12900,
      desc: { ko: '180g 앵거스 패티, 트러플 소스', en: '180g Angus patty, truffle sauce' },
      badge: 'BEST',
      gradient: ['#f97316', '#ea580c'],
    },
    {
      id: 'double-cheese',
      name: { ko: '더블 치즈 버거', en: 'Double Cheese Burger' },
      price: 14900,
      desc: { ko: '더블 패티, 체다 & 모짜렐라', en: 'Double patty, cheddar & mozzarella' },
      gradient: ['#ef4444', '#dc2626'],
    },
    {
      id: 'mushroom-swiss',
      name: { ko: '머쉬룸 스위스 버거', en: 'Mushroom Swiss Burger' },
      price: 13500,
      desc: { ko: '그릴드 머쉬룸, 스위스 치즈', en: 'Grilled mushroom, Swiss cheese' },
      gradient: ['#a16207', '#854d0e'],
    },
    {
      id: 'crispy-chicken',
      name: { ko: '크리스피 치킨 버거', en: 'Crispy Chicken Burger' },
      price: 10900,
      desc: { ko: '바삭한 치킨 패티, 매콤 스리라차', en: 'Crispy chicken patty, spicy sriracha' },
      badge: 'NEW',
      gradient: ['#fbbf24', '#f59e0b'],
    },
    {
      id: 'bbq-pulled',
      name: { ko: 'BBQ 풀드포크 버거', en: 'BBQ Pulled Pork Burger' },
      price: 13500,
      desc: { ko: '12시간 훈연 풀드포크, 코울슬로', en: '12-hour smoked pulled pork, coleslaw' },
      gradient: ['#b45309', '#92400e'],
    },
  ],
  side: [
    {
      id: 'fries',
      name: { ko: '감자튀김', en: 'French Fries' },
      price: 4500,
      desc: { ko: '바삭한 크링클 컷', en: 'Crispy crinkle cut' },
      gradient: ['#fbbf24', '#d97706'],
    },
    {
      id: 'onion-ring',
      name: { ko: '어니언링', en: 'Onion Rings' },
      price: 5500,
      desc: { ko: '맥주 반죽 어니언링', en: 'Beer-battered onion rings' },
      gradient: ['#f59e0b', '#b45309'],
    },
    {
      id: 'cheese-stick',
      name: { ko: '치즈 스틱', en: 'Cheese Sticks' },
      price: 5900,
      desc: { ko: '황금빛 모짜렐라 스틱', en: 'Golden mozzarella sticks' },
      badge: 'BEST',
      gradient: ['#fcd34d', '#f59e0b'],
    },
    {
      id: 'nachos',
      name: { ko: '나쵸 플래터', en: 'Nachos Platter' },
      price: 7900,
      desc: { ko: '치즈소스, 살사, 할라피뇨', en: 'Cheese sauce, salsa, jalapeno' },
      gradient: ['#ef4444', '#f97316'],
    },
  ],
  drink: [
    {
      id: 'americano',
      name: { ko: '아메리카노', en: 'Americano' },
      price: 3500,
      desc: { ko: '싱글 오리진 에스프레소', en: 'Single origin espresso' },
      gradient: ['#78350f', '#451a03'],
    },
    {
      id: 'lemonade',
      name: { ko: '레몬에이드', en: 'Lemonade' },
      price: 4500,
      desc: { ko: '수제 허니 레몬 에이드', en: 'Handcrafted honey lemonade' },
      badge: 'BEST',
      gradient: ['#fde047', '#facc15'],
    },
    {
      id: 'craft-cola',
      name: { ko: '크래프트 콜라', en: 'Craft Cola' },
      price: 3000,
      desc: { ko: '자체 제조 수제 콜라', en: 'House-made craft cola' },
      gradient: ['#7f1d1d', '#450a0a'],
    },
    {
      id: 'mango-shake',
      name: { ko: '망고 쉐이크', en: 'Mango Shake' },
      price: 5500,
      desc: { ko: '리얼 망고 밀크쉐이크', en: 'Real mango milkshake' },
      badge: 'NEW',
      gradient: ['#fb923c', '#f59e0b'],
    },
  ],
  dessert: [
    {
      id: 'churros',
      name: { ko: '츄러스', en: 'Churros' },
      price: 4900,
      desc: { ko: '시나몬 슈가, 초코 딥', en: 'Cinnamon sugar, chocolate dip' },
      gradient: ['#d97706', '#92400e'],
    },
    {
      id: 'brownie',
      name: { ko: '브라우니 선데이', en: 'Brownie Sundae' },
      price: 6900,
      desc: { ko: '따뜻한 브라우니, 바닐라 아이스크림', en: 'Warm brownie, vanilla ice cream' },
      badge: 'BEST',
      gradient: ['#78350f', '#451a03'],
    },
    {
      id: 'cookie',
      name: { ko: '청크 쿠키', en: 'Chunk Cookie' },
      price: 3500,
      desc: { ko: '다크초코 & 마카다미아', en: 'Dark chocolate & macadamia' },
      gradient: ['#b45309', '#78350f'],
    },
  ],
};

const categories: { key: MenuCategory; label: { ko: string; en: string }; icon: typeof Flame }[] = [
  { key: 'popular', label: { ko: '인기', en: 'Popular' }, icon: Flame },
  { key: 'burger', label: { ko: '버거', en: 'Burgers' }, icon: UtensilsCrossed },
  { key: 'side', label: { ko: '사이드', en: 'Sides' }, icon: Star },
  { key: 'drink', label: { ko: '음료', en: 'Drinks' }, icon: Sparkles },
  { key: 'dessert', label: { ko: '디저트', en: 'Desserts' }, icon: ChefHat },
];

const stores = [
  { name: { ko: '강남점', en: 'Gangnam' }, address: { ko: '서울 강남구 테헤란로 152', en: '152 Teheran-ro, Gangnam-gu, Seoul' } },
  { name: { ko: '홍대점', en: 'Hongdae' }, address: { ko: '서울 마포구 와우산로 94', en: '94 Wausan-ro, Mapo-gu, Seoul' } },
  { name: { ko: '판교점', en: 'Pangyo' }, address: { ko: '경기 성남시 분당구 판교역로 166', en: '166 Pangyoyeok-ro, Bundang-gu, Seongnam' } },
  { name: { ko: '해운대점', en: 'Haeundae' }, address: { ko: '부산 해운대구 해운대해변로 264', en: '264 Haeundae Beach Rd, Haeundae-gu, Busan' } },
];

const orderSteps = [
  { label: { ko: '주문접수', en: 'Received' }, time: 0 },
  { label: { ko: '준비중', en: 'Preparing' }, time: 1200 },
  { label: { ko: '완료', en: 'Ready' }, time: 2400 },
];

// ---------------------------------------------------------------------------
// Thumbnail component — warm gradient circles, NO emoji
// ---------------------------------------------------------------------------

function FoodThumbnail({
  gradient,
  size = 56,
  badge,
}: {
  gradient: [string, string];
  size?: number;
  badge?: 'BEST' | 'NEW';
}) {
  return (
    <div
      className="relative shrink-0 rounded-2xl"
      style={{ width: size, height: size }}
    >
      {/* main circle */}
      <div
        className="absolute inset-1 rounded-full"
        style={{
          background: `radial-gradient(circle at 35% 35%, ${gradient[0]}, ${gradient[1]})`,
        }}
      />
      {/* highlight dot */}
      <div
        className="absolute rounded-full opacity-60"
        style={{
          width: size * 0.22,
          height: size * 0.22,
          top: size * 0.18,
          left: size * 0.22,
          background: 'rgba(255,255,255,0.55)',
          filter: 'blur(2px)',
        }}
      />
      {/* small accent circle */}
      <div
        className="absolute rounded-full opacity-40"
        style={{
          width: size * 0.15,
          height: size * 0.15,
          bottom: size * 0.14,
          right: size * 0.14,
          background: gradient[0],
          filter: 'blur(3px)',
        }}
      />
      {/* badge */}
      {badge && (
        <div
          className={cn(
            'absolute -top-1 -right-1 text-[9px] font-extrabold px-1.5 py-0.5 rounded-md shadow-sm',
            badge === 'BEST'
              ? 'bg-orange-500 text-white'
              : 'bg-sky-500 text-white'
          )}
        >
          {badge}
        </div>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Confetti particles
// ---------------------------------------------------------------------------

function ConfettiParticles() {
  const particles = Array.from({ length: 24 }, (_, i) => {
    const angle = (i / 24) * 360;
    const rad = (angle * Math.PI) / 180;
    const dist = 60 + Math.random() * 60;
    const size = 4 + Math.random() * 6;
    const colors = ['#f97316', '#ef4444', '#fbbf24', '#fb923c', '#dc2626', '#fde047'];
    return {
      id: i,
      x: Math.cos(rad) * dist,
      y: Math.sin(rad) * dist,
      size,
      color: colors[i % colors.length],
      delay: Math.random() * 0.15,
    };
  });

  return (
    <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          initial={{ opacity: 1, x: 0, y: 0, scale: 1 }}
          animate={{
            opacity: 0,
            x: p.x,
            y: p.y,
            scale: 0.2,
          }}
          transition={{
            duration: 0.9,
            delay: p.delay,
            ease: 'easeOut',
          }}
          className="absolute rounded-full"
          style={{
            width: p.size,
            height: p.size,
            backgroundColor: p.color,
          }}
        />
      ))}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Main Component
// ---------------------------------------------------------------------------

export function RestaurantFranchise({ deviceMode }: PrototypeComponentProps) {
  const isMobile = deviceMode === 'mobile';
  const locale = useLocale();
  const t = (ko: string, en: string) => locale === 'ko' ? ko : en;

  // State
  const [category, setCategory] = useState<MenuCategory>('popular');
  const [cart, setCart] = useState<Record<string, number>>({});
  const [cartOpen, setCartOpen] = useState(false);
  const [storeIdx, setStoreIdx] = useState(0);
  const [storeOpen, setStoreOpen] = useState(false);
  const [orderState, setOrderState] = useState<'idle' | 'confirmed'>('idle');
  const [orderStep, setOrderStep] = useState(0);
  const [showConfetti, setShowConfetti] = useState(false);
  const tabsRef = useRef<HTMLDivElement>(null);

  const store = stores[storeIdx];

  // Cart computations
  const allItems = Object.values(menuData).flat();
  const uniqueItems = allItems.filter(
    (item, idx, arr) => arr.findIndex((m) => m.id === item.id) === idx
  );

  const cartCount = Object.values(cart).reduce((a, b) => a + b, 0);
  const cartTotal = Object.entries(cart).reduce((total, [id, qty]) => {
    const item = uniqueItems.find((m) => m.id === id);
    return total + (item ? item.price * qty : 0);
  }, 0);
  const deliveryFee = cartTotal >= 20000 ? 0 : 3000;

  // Cart actions
  const addToCart = useCallback((id: string) => {
    setCart((prev) => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
  }, []);

  const removeFromCart = useCallback((id: string) => {
    setCart((prev) => {
      const next = { ...prev };
      if (next[id] > 1) next[id]--;
      else delete next[id];
      return next;
    });
  }, []);

  // Order flow
  const handleOrder = useCallback(() => {
    setOrderState('confirmed');
    setShowConfetti(true);
    setOrderStep(0);
  }, []);

  // Animated order progress
  useEffect(() => {
    if (orderState !== 'confirmed') return;

    const timers = orderSteps.map((step, idx) => {
      if (idx === 0) return undefined;
      return setTimeout(() => setOrderStep(idx), step.time);
    });

    const resetTimer = setTimeout(() => {
      setOrderState('idle');
      setCart({});
      setCartOpen(false);
      setShowConfetti(false);
      setOrderStep(0);
    }, 5000);

    return () => {
      timers.forEach((timer) => timer && clearTimeout(timer));
      clearTimeout(resetTimer);
    };
  }, [orderState]);

  // Hide confetti after burst
  useEffect(() => {
    if (!showConfetti) return;
    const timer = setTimeout(() => setShowConfetti(false), 1200);
    return () => clearTimeout(timer);
  }, [showConfetti]);

  // Close store dropdown on outside click
  useEffect(() => {
    if (!storeOpen) return;
    const handler = () => setStoreOpen(false);
    const timer = setTimeout(() => window.addEventListener('click', handler), 0);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('click', handler);
    };
  }, [storeOpen]);

  // ----- Render -----
  return (
    <div
      className={cn(
        'relative font-sans text-slate-900 overflow-hidden select-none',
        'bg-gradient-to-b from-amber-50/80 via-orange-50/30 to-white',
        isMobile ? 'min-h-[680px]' : 'min-h-[600px]'
      )}
    >
      {/* ================================================================= */}
      {/* HEADER                                                            */}
      {/* ================================================================= */}
      <header
        className={cn(
          'sticky top-0 z-30 backdrop-blur-md bg-white/80 border-b border-orange-100/60',
          isMobile ? 'px-4 py-2.5' : 'px-6 py-3'
        )}
      >
        <div className="flex items-center justify-between">
          {/* Brand */}
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center shadow-md shadow-orange-200">
              <Flame className="h-4 w-4 text-white" />
            </div>
            <div className="leading-none">
              <span className="font-extrabold text-base tracking-tight bg-gradient-to-r from-orange-600 to-red-500 bg-clip-text text-transparent">
                TasteVille
              </span>
              <p className="text-[10px] text-orange-400 font-medium -mt-0.5">
                {t('프리미엄 버거', 'Premium Burgers')}
              </p>
            </div>
          </div>

          {/* Right section */}
          <div className="flex items-center gap-3">
            {/* Store Selector */}
            <div className="relative" onClick={(e) => e.stopPropagation()}>
              <motion.button
                whileTap={{ scale: 0.96 }}
                onClick={() => setStoreOpen(!storeOpen)}
                className={cn(
                  'flex items-center gap-1.5 text-xs font-medium rounded-full px-3 py-1.5 transition-colors',
                  'bg-orange-50 text-orange-700 border border-orange-100 hover:bg-orange-100'
                )}
              >
                <MapPin className="h-3 w-3" />
                <span>{t(store.name.ko, store.name.en)}</span>
                <motion.div
                  animate={{ rotate: storeOpen ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <ChevronDown className="h-3 w-3" />
                </motion.div>
              </motion.button>

              <AnimatePresence>
                {storeOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -8, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -8, scale: 0.95 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 28 }}
                    className="absolute right-0 top-full mt-2 bg-white rounded-2xl shadow-xl shadow-orange-100/50 border border-orange-100 py-2 z-40 min-w-[200px] overflow-hidden"
                  >
                    {stores.map((s, idx) => (
                      <motion.button
                        key={s.name.en}
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.04 }}
                        onClick={() => {
                          setStoreIdx(idx);
                          setStoreOpen(false);
                        }}
                        className={cn(
                          'w-full text-left px-4 py-2.5 flex items-start gap-2.5 transition-colors',
                          storeIdx === idx
                            ? 'bg-orange-50'
                            : 'hover:bg-amber-50/60'
                        )}
                      >
                        <MapPin
                          className={cn(
                            'h-3.5 w-3.5 mt-0.5 shrink-0',
                            storeIdx === idx
                              ? 'text-orange-500'
                              : 'text-slate-400'
                          )}
                        />
                        <div>
                          <p
                            className={cn(
                              'text-xs font-semibold',
                              storeIdx === idx
                                ? 'text-orange-600'
                                : 'text-slate-700'
                            )}
                          >
                            {t(s.name.ko, s.name.en)}
                          </p>
                          <p className="text-[10px] text-slate-400 mt-0.5">
                            {t(s.address.ko, s.address.en)}
                          </p>
                        </div>
                        {storeIdx === idx && (
                          <Check className="h-3.5 w-3.5 text-orange-500 ml-auto mt-0.5" />
                        )}
                      </motion.button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Cart Button */}
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => cartCount > 0 && setCartOpen(true)}
              className="relative p-2 rounded-xl hover:bg-orange-50 transition-colors"
            >
              <ShoppingBag className="h-5 w-5 text-orange-700" />
              <AnimatePresence>
                {cartCount > 0 && (
                  <motion.span
                    key={cartCount}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    transition={{
                      type: 'spring',
                      stiffness: 500,
                      damping: 15,
                    }}
                    className="absolute -top-0.5 -right-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-br from-orange-500 to-red-500 text-[10px] font-bold text-white shadow-md shadow-orange-300"
                  >
                    {cartCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          </div>
        </div>
      </header>

      {/* ================================================================= */}
      {/* HERO BANNER — Today's Special                                      */}
      {/* ================================================================= */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className={cn(
          'relative overflow-hidden',
          isMobile ? 'mx-3 mt-3 rounded-2xl' : 'mx-5 mt-4 rounded-3xl'
        )}
      >
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-orange-500 via-orange-400 to-amber-400" />

        {/* Decorative floating circles */}
        <motion.div
          animate={{ y: [0, -8, 0], x: [0, 4, 0] }}
          transition={{ type: 'tween', duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-6 -right-6 w-28 h-28 rounded-full bg-white/10"
        />
        <motion.div
          animate={{ y: [0, 6, 0], x: [0, -3, 0] }}
          transition={{
            type: 'tween',
            duration: 5,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 0.5,
          }}
          className="absolute bottom-2 -left-4 w-20 h-20 rounded-full bg-white/10"
        />
        <motion.div
          animate={{ y: [0, -4, 0] }}
          transition={{
            type: 'tween',
            duration: 3,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 1,
          }}
          className="absolute top-4 left-1/3 w-10 h-10 rounded-full bg-white/[0.07]"
        />
        <motion.div
          animate={{ scale: [1, 1.15, 1] }}
          transition={{
            type: 'tween',
            duration: 3.5,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 0.3,
          }}
          className="absolute bottom-6 right-1/4 w-6 h-6 rounded-full bg-yellow-300/20"
        />

        {/* Content */}
        <div
          className={cn(
            'relative flex items-center',
            isMobile
              ? 'px-5 py-5 gap-4'
              : 'px-7 py-6 gap-6'
          )}
        >
          <div className="flex-1 min-w-0">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-1 bg-white/20 backdrop-blur-sm rounded-full px-2.5 py-1 mb-2"
            >
              <Flame className="h-3 w-3 text-yellow-200" />
              <span className="text-[10px] font-bold text-white tracking-wide">
                {t('오늘의 추천', 'TODAY\'S PICK')}
              </span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className={cn(
                'font-extrabold text-white leading-tight',
                isMobile ? 'text-lg' : 'text-xl'
              )}
            >
              {t('시그니처 버거 세트', 'Signature Burger Set')}
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-white/80 text-xs mt-1"
            >
              {t('트러플 소스 앵거스 패티 + 감자튀김 + 음료', 'Truffle sauce Angus patty + fries + drink')}
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex items-baseline gap-2 mt-2.5"
            >
              <span className="text-white/50 text-xs line-through">
                ₩{(19900).toLocaleString()}
              </span>
              <span className="text-white font-extrabold text-lg">
                ₩{(15900).toLocaleString()}
              </span>
            </motion.div>
          </div>

          {/* Hero thumbnail */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ type: 'spring', stiffness: 200, damping: 18, delay: 0.3 }}
            className={cn(
              'shrink-0 rounded-full shadow-2xl shadow-orange-900/30',
              isMobile ? 'w-20 h-20' : 'w-24 h-24'
            )}
            style={{
              background:
                'radial-gradient(circle at 30% 30%, #f97316, #dc2626)',
            }}
          >
            {/* Inner glow effect */}
            <div
              className="w-full h-full rounded-full relative"
              style={{
                background:
                  'radial-gradient(circle at 35% 30%, rgba(255,255,255,0.3) 0%, transparent 50%)',
              }}
            >
              {/* Tiny abstract detail circles */}
              <div
                className="absolute rounded-full"
                style={{
                  width: '30%',
                  height: '30%',
                  top: '20%',
                  left: '15%',
                  background: 'rgba(255,255,255,0.2)',
                  filter: 'blur(3px)',
                }}
              />
              <div
                className="absolute rounded-full"
                style={{
                  width: '18%',
                  height: '18%',
                  bottom: '22%',
                  right: '22%',
                  background: 'rgba(251,191,36,0.35)',
                  filter: 'blur(2px)',
                }}
              />
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* ================================================================= */}
      {/* CATEGORY TABS                                                      */}
      {/* ================================================================= */}
      <div
        ref={tabsRef}
        className={cn(
          'sticky z-20 bg-white/80 backdrop-blur-md border-b border-orange-100/40',
          isMobile ? 'top-[49px]' : 'top-[53px]'
        )}
      >
        <div
          className={cn(
            'flex overflow-x-auto scrollbar-hide',
            isMobile ? 'gap-1 px-3 py-2.5' : 'gap-2 px-5 py-3'
          )}
        >
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isActive = category === cat.key;
            return (
              <button
                key={cat.key}
                onClick={() => setCategory(cat.key)}
                className="relative shrink-0 flex items-center gap-1.5 px-4 py-2 text-sm font-semibold rounded-full transition-colors"
              >
                {isActive && (
                  <motion.div
                    layoutId="category-pill"
                    className="absolute inset-0 bg-gradient-to-r from-orange-500 to-red-500 rounded-full shadow-lg shadow-orange-200/60"
                    transition={{
                      type: 'spring',
                      stiffness: 400,
                      damping: 30,
                    }}
                  />
                )}
                <span
                  className={cn(
                    'relative z-10 flex items-center gap-1.5 transition-colors',
                    isActive ? 'text-white' : 'text-slate-500'
                  )}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {t(cat.label.ko, cat.label.en)}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ================================================================= */}
      {/* MENU GRID                                                          */}
      {/* ================================================================= */}
      <div
        className={cn(
          'pb-4',
          isMobile ? 'px-3 pt-3 pb-28' : 'px-5 pt-4'
        )}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={category}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.25 }}
            className={cn(
              'grid gap-3',
              isMobile ? 'grid-cols-1' : 'grid-cols-2'
            )}
          >
            {menuData[category].map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  type: 'spring',
                  stiffness: 300,
                  damping: 24,
                  delay: i * 0.06,
                }}
                whileHover={{ y: -2 }}
                className={cn(
                  'group relative rounded-2xl bg-white border border-orange-100/50 p-4',
                  'shadow-sm shadow-orange-100/40 hover:shadow-md hover:shadow-orange-200/40 transition-shadow',
                  'flex items-center gap-4'
                )}
              >
                {/* Thumbnail */}
                <FoodThumbnail
                  gradient={item.gradient}
                  size={isMobile ? 60 : 64}
                  badge={item.badge}
                />

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-sm text-slate-800 leading-tight">
                    {t(item.name.ko, item.name.en)}
                  </p>
                  <p className="text-[11px] text-slate-400 mt-0.5 leading-snug line-clamp-1">
                    {t(item.desc.ko, item.desc.en)}
                  </p>
                  <p className="text-sm font-extrabold text-orange-600 mt-1.5">
                    ₩{item.price.toLocaleString()}
                  </p>
                </div>

                {/* Add / Quantity stepper */}
                <div className="shrink-0">
                  <AnimatePresence mode="wait" initial={false}>
                    {cart[item.id] ? (
                      <motion.div
                        key="stepper"
                        initial={{ scale: 0.5, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.5, opacity: 0 }}
                        transition={{
                          type: 'spring',
                          stiffness: 500,
                          damping: 22,
                        }}
                        className="flex items-center gap-1.5"
                      >
                        <motion.button
                          whileTap={{ scale: 0.8 }}
                          onClick={() => removeFromCart(item.id)}
                          className="w-8 h-8 rounded-full border-2 border-orange-200 flex items-center justify-center text-orange-500 hover:bg-orange-50 transition-colors"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </motion.button>
                        <motion.span
                          key={cart[item.id]}
                          initial={{ scale: 1.3 }}
                          animate={{ scale: 1 }}
                          transition={{
                            type: 'spring',
                            stiffness: 500,
                            damping: 15,
                          }}
                          className="text-sm font-bold w-5 text-center text-orange-700"
                        >
                          {cart[item.id]}
                        </motion.span>
                        <motion.button
                          whileTap={{ scale: 0.8 }}
                          onClick={() => addToCart(item.id)}
                          className="w-8 h-8 rounded-full bg-gradient-to-br from-orange-500 to-red-500 text-white flex items-center justify-center shadow-md shadow-orange-200 hover:shadow-lg transition-shadow"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </motion.button>
                      </motion.div>
                    ) : (
                      <motion.button
                        key="add"
                        initial={{ scale: 0.5, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.5, opacity: 0 }}
                        whileTap={{ scale: 0.85 }}
                        whileHover={{ scale: 1.05 }}
                        onClick={() => addToCart(item.id)}
                        className="w-9 h-9 rounded-full border-2 border-orange-200 text-orange-500 flex items-center justify-center hover:bg-orange-50 hover:border-orange-300 transition-all"
                      >
                        <Plus className="h-4 w-4" />
                      </motion.button>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* ================================================================= */}
      {/* BOTTOM CART BAR (sticky)                                           */}
      {/* ================================================================= */}
      <AnimatePresence>
        {cartCount > 0 && !cartOpen && orderState === 'idle' && (
          <motion.div
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 80, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            className={cn(
              'absolute bottom-0 left-0 right-0 z-20 p-3',
              'bg-gradient-to-t from-white via-white/95 to-transparent pt-8'
            )}
          >
            <motion.button
              whileTap={{ scale: 0.97 }}
              onClick={() => setCartOpen(true)}
              className={cn(
                'w-full rounded-2xl py-3.5 px-5 flex items-center justify-between',
                'bg-gradient-to-r from-orange-500 to-red-500',
                'shadow-xl shadow-orange-300/50 text-white'
              )}
            >
              <div className="flex items-center gap-3">
                <div className="relative">
                  <ShoppingBag className="h-5 w-5" />
                  <motion.span
                    key={cartCount}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{
                      type: 'spring',
                      stiffness: 500,
                      damping: 15,
                    }}
                    className="absolute -top-2 -right-2 flex h-4 w-4 items-center justify-center rounded-full bg-white text-[9px] font-bold text-orange-600"
                  >
                    {cartCount}
                  </motion.span>
                </div>
                <span className="text-sm font-bold">{t('카트 보기', 'View Cart')}</span>
              </div>
              <span className="font-extrabold text-sm">
                ₩{cartTotal.toLocaleString()}
              </span>
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ================================================================= */}
      {/* CART SLIDE PANEL                                                   */}
      {/* ================================================================= */}
      <AnimatePresence>
        {cartOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() =>
                orderState === 'idle' && setCartOpen(false)
              }
              className="absolute inset-0 bg-black/40 z-30"
            />

            {/* Panel */}
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{
                type: 'spring',
                stiffness: 320,
                damping: 30,
              }}
              className={cn(
                'absolute bottom-0 left-0 right-0 z-40 bg-white rounded-t-3xl overflow-hidden',
                isMobile ? 'max-h-[85%]' : 'max-h-[80%]'
              )}
            >
              {/* Drag handle */}
              <div className="flex justify-center pt-3 pb-1">
                <div className="w-10 h-1 rounded-full bg-slate-200" />
              </div>

              {/* Header */}
              <div className="flex items-center justify-between px-5 pb-3 border-b border-orange-100/60">
                <div className="flex items-center gap-2">
                  <h3 className="font-extrabold text-base text-slate-800">
                    {t('주문 내역', 'Order Summary')}
                  </h3>
                  {orderState === 'idle' && cartCount > 0 && (
                    <span className="text-[11px] font-bold text-orange-500 bg-orange-50 rounded-full px-2 py-0.5">
                      {cartCount}{t('개', '')}
                    </span>
                  )}
                </div>
                <motion.button
                  whileTap={{ scale: 0.85 }}
                  onClick={() =>
                    orderState === 'idle' && setCartOpen(false)
                  }
                  className="p-1.5 rounded-full hover:bg-slate-100 transition-colors"
                >
                  <X className="h-5 w-5 text-slate-400" />
                </motion.button>
              </div>

              {/* Content */}
              <AnimatePresence mode="wait">
                {orderState === 'confirmed' ? (
                  /* ---- ORDER CONFIRMATION ---- */
                  <motion.div
                    key="confirmation"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="relative py-8 px-6 flex flex-col items-center"
                  >
                    {/* Confetti */}
                    {showConfetti && <ConfettiParticles />}

                    {/* Success check */}
                    <motion.div
                      initial={{ scale: 0, rotate: -180 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{
                        type: 'spring',
                        stiffness: 260,
                        damping: 18,
                      }}
                      className="w-16 h-16 rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center shadow-lg shadow-emerald-200 mb-4"
                    >
                      <Check className="h-8 w-8 text-white" strokeWidth={3} />
                    </motion.div>

                    <motion.h3
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 }}
                      className="text-lg font-extrabold text-slate-800"
                    >
                      {t('주문이 접수되었습니다!', 'Order has been placed!')}
                    </motion.h3>

                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.5 }}
                      className="flex items-center gap-1.5 text-sm text-slate-500 mt-1.5"
                    >
                      <Clock className="h-4 w-4" />
                      <span>{t('예상 소요시간: 15~20분', 'Estimated time: 15-20 min')}</span>
                    </motion.div>

                    {/* Progress timeline */}
                    <motion.div
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.6 }}
                      className="mt-8 w-full max-w-xs"
                    >
                      <div className="flex items-center justify-between relative">
                        {/* Background line */}
                        <div className="absolute top-4 left-[12%] right-[12%] h-0.5 bg-slate-100 rounded-full" />
                        {/* Active line */}
                        <motion.div
                          initial={{ width: '0%' }}
                          animate={{
                            width:
                              orderStep === 0
                                ? '0%'
                                : orderStep === 1
                                  ? '50%'
                                  : '100%',
                          }}
                          transition={{
                            duration: 0.6,
                            ease: 'easeOut',
                          }}
                          className="absolute top-4 left-[12%] h-0.5 bg-gradient-to-r from-orange-500 to-emerald-500 rounded-full"
                          style={{ maxWidth: '76%' }}
                        />

                        {orderSteps.map((step, idx) => (
                          <div
                            key={step.label.en}
                            className="relative flex flex-col items-center z-10"
                          >
                            <motion.div
                              initial={{ scale: 0.6, opacity: 0.5 }}
                              animate={{
                                scale: orderStep >= idx ? 1 : 0.7,
                                opacity: orderStep >= idx ? 1 : 0.4,
                              }}
                              transition={{
                                type: 'spring',
                                stiffness: 400,
                                damping: 20,
                                delay: idx * 0.2,
                              }}
                              className={cn(
                                'w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-colors',
                                orderStep >= idx
                                  ? 'bg-gradient-to-br from-orange-500 to-red-500 text-white shadow-md shadow-orange-200'
                                  : 'bg-slate-100 text-slate-400'
                              )}
                            >
                              {orderStep > idx ? (
                                <Check className="h-4 w-4" />
                              ) : (
                                idx + 1
                              )}
                            </motion.div>
                            <motion.span
                              initial={{ opacity: 0 }}
                              animate={{
                                opacity: orderStep >= idx ? 1 : 0.4,
                              }}
                              transition={{ delay: idx * 0.2 + 0.1 }}
                              className={cn(
                                'text-[10px] font-semibold mt-2',
                                orderStep >= idx
                                  ? 'text-orange-600'
                                  : 'text-slate-400'
                              )}
                            >
                              {t(step.label.ko, step.label.en)}
                            </motion.span>
                          </div>
                        ))}
                      </div>
                    </motion.div>

                    {/* Store info */}
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.8 }}
                      className="mt-6 flex items-center gap-1.5 text-[11px] text-slate-400"
                    >
                      <MapPin className="h-3 w-3" />
                      <span>
                        {t(store.name.ko, store.name.en)} &middot; {t('주문번호', 'Order')} #
                        {Math.floor(1000 + Math.random() * 9000)}
                      </span>
                    </motion.div>
                  </motion.div>
                ) : (
                  /* ---- CART ITEMS ---- */
                  <motion.div
                    key="cart-items"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="overflow-y-auto"
                    style={{ maxHeight: isMobile ? '50vh' : '45vh' }}
                  >
                    {/* Items */}
                    <div className="px-5 py-4 space-y-3">
                      {Object.entries(cart).map(([id, qty]) => {
                        const item = uniqueItems.find((m) => m.id === id);
                        if (!item) return null;

                        return (
                          <motion.div
                            key={id}
                            layout
                            initial={{ opacity: 0, x: -12 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 12 }}
                            className="flex items-center gap-3.5"
                          >
                            {/* Thumbnail */}
                            <FoodThumbnail
                              gradient={item.gradient}
                              size={44}
                            />

                            {/* Info */}
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-bold text-slate-800 leading-tight">
                                {t(item.name.ko, item.name.en)}
                              </p>
                              <p className="text-xs text-slate-400 mt-0.5">
                                ₩{item.price.toLocaleString()}
                              </p>
                            </div>

                            {/* Stepper */}
                            <div className="flex items-center gap-1.5">
                              <motion.button
                                whileTap={{ scale: 0.8 }}
                                onClick={() => removeFromCart(id)}
                                className="w-7 h-7 rounded-full border-2 border-orange-200 flex items-center justify-center text-orange-500 hover:bg-orange-50 transition-colors"
                              >
                                <Minus className="h-3 w-3" />
                              </motion.button>
                              <motion.span
                                key={qty}
                                initial={{ scale: 1.4 }}
                                animate={{ scale: 1 }}
                                transition={{
                                  type: 'spring',
                                  stiffness: 500,
                                  damping: 15,
                                }}
                                className="text-sm font-bold w-5 text-center text-slate-800"
                              >
                                {qty}
                              </motion.span>
                              <motion.button
                                whileTap={{ scale: 0.8 }}
                                onClick={() => addToCart(id)}
                                className="w-7 h-7 rounded-full bg-gradient-to-br from-orange-500 to-red-500 text-white flex items-center justify-center shadow-sm shadow-orange-200"
                              >
                                <Plus className="h-3 w-3" />
                              </motion.button>
                            </div>

                            {/* Subtotal */}
                            <p className="text-sm font-bold text-slate-700 w-20 text-right">
                              ₩{(item.price * qty).toLocaleString()}
                            </p>
                          </motion.div>
                        );
                      })}
                    </div>

                    {/* Summary */}
                    <div className="border-t border-orange-100/60 px-5 py-4 space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-500">{t('소계', 'Subtotal')}</span>
                        <span className="font-semibold text-slate-700">
                          ₩{cartTotal.toLocaleString()}
                        </span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-500">{t('배달비', 'Delivery')}</span>
                        {deliveryFee === 0 ? (
                          <span className="font-semibold text-emerald-500">
                            {t('무료', 'Free')}
                          </span>
                        ) : (
                          <span className="font-semibold text-slate-700">
                            ₩{deliveryFee.toLocaleString()}
                          </span>
                        )}
                      </div>
                      {deliveryFee > 0 && (
                        <p className="text-[10px] text-orange-400">
                          {t(`₩${(20000).toLocaleString()} 이상 주문 시 배달비 무료`, `Free delivery on orders over ₩${(20000).toLocaleString()}`)}
                        </p>
                      )}
                      <div className="flex justify-between pt-2 border-t border-orange-100/40">
                        <span className="font-extrabold text-slate-800">
                          {t('총 결제금액', 'Total')}
                        </span>
                        <span className="font-extrabold text-orange-600 text-lg">
                          ₩{(cartTotal + deliveryFee).toLocaleString()}
                        </span>
                      </div>
                    </div>

                    {/* Order button */}
                    <div className="px-5 pb-5 pt-2">
                      <motion.button
                        whileTap={{ scale: 0.97 }}
                        whileHover={{ scale: 1.01 }}
                        onClick={handleOrder}
                        className={cn(
                          'w-full rounded-2xl py-4 font-extrabold text-sm text-white',
                          'bg-gradient-to-r from-orange-500 to-red-500',
                          'shadow-xl shadow-orange-300/50',
                          'active:shadow-md transition-shadow'
                        )}
                      >
                        {t(`₩${(cartTotal + deliveryFee).toLocaleString()} 주문하기`, `Order ₩${(cartTotal + deliveryFee).toLocaleString()}`)}
                      </motion.button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
