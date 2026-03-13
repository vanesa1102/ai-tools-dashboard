import { Users, TrendingUp, Zap, Target } from 'lucide-react';
import { KPICard } from './KPICard';
import { useTranslation } from '../../../contexts/LanguageContext';
import type { KPIMetrics } from '../../../types';

interface KPISectionProps {
  metrics: KPIMetrics;
}

export function KPISection({ metrics }: KPISectionProps) {
  const { t } = useTranslation();
  
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      <KPICard
        title={t.dashboard.totalActiveUsers}
        value={metrics.totalActiveUsers.toLocaleString()}
        change={metrics.changes.totalActiveUsers}
        icon={Users}
        iconColor="text-purple-600"
        iconBg="bg-purple-100"
      />
      <KPICard
        title={t.dashboard.adoptionRate}
        value={`${metrics.adoptionRate}%`}
        change={metrics.changes.adoptionRate}
        icon={TrendingUp}
        iconColor="text-blue-600"
        iconBg="bg-blue-100"
      />
      <KPICard
        title={t.dashboard.activeTools}
        value={metrics.activeTools}
        change={metrics.changes.activeTools}
        icon={Zap}
        iconColor="text-green-600"
        iconBg="bg-green-100"
      />
      <KPICard
        title={t.dashboard.engagementScore}
        value={metrics.engagementScore}
        change={metrics.changes.engagementScore}
        icon={Target}
        iconColor="text-orange-600"
        iconBg="bg-orange-100"
      />
    </div>
  );
}
