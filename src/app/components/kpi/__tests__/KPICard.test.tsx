import { describe, it, expect } from 'vitest';
import { render, screen } from '../../../../test/test-utils';
import { KPICard } from '../KPICard';
import { TrendingUp } from 'lucide-react';

describe('KPICard', () => {
  it('renders title and value correctly', () => {
    render(
      <KPICard
        title="Total Users"
        value="150"
        icon={TrendingUp}
        trend="up"
        trendValue="+12%"
      />
    );

    expect(screen.getByText('Total Users')).toBeInTheDocument();
    expect(screen.getByText('150')).toBeInTheDocument();
  });

  it('displays positive trend correctly', () => {
    render(
      <KPICard
        title="Active Users"
        value="85"
        icon={TrendingUp}
        trend="up"
        trendValue="+15%"
      />
    );

    expect(screen.getByText('+15%')).toBeInTheDocument();
  });

  it('displays negative trend correctly', () => {
    render(
      <KPICard
        title="Inactive Users"
        value="10"
        icon={TrendingUp}
        trend="down"
        trendValue="-5%"
      />
    );

    expect(screen.getByText('-5%')).toBeInTheDocument();
  });

  it('renders without trend when not provided', () => {
    render(
      <KPICard
        title="Team Size"
        value="150"
        icon={TrendingUp}
      />
    );

    expect(screen.getByText('Team Size')).toBeInTheDocument();
    expect(screen.getByText('150')).toBeInTheDocument();
  });

  it('renders subtitle when provided', () => {
    render(
      <KPICard
        title="Daily Users"
        value="85"
        subtitle="active today"
        icon={TrendingUp}
      />
    );

    expect(screen.getByText('active today')).toBeInTheDocument();
  });
});
