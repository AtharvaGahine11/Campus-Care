import { useEffect } from 'react';
import { disposeCelebration } from '../../lib/confetti3d';

/**
 * Unmounts and disposes any active 3D celebration overlay when navigating away from the landing page.
 */
export function CelebrationOverlay() {
  useEffect(() => {
    return () => {
      disposeCelebration();
    };
  }, []);

  return null;
}
