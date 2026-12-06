import Image from "next/image";

export default function Home() {
  return (
    <>
      <div className="grid-bg" aria-hidden="true" />
      <main className="mx-auto flex min-h-screen max-w-6xl flex-col-reverse items-center justify-center gap-10 px-6 py-16 md:flex-row md:justify-between md:px-16">
        <div className="flex flex-col items-start gap-4">
          <p className="font-mono text-sm text-cyan">&gt; hello, world</p>
          <h1 className="glow-text text-5xl font-bold md:text-7xl">
            Akshidha RN
          </h1>
          <p className="text-xl text-muted md:text-2xl">Full Stack Developer</p>
        </div>

        <div className="photo-stage w-64 md:w-96">
          <div className="photo-halo" aria-hidden="true" />
          <Image
            src="/profile.webp"
            alt="Portrait of Akshidha RN"
            fill
            priority
            sizes="(min-width: 768px) 384px, 256px"
            className="photo-img"
          />
          <span className="photo-tag">&gt; full_stack_dev</span>
        </div>
      </main>
    </>
  );
}