import Link from "next/link";
export function Launcher() {
  return (
    <Link href="/contact" className="fixed bottom-5 right-5 z-40 flex items-center gap-3 rounded-full bg-ink py-2.5 pl-5 pr-2.5 text-sm text-white shadow-2xl">
      <span className="hidden sm:inline">Ask how CallHive drives results</span> <span className="grid h-10 w-10 place-items-center rounded-full bg-pink">◆</span>
    </Link>
  );
}
