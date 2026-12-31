import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { SPLASH_DURATION_MS, SplashScreen } from '../../src/components/SplashScreen';

describe('SplashScreen', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('uses a 5-second default duration and renders the thematic splash image', () => {
    expect(SPLASH_DURATION_MS).toBe(5000);
    const onFinish = vi.fn();

    render(<SplashScreen onFinish={onFinish} />);

    expect(screen.getByTestId('splash-screen')).toBeInTheDocument();
    const img = screen.getByTestId('splash-theme-image') as HTMLImageElement;
    expect(img.getAttribute('src')).toContain('assets/splash-theme.jpg');

    act(() => {
      vi.advanceTimersByTime(4900);
    });
    expect(onFinish).not.toHaveBeenCalled();

    act(() => {
      vi.advanceTimersByTime(100);
    });
    expect(onFinish).toHaveBeenCalledTimes(1);
  });

  it('allows skipping the splash screen early via the Skip button', () => {
    const onFinish = vi.fn();
    render(<SplashScreen onFinish={onFinish} />);

    fireEvent.click(screen.getByTestId('splash-skip-btn'));
    act(() => {
      vi.advanceTimersByTime(200);
    });
    expect(onFinish).toHaveBeenCalledTimes(1);
  });
});
