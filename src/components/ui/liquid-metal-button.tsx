import { forwardRef, useEffect, useRef, useState, type AnchorHTMLAttributes, type ButtonHTMLAttributes, type PointerEvent, type ReactNode } from "react";
import { useAnimationFrame, useInView } from 'framer-motion';
import { useReducedMotion } from 'framer-motion';
import { cn } from "@/lib/utils";

type Ripple = { x: number; y: number; id: number };

type Common = {
  children: ReactNode;
  className?: string | undefined;
  loading?: boolean | undefined;
};
type AsLink = Common & AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };
type AsButton = Common & ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };
export type LiquidMetalButtonProps = AsLink | AsButton;

const IDLE = 0.5;
const HOVER = 1;
const BURST = 2.4;

/**
 * Pill button with an animated liquid-metal rim (WebGL shader from @paper-design/shaders).
 * Sizes to its content, works as a link (href) or a real button, and degrades to a plain
 * gold rim when WebGL is unavailable or the visitor prefers reduced motion.
 */
export const LiquidMetalButton = forwardRef<HTMLAnchorElement | HTMLButtonElement, LiquidMetalButtonProps>(
  function LiquidMetalButton(props, ref) {
    const { children, className, loading, ...rest } = props;
    const shaderHost = useRef<HTMLSpanElement>(null);
    const mount = useRef<{ setFrame: (n:number) => void; dispose: () => void } | null>(null);
    const rippleId = useRef(0);
    const hovered = useRef(false);const speed=useRef(IDLE),frame=useRef(0),last=useRef(0);const inView=useInView(shaderHost);const reduced=useReducedMotion();
    useAnimationFrame(time=>{const delta=last.current?time-last.current:0;last.current=time;if(!inView||reduced||!hovered.current||document.hidden)return;frame.current+=delta*speed.current;mount.current?.setFrame(frame.current);});
    const [ripples, setRipples] = useState<Ripple[]>([]);
    const [pressed, setPressed] = useState(false);

    useEffect(() => {
      const host = shaderHost.current;
      if (!host || reduced || !window.matchMedia("(pointer:fine)").matches) return;
      let cancelled = false;
      (async () => {
        try {
          const { ShaderMount, liquidMetalFragmentShader } = await import("@paper-design/shaders");
          if (cancelled) return;
          mount.current = new ShaderMount(
            host,
            liquidMetalFragmentShader,
            {
              u_colorBack: [0.78, 0.65, 0.42, 1],
              u_colorTint: [1, 0.97, 0.92, 1],
              u_image: undefined,
              u_isImage: false,
              u_repetition: 4,
              u_softness: 0.5,
              u_shiftRed: 0.3,
              u_shiftBlue: 0.3,
              u_distortion: 0,
              u_contour: 0,
              u_angle: 45,
              u_shape: 0,
              u_fit: 2,
              u_scale: 1,
              u_rotation: 0,
              u_offsetX: 0,
              u_offsetY: 0,
              u_originX: 0.5,
              u_originY: 0.5,
              u_worldWidth: 0,
              u_worldHeight: 0,
              u_imageAspectRatio: 1,
            } as never,
            undefined,
            0,
          ) as unknown as typeof mount.current;
        } catch {
          /* WebGL unavailable: the CSS gold rim below remains */
        }
      })();
      return () => {
        cancelled = true;
        mount.current?.dispose();
        mount.current = null;
      };
    }, [reduced]);

    const burst = (e: PointerEvent<HTMLElement>) => {
      const r = e.currentTarget.getBoundingClientRect();
      const id = rippleId.current++;
      setRipples((p) => [...p, { x: e.clientX - r.left, y: e.clientY - r.top, id }]);
      window.setTimeout(() => setRipples((p) => p.filter((x) => x.id !== id)), 600);
      speed.current=BURST;
      window.setTimeout(() => {speed.current=hovered.current?HOVER:IDLE;}, 300);
    };

    const shared = {
      className: cn(
        "liquid-metal-button group relative isolate inline-flex min-h-12 items-center justify-center overflow-hidden rounded-full p-[2px] align-middle",
        "",
        "transition-[transform,box-shadow] duration-500 ease-[var(--ease-expo)]",
        "hover:-translate-y-0.5",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-ink",
        "aria-disabled:pointer-events-none disabled:pointer-events-none disabled:opacity-50 aria-busy:cursor-wait",
        pressed && "translate-y-px scale-[0.98]",
        className,
      ),
      onPointerEnter: () => { hovered.current = true; speed.current=HOVER; },
      onPointerLeave: () => { hovered.current = false; setPressed(false); speed.current=IDLE; },
      onPointerDown: (e: PointerEvent<HTMLElement>) => { setPressed(true); burst(e); },
      onPointerUp: () => setPressed(false),
      onPointerCancel: () => setPressed(false),
    };

    const inner = (
      <>
        <span ref={shaderHost} aria-hidden className="liquid-metal-shader pointer-events-none absolute inset-0 -z-10 rounded-full" />
        <span
          aria-hidden
          className={cn(
            "pointer-events-none absolute inset-[2px] -z-[5] rounded-full liquid-metal-surface transition-shadow duration-150",
            pressed && "liquid-metal-pressed",
          )}
        />
        <span className={cn("liquid-metal-label relative z-10 inline-flex items-center justify-center gap-3 px-8 py-3 text-[0.72rem] font-medium text-ivory", loading && "invisible")}>
          {children}
        </span>
        {loading && (
          <span className="absolute inset-0 z-10 flex items-center justify-center" role="status" aria-label="Sending">
            <span className="h-4 w-4 animate-spin rounded-full border border-ivory border-t-transparent" />
          </span>
        )}
        {ripples.map((r) => (
          <span
            key={r.id}
            aria-hidden
            className="liquid-metal-ripple pointer-events-none absolute z-20 h-5 w-5 rounded-full"
            style={{
              left: r.x,
              top: r.y,
              animation: "liquid-ripple 0.6s ease-out forwards",
            }}
          />
        ))}
      </>
    );

    if ("href" in rest && rest.href !== undefined) {
      const { href, ...a } = rest as AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };
      return (
        <a ref={ref as React.Ref<HTMLAnchorElement>} href={href} {...a} {...shared}>
          {inner}
        </a>
      );
    }
    const { type = "button", disabled, ...b } = rest as ButtonHTMLAttributes<HTMLButtonElement>;
    return (
      <button
        ref={ref as React.Ref<HTMLButtonElement>}
        type={type}
        disabled={disabled || loading}
        aria-busy={loading || undefined}
        {...b}
        {...shared}
      >
        {inner}
      </button>
    );
  },
);
