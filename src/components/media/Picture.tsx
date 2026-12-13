import Image, { type StaticImageData } from "next/image";
import type { CSSProperties } from "react";

export type PictureProps = { src: StaticImageData; alt: string; sizes: string; priority?: boolean; className?: string; style?: CSSProperties };

/** Every product image, at the one quality they are all served in. Its size comes from the imported file. */
export function Picture({ alt, ...props }: PictureProps) {
  return <Image alt={alt} quality={90} {...props} />;
}
