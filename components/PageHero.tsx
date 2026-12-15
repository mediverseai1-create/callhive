export function PageHero({ eyebrow, title, lede }: { eyebrow: string; title: string; lede?: string }) {
  return (
    <section className="bg-mist pb-20 pt-40">
      <div className="mx-auto max-w-[1290px] px-6 md:px-10">
        <div className="eyebrow">/ &nbsp; {eyebrow}</div>
        <h1 className="mt-4 max-w-4xl text-5xl leading-[1.05] tracking-tight md:text-7xl">{title}</h1>
        {lede && <p className="mt-6 max-w-2xl text-xl text-ink/65">{lede}</p>}
      </div>
    </section>
  );
}
