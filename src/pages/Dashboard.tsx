import { useEffect, useState } from 'react';
import { Search, Bell, Plus, TrendingUp, Users, Tag, Verified, Zap, Sparkles, Activity } from 'lucide-react';
import { mockApi } from '@/data/mockData';
import type { DashboardStats, ChartDataPoint, ActivityLog } from '@/types';
import { useTheme } from '@/hooks/useTheme';
import TiltCard from '@/components/TiltCard';
import MagneticButton from '@/components/MagneticButton';
import { FadeIn, Floating } from '@/components/PageTransition';
import { motion } from 'framer-motion';
import {
  AreaChart,
  Area,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
} from 'recharts';

// Animated Counter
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

// Stat Card Component
interface StatCardProps {
  title: string;
  value: number;
  prefix?: string;
  suffix?: string;
  change: number;
  icon: React.ElementType;
  gradientColor: string;
  index: number;
}

function StatCard({ title, value, prefix = '', suffix = '', change, icon: Icon, gradientColor, index }: StatCardProps) {
  return (
    <TiltCard index={index} className="group" glowColor={`${gradientColor}20`}>
      <div className="p-6 relative z-10">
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
          <AnimatedCounter value={value} prefix={prefix} suffix={suffix} />
        </motion.h2>
        
        <div className="flex items-center gap-3">
          <motion.span 
            className="inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-bold border"
            style={{ 
              background: `${gradientColor}15`,
              borderColor: `${gradientColor}30`,
              color: gradientColor
            }}
            whileHover={{ scale: 1.05 }}
          >
            <TrendingUp className="w-3 h-3 mr-1" />
            +{change}%
          </motion.span>
          <span className="text-xs text-[var(--text-muted)]">vs last month</span>
        </div>
        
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
            <linearGradient id={`grad-${index}`} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor={gradientColor} stopOpacity="0.3" />
              <stop offset="100%" stopColor={gradientColor} stopOpacity="0" />
            </linearGradient>
          </defs>
          <path 
            d="M0 35 Q 15 30, 30 25 T 60 20 T 100 5 V 40 H 0 Z" 
            fill={`url(#grad-${index})`}
          />
        </svg>
      </div>
    </TiltCard>
  );
}

// Activity Item with Animation
interface ActivityItemProps {
  activity: ActivityLog;
  index: number;
}

function ActivityItem({ activity, index }: ActivityItemProps) {
  const colors = {
    success: { bg: 'bg-green-500', glow: 'shadow-green-500/50' },
    info: { bg: 'bg-purple-500', glow: 'shadow-purple-500/50' },
    warning: { bg: 'bg-yellow-500', glow: 'shadow-yellow-500/50' },
    error: { bg: 'bg-red-500', glow: 'shadow-red-500/50' },
  };

  const color = colors[activity.type];

  return (
    <motion.div 
      className="relative pl-10 py-4 group hover:bg-white/5 rounded-xl transition-colors cursor-pointer"
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.3 + index * 0.08, type: 'spring', stiffness: 300, damping: 25 }}
      whileHover={{ x: 5 }}
    >
      {/* Timeline Line */}
      <div className="absolute left-4 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-[var(--nezuko-border)] to-transparent" />
      
      {/* Dot with Pulse */}
      <div className={`absolute left-2.5 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full ${color.bg} ${color.glow} shadow-lg`}>
        <span className={`absolute inset-0 rounded-full ${color.bg} animate-ping opacity-75`} />
      </div>
      
      <div className="flex justify-between items-start">
        <div className="flex-1">
          <p className="text-sm font-medium text-[var(--text-primary)] group-hover:text-primary transition-colors" 
             dangerouslySetInnerHTML={{ __html: activity.title }} />
          <p className="text-xs text-[var(--text-muted)] mt-1" dangerouslySetInnerHTML={{ __html: activity.description }} />
        </div>
        <span className="text-xs font-mono text-[var(--text-muted)] ml-4">{activity.timestamp}</span>
      </div>
    </motion.div>
  );
}

// Custom Tooltip
function CustomTooltip({ active, payload, label }: { active?: boolean; payload?: any[]; label?: string }) {
  if (active && payload && payload.length) {
    return (
      <div className="bg-[var(--nezuko-surface)] border border-[var(--nezuko-border)] rounded-xl p-3 shadow-2xl backdrop-blur-xl">
        <p className="text-xs text-[var(--text-muted)] mb-1">{label}</p>
        {payload.map((entry, idx) => (
          <div key={idx} className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color }} />
            <p className="text-sm font-semibold" style={{ color: entry.color }}>
              {entry.value}
            </p>
          </div>
        ))}
      </div>
    );
  }
  return null;
}

export default function Dashboard() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [trends, setTrends] = useState<ChartDataPoint[]>([]);
  const [activities, setActivities] = useState<ActivityLog[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [notificationCount, setNotificationCount] = useState(3);
  const { accentColor } = useTheme();

  useEffect(() => {
    const loadData = async () => {
      setIsLoading(true);
      const [statsData, trendsData, activityData] = await Promise.all([
        mockApi.getDashboardStats(),
        mockApi.getVerificationTrends(),
        mockApi.getRecentActivity(),
      ]);
      setStats(statsData);
      setTrends(trendsData);
      setActivities(activityData);
      setIsLoading(false);
    };
    loadData();
  }, []);

  const pieData = [
    { name: 'Verified', value: 76, color: accentColor },
    { name: 'Pending', value: 18, color: '#f59e0b' },
    { name: 'Failed', value: 6, color: '#ef4444' },
  ];

  if (isLoading || !stats) {
    return (
      <div className="flex items-center justify-center h-96">
        <motion.div 
          className="relative"
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
        >
          <div className="w-16 h-16 border-4 border-primary/20 border-t-primary rounded-full" />
        </motion.div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Epic Header */}
      <FadeIn>
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <Floating amplitude={3} duration={3}>
                <div className="relative">
                  <Activity className="w-5 h-5 text-green-500" />
                  <motion.span 
                    className="absolute inset-0 w-5 h-5 bg-green-500 rounded-full"
                    animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                </div>
              </Floating>
              <span className="text-xs font-mono text-[var(--text-muted)] uppercase tracking-widest">System Online</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-black tracking-tight mb-2" style={{ color: 'var(--text-primary)' }}>
              Dashboard <span className="gradient-text">Overview</span>
            </h1>
            <p className="text-[var(--text-muted)]">Real-time monitoring and analytics for your Telegram bot infrastructure.</p>
          </div>
          
          <div className="flex items-center gap-3">
            <motion.button 
              className="w-12 h-12 flex items-center justify-center rounded-xl glass text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors group"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <Search className="w-5 h-5 transition-transform group-hover:rotate-12" />
            </motion.button>
            <motion.button 
              className="relative w-12 h-12 flex items-center justify-center rounded-xl glass text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors group"
              onClick={() => setNotificationCount(0)}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <Bell className="w-5 h-5 transition-transform group-hover:rotate-12" />
              {notificationCount > 0 && (
                <motion.span 
                  className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-br from-red-500 to-pink-500 text-white text-xs font-bold rounded-full flex items-center justify-center border-2 border-[var(--nezuko-bg)]"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 500, damping: 15 }}
                >
                  {notificationCount}
                </motion.span>
              )}
            </motion.button>
            <MagneticButton 
              variant="primary"
              className="flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold"
            >
              <Plus className="w-4 h-4" />
              New Bot
            </MagneticButton>
          </div>
        </div>
      </FadeIn>

      {/* Stats Grid with 3D Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
        <StatCard
          title="Total Groups"
          value={stats.totalGroups}
          change={stats.totalGroupsChange}
          icon={Users}
          gradientColor="#a855f7"
          index={0}
        />
        <StatCard
          title="Active Channels"
          value={stats.activeChannels}
          change={stats.activeChannelsChange}
          icon={Tag}
          gradientColor="#3b82f6"
          index={1}
        />
        <StatCard
          title="Verifications"
          value={Math.round(stats.verifications / 1000)}
          suffix="k"
          change={stats.verificationsChange}
          icon={Verified}
          gradientColor="#ec4899"
          index={2}
        />
        <StatCard
          title="Success Rate"
          value={stats.successRate}
          suffix="%"
          change={stats.successRateChange}
          icon={Zap}
          gradientColor="#f97316"
          index={3}
        />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Verification Trends */}
        <TiltCard className="lg:col-span-2 p-6" index={4} glowColor={`${accentColor}15`}>
          <div className="flex justify-between items-start mb-6">
            <div>
              <h3 className="text-xl font-bold text-[var(--text-primary)]">Verification Trends</h3>
              <p className="text-sm text-[var(--text-muted)]">Volume over last 24 hours</p>
            </div>
            <div className="flex gap-2">
              {['1H', '24H', '7D', '30D'].map((period, idx) => (
                <motion.button 
                  key={period}
                  className="px-3 py-1.5 rounded-lg text-xs font-medium glass hover:bg-primary/10 hover:text-primary transition-all"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + idx * 0.05 }}
                >
                  {period}
                </motion.button>
              ))}
            </div>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trends} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="trendGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={accentColor} stopOpacity="0.4" />
                    <stop offset="100%" stopColor={accentColor} stopOpacity="0" />
                  </linearGradient>
                </defs>
                <Tooltip content={<CustomTooltip />} />
                <Area
                  type="monotone"
                  dataKey="value"
                  stroke={accentColor}
                  strokeWidth={3}
                  fill="url(#trendGradient)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </TiltCard>

        {/* Status Breakdown */}
        <TiltCard className="p-6" index={5} glowColor={`${accentColor}10`}>
          <div className="mb-4">
            <h3 className="text-xl font-bold text-[var(--text-primary)]">Status Breakdown</h3>
            <p className="text-sm text-[var(--text-muted)]">Real-time gateway status</p>
          </div>
          <div className="flex flex-col items-center">
            <div className="relative w-48 h-48">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={75}
                    startAngle={90}
                    endAngle={-270}
                    dataKey="value"
                    stroke="none"
                  >
                    {pieData.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} className="hover:opacity-80 transition-opacity" />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <motion.div
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 4, repeat: Infinity }}
                >
                  <Sparkles className="w-6 h-6 text-primary mb-1" />
                </motion.div>
                <span className="text-4xl font-black text-[var(--text-primary)]">98%</span>
                <span className="text-xs text-[var(--text-muted)] uppercase tracking-wider">Active</span>
              </div>
            </div>
            <div className="w-full space-y-3 mt-4">
              {pieData.map((item) => (
                <motion.div 
                  key={item.name} 
                  className="flex items-center justify-between group cursor-pointer"
                  whileHover={{ x: 5 }}
                >
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color, boxShadow: `0 0 10px ${item.color}` }} />
                    <span className="text-sm text-[var(--text-secondary)] group-hover:text-[var(--text-primary)] transition-colors">{item.name}</span>
                  </div>
                  <span className="font-bold text-[var(--text-primary)]">{item.value}%</span>
                </motion.div>
              ))}
            </div>
          </div>
        </TiltCard>
      </div>

      {/* Recent Activity */}
      <TiltCard className="p-8" index={6}>
        <div className="flex justify-between items-center mb-6">
          <div>
            <h3 className="text-xl font-bold text-[var(--text-primary)]">Recent Activity</h3>
            <p className="text-sm text-[var(--text-muted)]">Latest events from your bot</p>
          </div>
          <motion.button 
            className="text-sm font-medium text-primary hover:opacity-80 transition-all"
            whileHover={{ scale: 1.05, x: 5 }}
            whileTap={{ scale: 0.95 }}
          >
            View All Logs →
          </motion.button>
        </div>
        <div className="space-y-2">
          {activities.map((activity, idx) => (
            <ActivityItem key={activity.id} activity={activity} index={idx} />
          ))}
        </div>
      </TiltCard>
    </div>
  );
}
