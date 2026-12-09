import clsx from "clsx";
import type { PackageGroup } from "@/lib/pricing";

/**
 * Glossy, toy-like 3D illustrations built from CSS gradients (no images), in the site's
 * red / black / chrome palette. They float gently via the `animate-float` utility.
 */
const gloss = "shadow-[inset_0_2px_0_rgba(255,255,255,0.45),inset_0_-10px_18px_rgba(0,0,0,0.35),0_18px_30px_-10px_rgba(0,0,0,0.8)]";

export type IconKind = PackageGroup["icon"] | "phone" | "ai";

export function PackageIcon({ icon, className }: { icon: IconKind; className?: string }) {
  return (
    <div aria-hidden className={clsx("relative h-[110px] w-[130px] animate-float [perspective:600px]", className)}>
      {icon === "browser" && (
        <div className={clsx("absolute inset-x-2 top-3 h-[86px] rounded-2xl bg-gradient-to-br from-[#f7eff0] to-[#cdbfc2] p-2 [transform:rotateY(-18deg)_rotateX(10deg)]", gloss)}>
          <div className="flex h-3.5 items-center gap-1 rounded-md bg-gradient-to-r from-[#e8303d] to-[#a3141f] px-1.5">
            {[0, 1, 2].map((i) => <span key={i} className="h-1.5 w-1.5 rounded-full bg-white/80" />)}
          </div>
          <div className="mt-2 flex gap-2">
            <span className="h-11 w-12 rounded-lg bg-gradient-to-br from-[#ff6a74] to-[#b3121f] shadow-[inset_0_1px_0_rgba(255,255,255,0.4)]" />
            <span className="flex flex-1 flex-col gap-1.5 pt-1">
              <span className="h-2 rounded-full bg-[#3a3335]/70" />
              <span className="h-2 w-3/4 rounded-full bg-[#3a3335]/50" />
              <span className="h-2 w-1/2 rounded-full bg-[#e8303d]/70" />
            </span>
          </div>
        </div>
      )}

      {icon === "bag" && (
        <>
          <div className="absolute left-1/2 top-1 h-12 w-14 -translate-x-1/2 rounded-t-full border-[7px] border-b-0 border-[#d9cdd0] shadow-[inset_0_2px_0_rgba(255,255,255,0.5)]" />
          <div className={clsx("absolute inset-x-4 bottom-1 top-8 rounded-[22px] bg-gradient-to-br from-[#ff5a66] via-[#d4202e] to-[#6d0a14] [transform:rotateY(-14deg)]", gloss)}>
            <span className="absolute left-3 top-3 h-5 w-10 rounded-full bg-white/25 blur-[2px]" />
          </div>
        </>
      )}

      {icon === "palette" && (
        <div className={clsx("absolute inset-2 rounded-[42%_58%_50%_50%/55%_45%_55%_45%] bg-gradient-to-br from-[#ffd9dc] via-[#ff8a92] to-[#c81e2c] [transform:rotate(-10deg)]", gloss)}>
          <span className="absolute left-[26%] top-[16%] h-6 w-6 rounded-full bg-gradient-to-br from-white to-[#cbbfc1] shadow-[inset_0_-3px_4px_rgba(0,0,0,0.25)]" />
          <span className="absolute left-[54%] top-[22%] h-6 w-6 rounded-full bg-gradient-to-br from-[#3a3335] to-black shadow-[inset_0_2px_0_rgba(255,255,255,0.3)]" />
          <span className="absolute left-[14%] top-[48%] h-5 w-5 rounded-full bg-gradient-to-br from-[#ff4a55] to-[#8e0f1a] shadow-[inset_0_2px_0_rgba(255,255,255,0.4)]" />
          <span className="absolute right-[18%] top-[52%] h-7 w-7 rounded-full bg-[#2a0a10] shadow-[inset_0_4px_6px_rgba(0,0,0,0.6)]" />
        </div>
      )}

      {icon === "phone" && (
        <div className={clsx("absolute left-1/2 top-0 h-[106px] w-[58px] -translate-x-1/2 rounded-[16px] bg-gradient-to-br from-[#3a3335] to-[#0d0a0b] p-[5px] [transform:rotateY(-20deg)_rotateZ(6deg)]", gloss)}>
          <div className="relative h-full w-full overflow-hidden rounded-[12px] bg-gradient-to-b from-[#ff5a66] via-[#c81e2c] to-[#5a0810]">
            <span className="absolute left-1/2 top-1.5 h-1.5 w-5 -translate-x-1/2 rounded-full bg-black/60" />
            <span className="absolute inset-x-2 top-6 h-2 rounded-full bg-white/70" />
            <span className="absolute inset-x-2 top-10 h-2 w-2/3 rounded-full bg-white/40" />
            <span className="absolute bottom-3 left-2 right-2 h-6 rounded-lg bg-white/85" />
          </div>
        </div>
      )}

      {icon === "ai" && (
        <div className="absolute left-1/2 top-1/2 h-[92px] w-[92px] -translate-x-1/2 -translate-y-1/2">
          <span className="absolute inset-0 rounded-full border-2 border-red/40 [transform:rotateX(70deg)]" />
          <span className="absolute inset-0 rounded-full border-2 border-white/25 [transform:rotateY(70deg)]" />
          <span className={clsx("absolute inset-[18px] rounded-full bg-[radial-gradient(circle_at_32%_28%,#ffd9dc,#ff4a55_35%,#8e0f1a_75%,#2a0408)]", gloss)}>
            <span className="absolute left-[22%] top-[18%] h-3 w-4 rounded-full bg-white/60 blur-[2px]" />
          </span>
          <span className="absolute right-1 top-2 h-3 w-3 rounded-full bg-gradient-to-br from-white to-[#cbbfc1] shadow-[0_0_12px_rgba(255,255,255,0.6)]" />
        </div>
      )}

      {icon === "chart" && (
        <div className="absolute inset-0 flex items-end justify-center gap-2 pb-1 [transform:rotateY(-16deg)]">
          {[
            ["h-10", "from-[#4a4244] to-[#141011]"],
            ["h-16", "from-[#f7eff0] to-[#a89b9e]"],
            ["h-24", "from-[#ff5a66] to-[#8e0f1a]"],
          ].map(([h, g], i) => (
            <span key={i} className={clsx("w-7 rounded-t-xl rounded-b-md bg-gradient-to-b", h, g, gloss)} />
          ))}
        </div>
      )}
    </div>
  );
}
