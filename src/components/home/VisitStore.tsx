import { PhoneCall, MapPin, MessageCircle, BadgeCheck } from 'lucide-react';
import { SITE, whatsappLink } from '../../data/site';

/** Intro heading, then photo + store details: phone, address, drug licence */
export function VisitStore() {
  const row = 'flex items-start gap-3.5';
  const tile = 'grid size-11 shrink-0 place-items-center rounded-xl bg-brand-tint text-brand ring-1 ring-brand/10';
  return (
    <div>
      <div className="max-w-3xl">
        <p className="eyebrow mb-2.5">Find us</p>
        <h2 className="text-[26px] font-bold leading-tight text-ink sm:text-[32px]">A friendly pharmacy, right around the corner</h2>
        <p className="mt-3 text-[15.5px] leading-relaxed text-muted">
          Drop by the store, ring us up, or message your prescription. Whether it&rsquo;s a regular refill or a
          late-evening fever, we&rsquo;re here to help you and your family feel better.
        </p>
      </div>

      <div className="mt-8 grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
        <img src="/images/pills-in-hand.jpg" alt="A hand holding white tablets in front of medicine strips" loading="lazy" width={960} height={640}
          className="aspect-[4/3] w-full rounded-3xl object-cover shadow-[0_30px_60px_-30px_rgba(14,27,51,.5)]" />

        <div>
          <ul className="space-y-5">
            <li className={row}>
              <span className={tile}><PhoneCall size={20} /></span>
              <div><p className="font-bold text-ink">Phone &amp; WhatsApp</p><a href={SITE.phoneHref} className="text-muted hover:text-brand-ink">{SITE.phoneDisplay}</a></div>
            </li>
            <li className={row}>
              <span className={tile}><MapPin size={21} /></span>
              <div><p className="font-bold text-ink">Address</p><p className="text-muted">{SITE.address}</p></div>
            </li>
            <li className={row}>
              <span className={tile}><BadgeCheck size={21} /></span>
              <div><p className="font-bold text-ink">Drug Licence No.</p>{SITE.drugLicences.map(l => <p key={l} className="text-muted">{l}</p>)}</div>
            </li>
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={SITE.phoneHref} className="btn-primary btn-md h-12 px-6"><PhoneCall size={18} /> Call the store</a>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn-outline btn-md h-12 px-6"><MessageCircle size={18} /> WhatsApp us</a>
          </div>
        </div>
      </div>
    </div>
  );
}
