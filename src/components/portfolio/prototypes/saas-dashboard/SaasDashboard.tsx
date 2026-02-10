'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence, useMotionValue, useTransform, animate } from 'framer-motion';
import {
  BarChart3, Users, DollarSign, TrendingUp, ArrowUpRight, ArrowDownRight,
  LayoutDashboard, PieChart, Settings, Bell, Search, ChevronDown, ChevronUp,
  Zap, Megaphone, Globe, Menu, X, ChevronsLeft,
  Download, FileText, Clock, CalendarClock, CheckCircle2, Loader2,
  Monitor, Smartphone, Tablet, Eye, MousePointerClick,
  Play, Copy, Shield, Trash2, UserPlus, UserMinus, ArrowUp,
  Star,
} from 'lucide-react';
import { useLocale } from 'next-intl';
import { cn } from '@/lib/utils';
import type { PrototypeComponentProps } from '../types';

// ---------------------------------------------------------------------------
// DATA
// ---------------------------------------------------------------------------

type TFn = (ko: string, en: string) => string;

type DateRange = '7d' | '30d' | '90d';

interface MetricDef {
  label: string;
  rawValue: number;
  prefix: string;
  suffix: string;
  decimals: number;
  change: number;
  icon: typeof DollarSign;
  color: string;
  glowColor: string;
  sparkline: number[];
}

function getMetricsData(t: TFn): Record<DateRange, MetricDef[]> {
  return {
    '7d': [
      { label: t('총 매출', 'Total Revenue'), rawValue: 32400000, prefix: '', suffix: '', decimals: 0, change: 8.3, icon: DollarSign, color: 'text-violet-500 bg-violet-500/10', glowColor: 'via-violet-500/20', sparkline: [18, 24, 20, 28, 32, 29, 34] },
      { label: t('활성 사용자', 'Active Users'), rawValue: 2841, prefix: '', suffix: '', decimals: 0, change: 5.7, icon: Users, color: 'text-blue-500 bg-blue-500/10', glowColor: 'via-blue-500/20', sparkline: [20, 22, 19, 25, 28, 26, 30] },
      { label: t('전환율', 'Conversion Rate'), rawValue: 3.24, prefix: '', suffix: '%', decimals: 2, change: 0.4, icon: TrendingUp, color: 'text-emerald-500 bg-emerald-500/10', glowColor: 'via-emerald-500/20', sparkline: [2.8, 3.0, 2.9, 3.1, 3.3, 3.2, 3.4] },
      { label: t('이탈률', 'Bounce Rate'), rawValue: 24.1, prefix: '', suffix: '%', decimals: 1, change: -2.1, icon: BarChart3, color: 'text-amber-500 bg-amber-500/10', glowColor: 'via-amber-500/20', sparkline: [28, 27, 26, 25, 24, 25, 24] },
    ],
    '30d': [
      { label: t('총 매출', 'Total Revenue'), rawValue: 128400000, prefix: '', suffix: '', decimals: 0, change: 12.5, icon: DollarSign, color: 'text-violet-500 bg-violet-500/10', glowColor: 'via-violet-500/20', sparkline: [60, 72, 65, 80, 85, 78, 92] },
      { label: t('활성 사용자', 'Active Users'), rawValue: 8249, prefix: '', suffix: '', decimals: 0, change: 8.2, icon: Users, color: 'text-blue-500 bg-blue-500/10', glowColor: 'via-blue-500/20', sparkline: [55, 62, 58, 70, 75, 72, 82] },
      { label: t('전환율', 'Conversion Rate'), rawValue: 3.52, prefix: '', suffix: '%', decimals: 2, change: 0.8, icon: TrendingUp, color: 'text-emerald-500 bg-emerald-500/10', glowColor: 'via-emerald-500/20', sparkline: [3.0, 3.1, 3.2, 3.3, 3.4, 3.3, 3.5] },
      { label: t('이탈률', 'Bounce Rate'), rawValue: 22.8, prefix: '', suffix: '%', decimals: 1, change: -3.2, icon: BarChart3, color: 'text-amber-500 bg-amber-500/10', glowColor: 'via-amber-500/20', sparkline: [28, 26, 25, 24, 23, 24, 23] },
    ],
    '90d': [
      { label: t('총 매출', 'Total Revenue'), rawValue: 384200000, prefix: '', suffix: '', decimals: 0, change: 18.9, icon: DollarSign, color: 'text-violet-500 bg-violet-500/10', glowColor: 'via-violet-500/20', sparkline: [40, 55, 60, 72, 80, 85, 95] },
      { label: t('활성 사용자', 'Active Users'), rawValue: 14820, prefix: '', suffix: '', decimals: 0, change: 14.6, icon: Users, color: 'text-blue-500 bg-blue-500/10', glowColor: 'via-blue-500/20', sparkline: [45, 55, 62, 70, 78, 82, 90] },
      { label: t('전환율', 'Conversion Rate'), rawValue: 3.78, prefix: '', suffix: '%', decimals: 2, change: 1.2, icon: TrendingUp, color: 'text-emerald-500 bg-emerald-500/10', glowColor: 'via-emerald-500/20', sparkline: [2.8, 3.0, 3.2, 3.4, 3.5, 3.6, 3.8] },
      { label: t('이탈률', 'Bounce Rate'), rawValue: 20.4, prefix: '', suffix: '%', decimals: 1, change: -5.1, icon: BarChart3, color: 'text-amber-500 bg-amber-500/10', glowColor: 'via-amber-500/20', sparkline: [30, 28, 26, 24, 22, 21, 20] },
    ],
  };
}

function getRevenueDataSets(t: TFn): Record<DateRange, { label: string; value: number }[]> {
  return {
    '7d': [
      { label: t('월', 'Mon'), value: 4200 }, { label: t('화', 'Tue'), value: 3800 }, { label: t('수', 'Wed'), value: 5100 },
      { label: t('목', 'Thu'), value: 4600 }, { label: t('금', 'Fri'), value: 5800 }, { label: t('토', 'Sat'), value: 4900 },
      { label: t('일', 'Sun'), value: 3900 },
    ],
    '30d': [
      { label: t('1주', 'W1'), value: 28000 }, { label: t('2주', 'W2'), value: 32000 }, { label: t('3주', 'W3'), value: 29000 },
      { label: t('4주', 'W4'), value: 35000 }, { label: t('5주', 'W5'), value: 31000 }, { label: t('6주', 'W6'), value: 38000 },
      { label: t('7주', 'W7'), value: 42000 }, { label: t('8주', 'W8'), value: 39000 }, { label: t('9주', 'W9'), value: 45000 },
      { label: t('10주', 'W10'), value: 41000 }, { label: t('11주', 'W11'), value: 48000 }, { label: t('12주', 'W12'), value: 52000 },
    ],
    '90d': [
      { label: t('1월', 'Jan'), value: 82000 }, { label: t('2월', 'Feb'), value: 78000 }, { label: t('3월', 'Mar'), value: 91000 },
      { label: t('4월', 'Apr'), value: 86000 }, { label: t('5월', 'May'), value: 95000 }, { label: t('6월', 'Jun'), value: 102000 },
      { label: t('7월', 'Jul'), value: 98000 }, { label: t('8월', 'Aug'), value: 110000 }, { label: t('9월', 'Sep'), value: 105000 },
      { label: t('10월', 'Oct'), value: 118000 }, { label: t('11월', 'Nov'), value: 115000 }, { label: t('12월', 'Dec'), value: 128000 },
    ],
  };
}

function getDonutSegments(t: TFn) {
  return [
    { label: t('검색 광고', 'Search Ads'), value: 38, color: '#8b5cf6' },
    { label: t('소셜 미디어', 'Social Media'), value: 28, color: '#3b82f6' },
    { label: t('디스플레이', 'Display'), value: 20, color: '#06b6d4' },
    { label: t('이메일', 'Email'), value: 14, color: '#10b981' },
  ];
}

interface CampaignRow {
  campaign: string;
  channel: string;
  spend: number;
  revenue: number;
  roas: number;
  status: 'active' | 'paused' | 'ended';
  ctr: number;
}

function getCampaignData(t: TFn): CampaignRow[] {
  return [
    { campaign: t('여름 시즌 프로모션', 'Summer Season Promo'), channel: 'Meta Ads', spend: 4200000, revenue: 18800000, roas: 4.48, status: 'active', ctr: 3.2 },
    { campaign: t('브랜드 인지도 캠페인', 'Brand Awareness Campaign'), channel: 'Google Ads', spend: 2800000, revenue: 8400000, roas: 3.0, status: 'active', ctr: 2.8 },
    { campaign: t('Q2 리타겟팅', 'Q2 Retargeting'), channel: 'Meta Ads', spend: 1500000, revenue: 6900000, roas: 4.6, status: 'active', ctr: 4.1 },
    { campaign: t('이메일 육성 캠페인', 'Email Nurture Campaign'), channel: 'Klaviyo', spend: 300000, revenue: 4100000, roas: 13.67, status: 'paused', ctr: 5.8 },
    { campaign: t('틱톡 런칭 캠페인', 'TikTok Launch Campaign'), channel: 'TikTok Ads', spend: 1800000, revenue: 3200000, roas: 1.78, status: 'ended', ctr: 1.9 },
    { campaign: t('가을 신제품 출시', 'Fall New Product Launch'), channel: 'Google Ads', spend: 3100000, revenue: 12400000, roas: 4.0, status: 'active', ctr: 3.5 },
  ];
}

type SortKey = 'campaign' | 'channel' | 'spend' | 'revenue' | 'roas' | 'ctr';

function getSidebarNavItems(t: TFn) {
  return [
    { icon: LayoutDashboard, label: t('대시보드', 'Dashboard'), id: 'dashboard' },
    { icon: BarChart3, label: t('분석', 'Analytics'), id: 'analytics' },
    { icon: PieChart, label: t('리포트', 'Reports'), id: 'reports' },
    { icon: Megaphone, label: t('캠페인', 'Campaigns'), id: 'campaigns' },
    { icon: Users, label: t('고객', 'Customers'), id: 'customers' },
    { icon: Globe, label: t('채널', 'Channels'), id: 'channels' },
    { icon: Settings, label: t('설정', 'Settings'), id: 'settings' },
  ];
}

// ---------------------------------------------------------------------------
// DATA — ANALYTICS
// ---------------------------------------------------------------------------

function getTrafficData() {
  return [
    { label: '01/13', value: 3420 }, { label: '01/14', value: 3810 }, { label: '01/15', value: 4100 },
    { label: '01/16', value: 3650 }, { label: '01/17', value: 4520 }, { label: '01/18', value: 4890 },
    { label: '01/19', value: 3200 }, { label: '01/20', value: 4700 }, { label: '01/21', value: 5100 },
    { label: '01/22', value: 4850 }, { label: '01/23', value: 5340 }, { label: '01/24', value: 5600 },
    { label: '01/25', value: 4200 }, { label: '01/26', value: 5900 },
  ];
}

function getTrafficSourcesData(t: TFn) {
  return [
    { source: t('직접 방문', 'Direct'), sessions: 12480, bounceRate: 32.1, avgDuration: '3:24' },
    { source: t('자연 검색', 'Organic Search'), sessions: 18940, bounceRate: 28.5, avgDuration: '4:12' },
    { source: t('소셜 미디어', 'Social Media'), sessions: 8620, bounceRate: 45.2, avgDuration: '2:08' },
    { source: t('추천', 'Referral'), sessions: 4350, bounceRate: 35.8, avgDuration: '3:45' },
    { source: t('이메일', 'Email'), sessions: 6210, bounceRate: 22.4, avgDuration: '5:01' },
    { source: t('유료 광고', 'Paid Ads'), sessions: 9870, bounceRate: 38.9, avgDuration: '2:52' },
  ];
}

function getDeviceData() {
  return [
    { device: 'Desktop', pct: 62, icon: Monitor, color: '#8b5cf6' },
    { device: 'Mobile', pct: 31, icon: Smartphone, color: '#3b82f6' },
    { device: 'Tablet', pct: 7, icon: Tablet, color: '#06b6d4' },
  ];
}

function getTopPagesData(t: TFn) {
  return [
    { path: '/', pageviews: 24300, unique: 18200, avgTime: '2:34' },
    { path: t('/제품', '/products'), pageviews: 15800, unique: 12400, avgTime: '3:48' },
    { path: t('/가격', '/pricing'), pageviews: 11200, unique: 9800, avgTime: '4:12' },
    { path: '/blog', pageviews: 8400, unique: 6900, avgTime: '5:21' },
    { path: t('/문의', '/contact'), pageviews: 5600, unique: 4800, avgTime: '1:45' },
  ];
}

// ---------------------------------------------------------------------------
// DATA — REPORTS
// ---------------------------------------------------------------------------

function getReportsData(t: TFn) {
  return [
    { name: t('월간 매출 보고서', 'Monthly Revenue Report'), date: '2025-01-26', status: 'done' as const, type: 'revenue' },
    { name: t('주간 캠페인 성과', 'Weekly Campaign Performance'), date: '2025-01-25', status: 'done' as const, type: 'campaign' },
    { name: t('고객 이탈 분석', 'Customer Churn Analysis'), date: '2025-01-24', status: 'done' as const, type: 'customer' },
    { name: t('채널별 ROI 리포트', 'Channel ROI Report'), date: '2025-01-27', status: 'generating' as const, type: 'channel' },
    { name: t('분기별 성장 보고서', 'Quarterly Growth Report'), date: '2025-02-01', status: 'scheduled' as const, type: 'growth' },
    { name: t('광고 소재 A/B 테스트 결과', 'Ad Creative A/B Test Results'), date: '2025-01-23', status: 'done' as const, type: 'campaign' },
  ];
}

function getScheduledReportsData(t: TFn) {
  return [
    { name: t('주간 요약 리포트', 'Weekly Summary Report'), date: '2025-02-03', frequency: t('매주 월요일', 'Every Monday') },
    { name: t('월간 매출 보고서', 'Monthly Revenue Report'), date: '2025-02-01', frequency: t('매월 1일', '1st of every month') },
    { name: t('분기별 KPI 리포트', 'Quarterly KPI Report'), date: '2025-04-01', frequency: t('매 분기', 'Every quarter') },
  ];
}

// ---------------------------------------------------------------------------
// DATA — CAMPAIGNS (DETAILED)
// ---------------------------------------------------------------------------

interface DetailedCampaign {
  name: string;
  channel: string;
  channelColor: string;
  status: 'active' | 'paused' | 'draft';
  budgetTotal: number;
  budgetSpent: number;
  impressions: number;
  clicks: number;
  conversions: number;
  sparkline: number[];
}

function getDetailedCampaignsData(t: TFn): DetailedCampaign[] {
  return [
    { name: t('여름 시즌 프로모션', 'Summer Season Promo'), channel: 'Meta Ads', channelColor: '#3b82f6', status: 'active', budgetTotal: 8000000, budgetSpent: 5200000, impressions: 342000, clicks: 12400, conversions: 890, sparkline: [40, 55, 48, 62, 70, 65, 80] },
    { name: t('검색 광고 최적화', 'Search Ads Optimization'), channel: 'Google Ads', channelColor: '#8b5cf6', status: 'active', budgetTotal: 6000000, budgetSpent: 3800000, impressions: 520000, clicks: 18200, conversions: 1240, sparkline: [30, 45, 50, 42, 55, 60, 72] },
    { name: t('인스타그램 릴스 캠페인', 'Instagram Reels Campaign'), channel: 'Meta Ads', channelColor: '#3b82f6', status: 'active', budgetTotal: 4000000, budgetSpent: 2100000, impressions: 180000, clicks: 8900, conversions: 420, sparkline: [20, 28, 35, 40, 38, 45, 50] },
    { name: t('이메일 육성 캠페인', 'Email Nurture Campaign'), channel: 'Klaviyo', channelColor: '#10b981', status: 'paused', budgetTotal: 1500000, budgetSpent: 890000, impressions: 45000, clicks: 6200, conversions: 310, sparkline: [25, 30, 28, 22, 18, 15, 12] },
    { name: t('틱톡 브랜드 챌린지', 'TikTok Brand Challenge'), channel: 'TikTok Ads', channelColor: '#f43f5e', status: 'draft', budgetTotal: 5000000, budgetSpent: 0, impressions: 0, clicks: 0, conversions: 0, sparkline: [0, 0, 0, 0, 0, 0, 0] },
    { name: t('리타겟팅 디스플레이 광고', 'Retargeting Display Ads'), channel: 'Google Ads', channelColor: '#8b5cf6', status: 'active', budgetTotal: 3000000, budgetSpent: 2400000, impressions: 280000, clicks: 9600, conversions: 560, sparkline: [35, 42, 50, 55, 48, 58, 65] },
  ];
}

// ---------------------------------------------------------------------------
// DATA — CUSTOMERS
// ---------------------------------------------------------------------------

interface CustomerRow {
  name: string;
  email: string;
  plan: 'Free' | 'Pro' | 'Enterprise';
  spend: number;
  status: 'active' | 'churned' | 'trial';
  joinDate: string;
  initials: string;
  gradientFrom: string;
  gradientTo: string;
}

function getCustomersData(t: TFn): CustomerRow[] {
  return [
    { name: t('김서연', 'Seoyeon Kim'), email: 'seoyeon@bluewave.kr', plan: 'Pro', spend: 890000, status: 'active', joinDate: '2024-03-15', initials: t('김', 'SK'), gradientFrom: '#8b5cf6', gradientTo: '#3b82f6' },
    { name: t('박준혁', 'Junhyuk Park'), email: 'jun.park@startupone.io', plan: 'Enterprise', spend: 2400000, status: 'active', joinDate: '2023-11-02', initials: t('박', 'JP'), gradientFrom: '#06b6d4', gradientTo: '#3b82f6' },
    { name: t('이하늘', 'Haneul Lee'), email: 'haneul@greentech.co.kr', plan: 'Pro', spend: 890000, status: 'active', joinDate: '2024-06-28', initials: t('이', 'HL'), gradientFrom: '#10b981', gradientTo: '#06b6d4' },
    { name: t('최민지', 'Minji Choi'), email: 'minji.c@designlab.kr', plan: 'Free', spend: 0, status: 'trial', joinDate: '2025-01-10', initials: t('최', 'MC'), gradientFrom: '#f59e0b', gradientTo: '#f43f5e' },
    { name: 'Alex Park', email: 'alex@globalcommerce.com', plan: 'Pro', spend: 890000, status: 'churned', joinDate: '2024-01-22', initials: 'AP', gradientFrom: '#f43f5e', gradientTo: '#8b5cf6' },
    { name: t('정다은', 'Daeun Jeong'), email: 'daeun@mediahub.kr', plan: 'Enterprise', spend: 2400000, status: 'active', joinDate: '2024-04-05', initials: t('정', 'DJ'), gradientFrom: '#8b5cf6', gradientTo: '#f43f5e' },
    { name: t('송태현', 'Taehyun Song'), email: 'th.song@nextstep.kr', plan: 'Pro', spend: 890000, status: 'active', joinDate: '2024-08-19', initials: t('송', 'TS'), gradientFrom: '#3b82f6', gradientTo: '#10b981' },
    { name: t('윤지아', 'Jia Yoon'), email: 'jia@craftshop.co.kr', plan: 'Free', spend: 0, status: 'trial', joinDate: '2025-01-18', initials: t('윤', 'JY'), gradientFrom: '#06b6d4', gradientTo: '#8b5cf6' },
  ];
}

function getCustomerActivityData(t: TFn) {
  return [
    { text: t('김서연님이 Pro 플랜으로 업그레이드했습니다', 'Seoyeon Kim upgraded to Pro plan'), time: t('2시간 전', '2h ago'), type: 'upgrade' as const },
    { text: t('Alex Park님이 구독을 취소했습니다', 'Alex Park cancelled subscription'), time: t('5시간 전', '5h ago'), type: 'churn' as const },
    { text: t('최민지님이 무료 체험을 시작했습니다', 'Minji Choi started free trial'), time: t('8시간 전', '8h ago'), type: 'new' as const },
    { text: t('정다은님이 Enterprise로 업그레이드했습니다', 'Daeun Jeong upgraded to Enterprise'), time: t('1일 전', '1d ago'), type: 'upgrade' as const },
    { text: t('송태현님이 결제 정보를 업데이트했습니다', 'Taehyun Song updated payment info'), time: t('2일 전', '2d ago'), type: 'update' as const },
  ];
}

// ---------------------------------------------------------------------------
// DATA — CHANNELS
// ---------------------------------------------------------------------------

interface ChannelData {
  name: string;
  icon: string;
  color: string;
  spend: number;
  revenue: number;
  roas: number;
  trend: number[];
  change: number;
}

function getChannelsData(t: TFn): ChannelData[] {
  return [
    { name: 'Google Ads', icon: 'G', color: '#8b5cf6', spend: 5800000, revenue: 21200000, roas: 3.66, trend: [28, 35, 32, 40, 45, 42, 50], change: 12.4 },
    { name: 'Meta Ads', icon: 'M', color: '#3b82f6', spend: 4200000, revenue: 18800000, roas: 4.48, trend: [20, 28, 25, 32, 38, 35, 42], change: 8.7 },
    { name: 'TikTok Ads', icon: 'T', color: '#f43f5e', spend: 1800000, revenue: 4200000, roas: 2.33, trend: [10, 12, 15, 18, 16, 20, 22], change: 24.1 },
    { name: t('이메일', 'Email'), icon: 'E', color: '#10b981', spend: 300000, revenue: 4100000, roas: 13.67, trend: [30, 32, 28, 35, 38, 40, 42], change: 5.2 },
    { name: t('자연 유입', 'Organic'), icon: 'O', color: '#06b6d4', spend: 0, revenue: 8400000, roas: 0, trend: [40, 42, 45, 48, 50, 52, 55], change: 15.8 },
  ];
}

// ---------------------------------------------------------------------------
// DATA — SETTINGS
// ---------------------------------------------------------------------------

function getTeamMembersData(t: TFn) {
  return [
    { name: t('김민수', 'Minsu Kim'), email: 'minsu@datapulse.kr', role: t('관리자', 'Admin'), status: 'active' as const, initials: t('김', 'MK'), gradientFrom: '#8b5cf6', gradientTo: '#3b82f6' },
    { name: t('이지은', 'Jieun Lee'), email: 'jieun@datapulse.kr', role: t('편집자', 'Editor'), status: 'active' as const, initials: t('이', 'JL'), gradientFrom: '#3b82f6', gradientTo: '#06b6d4' },
    { name: t('박현우', 'Hyunwoo Park'), email: 'hyunwoo@datapulse.kr', role: t('뷰어', 'Viewer'), status: 'active' as const, initials: t('박', 'HP'), gradientFrom: '#10b981', gradientTo: '#06b6d4' },
    { name: t('최수진', 'Sujin Choi'), email: 'sujin@datapulse.kr', role: t('편집자', 'Editor'), status: 'invited' as const, initials: t('최', 'SC'), gradientFrom: '#f59e0b', gradientTo: '#f43f5e' },
  ];
}

// ---------------------------------------------------------------------------
// HELPERS
// ---------------------------------------------------------------------------

function formatKRW(val: number, locale: string): string {
  if (locale === 'ko') {
    if (val >= 100000000) return `${(val / 100000000).toFixed(1)}억`;
    if (val >= 10000) return `${(val / 10000).toFixed(0)}만`;
    return val.toLocaleString();
  }
  if (val >= 1000000) return `$${(val / 1000000).toFixed(1)}M`;
  if (val >= 1000) return `$${(val / 1000).toFixed(0)}K`;
  return `$${val.toLocaleString()}`;
}

function formatCompact(val: number, locale: string): string {
  if (locale === 'ko') {
    if (val >= 100000000) return `${(val / 100000000).toFixed(1)}억`;
    if (val >= 10000000) return `${(val / 10000000).toFixed(1)}천만`;
    if (val >= 10000) return `${(val / 10000).toFixed(0)}만`;
    return val.toLocaleString();
  }
  if (val >= 1000000) return `$${(val / 1000000).toFixed(1)}M`;
  if (val >= 1000) return `$${(val / 1000).toFixed(0)}K`;
  return `$${val.toLocaleString()}`;
}

// ---------------------------------------------------------------------------
// SUB-COMPONENTS
// ---------------------------------------------------------------------------

/** Animated spring counter */
function AnimatedNumber({ value, decimals = 0, prefix = '', suffix = '', locale = 'ko' }: {
  value: number; decimals?: number; prefix?: string; suffix?: string; locale?: string;
}) {
  const motionVal = useMotionValue(0);
  const display = useTransform(motionVal, (v) => {
    if (decimals === 0) {
      if (locale === 'ko') {
        if (v >= 100000000) return `${prefix}${(v / 100000000).toFixed(1)}억${suffix}`;
        if (v >= 10000000) return `${prefix}${(v / 10000000).toFixed(1)}천만${suffix}`;
        if (v >= 10000) return `${prefix}${Math.round(v / 10000)}만${suffix}`;
        return `${prefix}${Math.round(v).toLocaleString()}${suffix}`;
      }
      if (v >= 1000000) return `${prefix}$${(v / 1000000).toFixed(1)}M${suffix}`;
      if (v >= 1000) return `${prefix}$${Math.round(v / 1000)}K${suffix}`;
      return `${prefix}${Math.round(v).toLocaleString()}${suffix}`;
    }
    return `${prefix}${v.toFixed(decimals)}${suffix}`;
  });

  useEffect(() => {
    const ctrl = animate(motionVal, value, {
      type: 'spring',
      stiffness: 50,
      damping: 20,
      mass: 1,
    });
    return () => ctrl.stop();
  }, [value, motionVal]);

  return <motion.span>{display}</motion.span>;
}

/** Mini sparkline SVG */
function Sparkline({ data, color = '#8b5cf6', width = 80, height = 28 }: {
  data: number[]; color?: string; width?: number; height?: number;
}) {
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  const points = data.map((v, i) => ({
    x: (i / (data.length - 1)) * width,
    y: height - ((v - min) / range) * (height - 4) - 2,
  }));

  const d = points.map((p, i) => (i === 0 ? `M${p.x},${p.y}` : `L${p.x},${p.y}`)).join(' ');

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} className="overflow-visible">
      <defs>
        <linearGradient id={`spark-${color.replace('#', '')}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity={0.3} />
          <stop offset="100%" stopColor={color} stopOpacity={0} />
        </linearGradient>
      </defs>
      <motion.path
        d={`${d} L${width},${height} L0,${height} Z`}
        fill={`url(#spark-${color.replace('#', '')})`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      />
      <motion.path
        d={d}
        fill="none"
        stroke={color}
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.2, ease: 'easeOut' }}
      />
    </svg>
  );
}

/** Area chart with crosshair */
function AreaChart({ data, animKey, locale = 'ko' }: { data: { label: string; value: number }[]; animKey: string; locale?: string }) {
  const svgRef = useRef<SVGSVGElement>(null);
  const [mouseX, setMouseX] = useState<number | null>(null);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const padLeft = 0;
  const padRight = 0;
  const padTop = 16;
  const padBottom = 28;
  const chartW = 600;
  const chartH = 220;
  const plotW = chartW - padLeft - padRight;
  const plotH = chartH - padTop - padBottom;

  const maxVal = Math.max(...data.map((d) => d.value));
  const minVal = Math.min(...data.map((d) => d.value)) * 0.85;
  const range = maxVal - minVal || 1;

  const points = data.map((d, i) => ({
    x: padLeft + (i / (data.length - 1)) * plotW,
    y: padTop + plotH - ((d.value - minVal) / range) * plotH,
  }));

  // Build smooth bezier path
  function buildPath(pts: { x: number; y: number }[]): string {
    if (pts.length < 2) return '';
    let path = `M${pts[0].x},${pts[0].y}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const cp1x = pts[i].x + (pts[i + 1].x - pts[i].x) / 3;
      const cp1y = pts[i].y;
      const cp2x = pts[i + 1].x - (pts[i + 1].x - pts[i].x) / 3;
      const cp2y = pts[i + 1].y;
      path += ` C${cp1x},${cp1y} ${cp2x},${cp2y} ${pts[i + 1].x},${pts[i + 1].y}`;
    }
    return path;
  }

  const curvePath = buildPath(points);
  const areaPath = `${curvePath} L${points[points.length - 1].x},${chartH - padBottom} L${points[0].x},${chartH - padBottom} Z`;

  const handleMouseMove = useCallback((e: React.MouseEvent<SVGSVGElement>) => {
    if (!svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * chartW;
    setMouseX(x);
    // Find nearest point
    let nearest = 0;
    let minDist = Infinity;
    points.forEach((p, i) => {
      const dist = Math.abs(p.x - x);
      if (dist < minDist) { minDist = dist; nearest = i; }
    });
    setHoveredIdx(nearest);
  }, [points, chartW]);

  const handleMouseLeave = useCallback(() => {
    setMouseX(null);
    setHoveredIdx(null);
  }, []);

  return (
    <svg
      ref={svgRef}
      viewBox={`0 0 ${chartW} ${chartH}`}
      className="w-full h-auto"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      preserveAspectRatio="xMidYMid meet"
    >
      <defs>
        <linearGradient id={`area-grad-${animKey}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#8b5cf6" stopOpacity={0.25} />
          <stop offset="100%" stopColor="#3b82f6" stopOpacity={0.02} />
        </linearGradient>
      </defs>

      {/* Grid lines */}
      {[0.25, 0.5, 0.75].map((frac) => (
        <line
          key={frac}
          x1={padLeft}
          x2={chartW - padRight}
          y1={padTop + plotH * (1 - frac)}
          y2={padTop + plotH * (1 - frac)}
          stroke="#e2e8f0"
          strokeWidth={0.5}
          strokeDasharray="4 4"
        />
      ))}

      {/* Area fill */}
      <motion.path
        key={`area-${animKey}`}
        d={areaPath}
        fill={`url(#area-grad-${animKey})`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.3 }}
      />

      {/* Animated curve */}
      <motion.path
        key={`curve-${animKey}`}
        d={curvePath}
        fill="none"
        stroke="url(#line-gradient)"
        strokeWidth={2.5}
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 1.4, ease: 'easeOut' }}
      />
      <defs>
        <linearGradient id="line-gradient" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#8b5cf6" />
          <stop offset="100%" stopColor="#3b82f6" />
        </linearGradient>
      </defs>

      {/* X-axis labels */}
      {data.map((d, i) => (
        <text
          key={i}
          x={points[i].x}
          y={chartH - 6}
          textAnchor="middle"
          className="fill-slate-400"
          style={{ fontSize: 10, fontFamily: 'sans-serif' }}
        >
          {d.label}
        </text>
      ))}

      {/* Crosshair */}
      {mouseX !== null && hoveredIdx !== null && (
        <>
          <line
            x1={points[hoveredIdx].x}
            x2={points[hoveredIdx].x}
            y1={padTop}
            y2={chartH - padBottom}
            stroke="#8b5cf6"
            strokeWidth={1}
            strokeDasharray="3 3"
            opacity={0.5}
          />
          <circle
            cx={points[hoveredIdx].x}
            cy={points[hoveredIdx].y}
            r={5}
            fill="#8b5cf6"
            stroke="white"
            strokeWidth={2}
          />
          <rect
            x={points[hoveredIdx].x - 36}
            y={points[hoveredIdx].y - 30}
            width={72}
            height={22}
            rx={6}
            fill="#1e1b4b"
            opacity={0.9}
          />
          <text
            x={points[hoveredIdx].x}
            y={points[hoveredIdx].y - 15}
            textAnchor="middle"
            fill="white"
            style={{ fontSize: 11, fontFamily: 'monospace' }}
          >
            {formatCompact(data[hoveredIdx].value, locale)}
          </text>
        </>
      )}

      {/* Data point dots */}
      {points.map((p, i) => (
        <motion.circle
          key={i}
          cx={p.x}
          cy={p.y}
          r={3}
          fill="white"
          stroke="#8b5cf6"
          strokeWidth={1.5}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.8 + i * 0.05 }}
        />
      ))}
    </svg>
  );
}

/** Animated donut chart */
function DonutChart({ t }: { t: TFn }) {
  const donutSegments = getDonutSegments(t);
  const [hoveredSegment, setHoveredSegment] = useState<number | null>(null);
  const total = donutSegments.reduce((s, d) => s + d.value, 0);
  const cx = 100;
  const cy = 100;
  const radius = 72;
  const strokeW = 24;

  let accumulated = 0;
  const arcs = donutSegments.map((seg) => {
    const startAngle = (accumulated / total) * 360 - 90;
    accumulated += seg.value;
    const endAngle = (accumulated / total) * 360 - 90;
    const circumference = 2 * Math.PI * radius;
    const segLength = (seg.value / total) * circumference;
    const gapLength = circumference - segLength;
    const offset = -((accumulated - seg.value) / total) * circumference;
    return { ...seg, startAngle, endAngle, segLength, gapLength, offset, circumference };
  });

  return (
    <div className="flex items-center gap-6">
      <div className="relative shrink-0">
        <svg width={200} height={200} viewBox="0 0 200 200">
          {arcs.map((arc, i) => (
            <motion.circle
              key={i}
              cx={cx}
              cy={cy}
              r={radius}
              fill="none"
              stroke={arc.color}
              strokeWidth={hoveredSegment === i ? strokeW + 6 : strokeW}
              strokeLinecap="butt"
              strokeDasharray={`${arc.segLength - 2} ${arc.gapLength + 2}`}
              strokeDashoffset={-arc.offset}
              style={{ transformOrigin: `${cx}px ${cy}px` }}
              initial={{ strokeDasharray: `0 ${arc.circumference}` }}
              animate={{
                strokeDasharray: `${arc.segLength - 2} ${arc.gapLength + 2}`,
                strokeWidth: hoveredSegment === i ? strokeW + 6 : strokeW,
              }}
              transition={{ duration: 1, delay: i * 0.15, ease: 'easeOut' }}
              onMouseEnter={() => setHoveredSegment(i)}
              onMouseLeave={() => setHoveredSegment(null)}
              className="cursor-pointer transition-all"
            />
          ))}
        </svg>
        {/* Center label */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-xs text-slate-400">{t('합계', 'Total')}</span>
          <span className="text-xl font-bold text-slate-800 font-mono">
            <AnimatedNumber value={total} suffix="%" />
          </span>
        </div>
        {/* Hover tooltip */}
        <AnimatePresence>
          {hoveredSegment !== null && (
            <motion.div
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 4 }}
              className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-xs px-3 py-1.5 rounded-lg whitespace-nowrap pointer-events-none"
            >
              {donutSegments[hoveredSegment].label}: {donutSegments[hoveredSegment].value}%
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      {/* Legend */}
      <div className="space-y-3 min-w-0">
        {donutSegments.map((seg, i) => (
          <motion.div
            key={i}
            className={cn(
              'flex items-center gap-3 text-sm cursor-pointer rounded-lg px-2 py-1 -mx-2 transition-colors',
              hoveredSegment === i ? 'bg-slate-100' : ''
            )}
            onMouseEnter={() => setHoveredSegment(i)}
            onMouseLeave={() => setHoveredSegment(null)}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 + i * 0.1 }}
          >
            <div className="w-3 h-3 rounded-full shrink-0" style={{ backgroundColor: seg.color }} />
            <span className="text-slate-600 truncate">{seg.label}</span>
            <span className="text-slate-800 font-semibold font-mono ml-auto">{seg.value}%</span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// SORT ARROW COMPONENT
// ---------------------------------------------------------------------------

function SortArrow({ col, sortKey, sortAsc }: { col: SortKey; sortKey: SortKey; sortAsc: boolean }) {
  if (sortKey !== col) return null;
  return sortAsc
    ? <ChevronUp className="inline h-3 w-3 ml-0.5" />
    : <ChevronDown className="inline h-3 w-3 ml-0.5" />;
}

// ---------------------------------------------------------------------------
// PAGE CONTENT — SHARED PROPS
// ---------------------------------------------------------------------------

interface PageContentProps {
  t: TFn;
  locale: string;
  isMobile: boolean;
  dateRange: DateRange;
  chartKey: number;
}

// ---------------------------------------------------------------------------
// PAGE CONTENT — DASHBOARD
// ---------------------------------------------------------------------------

function DashboardContent({ t, locale, isMobile, dateRange, chartKey, handleSort, sortKey, sortAsc, sortedCampaigns, campaignData, currentMetrics, currentRevenueData, maxRoas }: PageContentProps & {
  handleSort: (key: SortKey) => void;
  sortKey: SortKey;
  sortAsc: boolean;
  sortedCampaigns: CampaignRow[];
  campaignData: CampaignRow[];
  currentMetrics: MetricDef[];
  currentRevenueData: { label: string; value: number }[];
  maxRoas: number;
}) {
  return (
    <>
      {/* Page title */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className={cn('font-bold text-slate-900', isMobile ? 'text-lg' : 'text-xl')}>
            {t('대시보드', 'Dashboard')}
          </h1>
          <p className="text-sm text-slate-400 mt-0.5">{t('성과 개요', 'Performance overview')}</p>
        </div>
      </div>

      {/* KPI METRIC CARDS */}
      <div className={cn('grid gap-4 mb-6', isMobile ? 'grid-cols-2' : 'grid-cols-4')}>
        {currentMetrics.map((m, i) => (
          <motion.div
            key={`${dateRange}-${i}`}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08, type: 'spring', stiffness: 200, damping: 20 }}
            className="rounded-xl bg-white border border-slate-100 p-4 relative overflow-hidden group"
          >
            <div className={cn(
              'absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent to-transparent opacity-60',
              m.glowColor
            )} />
            <div className="flex items-center justify-between mb-3">
              <div className={cn('w-9 h-9 rounded-lg flex items-center justify-center', m.color)}>
                <m.icon className="h-4 w-4" />
              </div>
              <Sparkline
                data={m.sparkline}
                color={m.change >= 0 ? '#8b5cf6' : '#f59e0b'}
                width={isMobile ? 54 : 72}
                height={24}
              />
            </div>
            <p className={cn('font-bold font-mono tracking-tight', isMobile ? 'text-lg' : 'text-2xl')}>
              <AnimatedNumber value={m.rawValue} decimals={m.decimals} prefix={m.prefix} suffix={m.suffix} locale={locale} />
            </p>
            <div className="flex items-center justify-between mt-1.5">
              <p className="text-xs text-slate-400">{m.label}</p>
              <span className={cn('flex items-center gap-0.5 text-xs font-semibold', m.change >= 0 ? 'text-emerald-600' : 'text-red-500')}>
                {m.change >= 0 ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
                {m.change >= 0 ? '+' : ''}{m.change}%
              </span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* CHARTS ROW */}
      <div className={cn('grid gap-4 mb-6', isMobile ? 'grid-cols-1' : 'grid-cols-3')}>
        <div className={cn('rounded-xl bg-white border border-slate-100 p-5', isMobile ? '' : 'col-span-2')}>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-semibold text-sm text-slate-800">{t('매출 추이', 'Revenue Trend')}</h3>
              <p className="text-xs text-slate-400 mt-0.5">
                {dateRange === '7d' ? t('지난 7일', 'Last 7 days') : dateRange === '30d' ? t('지난 30일', 'Last 30 days') : t('지난 90일', 'Last 90 days')} {t('매출 추이', 'revenue trend')}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-[2px] rounded-full bg-gradient-to-r from-violet-500 to-blue-500" />
              <span className="text-[10px] text-slate-400">{t('매출', 'Revenue')}</span>
            </div>
          </div>
          <AreaChart data={currentRevenueData} animKey={`${dateRange}-${chartKey}`} locale={locale} />
        </div>
        <div className={cn('rounded-xl bg-white border border-slate-100 p-5', isMobile ? '' : 'col-span-1')}>
          <div className="mb-4">
            <h3 className="font-semibold text-sm text-slate-800">{t('캠페인 분석', 'Campaign Breakdown')}</h3>
            <p className="text-xs text-slate-400 mt-0.5">{t('채널별 캠페인 비중', 'Campaign share by channel')}</p>
          </div>
          <DonutChart t={t} />
        </div>
      </div>

      {/* CAMPAIGN TABLE */}
      <div className="rounded-xl bg-white border border-slate-100 overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
          <div>
            <h3 className="font-semibold text-sm text-slate-800">{t('캠페인 성과', 'Campaign Performance')}</h3>
            <p className="text-xs text-slate-400 mt-0.5">{campaignData.length}{t('개 캠페인 진행 중', ' campaigns in progress')}</p>
          </div>
          <button className="text-xs text-violet-600 hover:text-violet-700 font-medium flex items-center gap-1 transition-colors">
            {t('전체 보기', 'View all')} <ArrowUpRight className="h-3 w-3" />
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-100 text-xs text-slate-400 bg-slate-50/50">
                <th className="text-left py-3 px-5 font-medium cursor-pointer hover:text-slate-600 select-none transition-colors" onClick={() => handleSort('campaign')}>
                  {t('캠페인', 'Campaign')}<SortArrow col="campaign" sortKey={sortKey} sortAsc={sortAsc} />
                </th>
                {!isMobile && (
                  <th className="text-left py-3 px-3 font-medium cursor-pointer hover:text-slate-600 select-none transition-colors" onClick={() => handleSort('channel')}>
                    {t('채널', 'Channel')}<SortArrow col="channel" sortKey={sortKey} sortAsc={sortAsc} />
                  </th>
                )}
                <th className="text-right py-3 px-3 font-medium cursor-pointer hover:text-slate-600 select-none transition-colors" onClick={() => handleSort('spend')}>
                  {t('지출', 'Spend')}<SortArrow col="spend" sortKey={sortKey} sortAsc={sortAsc} />
                </th>
                <th className="text-right py-3 px-3 font-medium cursor-pointer hover:text-slate-600 select-none transition-colors" onClick={() => handleSort('revenue')}>
                  {t('매출', 'Revenue')}<SortArrow col="revenue" sortKey={sortKey} sortAsc={sortAsc} />
                </th>
                <th className="text-right py-3 px-3 font-medium cursor-pointer hover:text-slate-600 select-none transition-colors" onClick={() => handleSort('roas')}>
                  ROAS<SortArrow col="roas" sortKey={sortKey} sortAsc={sortAsc} />
                </th>
                {!isMobile && (
                  <th className="text-right py-3 px-3 font-medium cursor-pointer hover:text-slate-600 select-none transition-colors" onClick={() => handleSort('ctr')}>
                    CTR<SortArrow col="ctr" sortKey={sortKey} sortAsc={sortAsc} />
                  </th>
                )}
                <th className="text-right py-3 px-5 font-medium">{t('상태', 'Status')}</th>
              </tr>
            </thead>
            <tbody>
              {sortedCampaigns.map((row, i) => (
                <motion.tr
                  key={row.campaign}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="border-b border-slate-50 hover:bg-slate-50/80 transition-colors group"
                >
                  <td className="py-3.5 px-5"><span className="font-medium text-slate-800">{row.campaign}</span></td>
                  {!isMobile && <td className="py-3.5 px-3 text-slate-500">{row.channel}</td>}
                  <td className="py-3.5 px-3 text-right text-slate-500 font-mono text-xs">{formatKRW(row.spend, locale)}</td>
                  <td className="py-3.5 px-3 text-right font-medium font-mono text-xs text-slate-800">{formatKRW(row.revenue, locale)}</td>
                  <td className="py-3.5 px-3 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <div className="w-16 h-1.5 rounded-full bg-slate-100 overflow-hidden">
                        <motion.div
                          className="h-full rounded-full bg-gradient-to-r from-violet-500 to-blue-500"
                          initial={{ width: 0 }}
                          animate={{ width: `${Math.min((row.roas / maxRoas) * 100, 100)}%` }}
                          transition={{ duration: 0.8, delay: 0.3 + i * 0.05 }}
                        />
                      </div>
                      <span className={cn('font-mono text-xs font-semibold', row.roas >= 4 ? 'text-emerald-600' : row.roas >= 2 ? 'text-blue-600' : 'text-amber-600')}>
                        {row.roas.toFixed(1)}x
                      </span>
                    </div>
                  </td>
                  {!isMobile && <td className="py-3.5 px-3 text-right font-mono text-xs text-slate-500">{row.ctr.toFixed(1)}%</td>}
                  <td className="py-3.5 px-5 text-right">
                    <span className={cn(
                      'inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-full',
                      row.status === 'active' && 'bg-emerald-50 text-emerald-700',
                      row.status === 'paused' && 'bg-amber-50 text-amber-700',
                      row.status === 'ended' && 'bg-slate-100 text-slate-500'
                    )}>
                      <span className={cn(
                        'w-1.5 h-1.5 rounded-full',
                        row.status === 'active' && 'bg-emerald-500',
                        row.status === 'paused' && 'bg-amber-500',
                        row.status === 'ended' && 'bg-slate-400'
                      )} />
                      {row.status === 'active' ? t('진행중', 'Active') : row.status === 'paused' ? t('일시정지', 'Paused') : t('종료', 'Ended')}
                    </span>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

// ---------------------------------------------------------------------------
// PAGE CONTENT — ANALYTICS
// ---------------------------------------------------------------------------

function AnalyticsContent({ t, locale, isMobile }: PageContentProps) {
  const trafficData = getTrafficData();
  const trafficSources = getTrafficSourcesData(t);
  const devices = getDeviceData();
  const topPages = getTopPagesData(t);

  return (
    <>
      {/* Page title */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className={cn('font-bold text-slate-900', isMobile ? 'text-lg' : 'text-xl')}>
            {t('분석', 'Analytics')}
          </h1>
          <p className="text-sm text-slate-400 mt-0.5">{t('트래픽 및 사용자 행동 분석', 'Traffic & user behavior analysis')}</p>
        </div>
      </div>

      {/* Traffic Overview Chart */}
      <div className="rounded-xl bg-white border border-slate-100 p-5 mb-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="font-semibold text-sm text-slate-800">{t('트래픽 개요', 'Traffic Overview')}</h3>
            <p className="text-xs text-slate-400 mt-0.5">{t('최근 14일 일별 세션 수', 'Daily sessions over the last 14 days')}</p>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-[2px] rounded-full bg-gradient-to-r from-violet-500 to-blue-500" />
            <span className="text-[10px] text-slate-400">{t('세션', 'Sessions')}</span>
          </div>
        </div>
        <AreaChart data={trafficData} animKey="analytics-traffic" locale={locale} />
      </div>

      <div className={cn('grid gap-4 mb-6', isMobile ? 'grid-cols-1' : 'grid-cols-2')}>
        {/* Traffic Sources Table */}
        <div className="rounded-xl bg-white border border-slate-100 overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-100">
            <h3 className="font-semibold text-sm text-slate-800">{t('트래픽 소스', 'Traffic Sources')}</h3>
            <p className="text-xs text-slate-400 mt-0.5">{t('유입 경로별 세션 분석', 'Session analysis by source')}</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-100 text-xs text-slate-400 bg-slate-50/50">
                  <th className="text-left py-3 px-5 font-medium">{t('소스', 'Source')}</th>
                  <th className="text-right py-3 px-3 font-medium">{t('세션', 'Sessions')}</th>
                  {!isMobile && <th className="text-right py-3 px-3 font-medium">{t('이탈률', 'Bounce')}</th>}
                  <th className="text-right py-3 px-5 font-medium">{t('평균 시간', 'Avg Time')}</th>
                </tr>
              </thead>
              <tbody>
                {trafficSources.map((row, i) => (
                  <motion.tr
                    key={row.source}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="border-b border-slate-50 hover:bg-slate-50/80 transition-colors"
                  >
                    <td className="py-3 px-5 font-medium text-slate-800">{row.source}</td>
                    <td className="py-3 px-3 text-right font-mono text-xs text-slate-600">{row.sessions.toLocaleString()}</td>
                    {!isMobile && <td className="py-3 px-3 text-right font-mono text-xs text-slate-500">{row.bounceRate}%</td>}
                    <td className="py-3 px-5 text-right font-mono text-xs text-slate-500">{row.avgDuration}</td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Device Breakdown */}
        <div className="rounded-xl bg-white border border-slate-100 p-5">
          <div className="mb-4">
            <h3 className="font-semibold text-sm text-slate-800">{t('디바이스 분포', 'Device Breakdown')}</h3>
            <p className="text-xs text-slate-400 mt-0.5">{t('접속 기기별 비율', 'Distribution by device type')}</p>
          </div>
          <div className="space-y-5 mt-6">
            {devices.map((d, i) => (
              <motion.div
                key={d.device}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 + i * 0.1 }}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <d.icon className="h-4 w-4 text-slate-500" />
                    <span className="text-sm text-slate-700 font-medium">{d.device}</span>
                  </div>
                  <span className="text-sm font-semibold font-mono text-slate-800">{d.pct}%</span>
                </div>
                <div className="w-full h-2.5 rounded-full bg-slate-100 overflow-hidden">
                  <motion.div
                    className="h-full rounded-full"
                    style={{ backgroundColor: d.color }}
                    initial={{ width: 0 }}
                    animate={{ width: `${d.pct}%` }}
                    transition={{ duration: 0.8, delay: 0.3 + i * 0.1 }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Top Pages Table */}
      <div className="rounded-xl bg-white border border-slate-100 overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-100">
          <h3 className="font-semibold text-sm text-slate-800">{t('인기 페이지', 'Top Pages')}</h3>
          <p className="text-xs text-slate-400 mt-0.5">{t('페이지별 방문 현황', 'Pageviews by page path')}</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-100 text-xs text-slate-400 bg-slate-50/50">
                <th className="text-left py-3 px-5 font-medium">{t('페이지', 'Page')}</th>
                <th className="text-right py-3 px-3 font-medium">{t('페이지뷰', 'Pageviews')}</th>
                {!isMobile && <th className="text-right py-3 px-3 font-medium">{t('순 방문자', 'Unique')}</th>}
                <th className="text-right py-3 px-5 font-medium">{t('평균 시간', 'Avg Time')}</th>
              </tr>
            </thead>
            <tbody>
              {topPages.map((row, i) => (
                <motion.tr
                  key={row.path}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="border-b border-slate-50 hover:bg-slate-50/80 transition-colors"
                >
                  <td className="py-3 px-5 font-mono text-xs text-violet-600 font-medium">{row.path}</td>
                  <td className="py-3 px-3 text-right font-mono text-xs text-slate-800 font-medium">{row.pageviews.toLocaleString()}</td>
                  {!isMobile && <td className="py-3 px-3 text-right font-mono text-xs text-slate-500">{row.unique.toLocaleString()}</td>}
                  <td className="py-3 px-5 text-right font-mono text-xs text-slate-500">{row.avgTime}</td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

// ---------------------------------------------------------------------------
// PAGE CONTENT — REPORTS
// ---------------------------------------------------------------------------

function ReportsContent({ t, isMobile }: PageContentProps) {
  const reports = getReportsData(t);
  const scheduled = getScheduledReportsData(t);

  const statusConfig = {
    done: { label: t('완료', 'Done'), bg: 'bg-emerald-50 text-emerald-700', dot: 'bg-emerald-500', icon: CheckCircle2 },
    generating: { label: t('생성중', 'Generating'), bg: 'bg-blue-50 text-blue-700', dot: 'bg-blue-500', icon: Loader2 },
    scheduled: { label: t('예약됨', 'Scheduled'), bg: 'bg-amber-50 text-amber-700', dot: 'bg-amber-500', icon: CalendarClock },
  };

  const typeIcons: Record<string, typeof FileText> = {
    revenue: DollarSign,
    campaign: Megaphone,
    customer: Users,
    channel: Globe,
    growth: TrendingUp,
  };

  return (
    <>
      {/* Page title */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className={cn('font-bold text-slate-900', isMobile ? 'text-lg' : 'text-xl')}>
            {t('리포트', 'Reports')}
          </h1>
          <p className="text-sm text-slate-400 mt-0.5">{t('생성된 보고서 및 예약 관리', 'Generated reports & schedule management')}</p>
        </div>
      </div>

      {/* Report Cards */}
      <div className={cn('grid gap-4 mb-6', isMobile ? 'grid-cols-1' : 'grid-cols-2')}>
        {reports.map((report, i) => {
          const sc = statusConfig[report.status];
          const TypeIcon = typeIcons[report.type] || FileText;
          return (
            <motion.div
              key={report.name}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06 }}
              className="rounded-xl bg-white border border-slate-100 p-5 hover:shadow-sm transition-shadow"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-violet-50 flex items-center justify-center">
                    <TypeIcon className="h-4 w-4 text-violet-500" />
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-medium text-sm text-slate-800 truncate">{report.name}</h4>
                    <p className="text-xs text-slate-400 mt-0.5 flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {report.date}
                    </p>
                  </div>
                </div>
                <span className={cn('inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-full shrink-0', sc.bg)}>
                  <span className={cn('w-1.5 h-1.5 rounded-full', sc.dot)} />
                  {sc.label}
                </span>
              </div>
              {report.status === 'done' && (
                <button className="mt-2 w-full flex items-center justify-center gap-2 text-xs font-medium text-violet-600 bg-violet-50 hover:bg-violet-100 rounded-lg py-2 transition-colors">
                  <Download className="h-3.5 w-3.5" />
                  {t('다운로드', 'Download')}
                </button>
              )}
              {report.status === 'generating' && (
                <div className="mt-2 w-full flex items-center justify-center gap-2 text-xs font-medium text-blue-600 bg-blue-50 rounded-lg py-2">
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  {t('리포트 생성 중...', 'Generating report...')}
                </div>
              )}
              {report.status === 'scheduled' && (
                <div className="mt-2 w-full flex items-center justify-center gap-2 text-xs font-medium text-amber-600 bg-amber-50 rounded-lg py-2">
                  <CalendarClock className="h-3.5 w-3.5" />
                  {t('예약 대기 중', 'Awaiting schedule')}
                </div>
              )}
            </motion.div>
          );
        })}
      </div>

      {/* Scheduled Reports */}
      <div className="rounded-xl bg-white border border-slate-100 p-5">
        <div className="mb-4">
          <h3 className="font-semibold text-sm text-slate-800">{t('다음 예약된 리포트', 'Upcoming Scheduled Reports')}</h3>
          <p className="text-xs text-slate-400 mt-0.5">{t('자동 생성 예정 리포트', 'Auto-generated report schedule')}</p>
        </div>
        <div className="space-y-3">
          {scheduled.map((s, i) => (
            <motion.div
              key={s.name}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 + i * 0.08 }}
              className="flex items-center justify-between rounded-lg border border-slate-100 px-4 py-3 hover:bg-slate-50 transition-colors"
            >
              <div className="flex items-center gap-3 min-w-0">
                <CalendarClock className="h-4 w-4 text-slate-400 shrink-0" />
                <div className="min-w-0">
                  <p className="text-sm font-medium text-slate-700 truncate">{s.name}</p>
                  <p className="text-xs text-slate-400">{s.frequency}</p>
                </div>
              </div>
              <span className="text-xs font-mono text-slate-500 shrink-0 ml-3">{s.date}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </>
  );
}

// ---------------------------------------------------------------------------
// PAGE CONTENT — CAMPAIGNS
// ---------------------------------------------------------------------------

function CampaignsContent({ t, locale, isMobile }: PageContentProps) {
  const campaigns = getDetailedCampaignsData(t);
  const activeCampaigns = campaigns.filter(c => c.status === 'active');
  const totalBudget = campaigns.reduce((s, c) => s + c.budgetTotal, 0);
  const totalConversions = campaigns.reduce((s, c) => s + c.conversions, 0);
  const totalRevenue = activeCampaigns.reduce((s, c) => s + c.budgetSpent * 3.8, 0);
  const avgRoas = totalBudget > 0 ? totalRevenue / campaigns.reduce((s, c) => s + c.budgetSpent, 0) : 0;

  const quickStats = [
    { label: t('활성 캠페인', 'Active Campaigns'), value: activeCampaigns.length.toString(), icon: Play, color: 'text-emerald-500 bg-emerald-50' },
    { label: t('총 예산', 'Total Budget'), value: formatKRW(totalBudget, locale), icon: DollarSign, color: 'text-violet-500 bg-violet-50' },
    { label: t('평균 ROAS', 'Avg ROAS'), value: avgRoas.toFixed(1) + 'x', icon: TrendingUp, color: 'text-blue-500 bg-blue-50' },
    { label: t('총 전환', 'Total Conversions'), value: totalConversions.toLocaleString(), icon: MousePointerClick, color: 'text-amber-500 bg-amber-50' },
  ];

  return (
    <>
      {/* Page title */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className={cn('font-bold text-slate-900', isMobile ? 'text-lg' : 'text-xl')}>
            {t('캠페인', 'Campaigns')}
          </h1>
          <p className="text-sm text-slate-400 mt-0.5">{t('캠페인 관리 및 성과 추적', 'Campaign management & performance tracking')}</p>
        </div>
      </div>

      {/* Quick Stats Row */}
      <div className={cn('grid gap-4 mb-6', isMobile ? 'grid-cols-2' : 'grid-cols-4')}>
        {quickStats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06 }}
            className="rounded-xl bg-white border border-slate-100 p-4"
          >
            <div className="flex items-center gap-2 mb-2">
              <div className={cn('w-8 h-8 rounded-lg flex items-center justify-center', stat.color)}>
                <stat.icon className="h-4 w-4" />
              </div>
            </div>
            <p className="text-lg font-bold font-mono text-slate-800">{stat.value}</p>
            <p className="text-xs text-slate-400 mt-0.5">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Campaign Cards Grid */}
      <div className={cn('grid gap-4', isMobile ? 'grid-cols-1' : 'grid-cols-2')}>
        {campaigns.map((campaign, i) => {
          const budgetPct = campaign.budgetTotal > 0 ? (campaign.budgetSpent / campaign.budgetTotal) * 100 : 0;
          return (
            <motion.div
              key={campaign.name}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06 }}
              className="rounded-xl bg-white border border-slate-100 p-5 hover:shadow-sm transition-shadow"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="min-w-0 flex-1">
                  <h4 className="font-medium text-sm text-slate-800 truncate">{campaign.name}</h4>
                  <div className="flex items-center gap-2 mt-1">
                    <span
                      className="text-[10px] font-medium px-2 py-0.5 rounded-full text-white"
                      style={{ backgroundColor: campaign.channelColor }}
                    >
                      {campaign.channel}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Sparkline data={campaign.sparkline} color={campaign.channelColor} width={60} height={20} />
                  <span className={cn(
                    'inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-full shrink-0',
                    campaign.status === 'active' && 'bg-emerald-50 text-emerald-700',
                    campaign.status === 'paused' && 'bg-amber-50 text-amber-700',
                    campaign.status === 'draft' && 'bg-slate-100 text-slate-500'
                  )}>
                    <span className={cn(
                      'w-1.5 h-1.5 rounded-full',
                      campaign.status === 'active' && 'bg-emerald-500',
                      campaign.status === 'paused' && 'bg-amber-500',
                      campaign.status === 'draft' && 'bg-slate-400'
                    )} />
                    {campaign.status === 'active' ? t('진행중', 'Active') : campaign.status === 'paused' ? t('일시정지', 'Paused') : t('초안', 'Draft')}
                  </span>
                </div>
              </div>

              {/* Budget bar */}
              <div className="mb-3">
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="text-slate-400">{t('예산 소진', 'Budget spent')}</span>
                  <span className="font-mono text-slate-600">{formatKRW(campaign.budgetSpent, locale)} / {formatKRW(campaign.budgetTotal, locale)}</span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-slate-100 overflow-hidden">
                  <motion.div
                    className="h-full rounded-full"
                    style={{ backgroundColor: campaign.channelColor }}
                    initial={{ width: 0 }}
                    animate={{ width: `${budgetPct}%` }}
                    transition={{ duration: 0.8, delay: 0.2 + i * 0.05 }}
                  />
                </div>
              </div>

              {/* Key metrics */}
              <div className="grid grid-cols-3 gap-3">
                <div className="text-center">
                  <p className="text-xs text-slate-400 mb-0.5">{t('노출', 'Impressions')}</p>
                  <p className="font-mono text-xs font-semibold text-slate-700">{formatCompact(campaign.impressions, locale)}</p>
                </div>
                <div className="text-center">
                  <p className="text-xs text-slate-400 mb-0.5">{t('클릭', 'Clicks')}</p>
                  <p className="font-mono text-xs font-semibold text-slate-700">{campaign.clicks.toLocaleString()}</p>
                </div>
                <div className="text-center">
                  <p className="text-xs text-slate-400 mb-0.5">{t('전환', 'Conversions')}</p>
                  <p className="font-mono text-xs font-semibold text-slate-700">{campaign.conversions.toLocaleString()}</p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </>
  );
}

// ---------------------------------------------------------------------------
// PAGE CONTENT — CUSTOMERS
// ---------------------------------------------------------------------------

function CustomersContent({ t, locale, isMobile }: PageContentProps) {
  const customers = getCustomersData(t);
  const activities = getCustomerActivityData(t);

  const trialCount = customers.filter(c => c.status === 'trial').length;
  const churnCount = customers.filter(c => c.status === 'churned').length;
  const avgLtv = 1240000;

  const customerStats = [
    { label: t('총 고객 수', 'Total Customers'), value: customers.length.toString(), icon: Users, color: 'text-violet-500 bg-violet-50' },
    { label: t('이번 달 신규', 'New This Month'), value: trialCount.toString(), icon: UserPlus, color: 'text-blue-500 bg-blue-50' },
    { label: t('이탈률', 'Churn Rate'), value: `${((churnCount / customers.length) * 100).toFixed(1)}%`, icon: UserMinus, color: 'text-amber-500 bg-amber-50' },
    { label: t('평균 LTV', 'Avg LTV'), value: formatKRW(avgLtv, locale), icon: Star, color: 'text-emerald-500 bg-emerald-50' },
  ];

  const planColors = {
    Free: 'bg-slate-100 text-slate-600',
    Pro: 'bg-violet-50 text-violet-700',
    Enterprise: 'bg-blue-50 text-blue-700',
  };

  const statusColors = {
    active: { bg: 'bg-emerald-50 text-emerald-700', dot: 'bg-emerald-500', label: t('활성', 'Active') },
    churned: { bg: 'bg-red-50 text-red-700', dot: 'bg-red-500', label: t('이탈', 'Churned') },
    trial: { bg: 'bg-amber-50 text-amber-700', dot: 'bg-amber-500', label: t('체험중', 'Trial') },
  };

  const activityIcons = {
    upgrade: { icon: ArrowUp, color: 'text-emerald-500 bg-emerald-50' },
    churn: { icon: UserMinus, color: 'text-red-500 bg-red-50' },
    new: { icon: UserPlus, color: 'text-blue-500 bg-blue-50' },
    update: { icon: Settings, color: 'text-slate-500 bg-slate-100' },
  };

  return (
    <>
      {/* Page title */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className={cn('font-bold text-slate-900', isMobile ? 'text-lg' : 'text-xl')}>
            {t('고객', 'Customers')}
          </h1>
          <p className="text-sm text-slate-400 mt-0.5">{t('고객 관리 및 활동 추적', 'Customer management & activity tracking')}</p>
        </div>
      </div>

      {/* Customer Stats */}
      <div className={cn('grid gap-4 mb-6', isMobile ? 'grid-cols-2' : 'grid-cols-4')}>
        {customerStats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06 }}
            className="rounded-xl bg-white border border-slate-100 p-4"
          >
            <div className="flex items-center gap-2 mb-2">
              <div className={cn('w-8 h-8 rounded-lg flex items-center justify-center', stat.color)}>
                <stat.icon className="h-4 w-4" />
              </div>
            </div>
            <p className="text-lg font-bold font-mono text-slate-800">{stat.value}</p>
            <p className="text-xs text-slate-400 mt-0.5">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Customer Table */}
      <div className="rounded-xl bg-white border border-slate-100 overflow-hidden mb-6">
        <div className="px-5 py-4 border-b border-slate-100">
          <h3 className="font-semibold text-sm text-slate-800">{t('고객 목록', 'Customer List')}</h3>
          <p className="text-xs text-slate-400 mt-0.5">{customers.length}{t('명의 고객', ' customers')}</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-100 text-xs text-slate-400 bg-slate-50/50">
                <th className="text-left py-3 px-5 font-medium">{t('고객', 'Customer')}</th>
                {!isMobile && <th className="text-left py-3 px-3 font-medium">{t('플랜', 'Plan')}</th>}
                <th className="text-right py-3 px-3 font-medium">{t('월 지출', 'Monthly')}</th>
                <th className="text-right py-3 px-5 font-medium">{t('상태', 'Status')}</th>
              </tr>
            </thead>
            <tbody>
              {customers.map((cust, i) => {
                const sc = statusColors[cust.status];
                return (
                  <motion.tr
                    key={cust.email}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.04 }}
                    className="border-b border-slate-50 hover:bg-slate-50/80 transition-colors"
                  >
                    <td className="py-3 px-5">
                      <div className="flex items-center gap-3">
                        <div
                          className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0"
                          style={{ background: `linear-gradient(135deg, ${cust.gradientFrom}, ${cust.gradientTo})` }}
                        >
                          {cust.initials}
                        </div>
                        <div className="min-w-0">
                          <p className="font-medium text-slate-800 text-sm truncate">{cust.name}</p>
                          {!isMobile && <p className="text-xs text-slate-400 truncate">{cust.email}</p>}
                        </div>
                      </div>
                    </td>
                    {!isMobile && (
                      <td className="py-3 px-3">
                        <span className={cn('text-xs font-medium px-2.5 py-1 rounded-full', planColors[cust.plan])}>
                          {cust.plan}
                        </span>
                      </td>
                    )}
                    <td className="py-3 px-3 text-right font-mono text-xs text-slate-600">
                      {cust.spend > 0 ? formatKRW(cust.spend, locale) : '-'}
                    </td>
                    <td className="py-3 px-5 text-right">
                      <span className={cn('inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-full', sc.bg)}>
                        <span className={cn('w-1.5 h-1.5 rounded-full', sc.dot)} />
                        {sc.label}
                      </span>
                    </td>
                  </motion.tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Recent Activity Feed */}
      <div className="rounded-xl bg-white border border-slate-100 p-5">
        <div className="mb-4">
          <h3 className="font-semibold text-sm text-slate-800">{t('최근 활동', 'Recent Activity')}</h3>
          <p className="text-xs text-slate-400 mt-0.5">{t('고객 활동 내역', 'Customer activity feed')}</p>
        </div>
        <div className="space-y-3">
          {activities.map((act, i) => {
            const ai = activityIcons[act.type];
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 + i * 0.06 }}
                className="flex items-center gap-3 rounded-lg px-3 py-2.5 hover:bg-slate-50 transition-colors"
              >
                <div className={cn('w-8 h-8 rounded-lg flex items-center justify-center shrink-0', ai.color)}>
                  <ai.icon className="h-4 w-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm text-slate-700 truncate">{act.text}</p>
                </div>
                <span className="text-xs text-slate-400 shrink-0">{act.time}</span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </>
  );
}

// ---------------------------------------------------------------------------
// PAGE CONTENT — CHANNELS
// ---------------------------------------------------------------------------

function ChannelsContent({ t, locale, isMobile }: PageContentProps) {
  const channels = getChannelsData(t);
  const maxRevenue = Math.max(...channels.map(c => c.revenue));

  return (
    <>
      {/* Page title */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className={cn('font-bold text-slate-900', isMobile ? 'text-lg' : 'text-xl')}>
            {t('채널', 'Channels')}
          </h1>
          <p className="text-sm text-slate-400 mt-0.5">{t('마케팅 채널 성과 비교', 'Marketing channel performance comparison')}</p>
        </div>
      </div>

      {/* Channel Performance Cards */}
      <div className={cn('grid gap-4 mb-6', isMobile ? 'grid-cols-1' : 'grid-cols-2 lg:grid-cols-3')}>
        {channels.map((ch, i) => (
          <motion.div
            key={ch.name}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06 }}
            className="rounded-xl bg-white border border-slate-100 p-5 hover:shadow-sm transition-shadow"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div
                  className="w-9 h-9 rounded-lg flex items-center justify-center text-white text-sm font-bold"
                  style={{ backgroundColor: ch.color }}
                >
                  {ch.icon}
                </div>
                <div>
                  <h4 className="font-medium text-sm text-slate-800">{ch.name}</h4>
                  <span className={cn(
                    'flex items-center gap-0.5 text-xs font-semibold',
                    ch.change >= 0 ? 'text-emerald-600' : 'text-red-500'
                  )}>
                    {ch.change >= 0 ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
                    {ch.change >= 0 ? '+' : ''}{ch.change}%
                  </span>
                </div>
              </div>
              <Sparkline data={ch.trend} color={ch.color} width={64} height={24} />
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div>
                <p className="text-xs text-slate-400 mb-0.5">{t('지출', 'Spend')}</p>
                <p className="font-mono text-xs font-semibold text-slate-700">
                  {ch.spend > 0 ? formatKRW(ch.spend, locale) : '-'}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-400 mb-0.5">{t('매출', 'Revenue')}</p>
                <p className="font-mono text-xs font-semibold text-slate-700">{formatKRW(ch.revenue, locale)}</p>
              </div>
              <div>
                <p className="text-xs text-slate-400 mb-0.5">ROAS</p>
                <p className={cn(
                  'font-mono text-xs font-semibold',
                  ch.roas >= 4 ? 'text-emerald-600' : ch.roas >= 2 ? 'text-blue-600' : ch.roas > 0 ? 'text-amber-600' : 'text-slate-400'
                )}>
                  {ch.roas > 0 ? `${ch.roas.toFixed(1)}x` : 'N/A'}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Channel Comparison Bar Chart */}
      <div className="rounded-xl bg-white border border-slate-100 p-5 mb-6">
        <div className="mb-4">
          <h3 className="font-semibold text-sm text-slate-800">{t('채널별 매출 비교', 'Revenue by Channel')}</h3>
          <p className="text-xs text-slate-400 mt-0.5">{t('채널간 매출 성과 비교', 'Revenue comparison across channels')}</p>
        </div>
        <div className="space-y-4">
          {channels.map((ch, i) => (
            <motion.div
              key={ch.name}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 + i * 0.08 }}
            >
              <div className="flex items-center justify-between mb-1.5">
                <div className="flex items-center gap-2">
                  <div
                    className="w-3 h-3 rounded-sm"
                    style={{ backgroundColor: ch.color }}
                  />
                  <span className="text-sm text-slate-700 font-medium">{ch.name}</span>
                </div>
                <span className="text-sm font-mono font-semibold text-slate-800">{formatKRW(ch.revenue, locale)}</span>
              </div>
              <div className="w-full h-2.5 rounded-full bg-slate-100 overflow-hidden">
                <motion.div
                  className="h-full rounded-full"
                  style={{ backgroundColor: ch.color }}
                  initial={{ width: 0 }}
                  animate={{ width: `${(ch.revenue / maxRevenue) * 100}%` }}
                  transition={{ duration: 0.8, delay: 0.3 + i * 0.1 }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Attribution Summary */}
      <div className="rounded-xl bg-white border border-slate-100 p-5">
        <div className="mb-4">
          <h3 className="font-semibold text-sm text-slate-800">{t('기여도 분석 요약', 'Attribution Summary')}</h3>
          <p className="text-xs text-slate-400 mt-0.5">{t('퍼스트 터치 vs 라스트 터치 기여도', 'First-touch vs last-touch attribution')}</p>
        </div>
        <div className={cn('grid gap-4', isMobile ? 'grid-cols-1' : 'grid-cols-2')}>
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="rounded-lg border border-slate-100 p-4"
          >
            <div className="flex items-center gap-2 mb-3">
              <Eye className="h-4 w-4 text-violet-500" />
              <h4 className="text-sm font-medium text-slate-700">{t('퍼스트 터치', 'First Touch')}</h4>
            </div>
            <div className="space-y-2 text-xs">
              <div className="flex justify-between"><span className="text-slate-500">Google Ads</span><span className="font-mono font-semibold text-slate-700">38%</span></div>
              <div className="flex justify-between"><span className="text-slate-500">{t('자연 유입', 'Organic')}</span><span className="font-mono font-semibold text-slate-700">28%</span></div>
              <div className="flex justify-between"><span className="text-slate-500">Meta Ads</span><span className="font-mono font-semibold text-slate-700">22%</span></div>
              <div className="flex justify-between"><span className="text-slate-500">{t('기타', 'Others')}</span><span className="font-mono font-semibold text-slate-700">12%</span></div>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="rounded-lg border border-slate-100 p-4"
          >
            <div className="flex items-center gap-2 mb-3">
              <MousePointerClick className="h-4 w-4 text-blue-500" />
              <h4 className="text-sm font-medium text-slate-700">{t('라스트 터치', 'Last Touch')}</h4>
            </div>
            <div className="space-y-2 text-xs">
              <div className="flex justify-between"><span className="text-slate-500">Meta Ads</span><span className="font-mono font-semibold text-slate-700">34%</span></div>
              <div className="flex justify-between"><span className="text-slate-500">{t('이메일', 'Email')}</span><span className="font-mono font-semibold text-slate-700">26%</span></div>
              <div className="flex justify-between"><span className="text-slate-500">Google Ads</span><span className="font-mono font-semibold text-slate-700">24%</span></div>
              <div className="flex justify-between"><span className="text-slate-500">{t('직접 방문', 'Direct')}</span><span className="font-mono font-semibold text-slate-700">16%</span></div>
            </div>
          </motion.div>
        </div>
      </div>
    </>
  );
}

// ---------------------------------------------------------------------------
// PAGE CONTENT — SETTINGS
// ---------------------------------------------------------------------------

function SettingsContent({ t, isMobile }: PageContentProps) {
  const teamMembers = getTeamMembersData(t);
  const [notifEmail, setNotifEmail] = useState(true);
  const [notifSlack, setNotifSlack] = useState(true);
  const [notifWeekly, setNotifWeekly] = useState(false);
  const [notifCampaign, setNotifCampaign] = useState(true);
  const [notifBudget, setNotifBudget] = useState(true);
  const [apiKeyCopied, setApiKeyCopied] = useState(false);

  const toggleSwitch = (value: boolean, setter: (v: boolean) => void) => (
    <button
      onClick={() => setter(!value)}
      className={cn(
        'relative w-10 h-6 rounded-full transition-colors shrink-0',
        value ? 'bg-violet-500' : 'bg-slate-200'
      )}
    >
      <motion.div
        className="absolute top-1 w-4 h-4 rounded-full bg-white shadow-sm"
        animate={{ left: value ? 20 : 4 }}
        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
      />
    </button>
  );

  const handleCopyKey = () => {
    setApiKeyCopied(true);
    setTimeout(() => setApiKeyCopied(false), 2000);
  };

  return (
    <>
      {/* Page title */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className={cn('font-bold text-slate-900', isMobile ? 'text-lg' : 'text-xl')}>
            {t('설정', 'Settings')}
          </h1>
          <p className="text-sm text-slate-400 mt-0.5">{t('계정 및 워크스페이스 설정', 'Account & workspace settings')}</p>
        </div>
      </div>

      {/* Profile Section */}
      <div className="rounded-xl bg-white border border-slate-100 p-5 mb-6">
        <h3 className="font-semibold text-sm text-slate-800 mb-4">{t('프로필', 'Profile')}</h3>
        <div className="flex items-center gap-4 mb-5">
          <div className="w-14 h-14 rounded-full bg-gradient-to-br from-violet-500 to-blue-500 flex items-center justify-center text-white text-lg font-bold shrink-0">
            M
          </div>
          <div>
            <p className="font-medium text-slate-800">{t('김민수', 'Minsu Kim')}</p>
            <p className="text-sm text-slate-400">minsu@datapulse.kr</p>
          </div>
        </div>
        <div className={cn('grid gap-4', isMobile ? 'grid-cols-1' : 'grid-cols-2')}>
          <div>
            <label className="text-xs text-slate-400 block mb-1">{t('이름', 'Name')}</label>
            <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-700">{t('김민수', 'Minsu Kim')}</div>
          </div>
          <div>
            <label className="text-xs text-slate-400 block mb-1">{t('이메일', 'Email')}</label>
            <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-700">minsu@datapulse.kr</div>
          </div>
          <div>
            <label className="text-xs text-slate-400 block mb-1">{t('역할', 'Role')}</label>
            <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-700">{t('관리자', 'Admin')}</div>
          </div>
          <div>
            <label className="text-xs text-slate-400 block mb-1">{t('팀', 'Team')}</label>
            <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-700">POEMA {t('팀', 'Team')}</div>
          </div>
        </div>
      </div>

      {/* Notification Preferences */}
      <div className="rounded-xl bg-white border border-slate-100 p-5 mb-6">
        <h3 className="font-semibold text-sm text-slate-800 mb-4">{t('알림 설정', 'Notification Preferences')}</h3>
        <div className="space-y-4">
          {[
            { label: t('이메일 알림', 'Email Notifications'), desc: t('중요 업데이트를 이메일로 받기', 'Receive important updates via email'), value: notifEmail, setter: setNotifEmail },
            { label: t('Slack 알림', 'Slack Alerts'), desc: t('Slack 채널에 알림 전송', 'Send alerts to Slack channel'), value: notifSlack, setter: setNotifSlack },
            { label: t('주간 요약', 'Weekly Digest'), desc: t('매주 성과 요약 이메일 받기', 'Receive weekly performance summary'), value: notifWeekly, setter: setNotifWeekly },
            { label: t('캠페인 알림', 'Campaign Alerts'), desc: t('캠페인 상태 변경 시 알림', 'Notify on campaign status changes'), value: notifCampaign, setter: setNotifCampaign },
            { label: t('예산 알림', 'Budget Alerts'), desc: t('예산 80% 초과 시 알림', 'Alert when budget exceeds 80%'), value: notifBudget, setter: setNotifBudget },
          ].map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              className="flex items-center justify-between py-1"
            >
              <div>
                <p className="text-sm font-medium text-slate-700">{item.label}</p>
                <p className="text-xs text-slate-400">{item.desc}</p>
              </div>
              {toggleSwitch(item.value, item.setter)}
            </motion.div>
          ))}
        </div>
      </div>

      {/* Team Members */}
      <div className="rounded-xl bg-white border border-slate-100 p-5 mb-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="font-semibold text-sm text-slate-800">{t('팀 멤버', 'Team Members')}</h3>
            <p className="text-xs text-slate-400 mt-0.5">{teamMembers.length}{t('명의 멤버', ' members')}</p>
          </div>
          <button className="text-xs text-violet-600 hover:text-violet-700 font-medium flex items-center gap-1 transition-colors">
            <UserPlus className="h-3.5 w-3.5" />
            {t('초대', 'Invite')}
          </button>
        </div>
        <div className="space-y-3">
          {teamMembers.map((member, i) => (
            <motion.div
              key={member.email}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 + i * 0.06 }}
              className="flex items-center justify-between rounded-lg border border-slate-100 px-4 py-3"
            >
              <div className="flex items-center gap-3">
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0"
                  style={{ background: `linear-gradient(135deg, ${member.gradientFrom}, ${member.gradientTo})` }}
                >
                  {member.initials}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-slate-800 truncate">{member.name}</p>
                  {!isMobile && <p className="text-xs text-slate-400 truncate">{member.email}</p>}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs text-slate-500">{member.role}</span>
                <span className={cn(
                  'w-2 h-2 rounded-full',
                  member.status === 'active' ? 'bg-emerald-500' : 'bg-amber-400'
                )} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* API Section */}
      <div className="rounded-xl bg-white border border-slate-100 p-5 mb-6">
        <h3 className="font-semibold text-sm text-slate-800 mb-4">{t('API 설정', 'API Settings')}</h3>
        <div className="mb-4">
          <label className="text-xs text-slate-400 block mb-1.5">{t('API 키', 'API Key')}</label>
          <div className="flex items-center gap-2">
            <div className="flex-1 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-mono text-slate-500">
              dp_sk_••••••••••••••••••••R4x9
            </div>
            <button
              onClick={handleCopyKey}
              className={cn(
                'shrink-0 flex items-center gap-1.5 text-xs font-medium px-3 py-2 rounded-lg border transition-colors',
                apiKeyCopied
                  ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                  : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
              )}
            >
              {apiKeyCopied ? (
                <><CheckCircle2 className="h-3.5 w-3.5" />{t('복사됨', 'Copied')}</>
              ) : (
                <><Copy className="h-3.5 w-3.5" />{t('복사', 'Copy')}</>
              )}
            </button>
          </div>
        </div>
        <div className={cn('grid gap-4', isMobile ? 'grid-cols-1' : 'grid-cols-3')}>
          <div className="rounded-lg border border-slate-100 p-3">
            <p className="text-xs text-slate-400 mb-0.5">{t('이번 달 요청 수', 'Requests This Month')}</p>
            <p className="font-mono text-sm font-semibold text-slate-800">12,847</p>
          </div>
          <div className="rounded-lg border border-slate-100 p-3">
            <p className="text-xs text-slate-400 mb-0.5">{t('요청 제한', 'Rate Limit')}</p>
            <p className="font-mono text-sm font-semibold text-slate-800">50,000 / {t('월', 'mo')}</p>
          </div>
          <div className="rounded-lg border border-slate-100 p-3">
            <p className="text-xs text-slate-400 mb-0.5">{t('마지막 사용', 'Last Used')}</p>
            <p className="font-mono text-sm font-semibold text-slate-800">{t('2시간 전', '2h ago')}</p>
          </div>
        </div>
      </div>

      {/* Danger Zone */}
      <div className="rounded-xl bg-white border border-red-200 p-5">
        <div className="flex items-center gap-2 mb-3">
          <Shield className="h-4 w-4 text-red-500" />
          <h3 className="font-semibold text-sm text-red-700">{t('위험 구역', 'Danger Zone')}</h3>
        </div>
        <p className="text-xs text-slate-500 mb-4">
          {t('계정을 삭제하면 모든 데이터가 영구적으로 삭제됩니다. 이 작업은 되돌릴 수 없습니다.', 'Deleting your account will permanently remove all data. This action cannot be undone.')}
        </p>
        <button className="flex items-center gap-2 text-xs font-medium text-red-600 bg-red-50 hover:bg-red-100 border border-red-200 rounded-lg px-4 py-2 transition-colors">
          <Trash2 className="h-3.5 w-3.5" />
          {t('계정 삭제', 'Delete Account')}
        </button>
      </div>
    </>
  );
}

// ---------------------------------------------------------------------------
// MAIN COMPONENT
// ---------------------------------------------------------------------------

export function SaasDashboard({ deviceMode }: PrototypeComponentProps) {
  const isMobile = deviceMode === 'mobile';
  const locale = useLocale();
  const t = (ko: string, en: string) => locale === 'ko' ? ko : en;

  const [activeNav, setActiveNav] = useState('dashboard');
  const [dateRange, setDateRange] = useState<DateRange>('30d');
  const [sortKey, setSortKey] = useState<SortKey>('revenue');
  const [sortAsc, setSortAsc] = useState(false);
  const [showNotif, setShowNotif] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [chartKey, setChartKey] = useState(0);

  // Re-trigger chart animation when date range changes
  useEffect(() => {
    setChartKey((k) => k + 1);
  }, [dateRange]);

  const handleSort = useCallback((key: SortKey) => {
    if (sortKey === key) {
      setSortAsc((a) => !a);
    } else {
      setSortKey(key);
      setSortAsc(false);
    }
  }, [sortKey]);

  const campaignData = getCampaignData(t);
  const sidebarNavItems = getSidebarNavItems(t);

  const sortedCampaigns = [...campaignData].sort((a, b) => {
    const aVal = a[sortKey];
    const bVal = b[sortKey];
    if (typeof aVal === 'string' && typeof bVal === 'string') {
      return sortAsc ? aVal.localeCompare(bVal) : bVal.localeCompare(aVal);
    }
    return sortAsc ? (aVal as number) - (bVal as number) : (bVal as number) - (aVal as number);
  });

  const currentMetrics = getMetricsData(t)[dateRange];
  const currentRevenueData = getRevenueDataSets(t)[dateRange];
  const maxRoas = Math.max(...campaignData.map((c) => c.roas));

  // Notification items
  const notifications = [
    { text: t('캠페인 ROAS 목표 달성', 'Campaign ROAS target achieved'), time: t('2분 전', '2m ago') },
    { text: t('주간 리포트 준비 완료', 'Weekly report ready'), time: t('1시간 전', '1h ago') },
    { text: t('새 전환 이벤트 감지됨', 'New conversion event detected'), time: t('3시간 전', '3h ago') },
  ];

  // Page content shared props
  const pageProps: PageContentProps = { t, locale, isMobile, dateRange, chartKey };

  return (
    <div className="bg-slate-50 font-sans text-slate-900 min-h-[600px] flex overflow-hidden relative">
      {/* ====== SIDEBAR (desktop only) ====== */}
      {!isMobile && (
        <aside className="w-60 bg-slate-950 text-white shrink-0 flex flex-col relative overflow-hidden">
          {/* Glass overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-slate-900/50 to-slate-950/80 pointer-events-none" />

          <div className="relative z-10 flex flex-col h-full p-4">
            {/* Brand */}
            <div className="flex items-center gap-3 px-3 py-2 mb-6">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-blue-500 flex items-center justify-center">
                <Zap className="h-4 w-4 text-white" />
              </div>
              <span className="font-bold text-base tracking-tight">DataPulse</span>
            </div>

            {/* Navigation */}
            <nav className="flex-1 space-y-1">
              {sidebarNavItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveNav(item.id)}
                  className={cn(
                    'w-full flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all relative',
                    activeNav === item.id
                      ? 'text-white'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
                  )}
                >
                  {activeNav === item.id && (
                    <motion.div
                      layoutId="sidebar-active"
                      className="absolute inset-0 rounded-lg bg-white/10"
                      transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                    />
                  )}
                  <item.icon className="h-4 w-4 relative z-10" />
                  <span className="relative z-10">{item.label}</span>
                </button>
              ))}
            </nav>

            {/* Workspace switcher */}
            <div className="mt-auto pt-4 border-t border-white/10">
              <button className="w-full flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-slate-400 hover:text-white hover:bg-white/5 transition-colors">
                <div className="w-7 h-7 rounded-md bg-gradient-to-br from-emerald-400 to-cyan-500 flex items-center justify-center text-white text-xs font-bold">
                  P
                </div>
                <div className="flex-1 text-left min-w-0">
                  <div className="text-xs font-medium text-slate-300 truncate">POEMA {t('팀', 'Team')}</div>
                  <div className="text-[10px] text-slate-500">{t('프로 플랜', 'Pro Plan')}</div>
                </div>
                <ChevronsLeft className="h-3.5 w-3.5 text-slate-500" />
              </button>
            </div>
          </div>
        </aside>
      )}

      {/* ====== MAIN CONTENT ====== */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* ---- TOP BAR ---- */}
        <header className={cn(
          'bg-white border-b border-slate-200 flex items-center justify-between shrink-0',
          isMobile ? 'px-4 py-3' : 'px-6 py-3'
        )}>
          <div className="flex items-center gap-3">
            {isMobile && (
              <button onClick={() => setMobileMenuOpen(true)} className="p-1.5 -ml-1 rounded-lg hover:bg-slate-100">
                <Menu className="h-5 w-5 text-slate-600" />
              </button>
            )}
            {isMobile && (
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-violet-500 to-blue-500 flex items-center justify-center">
                <Zap className="h-3.5 w-3.5 text-white" />
              </div>
            )}
            {!isMobile && (
              <div className={cn(
                'relative transition-all',
                searchFocused ? 'w-72' : 'w-56'
              )}>
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  placeholder={t('캠페인, 리포트 검색...', 'Search campaigns, reports...')}
                  className={cn(
                    'w-full rounded-lg border bg-slate-50 pl-9 pr-3 py-2 text-sm outline-none transition-all',
                    searchFocused ? 'border-violet-300 bg-white ring-2 ring-violet-100' : 'border-slate-200'
                  )}
                  onFocus={() => setSearchFocused(true)}
                  onBlur={() => setSearchFocused(false)}
                />
              </div>
            )}
          </div>

          <div className="flex items-center gap-2">
            {/* Date range toggle */}
            <div className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-0.5 relative">
              {(['7d', '30d', '90d'] as DateRange[]).map((key) => (
                <button
                  key={key}
                  onClick={() => setDateRange(key)}
                  className={cn(
                    'relative rounded-md px-3 py-1 text-xs font-medium transition-colors z-10',
                    dateRange === key ? 'text-white' : 'text-slate-500 hover:text-slate-700'
                  )}
                >
                  {dateRange === key && (
                    <motion.div
                      layoutId="date-range-active"
                      className="absolute inset-0 rounded-md bg-slate-900"
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">
                    {key === '7d' ? t('7일', '7D') : key === '30d' ? t('30일', '30D') : t('90일', '90D')}
                  </span>
                </button>
              ))}
            </div>

            {/* Notification bell */}
            <div className="relative">
              <button
                onClick={() => setShowNotif((v) => !v)}
                className={cn(
                  'relative p-2 rounded-lg transition-colors',
                  showNotif ? 'bg-violet-50' : 'hover:bg-slate-100'
                )}
              >
                <Bell className={cn('h-4 w-4', showNotif ? 'text-violet-600' : 'text-slate-500')} />
                <motion.div
                  className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-red-500"
                  animate={{ scale: [1, 1.3, 1] }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                />
              </button>
              <AnimatePresence>
                {showNotif && (
                  <motion.div
                    initial={{ opacity: 0, y: 4, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 4, scale: 0.95 }}
                    transition={{ duration: 0.15 }}
                    className="absolute right-0 top-full mt-2 w-72 bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden z-50"
                  >
                    <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between">
                      <span className="text-sm font-semibold">{t('알림', 'Notifications')}</span>
                      <span className="text-[10px] text-violet-600 bg-violet-50 px-2 py-0.5 rounded-full font-medium">{t('3개 새 알림', '3 new')}</span>
                    </div>
                    {notifications.map((n, i) => (
                      <div key={i} className="px-4 py-3 hover:bg-slate-50 transition-colors border-b border-slate-50 last:border-0">
                        <div className="text-sm text-slate-700">{n.text}</div>
                        <div className="text-[10px] text-slate-400 mt-1">{n.time}</div>
                      </div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* User avatar */}
            <div className="h-8 w-8 rounded-full bg-gradient-to-br from-violet-500 to-blue-500 flex items-center justify-center text-white text-xs font-bold cursor-pointer ring-2 ring-white">
              M
            </div>
          </div>
        </header>

        {/* ---- SCROLLABLE CONTENT ---- */}
        <div className={cn('flex-1 overflow-y-auto', isMobile ? 'p-4' : 'p-6')}>
          <AnimatePresence mode="wait">
            <motion.div
              key={activeNav}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
            >
              {activeNav === 'dashboard' && (
                <DashboardContent
                  {...pageProps}
                  handleSort={handleSort}
                  sortKey={sortKey}
                  sortAsc={sortAsc}
                  sortedCampaigns={sortedCampaigns}
                  campaignData={campaignData}
                  currentMetrics={currentMetrics}
                  currentRevenueData={currentRevenueData}
                  maxRoas={maxRoas}
                />
              )}
              {activeNav === 'analytics' && <AnalyticsContent {...pageProps} />}
              {activeNav === 'reports' && <ReportsContent {...pageProps} />}
              {activeNav === 'campaigns' && <CampaignsContent {...pageProps} />}
              {activeNav === 'customers' && <CustomersContent {...pageProps} />}
              {activeNav === 'channels' && <ChannelsContent {...pageProps} />}
              {activeNav === 'settings' && <SettingsContent {...pageProps} />}
            </motion.div>
          </AnimatePresence>

          {/* Spacer at bottom */}
          <div className="h-4" />
        </div>
      </div>

      {/* ====== MOBILE MENU OVERLAY ====== */}
      <AnimatePresence>
        {isMobile && mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/40 z-40"
              onClick={() => setMobileMenuOpen(false)}
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="fixed left-0 top-0 bottom-0 w-64 bg-slate-950 text-white z-50 flex flex-col"
            >
              <div className="p-4">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-blue-500 flex items-center justify-center">
                      <Zap className="h-4 w-4 text-white" />
                    </div>
                    <span className="font-bold">DataPulse</span>
                  </div>
                  <button onClick={() => setMobileMenuOpen(false)} className="p-1 rounded-lg hover:bg-white/10">
                    <X className="h-5 w-5 text-slate-400" />
                  </button>
                </div>
                <nav className="space-y-1">
                  {sidebarNavItems.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => { setActiveNav(item.id); setMobileMenuOpen(false); }}
                      className={cn(
                        'w-full flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
                        activeNav === item.id
                          ? 'bg-white/10 text-white'
                          : 'text-slate-400 hover:text-white hover:bg-white/5'
                      )}
                    >
                      <item.icon className="h-4 w-4" />
                      {item.label}
                    </button>
                  ))}
                </nav>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
