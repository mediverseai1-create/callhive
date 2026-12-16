import Link from "next/link";
export function Hero() {
  return (
    <section className="relative min-h-[100svh] overflow-hidden bg-gradient-to-br from-[#7a5240] via-[#5b3a2c] to-[#2a1b15] text-white">
      <svg className="absolute right-[-6%] top-[8%] h-[85%] opacity-30" viewBox="0 0 400 460" fill="none" aria-hidden>
        {[[200,60],[290,112],[290,216],[200,268],[110,216],[110,112],[200,164],[380,164],[20,164],[200,372]].map(([x,y],i)=>(
          <path key={i} d={`M${x} ${y-52}l45 26v52l-45 26-45-26v-52z`} stroke="#fb66ff" strokeWidth="2" fill={i%3===0?"#fb66ff33":"none"}/>
        ))}
      </svg>
      <div className="absolute -right-24 top-10 h-[70%] w-[55%] rounded-full bg-[#d99a7a]/30 blur-3xl" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
      <div className="relative mx-auto flex min-h-[100svh] max-w-[1290px] flex-col justify-end px-6 pb-16 pt-28 lg:px-10">
        <div className="eyebrow rise mb-6 text-pink">AI-native revenue platform for B2B</div>
        <h1 className="rise max-w-3xl text-4xl leading-[1.04] tracking-tight sm:text-5xl lg:text-7xl">AI that runs your revenue engine</h1>
        <p className="rise mt-6 max-w-xl text-lg text-white/75">CallHive analyzes every call, predicts which deals can advance, decides the next action and automates the outreach, so revenue teams move faster with less manual work.</p>
        <div className="rise mt-8 flex flex-wrap gap-3"><Link href="/signup" className="btn btn-pink">Sign up</Link><Link href="/login" className="btn btn-white">Log in</Link></div>
      </div>
    </section>
  );
}
