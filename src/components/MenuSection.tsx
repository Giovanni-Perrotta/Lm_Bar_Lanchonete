interface MenuSectionProps {
  id: string;
  title: string;
  description: string;
  image: string;
  children: React.ReactNode;
}

function MenuSection({ id, title, description, image, children }: MenuSectionProps) {
  return (
    <section id={id} className="scroll-mt-20 md:scroll-mt-24">
      <div className="relative mb-8 overflow-hidden rounded-3xl">
        <img
          src={image}
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#181818]/90 via-[#181818]/70 to-[#181818]/30" />
        <div className="relative flex flex-col gap-1 p-6 md:p-10">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#FACC15]">
            Cardápio LM
          </span>
          <h2 className="font-display text-2xl font-bold leading-tight text-[#FFF9ED] md:text-4xl">
            {title}
          </h2>
          <p className="max-w-xl text-sm leading-relaxed text-[#FFF9ED]/80 md:text-base">
            {description}
          </p>
        </div>
      </div>
      {children}
    </section>
  );
}

export default MenuSection;
