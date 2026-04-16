import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { DashboardPage } from '../pages/DashboardPage';

describe('DashboardPage', () => {
  it('renders the digest headline and preview status', () => {
    render(<DashboardPage />);

    expect(
      screen.getByRole('heading', { name: 'Desktop Daily Signal' }),
    ).toBeInTheDocument();
    expect(screen.getByText('Static preview')).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'Refresh digest' }),
    ).toBeDisabled();
  });
});
