import { useEffect, useRef } from "react";
import { animate, motion, useInView, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import PopWords, { backOut } from "@/components/animation/PopWords";
import WaveEdge from "@/components/animation/WaveEdge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Metric = { value: number; prefix?: string; suffix?: string; label: string };

type MetricsWaveCountersProps = {
  label?: string;
  title?: string;
  items: Metric[];
  edges?: "both" | "top" | "bottom" | "none";
  topColor?: string;
  ariaLabel?: string;
  className?: string;
};

const TILTS = [-6, 4, -3, 6];

const decimals = (n: number) => (Number.isInteger(n) ? 0 : Math.min(2, String(n).split(".")[1]?.length ?? 0));
const format = (n: number, d: number) => n.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });

const Counter = ({ item, index }: { item: Metric; index: number }) => {
  const ref = useRef<HTMLDivElement>(null);
  const numberRef = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion() ?? false;
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  const prefix = item.prefix ?? "";
  const suffix = item.suffix ?? "";
  const d = decimals(item.value);
  const final = `${prefix}${format(item.value, d)}${suffix}`;
  const length = final.length;

  useEffect(() => {
    const el = numberRef.current;
    if (!el || reduce || !inView) return;
    const controls = animate(0, item.value, {
      duration: 1.8,
      delay: 0.2 + index * 0.12,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => (el.textContent = `${prefix}${format(v, d)}${suffix}`),
    });
    return () => controls.stop();
  }, [inView, reduce, item.value, prefix, suffix, d, index]);

  return (
    <div ref={ref} className="flex min-w-0 flex-col items-center text-center [container-type:inline-size]">
      <motion.div
        initial={reduce ? false : { opacity: 0, scale: 0, y: 30 }}
        animate={inView || reduce ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0, y: 30 }}
        transition={{ duration: 0.72, ease: backOut(2.35), delay: index * 0.12 }}
        style={{ rotate: `${TILTS[index % TILTS.length]}deg`, fontSize: `min(var(--text-display), ${Math.round(150 / Math.max(3, length))}cqw)` }}
        className="grid origin-[50%_90%] whitespace-nowrap font-[family-name:var(--font-display,var(--font-heading))] leading-[0.95] text-accent [-webkit-text-stroke:var(--title-stroke,0em)_var(--title-stroke-color,transparent)] [paint-order:stroke_fill]"
      >
        <p aria-hidden="true" className="invisible px-[0.1em] [grid-area:1/1]">
          {final}
        </p>
        <p className="sr-only">{String(item.value)}</p>
        <p ref={numberRef} aria-hidden="true" className="px-[0.1em] [grid-area:1/1]">
          {`${prefix}${format(reduce ? item.value : 0, d)}${suffix}`}
        </p>
      </motion.div>
      <motion.p
        initial={reduce ? false : { opacity: 0, y: 16 }}
        animate={inView || reduce ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
        transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1], delay: 0.3 + index * 0.12 }}
        className="mt-[0.6em] max-w-full text-balance font-[family-name:var(--font-heading)] text-[length:max(1.5rem,var(--text-h3))] leading-[1] uppercase [overflow-wrap:anywhere]"
      >
        {item.label}
      </motion.p>
    </div>
  );
};

const MetricsWaveCounters = ({ label, title, items, edges = "both", topColor = "var(--background)", ariaLabel, className }: MetricsWaveCountersProps) => {
  const top = edges === "both" || edges === "top";
  const bottom = edges === "both" || edges === "bottom";

  return (
    <section
      aria-label={ariaLabel || title || "Numbers"}
      className={cn(
        "relative isolate z-[1] overflow-x-clip bg-deep px-[var(--gutter)] text-deep-foreground [--wave-h:clamp(5rem,16vw,18.75rem)]",
        top && "pt-[calc(var(--wave-h)*0.6)]",
        bottom && "mb-[calc(var(--wave-h)*0.55)]",
        className
      )}
    >
      {top && <WaveEdge side="top" inside color={topColor} />}
      {bottom && <WaveEdge side="bottom" className="text-deep" />}

      <div className="relative mx-auto flex w-full max-w-[var(--container)] flex-col items-center py-[var(--section-space)]">
        {label && (
          <PopWords
            text={label}
            tag="p"
            className="relative z-10 mb-[0.5em] w-fit max-w-full -rotate-[7deg] font-[family-name:var(--font-display,var(--font-heading))] text-[length:var(--text-h3)] leading-[0.9] uppercase text-accent [-webkit-text-stroke:calc(var(--title-stroke,0em)*3)_var(--title-stroke-color,transparent)] [paint-order:stroke_fill]"
          />
        )}
        {title && (
          <PopWords
            text={title}
            tag="h2"
            size="calc(var(--text-h1)*0.7)"
            className="w-full max-w-[75vw] text-center text-balance max-md:max-w-full font-[family-name:var(--font-heading)] font-[var(--heading-weight)] leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] uppercase text-deep-foreground [overflow-wrap:break-word]"
          />
        )}
        <div
          className={cn(
            "grid w-full grid-cols-1 gap-x-[calc(var(--gap)*3)] gap-y-[calc(var(--gap)*5)] sm:grid-cols-2",
            (label || title) && "mt-[calc(var(--section-space)*0.6)]",
            items.length === 3 && "lg:grid-cols-3",
            items.length >= 4 && "lg:grid-cols-4"
          )}
        >
          {items.map((item, i) => (
            <Counter key={i} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default MetricsWaveCounters;
