import Image from "next/image";

interface ICatalogHeaderProps {
  count: number;
}

export const CatalogHeader = ({ count }: ICatalogHeaderProps) => {
  return (
    <section className="relative mb-10 overflow-hidden rounded-3xl bg-lavender px-8 py-10 sm:px-12 sm:py-14">
      {/* Decorative: the hero photo cropped to its props, desktop only, so
          the busy part never sits under the text on small screens. */}
      <div
        className="absolute inset-y-0 right-0 hidden w-3/5 md:block"
        aria-hidden
      >
        <Image
          src="/hero-bg.jpg"
          alt=""
          fill
          priority
          sizes="60vw"
          className="object-cover object-right"
        />
      </div>
      {/* Fades the photo into the solid lavender so the seam disappears. */}
      <div
        className="absolute inset-0 hidden bg-linear-to-r from-lavender from-40% via-lavender/90 to-transparent md:block"
        aria-hidden
      />

      <div className="relative max-w-md">
        <p className="text-sm font-semibold uppercase tracking-wider text-slate-700">
          For curious little minds
        </p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
          Worksheet Catalog
        </h1>
        <p className="mt-3 text-base text-slate-700 sm:text-lg">
          Playful printables for every subject and grade.
        </p>
        <span className="mt-5 inline-block rounded-full bg-white/70 px-3 py-1 text-sm font-semibold text-indigo-700">
          {count} {count === 1 ? "worksheet" : "worksheets"}
        </span>
      </div>
    </section>
  );
};
