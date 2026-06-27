import { useEffect, useState } from 'react';
import { StateSetter } from '../types/StateSetter';

export function usePersistantState<T>(
  key: string,
  initialState: T | (() => T),
): [T, StateSetter<T>] {
  const prefixedKey = 'local-storage-' + key;

  const [value, setValue] = useState<T>(() => {
    const storedValue = localStorage.getItem(prefixedKey);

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
    localStorage.setItem(prefixedKey, JSON.stringify(value));
  }, [value, prefixedKey]);

  return [value, setValue];
}
