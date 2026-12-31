import Image from "next/image";
import StaffBadge from "@/components/staff-badge";
import { config } from "@/config";

const name = `${config.name} Pham`;

/** The picture stands in front of its frame, and only its top may leave it. */
function Portrait({ preload }: { preload: boolean }) {
  return (
    <div className="aspect-square rounded-[0.45rem] border-2 border-ink bg-sky md:rounded-[0.7rem] md:border-[2.5px]">
      {config.photo ? (
        <div className="relative size-full [clip-path:inset(-1rem_0_0_0_round_0_0_0.3rem_0.3rem)] md:[clip-path:inset(-2rem_0_0_0_round_0_0_0.55rem_0.55rem)]">
          <Image
            src={config.photo}
            alt={name}
            preload={preload}
            draggable={false}
            sizes="(width >= 48rem) 12rem, 7rem"
            className="absolute -right-[3%] bottom-0 w-[116%] max-w-none"
          />
        </div>
      ) : (
        <span aria-hidden="true" className="grid size-full place-items-center font-display text-4xl">
          BP
        </span>
      )}
    </div>
  );
}

type Props = {
  /** Swings into place when the page opens. */
  arrives?: boolean;
  className?: string;
};

/** Hangs from the top of the column: beside it where there is room, in it where there isn't. */
export default function Badge({ arrives = false, className = "" }: Props) {
  return (
    <StaffBadge
      className={`float-right mb-2 ml-4 w-[6.6rem] md:absolute md:top-0 md:right-0 md:m-0 md:w-40 beside:right-auto beside:left-[calc(100%+2rem)] beside:w-48 print:hidden ${arrives ? "clip-on" : ""} ${className}`}
    >
      <div
        aria-hidden="true"
        className="relative mx-auto h-9 w-4 bg-strap before:absolute before:inset-x-0 before:bottom-full before:h-10 before:bg-inherit md:h-10 md:w-[1.6rem] beside:h-18"
      />
      <div className="relative -mt-[3px] rounded-[0.7rem] border-2 border-ink bg-card p-[0.45rem] text-ink md:rounded-[1.1rem] md:border-[2.5px] md:p-[0.8rem]">
        <div
          aria-hidden="true"
          className="mx-auto mb-2.5 h-[0.45rem] w-8 rounded-full border-2 border-ink bg-bg md:mb-4 md:h-2.5 md:w-12"
        />
        <Portrait preload={arrives} />
        <p className="mt-1.5 font-display text-[0.95rem] leading-tight tracking-[-0.03em] md:mt-2.5 md:text-xl beside:text-2xl">
          {name}
        </p>
      </div>
    </StaffBadge>
  );
}
