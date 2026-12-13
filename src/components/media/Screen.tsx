import type { StaticImageData } from "next/image";
import { cx } from "@/lib/css";
import responsive from "@/styles/responsive.module.css";
import { Picture } from "./Picture";
import styles from "./Screen.module.css";

/** Part of a picture, in the picture's own pixels. */
export type Region = [x: number, y: number, width: number, height: number];

type View = { src: StaticImageData; alt: string; region?: Region };

type ScreenProps = View & {
  /** How wide it is drawn at 1440. */
  width?: number;
  /** How wide it is on small screens, as a share of the window. */
  phoneWidth?: number;
  /** What phones get where this would be too small to read: a part of it, or another picture. */
  phone?: Region | View;
  /** No corners or shadow, for a picture that isn't a window. */
  flat?: boolean;
  className?: string;
};

/** A screenshot or render: the whole of it, or only a region. */
export function Screen({ src, alt, region, width = 1344, phoneWidth = 92, phone, flat = false, className }: ScreenProps) {
  const draw = (view: View, only?: string) => {
    const [x, y, w, h] = view.region ?? [0, 0, view.src.width, view.src.height];
    const scale = view.src.width / w;
    const look = cx(styles.screen, !flat && styles.lifted, only, className);
    const sizes = `(max-width: 900px) ${Math.round(scale * phoneWidth)}vw, ${Math.round((scale * width) / 14.4)}vw`;

    if (!view.region) return <Picture className={look} src={view.src} alt={view.alt} sizes={sizes} />;
    return (
      <div className={cx(styles.crop, look)} style={{ aspectRatio: `${w} / ${h}` }}>
        <Picture src={view.src} alt={view.alt} sizes={sizes} style={{ width: `${scale * 100}%`, left: `${(-x / w) * 100}%`, top: `${(-y / h) * 100}%` }} />
      </div>
    );
  };

  if (!phone) return draw({ src, alt, region });
  return (
    <>
      {draw({ src, alt, region }, responsive.desktopOnly)}
      {draw(Array.isArray(phone) ? { src, alt, region: phone } : phone, responsive.phoneOnly)}
    </>
  );
}
