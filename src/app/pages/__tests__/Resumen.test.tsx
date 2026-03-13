import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '../../../../test/test-utils';
import { Resumen } from '../Resumen';
import * as useResumenDataHook from '../../../hooks/useResumenData';

vi.mock('../../../hooks/useResumenData');

describe('Resumen Page', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('shows loading skeleton while data is loading', () => {
    vi.spyOn(useResumenDataHook, 'useResumenData').mockReturnValue({
      executiveSummary: null,
      toolsSummary: null,
      loading: true,
      error: null,
      refetch: vi.fn(),
    });

    render(<Resumen />);

    // Loading skeleton should be visible
    expect(screen.getByTestId('resumen-skeleton')).toBeInTheDocument();
  });

  it('shows error state when there is an error', () => {
    const mockRefetch = vi.fn();
    
    vi.spyOn(useResumenDataHook, 'useResumenData').mockReturnValue({
      executiveSummary: null,
      toolsSummary: null,
      loading: false,
      error: 'Failed to load data',
      refetch: mockRefetch,
    });

    render(<Resumen />);

    expect(screen.getByText(/error/i)).toBeInTheDocument();
  });

  it('shows empty state when no data is available', () => {
    vi.spyOn(useResumenDataHook, 'useResumenData').mockReturnValue({
      executiveSummary: null,
      toolsSummary: null,
      loading: false,
      error: null,
      refetch: vi.fn(),
    });

    render(<Resumen />);

    expect(screen.getByText(/no hay datos disponibles/i)).toBeInTheDocument();
  });

  it('renders executive summary and tools when data is loaded', async () => {
    const mockExecutiveSummary = {
      teamSize: 150,
      dailyUsers: 85,
      dailyUsersPercentage: 56.7,
      frequentUsers: 45,
      frequentUsersPercentage: 30,
      lowUsers: 15,
      lowUsersPercentage: 10,
      noUseUsers: 5,
      noUseUsersPercentage: 3.3,
      adoptionRate: 96.7,
      dailyGrowth: 12.5,
      userDistribution: {
        daily: 85,
        frequent: 45,
        low: 15,
        noUse: 5,
      },
    };

    const mockToolsSummary = [
      {
        tool: 'Windsurf',
        category: 'Coding Tools',
        daily: 28,
        frequent: 12,
        low: 5,
        totalUsers: 45,
      },
      {
        tool: 'ChatGPT',
        category: 'General Tools',
        daily: 85,
        frequent: 28,
        low: 12,
        totalUsers: 125,
      },
    ];

    vi.spyOn(useResumenDataHook, 'useResumenData').mockReturnValue({
      executiveSummary: mockExecutiveSummary,
      toolsSummary: mockToolsSummary,
      loading: false,
      error: null,
      refetch: vi.fn(),
    });

    render(<Resumen />);

    await waitFor(() => {
      // Check for section headers
      expect(screen.getByText('Herramientas de Código')).toBeInTheDocument();
      expect(screen.getByText('Herramientas Generales')).toBeInTheDocument();

      // Check for tool names
      expect(screen.getByText('Windsurf')).toBeInTheDocument();
      expect(screen.getByText('ChatGPT')).toBeInTheDocument();
    });
  });

  it('separates tools into coding and general categories', async () => {
    const mockToolsSummary = [
      {
        tool: 'Windsurf',
        category: 'Coding Tools',
        daily: 28,
        frequent: 12,
        low: 5,
        totalUsers: 45,
      },
      {
        tool: 'Cursor',
        category: 'Coding Tools',
        daily: 35,
        frequent: 13,
        low: 4,
        totalUsers: 52,
      },
      {
        tool: 'ChatGPT',
        category: 'General Tools',
        daily: 85,
        frequent: 28,
        low: 12,
        totalUsers: 125,
      },
    ];

    vi.spyOn(useResumenDataHook, 'useResumenData').mockReturnValue({
      executiveSummary: {
        teamSize: 150,
        dailyUsers: 85,
        dailyUsersPercentage: 56.7,
        frequentUsers: 45,
        frequentUsersPercentage: 30,
        lowUsers: 15,
        lowUsersPercentage: 10,
        noUseUsers: 5,
        noUseUsersPercentage: 3.3,
        adoptionRate: 96.7,
        dailyGrowth: 12.5,
        userDistribution: {
          daily: 85,
          frequent: 45,
          low: 15,
          noUse: 5,
        },
      },
      toolsSummary: mockToolsSummary,
      loading: false,
      error: null,
      refetch: vi.fn(),
    });

    render(<Resumen />);

    await waitFor(() => {
      // Should have 2 coding tools
      expect(screen.getByText('Windsurf')).toBeInTheDocument();
      expect(screen.getByText('Cursor')).toBeInTheDocument();

      // Should have 1 general tool
      expect(screen.getByText('ChatGPT')).toBeInTheDocument();
    });
  });
});
