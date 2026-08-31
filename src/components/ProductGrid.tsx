import Image from "next/image";
import Link from "next/link";
import { products } from "@/lib/products";
import { unsplashUrl } from "@/lib/placeholder-content";

export function ProductGrid() {
  return (
    <section aria-labelledby="our-products-heading" className="bg-background py-12 sm:py-16">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6">
        <div className="flex items-center gap-4 sm:gap-6">
          <span className="h-px min-w-6 flex-1 bg-timber" />
          <h2
            id="our-products-heading"
            className="shrink-0 font-label text-lg font-medium tracking-[0.15em] text-timber uppercase sm:text-xl"
          >
            Our Products
          </h2>
          <span className="h-px min-w-6 flex-1 bg-timber" />
        </div>

        <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <Link
              key={product.title}
              href={product.href}
              className="group relative block aspect-[4/3] overflow-hidden rounded border border-border bg-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <Image
                src={unsplashUrl(product.image.id, 900)}
                alt={product.image.alt}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              />
              <span className="absolute inset-x-0 top-1/2 -translate-y-1/2 bg-surface/80 px-3 py-3 text-center font-label text-[11px] font-medium tracking-[0.15em] text-on-dark uppercase transition-colors sm:text-xs md:text-[13px] group-hover:text-timber">
                {product.title}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
