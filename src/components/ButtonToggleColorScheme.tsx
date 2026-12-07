import { useEffect } from 'preact/hooks';
import { useLocalStorage } from '../hooks/use-local-storage';
import { useMedia } from '../hooks/use-media';

type Props = { iconMoon?: string; iconSun?: string };

export function ButtonToggleColorScheme({ iconMoon, iconSun }: Props) {
  /** only use if localStorage is not set */
  const mediaIsDarkPrefered = useMedia(
    window.matchMedia('(prefers-color-scheme: dark)'),
  );
  const [mode, setMode] = useLocalStorage<'dark' | 'light' | undefined>(
    'color-scheme',
    undefined,
  );

  if (!mode) setMode(mediaIsDarkPrefered ? 'dark' : 'light');

  useEffect(() => {
    document.querySelector('html')?.classList.toggle('dark', mode === 'dark');
  }, [mode]);

  function toggleColorMode() {
    setMode(mode === 'dark' ? 'light' : 'dark');
  }
  return (
    <button
      onClick={toggleColorMode}
      className="text-2xl border border-current/50 rounded-full p-1 leading-none cursor-pointer"
    >
      <span aria-hidden="true">{mode === 'dark' ? iconMoon : iconSun}</span>
      <span className="sr-only">
        Toggle theme button, current theme is: {mode}
      </span>
    </button>
  );
}
