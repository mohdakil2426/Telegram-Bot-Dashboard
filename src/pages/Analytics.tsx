import { useEffect, useState } from 'react';
import { TrendingUp, TrendingDown, Download, Users, Terminal, AlertTriangle } from 'lucide-react';
import { mockApi } from '@/data/mockData';
import type { AnalyticsMetrics, SystemLog, EngagementData, CommandUsage } from '@/types';
import { cn } from '@/lib/utils';
import { useTheme } from '@/hooks/useTheme';
import TiltCard from '@/components/TiltCard';
import MagneticButton from '@/components/MagneticButton';
import { FadeIn } from '@/components/PageTransition';
import { motion, AnimatePresence } from 'framer-motion';
import {
  AreaChart,
  Area,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
} from 'recharts';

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

// Premium Stat Card (matching Dashboard style)
interface StatCardProps {
  title: string;
  value: number;
  change: number;
  changeLabel: string;
  icon: React.ElementType;
  gradientColor: string;
  index: number;
  suffix?: string;
}

function StatCard({ title, value, change, changeLabel, icon: Icon, gradientColor, index, suffix = '' }: StatCardProps) {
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
        
        <div className="flex items-center gap-3">
          <motion.span 
            className={cn(
              "inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-bold border",
              change >= 0 
                ? "bg-green-500/10 text-green-500 border-green-500/20" 
                : "bg-red-500/10 text-red-500 border-red-500/20"
            )}
            whileHover={{ scale: 1.05 }}
          >
            {change >= 0 ? <TrendingUp className="w-3 h-3 mr-1" /> : <TrendingDown className="w-3 h-3 mr-1" />}
            {change >= 0 ? '+' : ''}{Math.abs(change)}%
          </motion.span>
          <span className="text-xs text-[var(--text-muted)]">{changeLabel}</span>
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
            <linearGradient id={`analytics-grad-${index}`} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor={gradientColor} stopOpacity="0.3" />
              <stop offset="100%" stopColor={gradientColor} stopOpacity="0" />
            </linearGradient>
          </defs>
          <path 
            d="M0 35 Q 15 30, 30 25 T 60 20 T 100 5 V 40 H 0 Z" 
            fill={`url(#analytics-grad-${index})`}
          />
        </svg>
      </div>
    </TiltCard>
  );
}

// Log Level Badge
function LogLevelBadge({ level }: { level: SystemLog['level'] }) {
  const { resolvedTheme } = useTheme();
  
  const styles = {
    INFO: resolvedTheme === 'dark' 
      ? 'bg-green-500/10 text-green-400 border-green-500/20 hover:bg-green-500/20' 
      : 'bg-green-100 text-green-700 border-green-200 hover:bg-green-200',
    DEBUG: resolvedTheme === 'dark' 
      ? 'bg-blue-500/10 text-blue-400 border-blue-500/20 hover:bg-blue-500/20' 
      : 'bg-blue-100 text-blue-700 border-blue-200 hover:bg-blue-200',
    WARN: resolvedTheme === 'dark' 
      ? 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20 hover:bg-yellow-500/20' 
      : 'bg-yellow-100 text-yellow-700 border-yellow-200 hover:bg-yellow-200',
    ERROR: resolvedTheme === 'dark' 
      ? 'bg-red-500/10 text-red-400 border-red-500/20 hover:bg-red-500/20' 
      : 'bg-red-100 text-red-700 border-red-200 hover:bg-red-200',
  };

  return (
    <span className={cn("px-2.5 py-1 rounded-lg text-[10px] font-bold border transition-all duration-200 cursor-default", styles[level])}>
      {level}
    </span>
  );
}

// Premium Chart Card
interface ChartCardProps {
  title: string;
  subtitle: string;
  children: React.ReactNode;
  className?: string;
  index?: number;
}

function ChartCard({ title, subtitle, children, className, index = 0 }: ChartCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const { accentColor } = useTheme();
  
  return (
    <TiltCard 
      className={cn("p-6", className)}
      index={index}
      glowColor={`${accentColor}15`}
    >
      <div 
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Purple Glow */}
        <motion.div 
          className="absolute -top-20 -right-20 w-40 h-40 rounded-full blur-3xl"
          animate={{ opacity: isHovered ? 0.4 : 0.1 }}
          transition={{ duration: 0.7 }}
          style={{ background: accentColor }}
        />
        
        <div className="relative z-10">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h3 className="text-lg font-bold" style={{ color: 'var(--text-primary)' }}>{title}</h3>
              <p className="text-xs text-[var(--text-muted)] mt-0.5">{subtitle}</p>
            </div>
          </div>
          {children}
        </div>
      </div>
    </TiltCard>
  );
}

// Custom Tooltip
function CustomTooltip({ active, payload, label }: { active?: boolean; payload?: Array<{value: number; color?: string; name?: string}>; label?: string }) {
  if (active && payload && payload.length) {
    return (
      <div className="bg-[var(--nezuko-surface)] border border-[var(--nezuko-border)] rounded-xl p-3 shadow-xl">
        <p className="text-xs text-[var(--text-muted)] mb-1">{label}</p>
        {payload.map((entry, idx) => (
          <div key={idx} className="flex items-center gap-2">
            {entry.color && (
              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color }} />
            )}
            <p className="text-sm font-semibold" style={{ color: entry.color || 'var(--text-primary)' }}>
              {entry.name && <span className="text-[var(--text-muted)] mr-1">{entry.name}:</span>}
              {entry.value}
            </p>
          </div>
        ))}
      </div>
    );
  }
  return null;
}

export default function Analytics() {
  const [metrics, setMetrics] = useState<AnalyticsMetrics | null>(null);
  const [logs, setLogs] = useState<SystemLog[]>([]);
  const [engagement, setEngagement] = useState<EngagementData | null>(null);
  const [commandUsage, setCommandUsage] = useState<CommandUsage[]>([]);
  const [timeRange, setTimeRange] = useState<'24h' | '7d' | '30d'>('24h');
  const [logFilter, setLogFilter] = useState<'ALL' | 'INFO' | 'WARN' | 'ERROR'>('ALL');
  const [isLoading, setIsLoading] = useState(true);
  const [isExporting, setIsExporting] = useState(false);
  const { accentColor, resolvedTheme } = useTheme();

  useEffect(() => {
    const loadData = async () => {
      setIsLoading(true);
      const [metricsData, logsData, engagementData] = await Promise.all([
        mockApi.getAnalyticsMetrics(),
        mockApi.getSystemLogs(),
        mockApi.getEngagementData(),
      ]);
      setMetrics(metricsData);
      setLogs(logsData);
      setEngagement(engagementData);
      setCommandUsage([
        { category: 'Music', percentage: 40, color: accentColor },
        { category: 'Mod', percentage: 30, color: `${accentColor}cc` },
        { category: 'Fun', percentage: 20, color: `${accentColor}99` },
        { category: 'Eco', percentage: 10, color: `${accentColor}66` },
      ]);
      setIsLoading(false);
    };
    loadData();
  }, [accentColor]);

  const handleExport = async () => {
    setIsExporting(true);
    await mockApi.exportReport();
    setTimeout(() => setIsExporting(false), 1500);
  };

  const filteredLogs = logFilter === 'ALL' 
    ? logs 
    : logs.filter(log => log.level === logFilter || (logFilter === 'INFO' && log.level === 'DEBUG'));

  const pieData = commandUsage.map(cmd => ({
    name: cmd.category,
    value: cmd.percentage,
    color: cmd.color,
  }));

  // Combine engagement data for chart
  const combinedData = engagement ? engagement.events.map((e, i) => ({
    time: e.time,
    events: e.value,
    users: engagement.users[i]?.value || 0,
  })) : [];

  if (isLoading || !metrics || !engagement) {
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
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <h1 className="text-4xl md:text-5xl font-black tracking-tight mb-2" style={{ color: 'var(--text-primary)' }}>
              Analytics <span className="gradient-text">Overview</span>
            </h1>
            <p className="text-[var(--text-muted)]">Real-time system performance and engagement metrics.</p>
          </div>
          <div className="flex items-center gap-4">
            {/* Time Range */}
            <div className="glass p-1 rounded-xl flex text-xs font-medium">
              {(['24h', '7d', '30d'] as const).map((range, idx) => (
                <motion.button
                  key={range}
                  onClick={() => setTimeRange(range)}
                  className={cn(
                    "px-4 py-2 rounded-lg transition-all duration-300",
                    timeRange === range 
                      ? 'bg-primary text-white' 
                      : 'text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--nezuko-surface-hover)]'
                  )}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                >
                  {range}
                </motion.button>
              ))}
            </div>
            <MagneticButton 
              variant="primary"
              onClick={handleExport}
              disabled={isExporting}
            >
              {isExporting ? (
                <motion.div 
                  className="w-4 h-4 border-2 border-current border-t-transparent rounded-full"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                />
              ) : (
                <Download className="w-4 h-4" />
              )}
              Export Report
            </MagneticButton>
          </div>
        </div>
      </FadeIn>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <StatCard
          title="Total Active Users"
          value={metrics.totalActiveUsers}
          change={metrics.activeUsersChange}
          changeLabel="vs last period"
          icon={Users}
          gradientColor={accentColor}
          index={0}
        />
        <StatCard
          title="Commands Executed"
          value={metrics.commandsExecuted}
          change={metrics.commandsChange}
          changeLabel="vs last period"
          icon={Terminal}
          gradientColor={accentColor}
          index={1}
        />
        <StatCard
          title="System Error Rate"
          value={metrics.errorRate}
          change={metrics.errorRateChange}
          changeLabel="Improvement"
          icon={AlertTriangle}
          gradientColor={accentColor}
          index={2}
          suffix="%"
        />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Engagement Trends */}
        <ChartCard
          title="Engagement Trends"
          subtitle="Events volume over time"
          className="lg:col-span-2"
          index={0}
        >
          <div className="flex items-center gap-3 text-xs mb-4">
            <div className="flex items-center gap-1.5">
              <motion.span 
                className="w-2.5 h-2.5 rounded-full"
                style={{ backgroundColor: accentColor, boxShadow: `0 0 8px ${accentColor}` }}
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              <span className="text-[var(--text-muted)]">Events</span>
            </div>
            <div className="flex items-center gap-1.5">
              <motion.span 
                className="w-2.5 h-2.5 rounded-full bg-white/50"
                style={{ boxShadow: '0 0 8px rgba(255, 255, 255, 0.4)' }}
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
              />
              <span className="text-[var(--text-muted)]">Users</span>
            </div>
          </div>
          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={combinedData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="purpleGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={accentColor} stopOpacity={resolvedTheme === 'dark' ? 0.4 : 0.25} />
                    <stop offset="100%" stopColor={accentColor} stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="cyanGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#ffffff" stopOpacity={resolvedTheme === 'dark' ? 0.3 : 0.2} />
                    <stop offset="100%" stopColor="#ffffff" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <Tooltip content={<CustomTooltip />} />
                <Area
                  type="monotone"
                  dataKey="events"
                  name="Events"
                  stroke={accentColor}
                  strokeWidth={3}
                  fill="url(#purpleGrad)"
                />
                <Area
                  type="monotone"
                  dataKey="users"
                  name="Users"
                  stroke="#ffffff"
                  strokeOpacity={0.6}
                  strokeWidth={2}
                  fill="url(#cyanGrad)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-between mt-3 text-xs text-[var(--text-muted)] font-mono">
            {['00:00', '04:00', '08:00', '12:00', '16:00', '20:00', '23:59'].map((time) => (
              <motion.span 
                key={time} 
                className="hover:text-primary transition-colors cursor-default"
                whileHover={{ scale: 1.1 }}
              >
                {time}
              </motion.span>
            ))}
          </div>
        </ChartCard>

        {/* Command Usage */}
        <ChartCard
          title="Command Usage"
          subtitle="Distribution by category"
          index={1}
        >
          <div className="flex-1 flex flex-col items-center justify-center relative py-4">
            <div className="relative w-44 h-44">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={45}
                    outerRadius={65}
                    startAngle={90}
                    endAngle={-270}
                    dataKey="value"
                    stroke="none"
                  >
                    {pieData.map((entry) => (
                      <Cell 
                        key={`cell-${entry.name}`} 
                        fill={entry.color} 
                        className="transition-all duration-300 hover:opacity-80"
                      />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomTooltip />} />
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>Top</span>
                <span className="text-xs text-[var(--text-muted)]">Categories</span>
              </div>
            </div>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-3">
            {commandUsage.map((cmd) => (
              <motion.div 
                key={cmd.category} 
                className="flex items-start gap-2 group cursor-default"
                whileHover={{ x: 5 }}
              >
                <motion.span 
                  className="w-3 h-3 mt-1 rounded-full" 
                  style={{ backgroundColor: cmd.color, boxShadow: `0 0 6px ${cmd.color}` }}
                  whileHover={{ scale: 1.25 }}
                />
                <div>
                  <p className="text-xs font-medium" style={{ color: 'var(--text-primary)' }}>{cmd.category}</p>
                  <p className="text-[10px] text-[var(--text-muted)]">{cmd.percentage}%</p>
                </div>
              </motion.div>
            ))}
          </div>
        </ChartCard>
      </div>

      {/* System Logs */}
      <TiltCard className="p-6" index={3}>
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
          <div className="flex items-center gap-3">
            <div className="relative flex h-3 w-3">
              <motion.span 
                className="absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"
                animate={{ scale: [1, 2, 1], opacity: [0.75, 0, 0.75] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500" style={{ boxShadow: '0 0 8px rgba(34, 197, 94, 0.5)' }} />
            </div>
            <h3 className="text-lg font-bold uppercase tracking-wider" style={{ color: 'var(--text-primary)' }}>System Logs</h3>
          </div>
          <div className="flex glass rounded-lg p-1">
            {(['ALL', 'INFO', 'WARN', 'ERROR'] as const).map((filter, idx) => (
              <motion.button
                key={filter}
                onClick={() => setLogFilter(filter)}
                className={cn(
                  "px-4 py-1.5 text-xs font-bold rounded-lg transition-all duration-300",
                  logFilter === filter
                    ? 'text-white bg-primary'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--nezuko-surface-hover)]'
                )}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
              >
                {filter}
              </motion.button>
            ))}
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <tbody className="font-mono text-sm">
              <AnimatePresence>
                {filteredLogs.map((log, idx) => (
                  <motion.tr 
                    key={log.id} 
                    className="border-b border-[var(--nezuko-border)]/50 hover:bg-[var(--nezuko-surface-hover)] transition-all duration-200 group"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    transition={{ delay: idx * 0.05 }}
                  >
                    <td className="py-3.5 px-3 text-[var(--text-muted)] w-32 group-hover:text-[var(--text-secondary)] transition-colors">{log.timestamp}</td>
                    <td className="py-3.5 px-3 w-24">
                      <LogLevelBadge level={log.level} />
                    </td>
                    <td className="py-3.5 px-3" style={{ color: 'var(--text-primary)' }}>
                      {log.message.includes('shard_02') ? (
                        <>
                          <span className="text-red-500">Database connection timeout:</span>
                          {' '}shard_02 failed to respond in 5000ms. Retrying...
                        </>
                      ) : log.message.includes('guild_settings') ? (
                        <>
                          Cache refresh triggered for key:{' '}
                          <span className="text-blue-500">guild_settings_8492</span>
                        </>
                      ) : log.message.includes('/v1/guilds') ? (
                        <>
                          API rate limit approaching on endpoint{' '}
                          <span className="text-yellow-600">/v1/guilds</span> (85% capacity).
                        </>
                      ) : (
                        log.message
                      )}
                    </td>
                  </motion.tr>
                ))}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
      </TiltCard>
    </div>
  );
}
