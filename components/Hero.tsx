import Link from "next/link";
export function Hero() {
  return (
    <section className="relative min-h-[100svh] overflow-hidden bg-gradient-to-br from-[#7a5240] via-[#5b3a2c] to-[#2a1b15] text-white">
      <svg className="absolute right-[-6%] top-[8%] h-[85%] opacity-30" viewBox="0 0 400 460" fill="none">
        {[[200,60],[290,112],[290,216],[200,268],[110,216],[110,112],[200,164],[380,164],[20,164],[200,372]].map(([x,y],i)=>(
          <path key={i} d={`M${x} ${y-52}l45 26v52l-45 26-45-26v-52z`} stroke="#fb66ff" strokeWidth="2" fill={i%3===0?"#fb66ff33":"none"}/>
        ))}
      </svg>
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
      <div className="relative mx-auto flex min-h-[100svh] max-w-[1290px] flex-col justify-end px-6 pb-16 md:px-10">
        <div className="eyebrow rise mb-6 flex items-center gap-3"><span className="grid h-5 w-5 place-items-center rounded-full bg-white text-[10px] font-bold text-ink">G</span><span className="text-pink tracking-widest">★★★★★</span> 4.8 / 1,700+ REVIEWS</div>
        <h1 className="rise max-w-3xl text-5xl leading-[1.02] tracking-tight md:text-7xl">Revenue infrastructure for reps and agents</h1>
        <p className="rise mt-6 max-w-xs text-lg text-white/70">Put revenue agents to work in every motion. Every lead worked, every deal moved, every account covered.</p>
        <Link href="/contact" className="btn btn-pink rise mt-8 w-fit !pr-2">Book a demo <span className="grid h-9 w-9 place-items-center rounded-full bg-white text-ink">→</span></Link>
        <div className="absolute bottom-16 right-6 hidden items-center gap-3 rounded-full border border-white/20 bg-white/10 p-2 pr-2 backdrop-blur md:flex md:right-10">
          <span className="eyebrow rounded-full bg-white/15 px-4 py-3">News</span>
          <span className="text-sm text-white/80">CallHive launches Drone, your pipeline assistant</span>
          <Link href="/platform/node" className="grid h-11 w-11 place-items-center rounded-full bg-white/20">↗</Link>
        </div>
      </div>
    </section>
  );
}
