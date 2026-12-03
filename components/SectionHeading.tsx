export default function SectionHeading({
  title,
  intro,
  tone = "dark",
  className = "",
}: {
  title: string;
  intro?: string;
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <div className={`max-w-2xl ${className}`}>
      <h2 className={`font-serif text-4xl font-medium leading-[1.1] md:text-5xl ${tone === "light" ? "text-white" : "text-maroon"}`}>{title}</h2>
      {intro && <p className={`mt-4 text-lg leading-relaxed ${tone === "light" ? "text-white/80" : "text-muted"}`}>{intro}</p>}
    </div>
  );
}
