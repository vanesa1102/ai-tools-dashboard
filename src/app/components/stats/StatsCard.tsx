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
  purple: 'bg-purple-100 dark:bg-purple-900 text-purple-700 dark:text-purple-300',
  green: 'bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300',
  blue: 'bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300',
};

export function StatsCard({ title, value, subtitle, badge }: StatsCardProps) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700 hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between mb-4">
        <h4 className="font-medium text-gray-700 dark:text-gray-300">{title}</h4>
        {badge && (
          <span className={`px-3 py-1 text-xs font-medium rounded-full ${badgeStyles[badge.variant]}`}>
            {badge.text}
          </span>
        )}
      </div>
      <p className="text-2xl font-semibold text-gray-900 dark:text-white mb-1">{value}</p>
      <p className="text-sm text-gray-500 dark:text-gray-400">{subtitle}</p>
    </div>
  );
}
