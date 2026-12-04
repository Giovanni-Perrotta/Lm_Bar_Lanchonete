import FoodImage from '@/components/FoodImage';

interface MenuSectionProps {
  id: string;
  title: string;
  description: string;
  image: string;
  children: React.ReactNode;
}

function MenuSection({ id, title, description, image, children }: MenuSectionProps) {
  return (
    <section id={id} className="scroll-mt-16 md:scroll-mt-20">
      <div className="relative mb-4 overflow-hidden rounded-2xl md:mb-6">
        <FoodImage
          src={image}
          alt={`Foto ilustrativa da seção ${title}`}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#181818]/95 via-[#181818]/80 to-[#181818]/40" />
        <div className="relative flex flex-col gap-0.5 p-4 md:gap-1 md:p-8">
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#FACC15] md:text-xs">
            Cardápio LM
          </span>
          <h2 className="font-display text-xl font-bold leading-tight text-[#FFF9ED] md:text-3xl">
            {title}
          </h2>
          <p className="text-xs leading-snug text-[#FFF9ED]/75 md:text-sm md:leading-relaxed">
            {description}
          </p>
        </div>
      </div>
      {children}
    </section>
  );
}

export default MenuSection;
