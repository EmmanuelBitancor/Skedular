/* eslint-disable react/no-unescaped-entities */
import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="mx-auto flex max-w-5xl flex-col items-center px-6 py-20 text-center sm:py-32">
      <div className="mb-6 inline-flex items-center rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-sm text-blue-800">
        <span className="mr-2 flex h-2 w-2 rounded-full bg-blue-600"></span>
        No Sign-in Required
      </div>

      <h1 className="max-w-3xl text-4xl font-extrabold tracking-tight sm:text-6xl">
        Turn your text into <br className="hidden sm:inline" />
        <span className="text-blue-600">visual schedules</span> instantly.
      </h1>

      <p className="mt-6 max-w-xl text-lg text-zinc-600">
        Stop messing with design tools. Just type your daily routine, and we'll
        generate a beautiful, shareable schedule image in seconds.
      </p>

      <div className="mt-10 flex flex-col gap-4 sm:flex-row">
        <Link
          href="/generate"
          className="flex h-12 items-center justify-center rounded-full bg-blue-600 px-8 text-sm font-semibold text-white transition-colors hover:bg-blue-500"
        >
          Generate Schedule
        </Link>
        <a
          href="https://github.com"
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-12 items-center justify-center rounded-full border border-zinc-200 px-8 text-sm font-semibold transition-colors hover:bg-zinc-100"
        >
          View on GitHub
        </a>
      </div>
    </section>
  );
}
