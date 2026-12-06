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

        <div className="photo-frame w-64 md:w-96">
          <Image
            src="/profile.jpg"
            alt="Portrait of Akshidha RN"
            width={500}
            height={500}
            priority
            className="h-auto w-full"
          />
        </div>
      </main>
    </>
  );
}