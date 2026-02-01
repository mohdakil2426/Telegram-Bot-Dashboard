import { useEffect, useState, useMemo } from 'react';
import { Filter, RefreshCw, Plus, TrendingUp, Users, Radio, CheckCircle, Headphones, Bot, History, Lock, Archive, Search } from 'lucide-react';
import { mockApi } from '@/data/mockData';
import type { TelegramAsset } from '@/types';
import { cn } from '@/lib/utils';
import { useTheme } from '@/hooks/useTheme';
import TiltCard from '@/components/TiltCard';
import MagneticButton from '@/components/MagneticButton';
import { FadeIn } from '@/components/PageTransition';
import { motion, AnimatePresence } from 'framer-motion';

// Animated Counter Component (matching Dashboard)
function AnimatedCounter({ value, prefix = '', suffix = '' }: { value: number; prefix?: string; suffix?: string }) {
  const [displayValue, setDisplayValue] = useState(0);
  
  useEffect(() => {
    const duration = 1500;
    const steps = 60;
    const increment = value / steps;
    let current = 0;
    
    const timer = setInterval(() => {
      current += increment;
      if (current >= value) {
        setDisplayValue(value);
        clearInterval(timer);
      } else {
        setDisplayValue(Math.floor(current));
      }
    }, duration / steps);
    
    return () => clearInterval(timer);
  }, [value]);

  return (
    <span className="tabular-nums">
      {prefix}{displayValue.toLocaleString()}{suffix}
    </span>
  );
}

// Overview Stat Card (matching Dashboard style)
interface OverviewCardProps {
  title: string;
  value: number;
  suffix?: string;
  change?: string;
  changeType?: 'positive' | 'neutral';
  icon: React.ElementType;
  gradientColor: string;
  index: number;
}

function OverviewCard({ title, value, suffix = '', change, changeType, icon: Icon, gradientColor, index }: OverviewCardProps) {
  return (
    <TiltCard index={index} className="group" glowColor={`${gradientColor}20`}>
      <div className="p-6 relative z-10">
        {/* Shimmer Effect */}
        <div className="absolute inset-0 shimmer pointer-events-none" />
        
        {/* Top Glow */}
        <motion.div 
          className="absolute -top-20 -right-20 w-40 h-40 rounded-full blur-3xl opacity-0 group-hover:opacity-50 transition-opacity duration-700"
          style={{ background: gradientColor }}
        />
        
        <div className="flex justify-between items-start mb-4 relative">
          <div>
            <p className="text-xs font-bold tracking-wider text-[var(--text-muted)] uppercase">{title}</p>
          </div>
          <motion.div 
            className="w-12 h-12 rounded-xl flex items-center justify-center"
            style={{ 
              background: `linear-gradient(135deg, ${gradientColor}30, ${gradientColor}10)`,
              border: `1px solid ${gradientColor}40`,
              boxShadow: `0 8px 32px ${gradientColor}30`
            }}
            whileHover={{ scale: 1.1, rotate: 6 }}
            transition={{ type: 'spring', stiffness: 400, damping: 15 }}
          >
            <Icon className="w-5 h-5" style={{ color: gradientColor }} />
          </motion.div>
        </div>
        
        <motion.h2 
          className="text-4xl font-extrabold mb-3 origin-left"
          style={{ color: 'var(--text-primary)' }}
          whileHover={{ scale: 1.05 }}
          transition={{ type: 'spring', stiffness: 400, damping: 15 }}
        >
          <AnimatedCounter value={value} suffix={suffix} />
        </motion.h2>
        
        {change && (
          <div className="flex items-center gap-3">
            <motion.span 
              className={cn(
                "inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-bold border",
                changeType === 'positive' 
                  ? 'bg-green-500/10 text-green-500 border-green-500/20' 
                  : 'bg-gray-500/10 text-[var(--text-muted)] border-gray-500/20'
              )}
              whileHover={{ scale: 1.05 }}
            >
              {changeType === 'positive' && <TrendingUp className="w-3 h-3 mr-1" />}
              {change}
            </motion.span>
          </div>
        )}
        
        {/* Sparkline */}
        <svg className="absolute bottom-4 right-4 w-24 h-10 opacity-30 group-hover:opacity-60 transition-opacity" viewBox="0 0 100 40" fill="none">
          <path 
            d="M0 35 Q 15 30, 30 25 T 60 20 T 100 5" 
            stroke={gradientColor} 
            strokeWidth="2.5" 
            strokeLinecap="round"
            className="drop-shadow-lg"
          />
          <defs>
            <linearGradient id={`channels-grad-${index}`} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor={gradientColor} stopOpacity="0.3" />
              <stop offset="100%" stopColor={gradientColor} stopOpacity="0" />
            </linearGradient>
          </defs>
          <path 
            d="M0 35 Q 15 30, 30 25 T 60 20 T 100 5 V 40 H 0 Z" 
            fill={`url(#channels-grad-${index})`}
          />
        </svg>
      </div>
    </TiltCard>
  );
}

// Badge Component
function AssetBadge({ label, type }: { label: string; type: string }) {
  const { resolvedTheme } = useTheme();
  
  const styles: Record<string, { bg: string; text: string; border: string }> = {
    primary: { 
      bg: resolvedTheme === 'dark' ? 'bg-primary/10' : 'bg-primary/10', 
      text: 'text-primary', 
      border: 'border-primary/20' 
    },
    success: { 
      bg: resolvedTheme === 'dark' ? 'bg-green-500/10' : 'bg-green-100', 
      text: resolvedTheme === 'dark' ? 'text-green-400' : 'text-green-700', 
      border: resolvedTheme === 'dark' ? 'border-green-500/20' : 'border-green-200'
    },
    warning: { 
      bg: resolvedTheme === 'dark' ? 'bg-orange-500/10' : 'bg-orange-100', 
      text: resolvedTheme === 'dark' ? 'text-orange-400' : 'text-orange-700', 
      border: resolvedTheme === 'dark' ? 'border-orange-500/20' : 'border-orange-200'
    },
    error: { 
      bg: resolvedTheme === 'dark' ? 'bg-red-500/10' : 'bg-red-100', 
      text: resolvedTheme === 'dark' ? 'text-red-400' : 'text-red-700', 
      border: resolvedTheme === 'dark' ? 'border-red-500/20' : 'border-red-200'
    },
    info: { 
      bg: resolvedTheme === 'dark' ? 'bg-blue-500/10' : 'bg-blue-100', 
      text: resolvedTheme === 'dark' ? 'text-blue-400' : 'text-blue-700', 
      border: resolvedTheme === 'dark' ? 'border-blue-500/20' : 'border-blue-200'
    },
    neutral: { 
      bg: resolvedTheme === 'dark' ? 'bg-gray-500/10' : 'bg-gray-100', 
      text: resolvedTheme === 'dark' ? 'text-gray-400' : 'text-gray-600', 
      border: resolvedTheme === 'dark' ? 'border-gray-500/20' : 'border-gray-200'
    },
  };

  const style = styles[type] || styles.neutral;

  return (
    <span className={cn("px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase border transition-all duration-200", style.bg, style.text, style.border)}>
      {label}
    </span>
  );
}

// Asset Card Component
interface AssetCardProps {
  asset: TelegramAsset;
  index: number;
}

function AssetCard({ asset, index }: AssetCardProps) {
  const IconComponent = asset.icon === 'Headphones' ? Headphones 
    : asset.icon === 'SmartToy' ? Bot 
    : asset.icon === 'History' ? History 
    : Users;

  const iconColors: Record<string, string> = {
    teal: '#14b8a6',
    green: '#22c55e',
    gray: '#6b7280',
  };

  const isArchived = asset.status === 'archived';

  return (
    <TiltCard 
      className={cn(
        "flex flex-col justify-between",
        isArchived && "opacity-60"
      )}
      index={index + 3}
      glowColor={isArchived ? undefined : `${iconColors[asset.iconColor || 'gray']}20`}
    >
      <div className="p-6">
        <div className="flex justify-between items-start mb-4">
          <div className="flex items-center gap-4">
            <div className="relative">
              {asset.avatar ? (
                <motion.img 
                  src={asset.avatar} 
                  alt={asset.name}
                  className={`w-14 h-14 rounded-full ring-2 object-cover ${isArchived ? 'ring-[var(--nezuko-border)]' : 'ring-primary'}`}
                  whileHover={{ scale: 1.05 }}
                />
              ) : (
                <motion.div 
                  className={`w-14 h-14 rounded-full flex items-center justify-center ring-2 ${isArchived ? 'ring-[var(--nezuko-border)]' : ''}`}
                  style={{ 
                    background: `${iconColors[asset.iconColor || 'gray']}15`,
                    border: `1px solid ${iconColors[asset.iconColor || 'gray']}30`,
                  }}
                  whileHover={{ scale: 1.05 }}
                >
                  <IconComponent 
                    className="w-6 h-6" 
                    style={{ color: iconColors[asset.iconColor || 'gray'] }} 
                  />
                </motion.div>
              )}
              {asset.status === 'active' && !isArchived && (
                <motion.span 
                  className="absolute -bottom-1 -right-1 bg-blue-500 text-white rounded-full p-0.5 border-2 border-[var(--nezuko-surface)] shadow-lg"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <CheckCircle className="w-3 h-3" />
                </motion.span>
              )}
            </div>
            <div>
              <h3 
                className={cn(
                  "text-lg font-bold leading-tight transition-all duration-300",
                  isArchived ? "text-[var(--text-muted)]" : "hover:text-primary"
                )}
                style={{ color: isArchived ? undefined : 'var(--text-primary)' }}
              >
                {asset.name}
              </h3>
              <div className="flex gap-2 mt-2 flex-wrap">
                {asset.badges.map((badge, idx) => (
                  <AssetBadge key={idx} label={badge.label} type={badge.type} />
                ))}
              </div>
            </div>
          </div>
          {asset.status === 'restricted' && <AssetBadge label="Restricted" type="error" />}
          {asset.status === 'active' && asset.accessLevel && <AssetBadge label={asset.accessLevel} type="success" />}
          {isArchived && <AssetBadge label="Read Only" type="neutral" />}
        </div>

        <div className="mt-6">
          <p className="text-xs font-bold text-[var(--text-muted)] uppercase tracking-wider">Members</p>
          <div className="flex items-end justify-between mt-1">
            <motion.span 
              className="text-3xl font-bold font-mono tracking-tight origin-left"
              style={{ color: isArchived ? 'var(--text-muted)' : 'var(--text-primary)' }}
              whileHover={{ scale: isArchived ? 1 : 1.05 }}
            >
              {asset.members.toLocaleString()}
            </motion.span>
            <div className="flex flex-col items-end">
              {!isArchived && asset.membersChangeType !== 'neutral' ? (
                <svg 
                  className={cn(
                    "w-24 h-8 transition-all duration-300",
                    asset.membersChangeType === 'negative' ? "text-red-500" : "text-primary"
                  )} 
                  viewBox="0 0 100 40" 
                  preserveAspectRatio="none"
                >
                  <path 
                    d={asset.membersChangeType === 'positive' 
                      ? "M0 35 L 10 32 L 20 36 L 30 25 L 40 28 L 50 20 L 60 22 L 70 15 L 80 18 L 90 10 L 100 12" 
                      : "M0 30 L 20 32 L 40 25 L 60 28 L 80 20 L 100 25"
                    } 
                    fill="none" 
                    stroke="currentColor" 
                    strokeWidth="2" 
                  />
                </svg>
              ) : (
                <div className="w-24 h-8 flex items-center justify-end">
                  <div className="w-full h-0.5 bg-[var(--nezuko-border)]" />
                </div>
              )}
              <span className={cn(
                "text-[10px] font-mono mt-1 font-bold px-2 py-0.5 rounded-lg border",
                asset.membersChangeType === 'positive' ? 'bg-green-500/10 text-green-500 border-green-500/20' : 
                asset.membersChangeType === 'negative' ? 'bg-red-500/10 text-red-500 border-red-500/20' : 'bg-gray-500/10 text-[var(--text-muted)] border-gray-500/20'
              )}>
                {asset.membersChangeType === 'positive' ? '+' : ''}
                {asset.membersChange}% {isArchived ? 'Inactive' : 'this week'}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 pt-4 border-t border-[var(--nezuko-border)]/50 px-6 pb-6 flex items-center justify-between">
        <div className="flex items-center">
          {asset.adminAvatars ? (
            <div className="flex -space-x-2">
              {asset.adminAvatars.map((avatar, idx) => (
                <motion.img 
                  key={idx} 
                  src={avatar} 
                  alt="" 
                  className="w-8 h-8 rounded-full border-2 border-[var(--nezuko-surface)] ring-1 ring-[var(--nezuko-border)]"
                  whileHover={{ scale: 1.1, zIndex: 10 }}
                />
              ))}
              {asset.extraAdmins && (
                <div className="w-8 h-8 rounded-full border-2 border-[var(--nezuko-surface)] bg-white/10 ring-1 ring-[var(--nezuko-border)] flex items-center justify-center text-[10px] font-bold text-white">
                  +{asset.extraAdmins}
                </div>
              )}
            </div>
          ) : asset.isBotManaged ? (
            <div className="flex items-center text-xs text-[var(--text-muted)] font-medium">
              <Bot className="w-4 h-4 mr-1.5" />
              Bot Managed
            </div>
          ) : asset.accessLevel ? (
            <div className="flex items-center text-xs text-[var(--text-muted)] font-medium">
              <Lock className="w-4 h-4 mr-1.5" />
              {asset.accessLevel}
            </div>
          ) : isArchived ? (
            <div className="flex items-center text-xs text-[var(--text-muted)]">
              <Archive className="w-4 h-4 mr-1.5" />
              Archived {asset.archivedDate}
            </div>
          ) : null}
        </div>
        <motion.button 
          className={cn(
            "px-5 py-2.5 rounded-xl text-xs font-bold tracking-wide uppercase transition-all duration-300",
            isArchived
              ? "border border-[var(--nezuko-border)] text-[var(--text-muted)] hover:bg-[var(--nezuko-surface-hover)] hover:text-[var(--text-primary)]"
              : "bg-primary/10 border border-primary/30 text-primary hover:bg-primary hover:text-white"
          )}
          style={!isArchived ? { boxShadow: '0 0 15px hsl(var(--primary) / 0.2)' } : {}}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          {isArchived ? 'Restore' : 'Config'}
        </motion.button>
      </div>
    </TiltCard>
  );
}

// Connect New Asset Card
function ConnectNewAssetCard() {
  return (
    <motion.button 
      className="border-2 border-dashed border-[var(--nezuko-border)] hover:border-primary hover:bg-primary/5 rounded-2xl p-6 flex flex-col items-center justify-center min-h-[260px] group transition-all duration-500"
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      <motion.div 
        className="w-16 h-16 rounded-full flex items-center justify-center mb-4 bg-[var(--nezuko-surface-hover)] group-hover:bg-primary-gradient group-hover:text-white transition-all duration-500"
        whileHover={{ scale: 1.1, rotate: 90 }}
        transition={{ duration: 0.3 }}
      >
        <Plus className="w-8 h-8 text-[var(--text-muted)] group-hover:text-white transition-colors" />
      </motion.div>
      <h3 className="text-lg font-bold" style={{ color: 'var(--text-primary)' }}>Connect New Asset</h3>
      <p className="text-sm text-[var(--text-muted)] text-center mt-2 px-8 group-hover:text-[var(--text-secondary)] transition-colors">
        Add a Telegram group or channel to the dashboard
      </p>
    </motion.button>
  );
}

export default function Channels() {
  const [assets, setAssets] = useState<TelegramAsset[]>([]);
  const [activeTab, setActiveTab] = useState<'ALL' | 'SUPERVISING' | 'CHANNELS' | 'ARCHIVED'>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isSyncing, setIsSyncing] = useState(false);
  const { accentColor } = useTheme();

  const loadAssets = async () => {
    setIsLoading(true);
    const data = await mockApi.getTelegramAssets();
    setAssets(data);
    setIsLoading(false);
  };

  useEffect(() => {
    loadAssets();
  }, []);

  const handleSync = async () => {
    setIsSyncing(true);
    await mockApi.syncAssets();
    await loadAssets();
    setIsSyncing(false);
  };

  // Filter assets based on tab and search query
  const filteredAssets = useMemo(() => {
    let filtered = assets;
    
    // Filter by tab
    if (activeTab === 'ARCHIVED') {
      filtered = filtered.filter(a => a.status === 'archived');
    } else if (activeTab === 'CHANNELS') {
      filtered = filtered.filter(a => a.type === 'channel');
    } else if (activeTab === 'SUPERVISING') {
      filtered = filtered.filter(a => a.status === 'active');
    }
    
    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(asset => 
        asset.name.toLowerCase().includes(query) ||
        asset.type.toLowerCase().includes(query) ||
        asset.badges.some(b => b.label.toLowerCase().includes(query))
      );
    }
    
    return filtered;
  }, [assets, activeTab, searchQuery]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[80vh] w-full">
        <motion.div 
          className="w-12 h-12 border-4 border-primary/30 border-t-primary rounded-full"
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
        />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <FadeIn>
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h1 className="text-4xl md:text-5xl font-black tracking-tight mb-2" style={{ color: 'var(--text-primary)' }}>
              Channels & <span className="gradient-text">Groups</span>
            </h1>
            <p className="text-[var(--text-muted)] max-w-2xl">
              Manage permissions, configurations, and monitor health status across all your connected Telegram communities.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <motion.button 
              className="flex items-center px-4 py-2.5 glass rounded-xl text-sm font-medium text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:border-[var(--nezuko-border-hover)] transition-all duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Filter className="w-4 h-4 mr-2" />
              Filter
            </motion.button>
            <MagneticButton
              onClick={handleSync}
              disabled={isSyncing}
              className="flex items-center gap-2"
            >
              <motion.div
                animate={isSyncing ? { rotate: 360 } : { rotate: 0 }}
                transition={{ duration: 1, repeat: isSyncing ? Infinity : 0, ease: 'linear' }}
              >
                <RefreshCw className="w-4 h-4" />
              </motion.div>
              {isSyncing ? 'Syncing...' : 'Sync Assets'}
            </MagneticButton>
          </div>
        </header>
      </FadeIn>

      {/* Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <OverviewCard
          title="Total Audience"
          value={1.2}
          suffix="M"
          change="+12.5%"
          changeType="positive"
          icon={Users}
          gradientColor={accentColor}
          index={0}
        />
        <OverviewCard
          title="Active Channels"
          value={24}
          change="+2 new"
          changeType="positive"
          icon={Radio}
          gradientColor={accentColor}
          index={1}
        />
        <OverviewCard
          title="System Health"
          value={99.9}
          suffix="%"
          icon={CheckCircle}
          gradientColor={accentColor}
          index={2}
        />
      </div>

      {/* Search & Tabs */}
      <FadeIn delay={0.2}>
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 glass p-2 rounded-xl">
          {/* Normal Search Bar */}
          <div className="relative w-full md:w-96 group">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-muted)] group-focus-within:text-primary transition-colors" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search channels, groups..."
              className="w-full pl-10 pr-10 py-2.5 bg-black/10 border border-[var(--nezuko-border)] focus:border-primary/50 rounded-lg text-sm transition-all duration-300 focus:ring-2 focus:ring-primary/20"
              style={{ color: 'var(--text-primary)' }}
            />
            <AnimatePresence>
              {searchQuery && (
                <motion.button
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors w-5 h-5 flex items-center justify-center rounded-full hover:bg-white/10"
                >
                  ×
                </motion.button>
              )}
            </AnimatePresence>
          </div>
          
          {/* Tabs */}
          <div className="flex glass rounded-lg p-1 w-full md:w-auto overflow-x-auto">
            {(['ALL', 'SUPERVISING', 'CHANNELS', 'ARCHIVED'] as const).map((tab, idx) => (
              <motion.button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wide transition-all duration-300 whitespace-nowrap",
                  activeTab === tab
                    ? "bg-primary/20 text-primary border border-primary/20"
                    : "text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--nezuko-surface-hover)]"
                )}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
              >
                {tab}
              </motion.button>
            ))}
          </div>
        </div>
      </FadeIn>

      {/* Search Results Count */}
      <AnimatePresence>
        {searchQuery && (
          <motion.div 
            className="text-sm text-[var(--text-muted)]"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
          >
            Found <span className="text-primary font-medium">{filteredAssets.length}</span> result{filteredAssets.length !== 1 ? 's' : ''} for "{searchQuery}"
          </motion.div>
        )}
      </AnimatePresence>

      {/* Assets Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        <ConnectNewAssetCard />
        <AnimatePresence mode="popLayout">
          {filteredAssets.map((asset, idx) => (
            <motion.div
              key={asset.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ delay: idx * 0.05 }}
            >
              <AssetCard asset={asset} index={idx} />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Empty State */}
      <AnimatePresence>
        {filteredAssets.length === 0 && (
          <motion.div 
            className="flex flex-col items-center justify-center py-16 text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
          >
            <motion.div 
              className="w-16 h-16 rounded-full bg-[var(--nezuko-surface-hover)] flex items-center justify-center mb-4"
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <Search className="w-8 h-8 text-[var(--text-muted)]" />
            </motion.div>
            <h3 className="text-lg font-medium text-[var(--text-secondary)] mb-2">No results found</h3>
            <p className="text-sm text-[var(--text-muted)]">Try adjusting your search or filter criteria</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
