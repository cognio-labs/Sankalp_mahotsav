import {
  Flame,
  Flower2,
  Mic,
  Music2,
  Sparkles,
  Users,
  Utensils,
  Video,
} from "lucide-react";
import { PROGRAMME_SCHEDULE, type ScheduleStep } from "@/config/event";

function ScheduleIcon({ icon }: { icon: ScheduleStep["icon"] }) {
  const cls = "h-5 w-5 text-[#5E1216]";
  switch (icon) {
    case "flame":
      return <Flame className={cls} />;
    case "lotus":
      return <Sparkles className={cls} />;
    case "users":
      return <Users className={cls} />;
    case "video":
      return <Video className={cls} />;
    case "music":
      return <Music2 className={cls} />;
    case "flower":
      return <Flower2 className={cls} />;
    case "mic":
      return <Mic className={cls} />;
    case "utensils":
      return <Utensils className={cls} />;
  }
}

export function ScheduleTimeline() {
  return (
    <div className="relative mt-10">
      {/* Desktop horizontal alternating chevron ribbon (inspired by the 8-step Programme Schedule) */}
      <div className="hidden lg:block">
        <div className="relative mx-auto max-w-6xl rounded-3xl border border-[#E8D8BC] bg-[#FFFCF6]/90 px-6 py-10 shadow-sm">
          {/* Top row: odd steps (1, 3, 5, 7) */}
          <div className="grid grid-cols-8 gap-2 pb-6">
            {PROGRAMME_SCHEDULE.map((item) => {
              const isTop = item.step % 2 === 1;
              return (
                <div key={`top-${item.step}`} className="flex flex-col items-center text-center">
                  {isTop ? (
                    <div className="group flex flex-col items-center">
                      <div className="mb-2.5 flex h-11 w-11 items-center justify-center rounded-2xl border border-[#E8D8BC] bg-[#FDF8EF] shadow-xs transition-transform duration-300 group-hover:-translate-y-1">
                        <ScheduleIcon icon={item.icon} />
                      </div>
                      <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#9A6213]">
                        {item.timeOrTag}
                      </span>
                      <h3 className="mt-1 font-display text-lg font-bold leading-tight text-[#5E1216]">
                        {item.step}. {item.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#695347]">
                        {item.description}
                      </p>
                      <span className="mt-3 h-5 w-[1.5px] bg-[#D49635]/70" />
                    </div>
                  ) : (
                    <div className="h-full" aria-hidden="true" />
                  )}
                </div>
              );
            })}
          </div>

          {/* Center golden chevron ribbon */}
          <div className="relative grid grid-cols-8 items-center gap-1.5 py-2">
            <div
              className="pointer-events-none absolute inset-x-4 top-1/2 -translate-y-1/2 h-3 rounded-full bg-gradient-to-r from-[#D49635] via-[#F2C97D] to-[#D49635] opacity-85"
              aria-hidden="true"
            />
            {PROGRAMME_SCHEDULE.map((item) => (
              <div key={`node-${item.step}`} className="relative z-10 flex justify-center">
                <div className="flex h-11 w-11 items-center justify-center rounded-full border-4 border-[#F2C97D] bg-[#5E1216] font-display text-lg font-bold text-[#FDF8EF] shadow-md">
                  {item.step}
                </div>
              </div>
            ))}
          </div>

          {/* Bottom row: even steps (2, 4, 6, 8) */}
          <div className="grid grid-cols-8 gap-2 pt-6">
            {PROGRAMME_SCHEDULE.map((item) => {
              const isBottom = item.step % 2 === 0;
              return (
                <div key={`bottom-${item.step}`} className="flex flex-col items-center text-center">
                  {isBottom ? (
                    <div className="group flex flex-col items-center">
                      <span className="mb-3 h-5 w-[1.5px] bg-[#D49635]/70" />
                      <div className="mb-2.5 flex h-11 w-11 items-center justify-center rounded-2xl border border-[#E8D8BC] bg-[#FDF8EF] shadow-xs transition-transform duration-300 group-hover:translate-y-1">
                        <ScheduleIcon icon={item.icon} />
                      </div>
                      <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#9A6213]">
                        {item.timeOrTag}
                      </span>
                      <h3 className="mt-1 font-display text-lg font-bold leading-tight text-[#5E1216]">
                        {item.step}. {item.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#695347]">
                        {item.description}
                      </p>
                    </div>
                  ) : (
                    <div className="h-full" aria-hidden="true" />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Mobile & Tablet vertical timeline */}
      <div className="space-y-4 lg:hidden">
        {PROGRAMME_SCHEDULE.map((item, idx) => (
          <div
            key={item.step}
            className="relative flex gap-4 rounded-2xl border border-[#E8D8BC] bg-[#FFFCF6] p-4 shadow-xs"
          >
            {idx !== PROGRAMME_SCHEDULE.length - 1 && (
              <span
                className="absolute left-[29px] top-14 bottom-[-20px] w-[2px] bg-[#D49635]/50"
                aria-hidden="true"
              />
            )}
            <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-[#F2C97D] bg-[#5E1216] font-display text-base font-bold text-[#FDF8EF]">
              {item.step}
            </div>
            <div className="flex-1">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#9A6213]">
                  {item.timeOrTag}
                </span>
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-[#E8D8BC] bg-[#FDF8EF]">
                  <ScheduleIcon icon={item.icon} />
                </span>
              </div>
              <h3 className="mt-1 font-display text-xl font-bold text-[#5E1216]">
                {item.title}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-[#695347]">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      <p className="mt-6 text-center text-sm italic text-[#F6ECDA]/75">
        The detailed programme schedule will be shared with registered attendees closer to the event.
      </p>
    </div>
  );
}
