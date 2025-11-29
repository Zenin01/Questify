import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';

const useRouteVelocity = () => {
  const location = useLocation();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    setProgress(0);
    const start = requestAnimationFrame(() => setProgress(40));
    const mid = window.setTimeout(() => setProgress(75), 120);
    const done = window.setTimeout(() => setProgress(100), 240);

    return () => {
      cancelAnimationFrame(start);
      window.clearTimeout(mid);
      window.clearTimeout(done);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location]);

  useEffect(() => {
    if (progress === 100) {
      const reset = window.setTimeout(() => setProgress(0), 200);
      return () => window.clearTimeout(reset);
    }
    return undefined;
  }, [progress]);

  return progress;
};

export default useRouteVelocity;


