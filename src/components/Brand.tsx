import Image from "next/image";

interface BrandImageProps {
  className?: string;
  priority?: boolean;
}

export function BrandLockup({ className = "", priority = false }: BrandImageProps) {
  return (
    <Image
      src="/brand/lockup.png"
      alt="Valour Construction"
      width={1000}
      height={1000}
      className={className}
      priority={priority}
    />
  );
}

export function BrandLockupCropped({ className = "", priority = false }: BrandImageProps) {
  return (
    <Image
      src="/brand/lockup-cropped.png"
      alt="Valour Construction"
      width={718}
      height={632}
      className={className}
      priority={priority}
    />
  );
}

export function BrandMark({ className = "", priority = false }: BrandImageProps) {
  return (
    <Image
      src="/brand/mark.png"
      alt="Valour Construction"
      width={933}
      height={259}
      className={className}
      priority={priority}
    />
  );
}

export function BrandWordmark({ className = "", priority = false }: BrandImageProps) {
  return (
    <Image
      src="/brand/wordmark.png"
      alt="Valour Construction"
      width={716}
      height={436}
      className={className}
      priority={priority}
    />
  );
}
