'use client';

import { useState, useCallback, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ShoppingBag,
  Heart,
  Check,
  Minus,
  Plus,
  X,
  ChevronRight,
  ChevronLeft,
} from 'lucide-react';
import { useLocale } from 'next-intl';
import { cn } from '@/lib/utils';
import type { PrototypeComponentProps } from '../types';

/* ─────────────────────────── Data Types ─────────────────────────── */

interface ColorVariant {
  name: { ko: string; en: string };
  value: string;
  bgFrom: string;
  bgTo: string;
  accent: string;
}

interface Product {
  id: string;
  name: { ko: string; en: string };
  collection: { ko: string; en: string };
  category: { ko: string; en: string };
  priceUSD: number;
  colorVariants: ColorVariant[];
  sizes: readonly string[];
  soldOutSizes: Set<string>;
  defaultSize: string;
  description: { ko: string; en: string };
  composition: { ko: string; en: string };
  thumbnailGradientFrom: string;
  thumbnailGradientTo: string;
  thumbnailShape: 'blazer' | 'sweater' | 'dress' | 'bag';
}

type Currency = 'USD' | 'KRW';
const exchangeRate = 1320;

/* ─────────────────────────── Product Catalog ─────────────────────────── */

const products: Product[] = [
  {
    id: 'blazer',
    name: { ko: '테일러드 울 블레이저', en: 'Tailored Wool Blazer' },
    collection: { ko: 'AW25 컬렉션', en: 'AW25 Collection' },
    category: { ko: '프리미엄 테일러링', en: 'Premium Tailoring' },
    priceUSD: 1280,
    colorVariants: [
      {
        name: { ko: '누아르', en: 'Noir' },
        value: '#1a1a1a',
        bgFrom: '#2a2a2a',
        bgTo: '#111111',
        accent: '#3a3a3a',
      },
      {
        name: { ko: '이브와르', en: 'Ivoire' },
        value: '#f5f0e8',
        bgFrom: '#ede6d6',
        bgTo: '#d4cbb8',
        accent: '#c8b99a',
      },
      {
        name: { ko: '보르도', en: 'Bordeaux' },
        value: '#6b2d3e',
        bgFrom: '#7a3a4c',
        bgTo: '#4a1a2a',
        accent: '#8a4a5c',
      },
      {
        name: { ko: '아르두아즈', en: 'Ardoise' },
        value: '#5a6270',
        bgFrom: '#6b7280',
        bgTo: '#3d4450',
        accent: '#7a8290',
      },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    soldOutSizes: new Set(['XL']),
    defaultSize: 'M',
    description: {
      ko: '이탈리아 최고급 울 원단으로 제작된 테일러드 블레이저. 절제된 실루엣과 정교한 디테일이 돋보이는 시그니처 피스.',
      en: 'A tailored blazer crafted from the finest Italian wool. A signature piece defined by its refined silhouette and meticulous detailing.',
    },
    composition: {
      ko: '울 95%, 캐시미어 5% · 드라이클리닝 전용',
      en: 'Wool 95%, Cashmere 5% · Dry clean only',
    },
    thumbnailGradientFrom: '#2a2a2a',
    thumbnailGradientTo: '#111111',
    thumbnailShape: 'blazer',
  },
  {
    id: 'sweater',
    name: { ko: '캐시미어 터틀넥 스웨터', en: 'Cashmere Turtleneck Sweater' },
    collection: { ko: 'AW25 컬렉션', en: 'AW25 Collection' },
    category: { ko: '에센셜 니트', en: 'Essential Knitwear' },
    priceUSD: 920,
    colorVariants: [
      {
        name: { ko: '크림', en: 'Cream' },
        value: '#f0ece4',
        bgFrom: '#ede6d6',
        bgTo: '#d8cdb8',
        accent: '#c8b99a',
      },
      {
        name: { ko: '카멜', en: 'Camel' },
        value: '#c4a67a',
        bgFrom: '#d4b88e',
        bgTo: '#a88a5e',
        accent: '#b89a6e',
      },
      {
        name: { ko: '슬레이트', en: 'Slate' },
        value: '#7a8290',
        bgFrom: '#8a92a0',
        bgTo: '#5a6270',
        accent: '#6b7280',
      },
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    soldOutSizes: new Set<string>(),
    defaultSize: 'S',
    description: {
      ko: '몽골리안 캐시미어로 제작한 럭셔리 터틀넥 스웨터. 부드러운 터치와 여유로운 핏이 특징.',
      en: 'A luxury turtleneck sweater crafted from Mongolian cashmere. Distinguished by its soft hand-feel and relaxed fit.',
    },
    composition: {
      ko: '캐시미어 100% · 손세탁 권장',
      en: 'Cashmere 100% · Hand wash recommended',
    },
    thumbnailGradientFrom: '#dde3e8',
    thumbnailGradientTo: '#b8c4d0',
    thumbnailShape: 'sweater',
  },
  {
    id: 'dress',
    name: { ko: '실크 이브닝 드레스', en: 'Silk Evening Dress' },
    collection: { ko: '쿠튀르 컬렉션', en: 'Couture Collection' },
    category: { ko: '이브닝웨어', en: 'Evening Wear' },
    priceUSD: 2450,
    colorVariants: [
      {
        name: { ko: '미드나잇', en: 'Midnight' },
        value: '#1a1a3e',
        bgFrom: '#2a2a4e',
        bgTo: '#0e0e28',
        accent: '#3a3a5e',
      },
      {
        name: { ko: '샴페인', en: 'Champagne' },
        value: '#e8dcc8',
        bgFrom: '#f0e4d0',
        bgTo: '#d4c8ae',
        accent: '#c8b89a',
      },
      {
        name: { ko: '루비', en: 'Ruby' },
        value: '#8b2942',
        bgFrom: '#9a3a52',
        bgTo: '#5a1a2a',
        accent: '#aa4a62',
      },
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    soldOutSizes: new Set(['XS']),
    defaultSize: 'S',
    description: {
      ko: '프랑스산 실크 원단의 우아한 이브닝 드레스. 유려한 드레이프와 세련된 라인이 특별한 밤을 완성합니다.',
      en: 'An elegant evening dress in French silk. Flowing drapes and sophisticated lines to complete your special night.',
    },
    composition: {
      ko: '실크 100% · 드라이클리닝 전용',
      en: 'Silk 100% · Dry clean only',
    },
    thumbnailGradientFrom: '#e8ddd0',
    thumbnailGradientTo: '#d4c4ae',
    thumbnailShape: 'dress',
  },
  {
    id: 'bag',
    name: { ko: '레더 크로스바디 백', en: 'Leather Crossbody Bag' },
    collection: { ko: '액세서리', en: 'Accessories' },
    category: { ko: '레더 굿즈', en: 'Leather Goods' },
    priceUSD: 680,
    colorVariants: [
      {
        name: { ko: '에스프레소', en: 'Espresso' },
        value: '#3a2a1a',
        bgFrom: '#4a3a2a',
        bgTo: '#2a1a0a',
        accent: '#5a4a3a',
      },
      {
        name: { ko: '코냑', en: 'Cognac' },
        value: '#a0704a',
        bgFrom: '#b0805a',
        bgTo: '#80503a',
        accent: '#c09060',
      },
      {
        name: { ko: '누아르', en: 'Noir' },
        value: '#1a1a1a',
        bgFrom: '#2a2a2a',
        bgTo: '#111111',
        accent: '#3a3a3a',
      },
    ],
    sizes: ['ONE SIZE'],
    soldOutSizes: new Set<string>(),
    defaultSize: 'ONE SIZE',
    description: {
      ko: '풀그레인 이탈리안 레더의 크로스바디 백. 미니멀한 디자인에 실용적인 수납을 겸비한 일상의 동반자.',
      en: 'A crossbody bag in full-grain Italian leather. A daily companion combining minimalist design with practical storage.',
    },
    composition: {
      ko: '풀그레인 카프스킨 · 마른 천으로 관리',
      en: 'Full-grain calfskin · Wipe with dry cloth',
    },
    thumbnailGradientFrom: '#e0d5c8',
    thumbnailGradientTo: '#c8b8a2',
    thumbnailShape: 'bag',
  },
];

/* ─────────────────────── Helpers ──────────────────────── */

function formatPrice(usd: number, currency: Currency): string {
  if (currency === 'USD') {
    return `$${usd.toLocaleString('en-US')}`;
  }
  return `₩${(usd * exchangeRate).toLocaleString('ko-KR')}`;
}

function getRecommendedProducts(currentId: string): Product[] {
  return products.filter((p) => p.id !== currentId);
}

/* ──────────────────── SVG Product Silhouettes ──────────────────────── */

function BlazerSilhouette({ color, className }: { color: ColorVariant; className?: string }) {
  return (
    <svg viewBox="0 0 320 400" fill="none" className={cn('w-full h-full', className)}>
      <path
        d="M100 80 L80 100 L60 380 L130 380 L140 200 L160 200 L180 200 L190 380 L260 380 L240 100 L220 80"
        fill={color.accent}
        opacity={0.3}
      />
      <path
        d="M100 80 L130 60 L155 110 L140 140 L120 120 Z"
        fill={color.accent}
        opacity={0.45}
      />
      <path
        d="M220 80 L190 60 L165 110 L180 140 L200 120 Z"
        fill={color.accent}
        opacity={0.45}
      />
      <line x1="160" y1="110" x2="160" y2="360" stroke={color.accent} strokeOpacity={0.2} strokeWidth="1" />
      <rect x="105" y="230" width="40" height="4" rx="2" fill={color.accent} opacity={0.25} />
      <circle cx="160" cy="210" r="4" fill={color.accent} opacity={0.3} />
      <circle cx="160" cy="260" r="4" fill={color.accent} opacity={0.3} />
      <line x1="100" y1="80" x2="60" y2="95" stroke={color.accent} strokeOpacity={0.2} strokeWidth="1.5" />
      <line x1="220" y1="80" x2="260" y2="95" stroke={color.accent} strokeOpacity={0.2} strokeWidth="1.5" />
    </svg>
  );
}

function SweaterSilhouette({ color, className }: { color: ColorVariant; className?: string }) {
  return (
    <svg viewBox="0 0 320 400" fill="none" className={cn('w-full h-full', className)}>
      {/* Body */}
      <path
        d="M90 120 L80 380 L240 380 L230 120 Z"
        fill={color.accent}
        opacity={0.25}
      />
      {/* Turtleneck */}
      <path
        d="M120 60 Q160 50 200 60 L200 120 Q160 130 120 120 Z"
        fill={color.accent}
        opacity={0.4}
      />
      {/* Turtleneck fold lines */}
      <path d="M125 75 Q160 68 195 75" stroke={color.accent} strokeOpacity={0.2} strokeWidth="1" fill="none" />
      <path d="M123 90 Q160 82 197 90" stroke={color.accent} strokeOpacity={0.2} strokeWidth="1" fill="none" />
      <path d="M121 105 Q160 97 199 105" stroke={color.accent} strokeOpacity={0.2} strokeWidth="1" fill="none" />
      {/* Left sleeve */}
      <path
        d="M90 120 L40 160 L50 200 L100 170 Z"
        fill={color.accent}
        opacity={0.2}
      />
      {/* Right sleeve */}
      <path
        d="M230 120 L280 160 L270 200 L220 170 Z"
        fill={color.accent}
        opacity={0.2}
      />
      {/* Ribbing at bottom */}
      <rect x="80" y="365" width="160" height="15" rx="2" fill={color.accent} opacity={0.15} />
      {/* Knit texture lines */}
      <line x1="120" y1="160" x2="120" y2="360" stroke={color.accent} strokeOpacity={0.08} strokeWidth="1" />
      <line x1="160" y1="140" x2="160" y2="360" stroke={color.accent} strokeOpacity={0.08} strokeWidth="1" />
      <line x1="200" y1="160" x2="200" y2="360" stroke={color.accent} strokeOpacity={0.08} strokeWidth="1" />
    </svg>
  );
}

function DressSilhouette({ color, className }: { color: ColorVariant; className?: string }) {
  return (
    <svg viewBox="0 0 320 400" fill="none" className={cn('w-full h-full', className)}>
      {/* Bodice */}
      <path
        d="M130 60 L110 180 L210 180 L190 60 Z"
        fill={color.accent}
        opacity={0.35}
      />
      {/* Skirt - flowing A-line */}
      <path
        d="M110 180 Q100 280 60 390 L260 390 Q220 280 210 180 Z"
        fill={color.accent}
        opacity={0.25}
      />
      {/* Left strap */}
      <line x1="130" y1="60" x2="140" y2="30" stroke={color.accent} strokeOpacity={0.3} strokeWidth="2" />
      {/* Right strap */}
      <line x1="190" y1="60" x2="180" y2="30" stroke={color.accent} strokeOpacity={0.3} strokeWidth="2" />
      {/* Waist accent */}
      <path d="M110 180 Q160 175 210 180" stroke={color.accent} strokeOpacity={0.3} strokeWidth="1.5" fill="none" />
      {/* Drape folds */}
      <path d="M130 220 Q120 300 80 390" stroke={color.accent} strokeOpacity={0.12} strokeWidth="1" fill="none" />
      <path d="M160 190 Q155 300 150 390" stroke={color.accent} strokeOpacity={0.1} strokeWidth="1" fill="none" />
      <path d="M190 220 Q200 300 240 390" stroke={color.accent} strokeOpacity={0.12} strokeWidth="1" fill="none" />
      {/* Neckline curve */}
      <path d="M130 60 Q160 75 190 60" stroke={color.accent} strokeOpacity={0.2} strokeWidth="1" fill="none" />
    </svg>
  );
}

function BagSilhouette({ color, className }: { color: ColorVariant; className?: string }) {
  return (
    <svg viewBox="0 0 320 400" fill="none" className={cn('w-full h-full', className)}>
      {/* Strap */}
      <path
        d="M120 40 Q80 60 80 100 L80 140"
        stroke={color.accent}
        strokeOpacity={0.3}
        strokeWidth="3"
        fill="none"
      />
      <path
        d="M200 40 Q240 60 240 100 L240 140"
        stroke={color.accent}
        strokeOpacity={0.3}
        strokeWidth="3"
        fill="none"
      />
      {/* Bag body */}
      <rect x="70" y="140" width="180" height="200" rx="8" fill={color.accent} opacity={0.3} />
      {/* Flap */}
      <path
        d="M70 140 L70 200 Q160 230 250 200 L250 140 Z"
        fill={color.accent}
        opacity={0.2}
      />
      {/* Clasp */}
      <circle cx="160" cy="210" r="8" fill={color.accent} opacity={0.4} />
      <circle cx="160" cy="210" r="4" fill={color.accent} opacity={0.2} />
      {/* Stitching details */}
      <rect x="85" y="155" width="150" height="170" rx="4" stroke={color.accent} strokeOpacity={0.1} strokeWidth="1" fill="none" strokeDasharray="4 3" />
      {/* Front pocket */}
      <rect x="110" y="260" width="100" height="50" rx="3" fill={color.accent} opacity={0.12} />
      <line x1="110" y1="260" x2="210" y2="260" stroke={color.accent} strokeOpacity={0.2} strokeWidth="1" />
    </svg>
  );
}

function ProductSilhouette({ product, color, className }: { product: Product; color: ColorVariant; className?: string }) {
  switch (product.thumbnailShape) {
    case 'blazer':
      return <BlazerSilhouette color={color} className={className} />;
    case 'sweater':
      return <SweaterSilhouette color={color} className={className} />;
    case 'dress':
      return <DressSilhouette color={color} className={className} />;
    case 'bag':
      return <BagSilhouette color={color} className={className} />;
  }
}

/* ──────────── Thumbnail SVG shapes for recommendations ──────────── */

function ThumbnailShape({ shape, from, to }: { shape: Product['thumbnailShape']; from: string; to: string }) {
  const gradientId = `thumb-${shape}-${from.replace('#', '')}`;
  return (
    <svg viewBox="0 0 120 120" fill="none" className="w-14 h-14">
      <defs>
        <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={from} />
          <stop offset="100%" stopColor={to} />
        </linearGradient>
      </defs>
      {shape === 'blazer' && (
        <g>
          <path
            d="M40 30 L35 35 L28 100 L50 100 L53 60 L60 60 L67 60 L70 100 L92 100 L85 35 L80 30"
            fill={`url(#${gradientId})`}
            opacity={0.8}
          />
          <path d="M40 30 L50 24 L58 40 L53 48 L46 42 Z" fill={`url(#${gradientId})`} />
          <path d="M80 30 L70 24 L62 40 L67 48 L74 42 Z" fill={`url(#${gradientId})`} />
        </g>
      )}
      {shape === 'sweater' && (
        <g>
          <path d="M35 45 L30 100 L90 100 L85 45 Z" fill={`url(#${gradientId})`} opacity={0.7} />
          <path d="M45 22 Q60 18 75 22 L75 45 Q60 50 45 45 Z" fill={`url(#${gradientId})`} opacity={0.9} />
          <path d="M35 45 L15 60 L20 75 L40 65 Z" fill={`url(#${gradientId})`} opacity={0.5} />
          <path d="M85 45 L105 60 L100 75 L80 65 Z" fill={`url(#${gradientId})`} opacity={0.5} />
        </g>
      )}
      {shape === 'dress' && (
        <g>
          <path d="M48 22 L42 60 L78 60 L72 22 Z" fill={`url(#${gradientId})`} opacity={0.8} />
          <path d="M42 60 Q38 80 24 105 L96 105 Q82 80 78 60 Z" fill={`url(#${gradientId})`} opacity={0.65} />
          <line x1="48" y1="22" x2="52" y2="14" stroke={to} strokeOpacity={0.5} strokeWidth="1.5" />
          <line x1="72" y1="22" x2="68" y2="14" stroke={to} strokeOpacity={0.5} strokeWidth="1.5" />
        </g>
      )}
      {shape === 'bag' && (
        <g>
          <path d="M44 18 Q34 26 34 42 L34 50" stroke={to} strokeOpacity={0.6} strokeWidth="2" fill="none" />
          <path d="M76 18 Q86 26 86 42 L86 50" stroke={to} strokeOpacity={0.6} strokeWidth="2" fill="none" />
          <rect x="30" y="50" width="60" height="55" rx="4" fill={`url(#${gradientId})`} opacity={0.8} />
          <path d="M30 50 L30 65 Q60 75 90 65 L90 50 Z" fill={`url(#${gradientId})`} opacity={0.6} />
          <circle cx="60" cy="68" r="4" fill={`url(#${gradientId})`} />
        </g>
      )}
    </svg>
  );
}

/* ──────────────── Burst Particles ─────────────────────── */

function BurstParticles({ active }: { active: boolean }) {
  const particles = Array.from({ length: 8 }, (_, i) => {
    const angle = (i / 8) * 360;
    const rad = (angle * Math.PI) / 180;
    const x = Math.cos(rad) * 20;
    const y = Math.sin(rad) * 20;
    return { x, y, delay: i * 0.02 };
  });

  return (
    <AnimatePresence>
      {active &&
        particles.map((p, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 1, x: 0, y: 0, scale: 1 }}
            animate={{ opacity: 0, x: p.x, y: p.y, scale: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, delay: p.delay, ease: 'easeOut' }}
            className="absolute top-1/2 left-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{ backgroundColor: '#c8956c' }}
          />
        ))}
    </AnimatePresence>
  );
}

/* ═══════════════════════ MAIN COMPONENT ═══════════════════════ */

export function FashionStore({ deviceMode }: PrototypeComponentProps) {
  const isMobile = deviceMode === 'mobile';
  const locale = useLocale();
  const t = (ko: string, en: string) => (locale === 'ko' ? ko : en);

  /* ── State ── */
  const [activeProductId, setActiveProductId] = useState(products[0].id);
  const [selectedColor, setSelectedColor] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string | null>(products[0].defaultSize);
  const [quantity, setQuantity] = useState(1);
  const [currency, setCurrency] = useState<Currency>('USD');
  const [cartCount, setCartCount] = useState(0);
  const [showToast, setShowToast] = useState(false);
  const [wishlisted, setWishlisted] = useState(false);
  const [burstActive, setBurstActive] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [hoveredRec, setHoveredRec] = useState<number | null>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [transitionDirection, setTransitionDirection] = useState<1 | -1>(1);

  const heroRef = useRef<HTMLDivElement>(null);
  const toastTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const activeProduct = products.find((p) => p.id === activeProductId) ?? products[0];
  const currentVariant = activeProduct.colorVariants[selectedColor] ?? activeProduct.colorVariants[0];
  const recommendedProducts = getRecommendedProducts(activeProductId);

  /* ── Navigation history for breadcrumb ── */
  const [productHistory, setProductHistory] = useState<string[]>([products[0].id]);

  /* ── Product Switch Handler ── */
  const switchToProduct = useCallback(
    (productId: string) => {
      if (productId === activeProductId) return;

      const currentIndex = products.findIndex((p) => p.id === activeProductId);
      const nextIndex = products.findIndex((p) => p.id === productId);
      setTransitionDirection(nextIndex > currentIndex ? 1 : -1);

      const targetProduct = products.find((p) => p.id === productId);
      if (!targetProduct) return;

      // Reset all selection state
      setActiveProductId(productId);
      setSelectedColor(0);
      setSelectedSize(targetProduct.defaultSize);
      setQuantity(1);
      setWishlisted(false);
      setCartCount(0);
      setMousePos({ x: 0, y: 0 });

      // Update history
      setProductHistory((prev) => {
        const newHistory = prev.filter((id) => id !== productId);
        return [...newHistory, productId];
      });

      // Scroll to top of the prototype
      if (scrollContainerRef.current) {
        scrollContainerRef.current.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    [activeProductId]
  );

  const goBack = useCallback(() => {
    if (productHistory.length <= 1) return;
    const newHistory = [...productHistory];
    newHistory.pop();
    const previousId = newHistory[newHistory.length - 1];
    setProductHistory(newHistory);

    const targetProduct = products.find((p) => p.id === previousId);
    if (!targetProduct) return;

    setTransitionDirection(-1);
    setActiveProductId(previousId);
    setSelectedColor(0);
    setSelectedSize(targetProduct.defaultSize);
    setQuantity(1);
    setWishlisted(false);
    setCartCount(0);
    setMousePos({ x: 0, y: 0 });
  }, [productHistory]);

  /* ── Handlers ── */
  const handleAddToBag = useCallback(() => {
    setCartCount((c) => c + quantity);
    setShowToast(true);
    if (toastTimeoutRef.current) clearTimeout(toastTimeoutRef.current);
    toastTimeoutRef.current = setTimeout(() => setShowToast(false), 2400);
  }, [quantity]);

  const handleWishlistToggle = useCallback(() => {
    setWishlisted((prev) => !prev);
    if (!wishlisted) {
      setBurstActive(true);
      setTimeout(() => setBurstActive(false), 600);
    }
  }, [wishlisted]);

  const handleHeroMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (!heroRef.current || isMobile) return;
      const rect = heroRef.current.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width - 0.5) * 12;
      const y = ((e.clientY - rect.top) / rect.height - 0.5) * 12;
      setMousePos({ x, y });
    },
    [isMobile]
  );

  const handleHeroMouseLeave = useCallback(() => {
    setMousePos({ x: 0, y: 0 });
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimeoutRef.current) clearTimeout(toastTimeoutRef.current);
    };
  }, []);

  /* ── Transition Variants ── */
  const productSlideVariants = {
    enter: (direction: number) => ({
      opacity: 0,
      x: direction > 0 ? 60 : -60,
    }),
    center: {
      opacity: 1,
      x: 0,
    },
    exit: (direction: number) => ({
      opacity: 0,
      x: direction > 0 ? -60 : 60,
    }),
  };

  /* ── Render ── */
  return (
    <div
      ref={scrollContainerRef}
      className="relative min-h-[600px] bg-white font-sans text-neutral-900 selection:bg-neutral-900 selection:text-white overflow-y-auto"
    >
      {/* ═══ Toast Notification ═══ */}
      <AnimatePresence>
        {showToast && (
          <motion.div
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ type: 'spring', stiffness: 400, damping: 30 }}
            className="absolute left-1/2 top-16 z-50 -translate-x-1/2"
          >
            <div className="flex items-center gap-2.5 rounded-none border border-neutral-200 bg-white px-5 py-3 shadow-lg">
              <Check className="h-4 w-4 text-emerald-600" strokeWidth={2.5} />
              <span className="text-xs font-medium tracking-wide uppercase text-neutral-800">
                {t('장바구니에 추가됨', 'Added to bag')}
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ═══ Cart Panel ═══ */}
      <AnimatePresence>
        {cartOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="absolute inset-0 z-40 bg-black/30"
              onClick={() => setCartOpen(false)}
            />
            <motion.div
              initial={isMobile ? { y: '100%' } : { x: '100%' }}
              animate={isMobile ? { y: 0 } : { x: 0 }}
              exit={isMobile ? { y: '100%' } : { x: '100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 35 }}
              className={cn(
                'absolute z-50 bg-white',
                isMobile
                  ? 'inset-x-0 bottom-0 top-16 border-t border-neutral-200'
                  : 'right-0 top-0 bottom-0 w-[340px] border-l border-neutral-200'
              )}
            >
              <div className="flex h-full flex-col">
                <div className="flex items-center justify-between border-b border-neutral-100 px-6 py-5">
                  <h2 className="text-xs font-medium tracking-[0.2em] uppercase">
                    {t('쇼핑백', 'Shopping Bag')} ({cartCount})
                  </h2>
                  <button
                    onClick={() => setCartOpen(false)}
                    className="text-neutral-400 transition-colors hover:text-neutral-900"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <div className="flex-1 overflow-auto px-6 py-6">
                  {cartCount > 0 ? (
                    <div className="flex gap-4">
                      <div
                        className="h-20 w-16 flex-shrink-0 rounded-sm"
                        style={{
                          background: `linear-gradient(135deg, ${currentVariant.bgFrom}, ${currentVariant.bgTo})`,
                        }}
                      />
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-medium tracking-wide uppercase text-neutral-900">
                          {t(activeProduct.name.ko, activeProduct.name.en)}
                        </p>
                        <p className="mt-0.5 text-xs text-neutral-400">
                          {t(currentVariant.name.ko, currentVariant.name.en)} / {selectedSize || activeProduct.defaultSize}
                        </p>
                        <p className="mt-2 text-xs font-medium text-neutral-700">
                          {formatPrice(activeProduct.priceUSD, currency)}
                        </p>
                        <p className="mt-0.5 text-xs text-neutral-400">
                          {t('수량', 'Qty')}: {cartCount}
                        </p>
                      </div>
                    </div>
                  ) : (
                    <p className="py-12 text-center text-xs text-neutral-400">
                      {t('쇼핑백이 비어있습니다', 'Your bag is empty')}
                    </p>
                  )}
                </div>

                {cartCount > 0 && (
                  <div className="border-t border-neutral-100 px-6 py-5">
                    <div className="mb-4 flex items-center justify-between">
                      <span className="text-xs tracking-wide uppercase text-neutral-500">
                        {t('합계', 'Total')}
                      </span>
                      <span className="text-sm font-medium">
                        {formatPrice(activeProduct.priceUSD * cartCount, currency)}
                      </span>
                    </div>
                    <button className="w-full bg-neutral-900 py-3.5 text-xs font-medium tracking-[0.15em] uppercase text-white transition-colors hover:bg-neutral-800">
                      {t('결제하기', 'Checkout')}
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* ═══ Header ═══ */}
      <header
        className={cn(
          'flex items-center justify-between border-b border-neutral-100',
          isMobile ? 'px-4 py-3.5' : 'px-8 py-4'
        )}
      >
        <span
          className={cn(
            'font-light tracking-[0.3em] uppercase text-neutral-900',
            isMobile ? 'text-xs' : 'text-sm'
          )}
        >
          Maison Noir
        </span>

        <div className="flex items-center gap-5">
          {/* Currency Toggle */}
          <div className="flex items-center overflow-hidden border border-neutral-200">
            {(['USD', 'KRW'] as Currency[]).map((c) => (
              <button
                key={c}
                onClick={() => setCurrency(c)}
                className={cn(
                  'px-2.5 py-1 text-[10px] font-medium tracking-wider uppercase transition-all duration-300',
                  currency === c
                    ? 'bg-neutral-900 text-white'
                    : 'bg-white text-neutral-400 hover:text-neutral-600'
                )}
              >
                {c}
              </button>
            ))}
          </div>

          {/* Cart */}
          <button
            onClick={() => setCartOpen(true)}
            className="relative text-neutral-700 transition-colors hover:text-neutral-900"
          >
            <ShoppingBag className="h-[18px] w-[18px]" strokeWidth={1.5} />
            <AnimatePresence mode="wait">
              {cartCount > 0 && (
                <motion.span
                  key={cartCount}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  transition={{ type: 'spring', stiffness: 500, damping: 20 }}
                  className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center bg-neutral-900 text-[9px] font-medium text-white"
                >
                  {cartCount}
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>
      </header>

      {/* ═══ Breadcrumb / Product Navigation ═══ */}
      <nav
        className={cn(
          'flex items-center border-b border-neutral-50 bg-neutral-50/50',
          isMobile ? 'px-4 py-2.5 gap-1.5' : 'px-8 py-3 gap-2'
        )}
      >
        {/* Back button */}
        {productHistory.length > 1 && (
          <button
            onClick={goBack}
            className="flex items-center gap-1 text-[10px] font-medium tracking-wide uppercase text-neutral-400 transition-colors hover:text-neutral-700 mr-1"
          >
            <ChevronLeft className="h-3 w-3" strokeWidth={2} />
            {t('이전', 'Back')}
          </button>
        )}

        {/* Product navigation pills */}
        <div className={cn('flex items-center gap-1 flex-1', isMobile ? 'overflow-x-auto scrollbar-hide' : '')}>
          {products.map((product, i) => (
            <button
              key={product.id}
              onClick={() => switchToProduct(product.id)}
              className={cn(
                'flex-shrink-0 px-3 py-1.5 text-[10px] font-medium tracking-wide uppercase transition-all duration-300 border',
                activeProductId === product.id
                  ? 'border-neutral-900 bg-neutral-900 text-white'
                  : 'border-neutral-200 bg-white text-neutral-400 hover:border-neutral-400 hover:text-neutral-600'
              )}
            >
              {isMobile ? (
                <span>{t(product.name.ko.split(' ').slice(-1)[0], product.name.en.split(' ').slice(-1)[0])}</span>
              ) : (
                <span>{t(product.name.ko, product.name.en)}</span>
              )}
              {i < products.length - 1 && <span className="sr-only">,</span>}
            </button>
          ))}
        </div>
      </nav>

      {/* ═══ Product Layout ═══ */}
      <AnimatePresence mode="wait" custom={transitionDirection}>
        <motion.div
          key={activeProductId}
          custom={transitionDirection}
          variants={productSlideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
        >
          <div
            className={cn(
              isMobile ? 'flex flex-col' : 'grid grid-cols-2',
              'min-h-0'
            )}
          >
            {/* ── Product Hero ── */}
            <motion.div
              ref={heroRef}
              onMouseMove={handleHeroMouseMove}
              onMouseLeave={handleHeroMouseLeave}
              animate={{
                background: `linear-gradient(145deg, ${currentVariant.bgFrom}, ${currentVariant.bgTo})`,
              }}
              transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
              className={cn(
                'relative flex items-center justify-center overflow-hidden',
                isMobile ? 'aspect-[4/5]' : 'aspect-auto min-h-[520px]'
              )}
            >
              {/* Subtle grid overlay */}
              <div
                className="pointer-events-none absolute inset-0 opacity-[0.03]"
                style={{
                  backgroundImage:
                    'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
                  backgroundSize: '48px 48px',
                }}
              />

              {/* Corner accent lines */}
              <div className="pointer-events-none absolute left-6 top-6 h-12 w-12 border-l border-t border-white/10" />
              <div className="pointer-events-none absolute bottom-6 right-6 h-12 w-12 border-b border-r border-white/10" />

              {/* Product silhouette with parallax */}
              <motion.div
                animate={{
                  x: mousePos.x,
                  y: mousePos.y,
                }}
                transition={{ type: 'spring', stiffness: 150, damping: 25 }}
                className={cn(
                  'relative',
                  isMobile ? 'h-64 w-56' : 'h-80 w-72'
                )}
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`${activeProductId}-${selectedColor}`}
                    initial={{ opacity: 0, scale: 0.92 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.05 }}
                    transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
                    className="h-full w-full"
                  >
                    <ProductSilhouette product={activeProduct} color={currentVariant} />
                  </motion.div>
                </AnimatePresence>
              </motion.div>

              {/* Collection tag */}
              <div className="absolute bottom-6 left-6">
                <span className="text-[10px] font-light tracking-[0.3em] uppercase text-white/40">
                  {t(activeProduct.collection.ko, activeProduct.collection.en)}
                </span>
              </div>
            </motion.div>

            {/* ── Product Details ── */}
            <div
              className={cn(
                'flex flex-col',
                isMobile ? 'px-5 py-6' : 'overflow-y-auto px-10 py-10'
              )}
            >
              {/* Collection & Title */}
              <div className="mb-8">
                <p className="mb-2 text-[10px] font-medium tracking-[0.25em] uppercase text-neutral-400">
                  {t(activeProduct.category.ko, activeProduct.category.en)}
                </p>
                <h1
                  className={cn(
                    'font-light leading-tight text-neutral-900',
                    isMobile ? 'text-2xl' : 'text-3xl'
                  )}
                >
                  {t(activeProduct.name.ko, activeProduct.name.en)}
                </h1>
                <AnimatePresence mode="wait">
                  <motion.p
                    key={`${activeProductId}-${currency}`}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.25 }}
                    className={cn(
                      'mt-3 font-medium text-neutral-900',
                      isMobile ? 'text-lg' : 'text-xl'
                    )}
                  >
                    {formatPrice(activeProduct.priceUSD, currency)}
                  </motion.p>
                </AnimatePresence>
                <p className="mt-3 text-xs leading-relaxed text-neutral-500">
                  {t(activeProduct.description.ko, activeProduct.description.en)}
                </p>
              </div>

              {/* Separator */}
              <div className="mb-7 h-px bg-neutral-100" />

              {/* Color Swatches */}
              <div className="mb-7">
                <div className="mb-3 flex items-baseline justify-between">
                  <span className="text-[11px] font-medium tracking-wide uppercase text-neutral-500">
                    {t('컬러', 'Color')}
                  </span>
                  <span className="text-[11px] text-neutral-400">
                    {t(currentVariant.name.ko, currentVariant.name.en)}
                  </span>
                </div>
                <div className="flex gap-3">
                  {activeProduct.colorVariants.map((variant, i) => (
                    <button
                      key={variant.name.en}
                      onClick={() => setSelectedColor(i)}
                      className={cn(
                        'relative h-8 w-8 rounded-full transition-all duration-300',
                        selectedColor === i
                          ? 'ring-[1.5px] ring-neutral-900 ring-offset-[3px]'
                          : 'ring-1 ring-neutral-200 hover:ring-neutral-400'
                      )}
                      style={{ backgroundColor: variant.value }}
                      aria-label={t(`${variant.name.ko} 선택`, `Select ${variant.name.en}`)}
                    />
                  ))}
                </div>
              </div>

              {/* Size Selector */}
              <div className="mb-7">
                <div className="mb-3 flex items-baseline justify-between">
                  <span className="text-[11px] font-medium tracking-wide uppercase text-neutral-500">
                    {t('사이즈', 'Size')}
                  </span>
                  {activeProduct.sizes.length > 1 && (
                    <button className="text-[11px] text-neutral-400 underline underline-offset-2 transition-colors hover:text-neutral-600">
                      {t('사이즈 가이드', 'Size Guide')}
                    </button>
                  )}
                </div>
                <div className="flex gap-2 flex-wrap">
                  {activeProduct.sizes.map((size) => {
                    const isSoldOut = activeProduct.soldOutSizes.has(size);
                    const isSelected = selectedSize === size;
                    return (
                      <button
                        key={size}
                        disabled={isSoldOut}
                        onClick={() => setSelectedSize(size)}
                        className={cn(
                          'relative flex items-center justify-center border text-xs font-medium transition-all duration-200',
                          size === 'ONE SIZE' ? 'h-11 px-5' : 'h-11 w-11',
                          isSoldOut
                            ? 'cursor-not-allowed border-neutral-100 text-neutral-300 line-through'
                            : isSelected
                              ? 'border-neutral-900 bg-neutral-900 text-white'
                              : 'border-neutral-200 text-neutral-600 hover:border-neutral-400'
                        )}
                      >
                        {size}
                        {isSoldOut && (
                          <span className="absolute inset-0 flex items-center justify-center">
                            <span className="absolute h-px w-[70%] rotate-[-20deg] bg-neutral-300" />
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Quantity Stepper */}
              <div className="mb-8">
                <span className="mb-3 block text-[11px] font-medium tracking-wide uppercase text-neutral-500">
                  {t('수량', 'Quantity')}
                </span>
                <div className="inline-flex items-center border border-neutral-200">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    disabled={quantity <= 1}
                    className={cn(
                      'flex h-10 w-10 items-center justify-center transition-colors',
                      quantity <= 1
                        ? 'text-neutral-200'
                        : 'text-neutral-500 hover:text-neutral-900'
                    )}
                  >
                    <Minus className="h-3.5 w-3.5" strokeWidth={1.5} />
                  </button>
                  <span className="flex h-10 w-12 items-center justify-center border-x border-neutral-200 text-xs font-medium tabular-nums">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(Math.min(10, quantity + 1))}
                    disabled={quantity >= 10}
                    className={cn(
                      'flex h-10 w-10 items-center justify-center transition-colors',
                      quantity >= 10
                        ? 'text-neutral-200'
                        : 'text-neutral-500 hover:text-neutral-900'
                    )}
                  >
                    <Plus className="h-3.5 w-3.5" strokeWidth={1.5} />
                  </button>
                </div>
              </div>

              {/* Action Buttons */}
              <div className={cn('flex gap-3', isMobile && 'hidden')}>
                {/* Add to Bag */}
                <motion.button
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleAddToBag}
                  className="flex-1 bg-neutral-900 py-4 text-xs font-medium tracking-[0.15em] uppercase text-white transition-colors hover:bg-neutral-800"
                >
                  {t('장바구니 담기', 'Add to Bag')}
                </motion.button>

                {/* Wishlist */}
                <motion.button
                  whileTap={{ scale: 0.88 }}
                  onClick={handleWishlistToggle}
                  className="relative flex h-[52px] w-[52px] items-center justify-center border border-neutral-200 transition-colors hover:border-neutral-400"
                >
                  <BurstParticles active={burstActive} />
                  <motion.div
                    animate={wishlisted ? { scale: [1, 1.25, 1] } : { scale: 1 }}
                    transition={{ duration: 0.4, ease: 'easeInOut' }}
                  >
                    <Heart
                      className={cn(
                        'h-[18px] w-[18px] transition-colors duration-300',
                        wishlisted ? 'text-rose-500' : 'text-neutral-400'
                      )}
                      fill={wishlisted ? 'currentColor' : 'none'}
                      strokeWidth={1.5}
                    />
                  </motion.div>
                </motion.button>
              </div>

              {/* Mobile Wishlist (shown inline on mobile) */}
              {isMobile && (
                <div className="mb-6 flex justify-center">
                  <motion.button
                    whileTap={{ scale: 0.88 }}
                    onClick={handleWishlistToggle}
                    className="relative flex items-center gap-2 text-xs text-neutral-500"
                  >
                    <BurstParticles active={burstActive} />
                    <motion.div
                      animate={wishlisted ? { scale: [1, 1.3, 1] } : { scale: 1 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                    >
                      <Heart
                        className={cn(
                          'h-4 w-4 transition-colors duration-300',
                          wishlisted ? 'text-rose-500' : 'text-neutral-400'
                        )}
                        fill={wishlisted ? 'currentColor' : 'none'}
                        strokeWidth={1.5}
                      />
                    </motion.div>
                    <span className="tracking-wide uppercase">
                      {wishlisted
                        ? t('저장됨', 'Saved')
                        : t('위시리스트 담기', 'Add to Wishlist')}
                    </span>
                  </motion.button>
                </div>
              )}

              {/* Details accordion-like info */}
              <div className="mt-4 space-y-0 border-t border-neutral-100">
                {[
                  {
                    label: t('소재 및 관리', 'Composition & Care'),
                    detail: t(activeProduct.composition.ko, activeProduct.composition.en),
                  },
                  {
                    label: t('배송 및 반품', 'Shipping & Returns'),
                    detail: null,
                  },
                  {
                    label: t('도움이 필요하신가요?', 'Need Assistance?'),
                    detail: null,
                  },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="flex cursor-pointer items-center justify-between border-b border-neutral-100 py-4 text-[11px] font-medium tracking-wide uppercase text-neutral-500 transition-colors hover:text-neutral-900"
                  >
                    <div className="flex flex-col gap-1">
                      <span>{item.label}</span>
                      {item.detail && (
                        <span className="text-[10px] font-normal normal-case tracking-normal text-neutral-400">
                          {item.detail}
                        </span>
                      )}
                    </div>
                    <ChevronRight className="h-3.5 w-3.5 flex-shrink-0" strokeWidth={1.5} />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ═══ Recommendations ═══ */}
          <section
            className={cn(
              'border-t border-neutral-100',
              isMobile ? 'px-5 pb-28 pt-8' : 'px-10 py-12'
            )}
          >
            <div className="mb-6 flex items-baseline justify-between">
              <h3 className="text-[11px] font-medium tracking-[0.2em] uppercase text-neutral-900">
                {t('추천 상품', 'You May Also Like')}
              </h3>
              <button className="text-[11px] text-neutral-400 transition-colors hover:text-neutral-900">
                {t('전체 보기', 'View All')}
              </button>
            </div>

            <div
              className={cn(
                isMobile
                  ? '-mx-5 flex gap-4 overflow-x-auto px-5 pb-2 scrollbar-hide'
                  : `grid gap-5`,
                !isMobile && recommendedProducts.length === 3 && 'grid-cols-3',
                !isMobile && recommendedProducts.length === 2 && 'grid-cols-2',
                !isMobile && recommendedProducts.length >= 4 && 'grid-cols-4'
              )}
            >
              {recommendedProducts.map((item, i) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: i * 0.1,
                    ease: [0.4, 0, 0.2, 1],
                  }}
                  onMouseEnter={() => setHoveredRec(i)}
                  onMouseLeave={() => setHoveredRec(null)}
                  onClick={() => switchToProduct(item.id)}
                  className={cn(
                    'group cursor-pointer',
                    isMobile && 'w-[160px] flex-shrink-0'
                  )}
                >
                  <motion.div
                    whileHover={{ scale: 1.03 }}
                    transition={{ duration: 0.3 }}
                    className="relative mb-3 flex aspect-[3/4] items-center justify-center overflow-hidden"
                    style={{
                      background: `linear-gradient(145deg, ${item.thumbnailGradientFrom}, ${item.thumbnailGradientTo})`,
                    }}
                  >
                    <ThumbnailShape
                      shape={item.thumbnailShape}
                      from={item.thumbnailGradientFrom}
                      to={item.thumbnailGradientTo}
                    />

                    {/* Quick view overlay */}
                    <AnimatePresence>
                      {hoveredRec === i && !isMobile && (
                        <motion.div
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 8 }}
                          transition={{ duration: 0.2 }}
                          className="absolute inset-x-3 bottom-3"
                        >
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              switchToProduct(item.id);
                            }}
                            className="w-full bg-white/95 py-2.5 text-[10px] font-medium tracking-[0.15em] uppercase text-neutral-900 shadow-sm backdrop-blur-sm transition-colors hover:bg-white"
                          >
                            {t('자세히 보기', 'View Details')}
                          </button>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>

                  <p className="text-[10px] tracking-wider uppercase text-neutral-400">
                    {t(item.collection.ko, item.collection.en)}
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-neutral-900">
                    {t(item.name.ko, item.name.en)}
                  </p>
                  <AnimatePresence mode="wait">
                    <motion.p
                      key={currency}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="mt-0.5 text-xs text-neutral-500"
                    >
                      {formatPrice(item.priceUSD, currency)}
                    </motion.p>
                  </AnimatePresence>
                </motion.div>
              ))}
            </div>
          </section>
        </motion.div>
      </AnimatePresence>

      {/* ═══ Mobile Sticky Footer ═══ */}
      {isMobile && (
        <div className="sticky bottom-0 z-30 border-t border-neutral-200 bg-white/95 px-5 py-3.5 backdrop-blur-md">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-[10px] tracking-wider uppercase text-neutral-400">
              {t('합계', 'Total')}
            </span>
            <AnimatePresence mode="wait">
              <motion.span
                key={`${activeProductId}-${currency}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-sm font-medium text-neutral-900"
              >
                {formatPrice(activeProduct.priceUSD * quantity, currency)}
              </motion.span>
            </AnimatePresence>
          </div>
          <motion.button
            whileTap={{ scale: 0.98 }}
            onClick={handleAddToBag}
            className="w-full bg-neutral-900 py-3.5 text-xs font-medium tracking-[0.15em] uppercase text-white active:bg-neutral-800"
          >
            {t('장바구니 담기', 'Add to Bag')}
          </motion.button>
        </div>
      )}
    </div>
  );
}
