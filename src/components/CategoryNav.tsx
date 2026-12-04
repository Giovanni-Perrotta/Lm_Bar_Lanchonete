import { Soup, Star, CalendarDays, Beer, CupSoda, GlassWater } from 'lucide-react';
import type { CategoryId } from '@/data/menu';

const icons: Record<CategoryId, typeof Soup> = {
  'pratos-tradicionais': Soup,
  'especial-da-casa': Star,
  'especiais-da-semana': CalendarDays,
  cervejas: Beer,
  refrigerantes: CupSoda,
  'aguas-e-sucos': GlassWater,
};

interface CategoryNavProps {
  categories: { id: CategoryId; label: string }[];
  activeId: CategoryId | null;
  onSelect: (id: CategoryId) => void;
}

function CategoryNav({ categories, activeId, onSelect }: CategoryNavProps) {
  return (
    <nav
      aria-label="Categorias do cardápio"
      className="sticky top-0 z-40 bg-[#181818]/95 backdrop-blur border-y border-yellow-400/20 shadow-[0_10px_30px_-15px_rgba(0,0,0,0.7)]"
    >
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex gap-2 overflow-x-auto py-3 scrollbar-none md:justify-center [scrollbar-width:none] [-ms-overflow-style:none]">
          {categories.map((category) => {
            const Icon = icons[category.id];
            const isActive = activeId === category.id;
            return (
              <button
                key={category.id}
                type="button"
                onClick={() => onSelect(category.id)}
                aria-current={isActive ? 'true' : undefined}
                className={`group flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-xs md:text-sm font-semibold tracking-wide transition-all duration-300 ${
                  isActive
                    ? 'bg-[#FACC15] border-[#FACC15] text-[#181818] shadow-[0_8px_20px_-8px_rgba(250,204,21,0.7)]'
                    : 'bg-white/5 border-white/10 text-[#FFF9ED]/80 hover:border-[#FACC15]/60 hover:text-[#FACC15] hover:bg-[#FACC15]/10'
                }`}
              >
                <Icon
                  size={16}
                  className={`transition-transform duration-300 group-hover:scale-110 ${
                    isActive ? 'text-[#181818]' : 'text-[#FACC15]'
                  }`}
                />
                {category.label}
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}

export default CategoryNav;
