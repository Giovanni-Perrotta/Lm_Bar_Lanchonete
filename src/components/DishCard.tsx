import { BadgeCheck, CalendarClock } from 'lucide-react';
import type { Dish } from '@/data/menu';
import { formatPrice } from '@/data/menu';

interface DishCardProps {
  dish: Dish;
  featured?: boolean;
  priority?: boolean;
}

function DishCard({ dish, featured = false, priority = false }: DishCardProps) {
  return (
    <article
      className={`group flex h-full flex-col overflow-hidden rounded-3xl border bg-[#FFF9ED] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_50px_-20px_rgba(24,24,24,0.45)] ${
        featured
          ? 'border-[#FACC15] shadow-[0_18px_45px_-18px_rgba(250,204,21,0.55)] ring-1 ring-[#FACC15]/40 md:flex-row'
          : 'border-[#181818]/10 shadow-[0_12px_30px_-18px_rgba(24,24,24,0.35)]'
      }`}
    >
      <div
        className={`relative shrink-0 overflow-hidden ${
          featured ? 'aspect-[16/10] md:aspect-auto md:w-1/2' : 'aspect-[4/3]'
        }`}
      >
        <img
          src={dish.image}
          alt={dish.name}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div
          className={`pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t ${
            featured ? 'from-[#181818]/70' : 'from-[#181818]/40'
          } to-transparent`}
        />
        {dish.badge && (
          <span
            className={`absolute left-3 top-3 inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider shadow ${
              featured
                ? 'bg-[#FACC15] text-[#181818]'
                : 'bg-[#181818]/85 text-[#FACC15] backdrop-blur'
            }`}
          >
            {featured ? <BadgeCheck size={13} /> : <CalendarClock size={13} />}
            {dish.badge}
          </span>
        )}
      </div>

      <div
        className={`flex flex-1 flex-col gap-2 p-5 ${
          featured ? 'md:justify-center md:p-8' : ''
        }`}
      >
        {featured && (
          <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-[#FACC15] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#181818]">
            <BadgeCheck size={13} />
            Recomendação do LM
          </span>
        )}
        <h3
          className={`font-display leading-tight text-[#181818] ${
            featured ? 'text-2xl md:text-3xl' : 'text-lg'
          }`}
        >
          {dish.name}
        </h3>
        <p className="text-sm leading-relaxed text-[#181818]/70">{dish.description}</p>
        {dish.days && (
          <span className="mt-1 inline-flex w-fit items-center gap-1.5 rounded-full border border-[#FACC15] bg-[#FACC15]/15 px-3 py-1 text-xs font-semibold text-[#181818]">
            <CalendarClock size={13} className="text-[#b8950e]" />
            {dish.days}
          </span>
        )}
        <div
          className={`mt-auto flex items-end justify-between pt-3 ${
            featured ? 'md:pt-5' : ''
          }`}
        >
          <span className="text-xs font-medium uppercase tracking-wide text-[#181818]/50">
            Valor unitário
          </span>
          <span
            className={`font-display font-bold text-[#181818] ${
              featured ? 'text-3xl md:text-4xl' : 'text-xl'
            }`}
          >
            {formatPrice(dish.price)}
          </span>
        </div>
      </div>
    </article>
  );
}

export default DishCard;
