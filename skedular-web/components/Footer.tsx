export default function Footer() {
  return (
    <footer className="border-t border-zinc-200 bg-white py-10">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-6 sm:flex-row">
        <p className="text-sm text-zinc-500">
          &copy; {new Date().getFullYear()} Schedular. Open Source.
        </p>
        <div className="flex gap-6">
          <a href="#" className="text-sm text-zinc-500 hover:text-zinc-900">
            Privacy
          </a>
          <a href="#" className="text-sm text-zinc-500 hover:text-zinc-900">
            Terms
          </a>
          <a href="#" className="text-sm text-zinc-500 hover:text-zinc-900">
            Twitter
          </a>
        </div>
      </div>
    </footer>
  );
}
