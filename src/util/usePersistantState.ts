import { useEffect, useState } from 'react';
import { StateSetter } from '../types/StateSetter';

export function usePersistantState<T>(
  key: string,
  initialState: T | (() => T),
): [T, StateSetter<T>] {
  const [value, setValue] = useState<T>(() => {
    const storedValue = localStorage.getItem(key);

    if (storedValue !== null) {
      return JSON.parse(storedValue);
    } else {
      if (typeof initialState === 'function') {
        return (initialState as () => T)();
      } else {
        return initialState;
      }
    }
  });

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [value, key]);

  return [value, setValue];
}
