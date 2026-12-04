import type { DrinkItem } from '@/data/menu';
import { formatPrice } from '@/data/menu';

interface DrinkListProps {
  items: DrinkItem[];
}

function DrinkList({ items }: DrinkListProps) {
  return (
    <ul className="overflow-hidden rounded-3xl border border-[#181818]/10 bg-[#FFF9ED] shadow-[0_12px_30px_-18px_rgba(24,24,24,0.35)]">
      {items.map((item, index) => (
        <li key={item.id}>
          <div
            className={`flex items-center justify-between gap-4 px-5 py-4 transition-colors duration-200 hover:bg-[#FACC15]/10 ${
              index > 0 ? 'border-t border-[#181818]/10' : ''
            }`}
          >
            <div className="min-w-0">
              <p className="truncate font-semibold text-[#181818]">{item.name}</p>
              {item.detail && (
                <p className="text-xs text-[#181818]/55">{item.detail}</p>
              )}
            </div>
            <span className="shrink-0 rounded-full bg-[#181818] px-3.5 py-1.5 font-display text-sm font-bold text-[#FACC15]">
              {formatPrice(item.price)}
            </span>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default DrinkList;
