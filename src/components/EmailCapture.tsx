import Texture from '@/components/Texture';
import GreylanSignup from '@/components/rivet/GreylanSignup';

export default function EmailCapture() {
  return (
    // Torn on both sides: the section above tears down over the top of this one
    // and the footer tears up over its bottom, so both ends are padded out. See
    // the spacing note in globals.css.
    <section aria-label="Email signup" data-bg="light" className="relative bg-brand-cream px-4 pt-[84px] pb-20 md:px-8 md:pt-[112px] md:pb-[104px]">
      <Texture variant="paper-light" vignette={false} />
      <div className="relative z-10 mx-auto max-w-2xl text-center">
        <h2 className="font-headline text-[48px] leading-none uppercase tracking-tight text-brand-brown md:text-[64px]">
          Join the List
        </h2>
        <p className="mt-4 text-lg text-brand-brown/80 font-body">
          Be the first to know about new music, tour dates, and more.
        </p>

        <div className="mt-8 text-left">
          <GreylanSignup />
        </div>
      </div>
    </section>
  );
}
