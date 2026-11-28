import { useState } from 'preact/hooks';

export function useLocalStorage<T>(
  key: string,
  defaultValue: any,
): [T, (newVal: T) => void] {
  const [localStorageValue, _setLocalStorageValue] = useState<T>(() => {
    try {
      const value = window.localStorage.getItem(key);
      if (value) {
        return JSON.parse(value);
      } else if (defaultValue) {
        window.localStorage.setItem(key, JSON.stringify(defaultValue));
        return defaultValue;
      }
    } catch (err) {
      console.error(err);
      return defaultValue;
    }
  });

  const setLocalStorageValue = (newValue: T) => {
    try {
      window.localStorage.setItem(key, JSON.stringify(newValue));
      _setLocalStorageValue(newValue);
    } catch (err) {
      console.error(err);
    }
  };

  return [localStorageValue, setLocalStorageValue];
}
