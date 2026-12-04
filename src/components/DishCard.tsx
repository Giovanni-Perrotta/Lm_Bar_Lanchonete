import { BadgeCheck, CalendarClock } from 'lucide-react';
import type { Dish } from '@/data/menu';
import { formatPrice } from '@/data/menu';
import FoodImage from '@/components/FoodImage';

interface DishCardProps {
  dish: Dish;
  featured?: boolean;
  eager?: boolean;
}

function DishCard({ dish, featured = false, eager = false }: DishCardProps) {
  return (
    <article
      className={`group flex h-full flex-col overflow-hidden rounded-2xl border bg-white transition-shadow duration-300 ${
        featured
          ? 'border-[#FACC15] shadow-[0_18px_45px_-18px_rgba(234,179,8,0.55)] ring-1 ring-[#EAB308]/40 md:flex-row'
          : 'border-[#181818]/10 shadow-[0_10px_25px_-15px_rgba(24,24,24,0.3)] hover:shadow-[0_18px_35px_-15px_rgba(24,24,24,0.35)]'
      }`}
    >
      <div
        className={`relative shrink-0 overflow-hidden ${
          featured ? 'aspect-[16/9] md:aspect-auto md:w-1/2' : 'aspect-[16/10]'
        }`}
      >
        <FoodImage
          src={dish.image}
          alt={`Foto ilustrativa de ${dish.name}`}
          eager={eager}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        {dish.badge && (
          <span
            className={`absolute left-3 top-3 inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider shadow ${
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
        className={`flex flex-1 flex-col gap-1.5 p-4 ${featured ? 'md:justify-center md:p-8' : ''}`}
      >
        {featured && (
          <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-[#FACC15] px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#181818]">
            <BadgeCheck size={13} />
            Recomendação da casa
          </span>
        )}
        <h3
          className={`font-display leading-tight text-[#181818] ${
            featured ? 'text-2xl md:text-3xl' : 'text-base'
          }`}
        >
          {dish.name}
        </h3>
        <p className="text-[13px] leading-snug text-[#181818]/70 md:text-sm">
          {dish.description}
        </p>
        {dish.days && (
          <span className="mt-1 inline-flex w-fit items-center gap-1.5 rounded-full border border-[#EAB308] bg-[#FACC15]/15 px-2.5 py-0.5 text-[11px] font-semibold text-[#181818]">
            <CalendarClock size={12} className="text-[#b8950e]" />
            {dish.days}
          </span>
        )}
        <div className={`mt-auto flex items-end justify-between gap-2 pt-2`}>
          <span className="text-[10px] font-medium uppercase tracking-wide text-[#181818]/45">
            Foto ilustrativa
          </span>
          <span
            className={`font-display font-bold text-[#181818] ${
              featured ? 'text-3xl md:text-4xl' : 'text-lg'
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
