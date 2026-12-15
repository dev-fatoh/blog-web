import Image from "next/image";
type imageProps = {
  src?: string | null;
  alt: string;
  className?: string;
  width?: number;
  height?: number;
  fill?: boolean;
};
const FALLBACK_SRC = "https://picsum.photos/seed/user1/300/300";
const FALLBACK_ALT = "nice image";
export default function PostImage({
  src,
  alt,
  className,
  height = 600,
  width = 600,
  fill = false,
}: imageProps) {
  const imageSrc = src?.trim() ? src : FALLBACK_SRC;
  const imageAlt = alt ?? FALLBACK_ALT;

  if (fill) {
    return (
      <Image src={imageSrc} alt={imageAlt} className={className} fill sizes="(max-width: 768px) 100vw, 33vw" />
    );
  }
  return <Image src={imageSrc} alt={imageAlt} className={className} width={width} height={height} />;
}
