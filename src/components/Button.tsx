import { ReactNode } from 'react';
import clsx from 'clsx';

type Props = {
  href: string;
  children: ReactNode;
  primary?: boolean;
  ariaLabel?: string;
};

export default function Button({ href, children, primary, ariaLabel }: Props) {
  return (
    <a
      href={href}
      aria-label={ariaLabel}
      className={clsx(
        'inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-semibold transition',
        primary
          ? 'bg-[#0F172A] text-[#F8FAFC] shadow-lg shadow-black/10 hover:opacity-90'
          : 'text-[#0F172A] bg-white/80 border border-white/50 backdrop-blur hover:bg-white',
      )}
    >
      {children}
    </a>
  );
}
