import { useCallback, useEffect, useRef, useState } from 'react';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import CategoryNav from '@/components/CategoryNav';
import MenuSection from '@/components/MenuSection';
import DishCard from '@/components/DishCard';
import DrinkList from '@/components/DrinkList';
import restaurant, { categories, heroImage } from '@/data/menu';
import type { CategoryId } from '@/data/menu';

function App() {
  const [activeCategory, setActiveCategory] = useState<CategoryId | null>(null);
  const suppressObserver = useRef(false);

  const handleSelect = useCallback((id: CategoryId) => {
    setActiveCategory(id);
    suppressObserver.current = true;
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    window.setTimeout(() => {
      suppressObserver.current = false;
    }, 900);
  }, []);

  useEffect(() => {
    const sections = categories
      .map((category) => document.getElementById(category.id))
      .filter((section): section is HTMLElement => section !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        if (suppressObserver.current) return;
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0 && visible[0].target.id) {
          setActiveCategory(visible[0].target.id as CategoryId);
        }
      },
      { rootMargin: '-25% 0px -65% 0px', threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-[#FFF9ED] font-body text-[#181818]">
      <SiteHeader name={restaurant.name} slogan={restaurant.slogan} heroImage={heroImage} />

      <CategoryNav
        categories={categories.map(({ id, label }) => ({ id, label }))}
        activeId={activeCategory}
        onSelect={handleSelect}
      />

      <main className="mx-auto flex max-w-6xl flex-col gap-14 px-4 py-10 md:gap-20 md:py-16">
        {categories.map((category, categoryIndex) => (
          <MenuSection
            key={category.id}
            id={category.id}
            title={category.sectionTitle}
            description={category.description}
            image={category.image}
          >
            {category.type === 'dishes' ? (
              category.id === 'especial-da-casa' ? (
                <div className="mx-auto max-w-4xl">
                  <DishCard
                    dish={(category.items as import('@/data/menu').Dish[])[0]}
                    featured
                  />
                </div>
              ) : (
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {(category.items as import('@/data/menu').Dish[]).map((dish, index) => (
                    <DishCard
                      key={dish.id}
                      dish={dish}
                      priority={categoryIndex === 0 && index < 2}
                    />
                  ))}
                </div>
              )
            ) : (
              <div className="mx-auto max-w-3xl">
                <DrinkList items={category.items as import('@/data/menu').DrinkItem[]} />
              </div>
            )}
          </MenuSection>
        ))}
      </main>

      <SiteFooter
        name={restaurant.name}
        thanksMessage={restaurant.thanksMessage}
        demoNotice={restaurant.demoNotice}
      />
    </div>
  );
}

export default App;
