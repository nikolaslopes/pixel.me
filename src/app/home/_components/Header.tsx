import { GitHubLogoIcon } from '@radix-ui/react-icons';
import { useTranslation } from 'react-i18next';

import { LanguageSwitcher } from './LanguageSwitcher';

export const Header: React.FC = () => {
  const { t: getText } = useTranslation();

  return (
    <header className="sticky top-0 z-20 border-b border-white/10 bg-slate-950/35 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <div className="flex min-w-0 items-center gap-3">
          <img src="/mark.png" alt="" className="size-10 shrink-0 rounded-xl" />
          <div className="min-w-0">
            <h1 className="font-pixelify text-xl leading-none text-white md:text-2xl">
              {getText('header.title')}
            </h1>
            <p className="mt-1 truncate text-xs text-blue-200/80 md:text-sm">
              {getText('header.subtitle')}
            </p>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <a
            href="https://github.com/nikolaslopes/pixel.me"
            target="_blank"
            rel="noreferrer"
            aria-label="pixel.me source on GitHub"
            className="inline-flex size-10 cursor-pointer items-center justify-center rounded-xl bg-white/10 text-blue-100 ring-1 ring-white/15 hover:bg-white/15 hover:text-pink-400"
          >
            <GitHubLogoIcon className="size-4" aria-hidden="true" />
          </a>
          <LanguageSwitcher />
        </div>
      </div>
    </header>
  );
};
