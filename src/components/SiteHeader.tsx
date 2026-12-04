import { Soup, Star } from 'lucide-react';

interface SiteHeaderProps {
  name: string;
  slogan: string;
  heroImage: string;
}

function SiteHeader({ name, slogan, heroImage }: SiteHeaderProps) {
  return (
    <header className="relative overflow-hidden bg-[#181818]">
      <img
        src={heroImage}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover opacity-30"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#181818]/60 via-[#181818]/80 to-[#181818]" />

      <div className="relative mx-auto flex max-w-6xl flex-col items-center gap-4 px-4 py-12 text-center md:py-20">
        <div className="flex h-24 w-24 items-center justify-center rounded-full border-2 border-dashed border-[#FACC15]/60 bg-[#FFF9ED]/5">
          <div className="flex flex-col items-center gap-1">
            <Soup size={26} className="text-[#FACC15]" />
            <Star size={12} className="text-[#FACC15]/70" />
          </div>
        </div>
        <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#FFF9ED]/50">
          Espaço reservado para o logotipo
        </span>

        <div className="flex flex-col items-center gap-3">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#FACC15]/40 bg-[#FACC15]/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#FACC15]">
            <Star size={12} />
            Cardápio Digital
          </span>
          <h1 className="font-display text-4xl font-bold leading-tight text-[#FFF9ED] md:text-6xl">
            {name}
          </h1>
          <p className="max-w-md text-base italic leading-relaxed text-[#FFF9ED]/80 md:text-lg">
            {slogan}
          </p>
          <div className="mt-2 flex items-center gap-2">
            <span className="h-px w-10 bg-[#FACC15]/60" />
            <span className="h-1.5 w-1.5 rotate-45 bg-[#FACC15]" />
            <span className="h-px w-10 bg-[#FACC15]/60" />
          </div>
        </div>
      </div>
    </header>
  );
}

export default SiteHeader;
