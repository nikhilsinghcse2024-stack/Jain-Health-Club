import { useEffect, useState } from 'react';
import { computeGymStatus, type GymOpenStatus } from '../utils/hours';

export function useIstStatus(): GymOpenStatus {
  const [status, setStatus] = useState<GymOpenStatus>(() => computeGymStatus());

  useEffect(() => {
    const interval = window.setInterval(() => {
      setStatus(computeGymStatus());
    }, 30000);
    return () => window.clearInterval(interval);
  }, []);

  return status;
}
