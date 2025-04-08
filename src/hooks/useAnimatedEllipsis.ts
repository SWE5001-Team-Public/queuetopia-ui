import { useState, useEffect, useRef } from 'react';

interface UseAnimatedEllipsisOptions {
  states?: string[];
  interval?: number;
  initialState?: string;
}

export const useAnimatedEllipsis = (options?: UseAnimatedEllipsisOptions) => {
  const {
    states = ['...', '..', '.', '..', '...'],
    interval = 500,
    initialState = '...',
  } = options || {};

  const [ellipsis, setEllipsis] = useState(initialState);
  const indexRef = useRef(states.indexOf(initialState));

  useEffect(() => {
    // Start from the index matching the initial state
    if (indexRef.current === -1) {
      indexRef.current = 0;
    }

    const intervalId = setInterval(() => {
      indexRef.current = (indexRef.current + 1) % states.length;
      setEllipsis(states[indexRef.current]);
    }, interval);

    return () => clearInterval(intervalId);
  }, [interval, states, initialState]);

  return ellipsis;
};
