import { Soup } from 'lucide-react';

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
        loading="eager"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover opacity-25"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#181818]/70 via-[#181818]/85 to-[#181818]" />

      <div className="relative mx-auto flex max-w-6xl flex-col items-center gap-2 px-4 py-8 text-center md:gap-3 md:py-14">
        <div className="flex items-center gap-2 rounded-full border border-[#FACC15]/40 bg-[#FACC15]/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-[#FACC15] md:text-[11px]">
          <Soup size={12} aria-hidden="true" />
          Cardápio Digital
        </div>

        <span
          aria-hidden="true"
          className="font-display text-5xl font-extrabold leading-none tracking-tight text-[#FACC15] md:text-7xl"
        >
          LM
        </span>

        <h1 className="font-display text-2xl font-bold leading-tight text-[#FFF9ED] md:text-5xl">
          {name}
        </h1>
        <p className="max-w-sm text-sm italic leading-snug text-[#FFF9ED]/75 md:max-w-md md:text-lg">
          {slogan}
        </p>

        <div className="mt-1 flex items-center gap-2" aria-hidden="true">
          <span className="h-px w-10 bg-[#FACC15]/60" />
          <span className="h-1.5 w-1.5 rotate-45 bg-[#FACC15]" />
          <span className="h-px w-10 bg-[#FACC15]/60" />
        </div>
      </div>
    </header>
  );
}

export default SiteHeader;
