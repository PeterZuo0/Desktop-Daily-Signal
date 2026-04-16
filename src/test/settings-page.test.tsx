import { render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';

import App from '../App';

describe('Settings page', () => {
  afterEach(() => {
    window.location.hash = '#/';
  });

  it('renders the default interest tree and editable digest settings', () => {
    window.location.hash = '#/settings';

    render(<App />);

    expect(screen.getAllByText('Technology')[0]).toBeInTheDocument();
    expect(screen.getAllByText('Building Materials')[0]).toBeInTheDocument();
    expect(screen.getByLabelText('Daily digest size')).toHaveValue(10);
    expect(screen.getByLabelText('Daily notification time')).toHaveValue('08:30');
  });
});
