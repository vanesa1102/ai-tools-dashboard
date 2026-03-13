interface StatsCardProps {
  title: string;
  value: string | number;
  subtitle: string;
  badge?: {
    text: string;
    variant: 'purple' | 'green' | 'blue';
  };
}

const badgeStyles = {
  purple: 'bg-purple-100 text-purple-700',
  green: 'bg-green-100 text-green-700',
  blue: 'bg-blue-100 text-blue-700',
};

export function StatsCard({ title, value, subtitle, badge }: StatsCardProps) {
  return (
    <div className="bg-white rounded-lg p-6 border border-gray-200 hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between mb-4">
        <h4 className="font-medium text-gray-700">{title}</h4>
        {badge && (
          <span className={`px-3 py-1 text-xs font-medium rounded-full ${badgeStyles[badge.variant]}`}>
            {badge.text}
          </span>
        )}
      </div>
      <p className="text-2xl font-semibold text-gray-900 mb-1">{value}</p>
      <p className="text-sm text-gray-500">{subtitle}</p>
    </div>
  );
}
