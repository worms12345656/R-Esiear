import { useEffect, useRef } from 'react';

export function useMountEffect(callback: () => void) {
  const didMountRef = useRef(false);

  useEffect(() => {
    if (didMountRef.current) {
      return;
    }

    didMountRef.current = true;
    callback();
  }, [callback]);
}