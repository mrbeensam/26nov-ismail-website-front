import { Pill, Baby, Bike, Stethoscope, ShieldCheck, FileText } from 'lucide-react';
import { SectionHeader } from '../common/SectionHeader';

// Photos: public/images (CC0, see CREDITS.md there)
const SERVICES = [
  { icon: ShieldCheck, img: 'medicines-capsules', title: 'Medicines you can rely on', text: 'Stocked only from licensed distributors and stored the way the label asks.' },
  { icon: Pill, img: 'pills-on-leaf', title: 'Prescriptions handled with care', text: 'Our pharmacist reads every prescription before a single tablet is packed.' },
  { icon: Stethoscope, img: 'pharmacist-advice', title: 'Ask us anything', text: 'Not sure when to take a medicine or if there is a cheaper option? Just ask — in store or over the phone.' },
  { icon: Baby, img: 'skincare-care', title: 'Everyday health & family care', text: 'Baby care, skin care, supplements and first-aid — the daily essentials your home needs.' },
  { icon: Bike, img: 'delivery-parcel', title: 'Delivered to your home', text: 'Place your order by phone or WhatsApp and we will bring it to your door.' },
  { icon: FileText, img: 'blister-packs', title: 'Clear bills, no surprises', text: 'You get an itemised bill with every order, so you know exactly what you paid for.' },
];

/** "Why Ismail Medical" photo cards */
export function Services() {
  return (
    <>
      <SectionHeader eyebrow="Why Ismail Medical" title="Care you can count on, every visit" />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map(s => (
          <article key={s.title} className="card group overflow-hidden transition hover:-translate-y-0.5 hover:shadow-[0_18px_36px_-20px_rgba(14,27,51,.35)]">
            <div className="relative aspect-[16/9] overflow-hidden bg-brand-tint">
              <img src={`/images/${s.img}.jpg`} alt="" loading="lazy" width={900} height={600}
                className="size-full object-cover transition duration-500 group-hover:scale-105" />
              <span className="absolute inset-0 bg-gradient-to-t from-navy/35 to-transparent" />
            </div>
            <div className="relative px-6 pb-6">
              <span className="-mt-6 relative grid size-12 place-items-center rounded-xl bg-surface text-brand shadow-[0_8px_20px_-8px_rgba(14,27,51,.4)] ring-1 ring-line"><s.icon size={22} /></span>
              <h3 className="mt-3 text-[17px] font-bold text-ink">{s.title}</h3>
              <p className="mt-1.5 text-[15px] leading-relaxed text-muted">{s.text}</p>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
