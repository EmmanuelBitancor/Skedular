const features = [
  {
    icon: (
      <svg
        className="h-6 w-6"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M13 10V3L4 14h7v7l9-11h-7z"
        />
      </svg>
    ),
    title: "Lightning Fast",
    description:
      "No drag and drop. Just type your text and we handle the layout instantly.",
  },
  {
    icon: (
      <svg
        className="h-6 w-6"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
        />
      </svg>
    ),
    title: "No Accounts",
    description:
      "We don't need your email. We don't track you. Just come, generate, and leave.",
  },
  {
    icon: (
      <svg
        className="h-6 w-6"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
        />
      </svg>
    ),
    title: "Export High-Res",
    description:
      "Download your schedule as a crisp PNG or SVG image ready for social sharing.",
  },
];

export default function FeaturesSection() {
  return (
    <section id="features" className="mx-auto max-w-5xl px-6 py-20">
      <div className="grid gap-8 sm:grid-cols-3">
        {features.map((feature, index) => (
          <div
            key={index}
            className="rounded-2xl border border-zinc-200 bg-white p-6"
          >
            <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100 text-blue-600">
              {feature.icon}
            </div>
            <h3 className="mb-2 text-lg font-bold">{feature.title}</h3>
            <p className="text-zinc-600">{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
