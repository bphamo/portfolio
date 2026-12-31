import Image from "next/image";
import Link from "next/link";
import SectionLink from "@/components/section-link";
import StaffBadge from "@/components/staff-badge";
import Stamp from "@/components/stamp";
import { config } from "@/config";
import { mailto } from "@/lib/actions";
import { getCaseStudy, roles } from "@/lib/work";

const name = `${config.name} Pham`;

/** The picture stands in front of its frame, and only its top may leave it. */
function Portrait() {
  return (
    <div data-paper="blue" className="box aspect-square max-sm:rounded-lg max-sm:border-2">
      {config.photo ? (
        <div className="relative size-full [clip-path:inset(-2rem_0_0_0_round_0_0_0.6rem_0.6rem)] max-sm:[clip-path:inset(-1rem_0_0_0_round_0_0_0.35rem_0.35rem)]">
          <Image
            src={config.photo}
            alt={name}
            preload
            draggable={false}
            sizes="(width >= 64rem) 18rem, (width >= 40rem) 14rem, 8rem"
            className="absolute -right-[3%] bottom-0 w-[116%] max-w-none"
          />
        </div>
      ) : (
        <span aria-hidden="true" className="display grid size-full place-items-center text-6xl sm:text-8xl">
          BP
        </span>
      )}
    </div>
  );
}

function Badge() {
  return (
    <StaffBadge className="float-right ml-5 w-28 sm:ml-10 sm:w-56 lg:float-none lg:ml-0 lg:w-72 print:hidden">
      <div
        aria-hidden="true"
        className="relative mx-auto h-12 w-5 bg-ink before:absolute before:inset-x-0 before:bottom-full before:h-10 before:bg-inherit sm:h-20 sm:w-8 lg:h-20 lg:w-10 in-data-[theme=carbon]:bg-pink"
      />
      <div className="box relative -mt-1 rounded-2xl border-ink bg-(--second) p-2 text-ink sm:rounded-3xl sm:p-5">
        <div
          aria-hidden="true"
          className="mx-auto mb-4 h-2 w-9 rounded-full border-2 border-ink bg-(--top) sm:mb-7 sm:h-4 sm:w-20"
        />
        <Portrait />
        <p className="display mt-2 text-lg sm:mt-4 sm:text-4xl lg:text-[2.6rem]">{name}</p>
        <p className="mt-1 text-sm leading-tight max-sm:hidden">{config.fullName}</p>
        <p className="mt-0.5 text-sm leading-tight sm:text-base sm:font-semibold">{config.jobTitle}</p>
      </div>
    </StaffBadge>
  );
}

const [role] = roles;
const client = role.projects?.[0].client;
const availability = config.availability[0].toUpperCase() + config.availability.slice(1);
const proof = config.hero.proof.flatMap((slug) => {
  const [metric] = getCaseStudy(slug)?.project.metrics ?? [];
  return metric ? [{ slug, ...metric }] : [];
});

function Facts() {
  const cell = "block px-5 py-3.5";
  const label = "block text-sm text-dim";
  return (
    <div className="box clear-both mt-8 grid divide-line overflow-hidden bg-surface max-lg:divide-y-[2.5px] lg:mt-6 lg:grid-cols-3 lg:divide-x-[2.5px]">
      <p className={cell}>
        <span className={label}>Now</span>
        {config.now.slice(0, 2).map((item) => (
          <span key={item} className="block font-semibold">
            {item}
          </span>
        ))}
      </p>
      <p className={cell}>
        <span className={label}>Track record</span>
        {proof.map(({ slug, value, label }) => (
          <Link key={slug} href={`/work/${slug}`} className="link block w-fit font-semibold">
            {value} {label}
          </Link>
        ))}
      </p>
      <p className={cell}>
        <span className={label}>Works with</span>
        <span className="font-semibold">{config.coreStack.join(", ")}</span>
      </p>
    </div>
  );
}

export default function HeroSection() {
  return (
    <section id="top" className="wrap pb-16 lg:pb-20">
      <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_19rem] lg:gap-x-10">
        <div className="lg:order-2">
          <Badge />
        </div>
        <div className="pt-8 sm:pt-12 lg:pt-8">
          <h1 className="display">
            <span className="block text-[clamp(1.75rem,7.6vw,3rem)] lg:text-6xl">{config.hero.title}</span>{" "}
            <span className="mt-3 block text-[clamp(2rem,9.2vw,4rem)] lg:mt-4 lg:text-[clamp(3.25rem,5.2vw,4.85rem)] lg:leading-[0.98]">
              {config.hero.tagline}
            </span>
          </h1>
          <p className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 text-lg font-bold sm:gap-x-4 sm:text-2xl lg:mt-6">
            <span>
              {client && `Client: ${client}. `}
              {availability}.
            </span>
            <Stamp className="-rotate-2 px-2.5 py-1.5 text-sm uppercase sm:px-3 sm:text-lg">
              {config.location}
            </Stamp>
          </p>
          <p className="mt-4 max-w-[56ch] sm:text-xl">{config.hero.subtitle}</p>
          <div className="mt-5 flex flex-wrap gap-1.5 max-sm:[&>.btn]:px-3 sm:gap-3 lg:mt-6">
            <a className="btn btn-accent" href={mailto}>
              Email me
            </a>
            {config.hero.resume && (
              <a className="btn" href={config.hero.resume} target="_blank" rel="noreferrer">
                <span>
                  Résumé<span className="max-sm:hidden"> (PDF)</span>
                </span>
              </a>
            )}
            <a className="btn" href={config.social.linkedin.url} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          </div>
        </div>
      </div>
      <Facts />
      <p className="mt-4 text-base sm:text-lg">
        Student or in co-op? I got hired full-time while still in school.{" "}
        <SectionLink href="/#students" className="link inline-block py-1 font-semibold">
          Ask me how
        </SectionLink>
      </p>
    </section>
  );
}
