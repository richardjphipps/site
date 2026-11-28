import { useEffect, useState } from 'preact/hooks';

export function useMedia(mediaQueryList: MediaQueryList) {
  const [hasMatch, setHasMatch] = useState<boolean>(mediaQueryList.matches);

  useEffect(() => {
    const abortController = new AbortController();
    mediaQueryList.addEventListener(
      'change',
      (e) => {
        setHasMatch(e.matches);
      },
      { signal: abortController.signal },
    );
    return () => abortController.abort();
  }, []);

  return hasMatch;
}
