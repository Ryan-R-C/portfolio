import { themeScript } from '@/lib/theme-script';

/** Applies the theme before first paint; the script and its rules live in lib/theme-script.ts. */
export function ThemeScript() {
  return <script dangerouslySetInnerHTML={{ __html: themeScript }} />;
}
