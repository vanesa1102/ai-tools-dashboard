import { describe, it, expect } from 'vitest';
import { render, screen } from '../../../../test/test-utils';
import { StatsCard } from '../StatsCard';

describe('StatsCard', () => {
  it('renders label and value correctly', () => {
    render(
      <StatsCard
        label="Most Popular Tool"
        value="ChatGPT"
      />
    );

    expect(screen.getByText('Most Popular Tool')).toBeInTheDocument();
    expect(screen.getByText('ChatGPT')).toBeInTheDocument();
  });

  it('renders with custom color', () => {
    const { container } = render(
      <StatsCard
        label="Fastest Growing"
        value="Gemini"
        color="text-green-600"
      />
    );

    const valueElement = screen.getByText('Gemini');
    expect(valueElement).toHaveClass('text-green-600');
  });

  it('renders subtitle when provided', () => {
    render(
      <StatsCard
        label="Active Users"
        value="125"
        subtitle="users"
      />
    );

    expect(screen.getByText('users')).toBeInTheDocument();
  });
});
