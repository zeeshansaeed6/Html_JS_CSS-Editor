import { useState, useEffect } from 'react';

const STORAGE_PREFIX = 'codeforge:v1:';

/**
 * Persists a state value in localStorage under a namespaced key.
 */
export function useLocalStorage(key, initialValue) {
  const prefixedKey = `${STORAGE_PREFIX}${key}`;

  const [value, setValue] = useState(() => {
    try {
      const saved = window.localStorage.getItem(prefixedKey);
      if (saved !== null) {
        return JSON.parse(saved);
      }
    } catch {
      // Ignore malformed storage entries and fall back to initialValue
    }
    return typeof initialValue === 'function' ? initialValue() : initialValue;
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(prefixedKey, JSON.stringify(value));
    } catch {
      // Ignore quota or private-browsing storage errors
    }
  }, [prefixedKey, value]);

  return [value, setValue];
}

