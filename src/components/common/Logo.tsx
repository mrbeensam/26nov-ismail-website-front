import { Link } from 'react-router-dom';
import { SITE } from '../../data/site';
import { cx } from '../../lib/format';

type Variant = 'full' | 'mark' | 'dark';

/**
 * Store logo — heart-in-hand mark + "Ismail Medical" wordmark.
 *  full = mark + navy/blue wordmark — for light backgrounds
 *  mark = just the heart-in-hand icon (public/logo-mark.png)
 *  dark = mark on a white disc + white/sky wordmark — for the navy header & footer
 * The complete stacked logo is also available as public/logo.png.
 */
export function Logo({ variant = 'full', className, link = true }: { variant?: Variant; className?: string; link?: boolean }) {
  const mark = <img src="/logo-mark.png" alt="" width={622} height={538} className="h-full w-auto" />;
  const content =
    variant === 'mark' ? (
      <img src="/logo-mark.png" alt={SITE.fullName} width={622} height={538} className={cx('h-10 w-auto', className)} />
    ) : (
      <span className={cx('flex items-center gap-2.5', className)}>
        {variant === 'dark' ? (
          <span className="grid size-10 shrink-0 place-items-center rounded-full bg-white p-1.5 shadow-[0_0_0_3px_rgba(255,255,255,.12)] sm:size-11">{mark}</span>
        ) : (
          <span className="h-9 shrink-0 sm:h-10">{mark}</span>
        )}
        <span className="leading-none">
          <span className={cx('block text-[19px] font-extrabold tracking-tight sm:text-[21px]', variant === 'dark' ? 'text-white' : 'text-ink')}>
            Ismail <span className={variant === 'dark' ? 'text-accent-light' : 'text-accent-ink'}>Medical</span>
          </span>
          <span className={cx('mt-1 hidden text-[10.5px] font-semibold uppercase tracking-[1.8px] sm:block', variant === 'dark' ? 'text-white/65' : 'text-subtle')}>
            {SITE.tagline}
          </span>
        </span>
      </span>
    );

  if (!link) return content;
  return (
    <Link to="/" className="flex shrink-0 items-center" aria-label={`${SITE.fullName} — home`}>
      {content}
    </Link>
  );
}
