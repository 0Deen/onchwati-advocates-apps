import Image from "next/image";

export default function Logo({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const light = tone === "light";
  return (
    <span className="flex items-center gap-2 sm:gap-3">
      <Image src={light ? "/emblem-white.png" : "/emblem-maroon.png"} alt="Onchwati and Associates Advocates emblem" width={46} height={34} className="h-[34px] w-[46px] sm:h-[41px] sm:w-[56px]" priority />
      <span className="leading-none">
        <span className={`block whitespace-nowrap font-serif text-[1.05rem] font-semibold sm:text-[1.45rem] ${light ? "text-white" : "text-maroon"}`}>Onchwati and Associates</span>
        <span className={`mt-1 block text-[0.58rem] font-medium tracking-[0.2em] sm:text-[0.72rem] sm:tracking-[0.3em] ${light ? "text-white/75" : "text-muted"}`}>ADVOCATES</span>
      </span>
    </span>
  );
}
