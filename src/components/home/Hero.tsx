import { Plus, HeartPulse, Pill, ShieldCheck, Bike, Stethoscope, PhoneCall, MessageCircle } from 'lucide-react';
import { SITE, whatsappLink } from '../../data/site';
import { cx } from '../../lib/format';

/** Capsule drawn in two halves */
function Capsule({ color, className }: { color: string; className?: string }) {
  return (
    <span className={cx('absolute flex h-9 w-[92px] overflow-hidden rounded-full shadow-[0_10px_24px_-8px_rgba(0,0,0,.5)]', className)}>
      <span className="w-1/2" style={{ background: color }} />
      <span className="w-1/2 bg-white" />
    </span>
  );
}

/** Hero picture: the heart-in-hand mark inside soft rings, with floating medicine shapes */
function OrbitArt() {
  return (
    <div className="relative size-full">
      <span className="absolute inset-[10%] rounded-full bg-[radial-gradient(circle,rgba(12,174,238,.32),transparent_70%)]" />
      <span className="absolute inset-0 rounded-full border border-dashed border-white/20" />
      <span className="absolute inset-[18%] rounded-full border border-white/15" />
      <span className="absolute inset-[30%] grid place-items-center rounded-full bg-white shadow-[0_0_0_12px_rgba(255,255,255,.08),0_20px_50px_-10px_rgba(0,0,0,.55)]">
        <img src="/logo-mark.png" alt="" width={622} height={538} className="w-[66%]" />
      </span>
      <Capsule color="var(--color-accent)" className="animate-float left-[6%] top-[10%] -rotate-12" />
      <Capsule color="#0271dd" className="animate-float-slow bottom-[10%] right-[4%] rotate-6" />
      <span className="animate-float-slow absolute right-[8%] top-[8%] grid size-14 place-items-center rounded-2xl bg-white text-brand shadow-lg">
        <HeartPulse size={28} />
      </span>
      <Plus className="animate-float absolute left-[0%] top-[46%] text-accent-light" size={34} strokeWidth={2.5} />
      <Pill className="animate-float-slow absolute bottom-[12%] left-[12%] rotate-45 text-[#a9dcff]" size={40} />
    </div>
  );
}

const POINTS = [
  { icon: ShieldCheck, text: 'Sourced from licensed distributors' },
  { icon: Stethoscope, text: 'Advice from a qualified pharmacist' },
  { icon: Bike, text: 'Doorstep delivery' },
];

/** Navy-to-blue banner at the top of the home page */
export function Hero() {
  return (
    <section className="relative overflow-hidden bg-[linear-gradient(140deg,var(--color-forest)_0%,var(--color-header)_40%,var(--color-forest-mid)_75%,#0262c4_100%)] text-white">
      <span aria-hidden className="pointer-events-none absolute -right-20 top-0 h-full w-2/3 bg-[radial-gradient(ellipse_at_center,rgba(12,174,238,.28),transparent_65%)]" />
      <div className="container-page relative flex min-h-[460px] items-center justify-between gap-10 pb-24 pt-14 sm:pt-16 lg:min-h-[560px]">
        <div className="max-w-[620px]">
          <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-[12.5px] font-bold uppercase tracking-[2px] text-accent-light ring-1 ring-white/15">
            <HeartPulse size={15} /> {SITE.tagline}
          </p>
          <h1 className="mt-5 text-[34px] font-bold leading-[1.12] sm:text-[46px] lg:text-[54px]">
            Caring for your family&rsquo;s health, <span className="text-accent-light">one prescription at a time.</span>
          </h1>
          <p className="mt-5 max-w-[520px] text-[16px] leading-relaxed text-white/85 sm:text-[17px]">
            Tell us what you need over a call or a WhatsApp message. We check your prescription, share the price
            upfront and bring your order home.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={SITE.phoneHref} className="btn-primary btn-md h-12 px-7"><PhoneCall size={18} /> Call {SITE.phoneDisplay}</a>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn-light btn-md h-12 px-7"><MessageCircle size={18} /> Message on WhatsApp</a>
          </div>
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2.5 text-[14px] font-medium text-white/85">
            {POINTS.map(p => <li key={p.text} className="flex items-center gap-2"><p.icon size={17} className="text-accent-light" />{p.text}</li>)}
          </ul>
        </div>
        <div className="relative hidden size-[300px] shrink-0 md:block lg:size-[400px]"><OrbitArt /></div>
      </div>
    </section>
  );
}
