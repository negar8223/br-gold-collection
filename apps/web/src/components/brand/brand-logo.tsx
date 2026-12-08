import Image from 'next/image';

type BrandLogoProps = {
  size?: number;
};

/**
 * Brand mark for the Br gold collection.
 * Uses the cropped monogram from the brand image in /public/images.
 */
export function BrandLogo({ size = 44 }: BrandLogoProps) {
  return (
    <Image
      src="/images/br-logo.jpg"
      alt=""
      width={size}
      height={size}
      priority
      style={{ borderRadius: 8, objectFit: 'cover', display: 'block' }}
    />
  );
}
