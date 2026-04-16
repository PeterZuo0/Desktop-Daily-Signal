import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import App from '../App';

describe('notification settings', () => {
  it('shows the configured daily notification time in settings and topbar status', () => {
    window.location.hash = '#/settings';

    render(<App />);

    expect(screen.getByLabelText('Daily notification time')).toHaveValue('08:30');
    expect(screen.getByText(/Daily notification 08:30/i)).toBeInTheDocument();
  });
});
