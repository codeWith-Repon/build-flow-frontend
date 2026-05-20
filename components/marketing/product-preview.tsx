import { ProductMock } from "./product-mock";
import { SectionReveal } from "./section-reveal";

export function ProductPreview() {
  return (
    <section
      id="product-preview"
      aria-labelledby="preview-h2"
      className="py-24 lg:py-32"
    >
      <div className="container-wide">
        <SectionReveal className="max-w-2xl mb-10">
          <p className="eyebrow">Live preview</p>
          <h2 id="preview-h2" className="text-h2 mt-3">
            Your team&apos;s home base — in light and dark.
          </h2>
        </SectionReveal>

        <SectionReveal className="relative">
          <div className="rounded-[20px] border border-border bg-surface-2/40 p-4 sm:p-8 lg:p-12">
            <ProductMock />
          </div>
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-12 -bottom-6 h-24 rounded-full bg-primary/15 blur-3xl"
          />
        </SectionReveal>
      </div>
    </section>
  );
}
