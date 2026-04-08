import Image from "next/image";

type BrandLogoProps = {
  className?: string;
  priority?: boolean;
};

export default function BrandLogo({
  className = "",
  priority = false
}: BrandLogoProps) {
  return (
    <div
      className={`relative h-16 w-[180px] overflow-hidden sm:h-[72px] sm:w-[205px] ${className}`}
    >
      <Image
        src="/logo.png"
        alt="Om Sai Landmark"
        fill
        priority={priority}
        sizes="205px"
        className="object-contain"
      />
    </div>
  );
}
