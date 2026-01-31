// User Types
export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: 'Super Admin' | 'Administrator' | 'Moderator';
  status: 'online' | 'offline' | 'away';
}

// Dashboard Stats
export interface DashboardStats {
  totalGroups: number;
  totalGroupsChange: number;
  activeChannels: number;
  activeChannelsChange: number;
  verifications: number;
  verificationsChange: number;
  successRate: number;
  successRateChange: number;
}

// Chart Data
export interface ChartDataPoint {
  time: string;
  value: number;
  value2?: number;
}

export interface StatusBreakdown {
  verified: number;
  pending: number;
  failed: number;
}

// Activity Log
export interface ActivityLog {
  id: string;
  type: 'success' | 'info' | 'warning' | 'error';
  title: string;
  description: string;
  timestamp: string;
}

// System Log
export interface SystemLog {
  id: string;
  level: 'INFO' | 'DEBUG' | 'WARN' | 'ERROR';
  message: string;
  timestamp: string;
  details?: string;
}

// Telegram Group/Channel
export interface TelegramAsset {
  id: string;
  name: string;
  type: 'channel' | 'supergroup';
  avatar?: string;
  icon?: string;
  iconColor?: string;
  members: number;
  membersChange: number;
  membersChangeType: 'positive' | 'negative' | 'neutral';
  badges: Badge[];
  status: 'active' | 'restricted' | 'archived';
  accessLevel?: string;
  adminAvatars?: string[];
  extraAdmins?: number;
  isBotManaged?: boolean;
  archivedDate?: string;
}

export interface Badge {
  label: string;
  type: 'primary' | 'success' | 'warning' | 'error' | 'info' | 'neutral';
}

// Analytics
export interface AnalyticsMetrics {
  totalActiveUsers: number;
  activeUsersChange: number;
  commandsExecuted: number;
  commandsChange: number;
  errorRate: number;
  errorRateChange: number;
}

export interface CommandUsage {
  category: string;
  percentage: number;
  color: string;
}

// Engagement Data
export interface EngagementData {
  events: ChartDataPoint[];
  users: ChartDataPoint[];
}

// Auth
export interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
  token: string | null;
}
