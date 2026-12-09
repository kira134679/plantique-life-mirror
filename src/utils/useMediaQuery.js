import { useCallback, useMemo, useSyncExternalStore } from 'react';

export default function useMediaQuery(query) {
  const media = useMemo(() => window.matchMedia(query), [query]);

  const subscribe = useCallback(
    callback => {
      media.addEventListener('change', callback);

      return () => {
        media.removeEventListener('change', callback);
      };
    },
    [media],
  );

  const getSnapshot = () => media.matches;

  return useSyncExternalStore(subscribe, getSnapshot);
}
