import { Heart, Info } from 'lucide-react';

interface SiteFooterProps {
  name: string;
  thanksMessage: string;
  demoNotice: string;
}

function SiteFooter({ name, thanksMessage, demoNotice }: SiteFooterProps) {
  return (
    <footer className="border-t-4 border-[#FACC15] bg-[#181818]">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-3 px-4 py-10 text-center">
        <p className="font-display text-xl font-bold text-[#FFF9ED]">{name}</p>
        <div className="flex items-center gap-2 text-[#FACC15]">
          <span className="h-px w-8 bg-[#FACC15]/50" />
          <Heart size={14} />
          <span className="h-px w-8 bg-[#FACC15]/50" />
        </div>
        <p className="text-sm font-semibold uppercase tracking-[0.15em] text-[#FACC15]">
          {thanksMessage}
        </p>
        <p className="mt-3 inline-flex items-center gap-1.5 text-[11px] leading-relaxed text-[#FFF9ED]/45">
          <Info size={12} className="shrink-0" />
          {demoNotice}
        </p>
      </div>
    </footer>
  );
}

export default SiteFooter;
