import { config } from "@/config";

export default function QuoteSection() {
  const [testimonial] = config.testimonials.items;
  if (!testimonial) return null;

  return (
    <section aria-label="Testimonial" data-tone="second" className="sheet">
      <figure className="wrap py-16 lg:py-24">
        <blockquote className="display max-w-[24ch] text-4xl leading-[1.04] sm:text-6xl lg:text-7xl">
          <p className="-indent-[0.42em] text-balance">&ldquo;{testimonial.quote}&rdquo;</p>
        </blockquote>
        <figcaption className="mt-10 text-xl">
          <span className="font-bold">{testimonial.name}</span>
          <span className="block text-dim">
            {testimonial.title}, {testimonial.company}
          </span>
        </figcaption>
      </figure>
    </section>
  );
}
