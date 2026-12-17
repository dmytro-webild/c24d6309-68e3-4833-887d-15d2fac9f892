import { useRef, type ReactNode } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { useImageReady } from "@/components/kit/kitMotion";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import PopWords, { backOut } from "@/components/animation/PopWords";
import PeelSticker from "@/components/animation/PeelSticker";
import NudgeOnLeave from "@/components/animation/NudgeOnLeave";
import MaskedLineReveal from "@/components/animation/MaskedLineReveal";
import Media from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Photo = { imageSrc: string; imageAlt?: string };

type AboutTiltedPhotoStoryProps = {
  label?: string;
  title: string;
  description: string;
  facts?: string[];
  items: Photo[];
  sticker?: Photo & { cutout?: boolean };
  ariaLabel?: string;
  className?: string;
};

const FRAMES = [
  { tilt: -5, place: "relative z-10 w-[72%]" },
  { tilt: 6, place: "absolute right-0 bottom-[-8%] z-20 w-[48%]" },
];

const TiltedPhoto = ({ index, reduce, className, children }: { index: number; reduce: boolean | null; className?: string; children: ReactNode }) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  const ready = useImageReady(ref, inView);
  return (
    <motion.div
      ref={ref}
      initial={reduce ? false : { opacity: 0, scale: 0.5, y: 40 }}
      animate={inView && ready ? { opacity: 1, scale: 1, y: 0 } : undefined}
      transition={{ duration: 0.7, ease: backOut(2.2), delay: index * 0.15, opacity: { duration: 0.25, delay: index * 0.15 } }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

const AboutTiltedPhotoStory = ({ label, title, description, facts = [], items, sticker, ariaLabel, className }: AboutTiltedPhotoStoryProps) => {
  const reduce = useReducedMotion();
  const photos = items.slice(0, FRAMES.length);

  return (
    <section aria-label={ariaLabel || title} className={cn("relative isolate overflow-x-clip py-[var(--section-space)] text-foreground", className)}>
      <div className="relative mx-auto grid w-[var(--container)] items-center gap-[calc(var(--gap)*5)] lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-[calc(var(--gap)*4)] xl:gap-[calc(var(--gap)*7)]">
        <div className={cn("relative mx-auto w-[86%] max-w-[30rem] lg:w-full lg:max-w-none", photos.length > 1 && "mb-[8%]")}>
          {photos.map((item, index) => {
            const frame = FRAMES[index];
            return (
              <TiltedPhoto key={index} index={index} reduce={reduce} className={cn(frame.place, photos.length === 1 && "w-full")}>
                <NudgeOnLeave rotate={frame.tilt} className="aspect-[4/5] w-full overflow-hidden rounded-[var(--radius-image)] shadow-[0_0_0_clamp(4px,0.45vw,7px)_var(--title-stroke-color,var(--card))]">
                  <Media src={item.imageSrc} alt={item.imageAlt || ""} aria-hidden={!item.imageAlt} draggable={false} loading="lazy" decoding="async" className="size-full object-cover" />
                </NudgeOnLeave>
              </TiltedPhoto>
            );
          })}
          {sticker && (
            <PeelSticker
              imageSrc={sticker.imageSrc}
              imageAlt={sticker.imageAlt}
              cutout={sticker.cutout}
              rotate={-9}
              delay={0.35}
              className="absolute -top-[6%] -left-[4%] z-30 aspect-square w-[30%]"
            />
          )}
        </div>

        <div className="relative z-20 flex min-w-0 flex-col items-start">
          {label && (
            <PopWords
              text={label}
              tag="p"
              className="relative mb-[0.5em] w-fit max-w-full -rotate-[7deg] font-[family-name:var(--font-display,var(--font-heading))] text-[length:var(--text-h3)] leading-[0.9] uppercase text-accent [-webkit-text-stroke:calc(var(--title-stroke,0em)*3)_var(--title-stroke-color,transparent)] [paint-order:stroke_fill]"
            />
          )}
          <PopWords
            text={title}
            tag="h2"
            size="var(--about-size)"
            className="w-full text-balance [--about-size:var(--text-h1)] lg:[--about-size:min(var(--text-h1),9vw)] font-[family-name:var(--font-heading)] font-[var(--heading-weight)] leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] uppercase text-primary [-webkit-text-stroke:var(--title-stroke,0em)_var(--title-stroke-color,transparent)] [paint-order:stroke_fill] [overflow-wrap:break-word]"
          />
          <MaskedLineReveal
            text={description}
            tag="p"
            delay={0.25}
            duration={1.4}
            stagger={0.12}
            from="100%"
            ease={[0.23, 1, 0.32, 1]}
            margin="0px 0px -15% 0px"
            className="mt-[calc(var(--gap)*2.5)] w-full max-w-[34rem] text-[length:var(--text-body-lg)] leading-[1.35]"
          />
          {facts.length > 0 && (
            <ul className="mt-[calc(var(--gap)*3)] flex flex-wrap gap-[var(--gap)]">
              {facts.map((fact, i) => (
                <motion.li
                  key={i}
                  initial={reduce ? false : { opacity: 0, scale: 0.4 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                  transition={{ duration: 0.55, ease: backOut(2.35), delay: 0.4 + i * 0.08, opacity: { duration: 0.2, delay: 0.4 + i * 0.08 } }}
                  style={{ rotate: i % 2 ? 3 : -3 }}
                  className="rounded-[var(--radius-button)] bg-secondary px-[1em] pt-[0.45em] pb-[0.35em] text-secondary-foreground shadow-[0_0_0_clamp(2px,0.25vw,3.5px)_var(--title-stroke-color,var(--card))]"
                >
                  <p className="text-[length:var(--text-body)] leading-none whitespace-nowrap uppercase">{fact}</p>
                </motion.li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
};

export default AboutTiltedPhotoStory;
