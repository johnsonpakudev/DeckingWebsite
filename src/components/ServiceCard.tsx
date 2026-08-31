import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { BlueprintOverlay } from "@/components/ui/BlueprintOverlay";
import { Card } from "@/components/ui/Card";
import { type ServiceTeaser } from "@/lib/placeholder-content";

interface ServiceCardProps {
  teaser: ServiceTeaser;
  href: string;
}

export function ServiceCard({ teaser, href }: ServiceCardProps) {
  return (
    <Link href={href} className="block">
      <Card>
        <div className="relative aspect-[16/10] bg-surface">
          <Image
            src={teaser.image.src}
            alt={teaser.image.alt}
            fill
            className="object-cover"
            sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
          />
          <div className="absolute inset-0 bg-surface/20" />
          <BlueprintOverlay />
        </div>
        <div className="p-4">
          <Badge tone={teaser.badgeTone}>{teaser.badge}</Badge>
          <h3 className="mt-3 text-2xl">{teaser.title}</h3>
          <p className="mt-2 text-sm text-muted">{teaser.blurb}</p>
        </div>
      </Card>
    </Link>
  );
}
