import { config } from "@/config";

export default function QuoteSection() {
  const [testimonial] = config.testimonials.items;
  if (!testimonial) return null;

  return (
    <section aria-label="Testimonial" className="border-y border-line bg-surface">
      <figure className="wrap py-16 lg:py-28">
        <blockquote className="display max-w-[30ch] text-3xl leading-tight sm:text-5xl">
          <p className="-indent-[0.55em]">&ldquo;{testimonial.quote}&rdquo;</p>
        </blockquote>
        <figcaption className="mt-8">
          <span className="font-bold">{testimonial.name}</span>
          <span className="block text-dim">
            {testimonial.title}, {testimonial.company}
          </span>
        </figcaption>
      </figure>
    </section>
  );
}
