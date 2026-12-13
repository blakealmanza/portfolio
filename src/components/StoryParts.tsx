import Image from "next/image";
import { Fragment, type CSSProperties, type ReactNode } from "react";
import { Reveal } from "./Reveal";
import { ShotFrame } from "./ShotFrame";
import styles from "./Story.module.css";

/** Parts the case studies are composed from. Sizes given in pixels are as drawn at 1440 wide. */

export type Region = [x: number, y: number, width: number, height: number];

const vars = (values: Record<`--${string}`, string | number | undefined>) => values as CSSProperties;

/* Copy */

export function Statement({ children }: { children: ReactNode }) {
  return <p className={styles.statement}>{children}</p>;
}

export function StoryCopy({ title, children, small = false, label }: { title: string; children: ReactNode; small?: boolean; label?: string }) {
  return (
    <div className={styles.copy}>
      {label && <p className={styles.label}>{label}</p>}
      <h2 className={small ? styles.sub : styles.title}>{title}</h2>
      <p className={styles.text}>{children}</p>
    </div>
  );
}

export function Figures({ items }: { items: { value: string; label: string }[] }) {
  return (
    <ul className={styles.columns} style={vars({ "--count": items.length, listStyle: "none" } as Record<string, string | number>)}>
      {items.map((item) => (
        <li key={item.label}>
          <p className={styles.figure}>{item.value}</p>
          <p className={styles.figureLabel}>{item.label}</p>
        </li>
      ))}
    </ul>
  );
}

/* Pictures */

type ScreenProps = {
  src: string;
  alt: string;
  size: [width: number, height: number];
  /** How wide it is drawn at 1440. */
  width: number;
  className?: string;
  /** Part of the picture to show on phones, where the whole of it would be too small to read. In the same units as `size`. */
  phone?: Region;
};

/** A whole screenshot. */
export function Screen({ src, alt, size, width, className = "", phone }: ScreenProps) {
  const whole = `${styles.screen} ${className}`;
  const sizes = `(max-width: 900px) 92vw, ${Math.round(width / 14.4)}vw`;
  if (!phone) return <Image className={whole} src={src} alt={alt} width={size[0]} height={size[1]} quality={90} sizes={sizes} />;
  return (
    <>
      <Image className={`${whole} ${styles.desktopOnly}`} src={src} alt={alt} width={size[0]} height={size[1]} quality={90} sizes={sizes} />
      <Crop className={styles.phoneOnly} src={src} alt={alt} size={size} region={phone} width={width} />
    </>
  );
}

/** Part of a screenshot. `size` and `region` can be in any unit, as long as it is the same one. */
export function Crop({ src, alt, size, region: [x, y, w, h], width = 1344, className = "", flat = false, phone }: Omit<ScreenProps, "width"> & { width?: number; region: Region; flat?: boolean }) {
  const crop = (
    <div className={`${styles.crop} ${flat ? "" : styles.lifted} ${phone ? styles.desktopOnly : ""} ${className}`} style={{ aspectRatio: `${w} / ${h}` }}>
      <Image
        src={src}
        alt={alt}
        width={size[0]}
        height={size[1]}
        quality={90}
        sizes={`(max-width: 900px) ${Math.round((size[0] / w) * 92)}vw, ${Math.round(((size[0] / w) * width) / 14.4)}vw`}
        style={{ width: `${(size[0] / w) * 100}%`, left: `${(-x / w) * 100}%`, top: `${(-y / h) * 100}%` }}
      />
    </div>
  );
  if (!phone) return crop;
  return (
    <>
      {crop}
      <Crop className={`${styles.phoneOnly} ${className}`} src={src} alt={alt} size={size} region={phone} width={width} flat={flat} />
    </>
  );
}

export function Phone({ src, alt, size, className = "" }: { src: string; alt: string; size: [number, number]; className?: string }) {
  return <ShotFrame shot={{ src, alt, width: size[0], height: size[1], frame: "phone" }} sizes="(max-width: 900px) 50vw, 330px" className={`${styles.phone} ${className}`} />;
}

export function Captioned({ caption, children }: { caption: string; children: ReactNode }) {
  return (
    <Reveal className={styles.figureItem}>
      {children}
      <figcaption className={styles.caption}>{caption}</figcaption>
    </Reveal>
  );
}

/* Layouts */

/** A panel with copy on one side and a picture on the other, in whichever order they are given. On small screens the copy leads. */
export function Beside({ columns, children }: { columns?: string; children: ReactNode }) {
  return (
    <section className={styles.beside} style={vars({ "--columns": columns })}>
      {children}
    </section>
  );
}

/** A section in the product's own colour, the full width of the window. `soft` is its secondary text. */
export function Band({ bg, ink, soft, columns, children, className = "" }: { bg: string; ink: string; soft: string; columns?: string; children: ReactNode; className?: string }) {
  return (
    <section className={`${styles.band} ${className}`} style={vars({ "--bg": bg, "--ink": ink, "--soft": soft, "--columns": columns })} data-chrome>
      <div className={styles.bandInner}>{children}</div>
    </section>
  );
}

/** Two panels side by side, each with its copy underneath. */
export function Pair({ children }: { children: ReactNode }) {
  return <section className={`${styles.figures} ${styles.two} ${styles.gapLarge}`}>{children}</section>;
}

export function PairItem({ title, text, children, className = "" }: { title: string; text: string; children: ReactNode; className?: string }) {
  return (
    <Reveal className={styles.section}>
      <div className={`${styles.panel} ${className}`}>{children}</div>
      <StoryCopy small title={title}>
        {text}
      </StoryCopy>
    </Reveal>
  );
}

/* Choices: a picture of each one, with its reason underneath. */

export function Choices({ title, thirds = false, children }: { title: string; thirds?: boolean; children: ReactNode }) {
  return (
    <section className={styles.section}>
      <h2 className={styles.title}>{title}</h2>
      <div className={`${styles.shown} ${thirds ? styles.thirds : ""}`}>{children}</div>
    </section>
  );
}

/** `height` is the picture's at 1440. `bleed` starts the picture inside the panel and runs it off the bottom edge. */
export function Choice({ title, text, height, bleed = false, className = "", children }: { title: string; text: string; height: number; bleed?: boolean; className?: string; children: ReactNode }) {
  return (
    <Reveal>
      <div className={`${styles.picture} ${bleed ? styles.bleed : ""} ${className}`} style={vars({ "--h": height })}>
        {children}
      </div>
      <h3 className={styles.itemTitle}>{title}</h3>
      <p className={styles.itemText}>{text}</p>
    </Reveal>
  );
}

/* Diagrams that show the real thing */

type Label = { title: string; detail: string };

const stageWidth = 1344;

/**
 * A picture with a line from each label to the part it names. Positions are drawn on a stage 1344 wide. On small
 * screens the lines go, and the labels list under the picture.
 */
export function Annotated({ height, labels, edges, picture, small, children }: { height: number; labels: (Label & { side: "left" | "right"; y: number; to: [x: number, y: number] })[]; edges: { left: number; right: number; text: number }; /** Where the picture's left, top and width are on the stage. */ picture: [x: number, y: number, width: number]; /** Its widest when it stands above the labels. */ small: number; children: ReactNode }) {
  const x = (value: number) => `${(value / stageWidth) * 100}%`;
  const y = (value: number) => `${(value / height) * 100}%`;

  return (
    <Reveal className={styles.annotated}>
      <div className={styles.stage} style={vars({ "--ratio": `${stageWidth} / ${height}`, "--label": x(edges.text), "--small": `${small}px` })}>
        <div className={styles.subject} style={{ left: x(picture[0]), top: y(picture[1]), ...vars({ "--drawn": `${(picture[2] / stageWidth) * 100}cqw` }) }}>
          {children}
        </div>
        <svg className={styles.pointers} viewBox={`0 0 ${stageWidth} ${height}`} aria-hidden="true">
          {labels.map((label) => (
            <Fragment key={label.title}>
              <path d={`M${label.side === "left" ? edges.left : edges.right} ${label.y} L${label.to[0]} ${label.to[1]}`} />
              <circle cx={label.to[0]} cy={label.to[1]} r="4.5" />
            </Fragment>
          ))}
        </svg>
        <ul className={styles.labels}>
          {labels.map((label) => (
            <li key={label.title} style={{ top: y(label.y), left: label.side === "left" ? x(48) : x(edges.right + 18) }}>
              <p className={styles.itemTitle}>{label.title}</p>
              <p className={styles.detail}>{label.detail}</p>
            </li>
          ))}
        </ul>
      </div>
    </Reveal>
  );
}

/** One thing followed from place to place: each stop shows what it looks like there, joined by a line. `gap` is at 1440. */
export function Steps({ columns, gap, caption, items }: { columns: string; gap: number; caption?: string; items: { key: string; visual: ReactNode; labels: Label[]; /** Draws its own line to the next stop. */ joins?: boolean }[] }) {
  return (
    <Reveal className={styles.figureItem}>
      <ol className={`${styles.panel} ${styles.steps}`} style={vars({ "--columns": columns, "--step-gap": `${((gap / 1440) * 100).toFixed(2)}vw` })}>
        {items.map((item) => (
          <li key={item.key} className={`${styles.step} ${item.joins ? styles.joins : ""}`}>
            <div className={styles.visual}>{item.visual}</div>
            <div className={styles.stepLabels}>
              {item.labels.map((label) => (
                <div key={label.title}>
                  <p className={styles.itemTitle}>{label.title}</p>
                  <p className={styles.detail}>{label.detail}</p>
                </div>
              ))}
            </div>
          </li>
        ))}
      </ol>
      {caption && <figcaption className={styles.caption}>{caption}</figcaption>}
    </Reveal>
  );
}

export function CheckIcon() {
  return (
    <svg className={styles.check} width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 12.5l5.5 5.5L20 7" fill="none" stroke="#1f7a45" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
