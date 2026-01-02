import { ReactNode } from 'react';
import clsx from 'clsx';

type Props = {
  children: ReactNode;
  className?: string;
};

export default function Container({ children, className }: Props) {
  return (
    <div
      className={clsx(
        'mx-auto w-full px-5 sm:px-8',
        'max-w-[1100px]',
        className,
      )}
    >
      {children}
    </div>
  );
}
