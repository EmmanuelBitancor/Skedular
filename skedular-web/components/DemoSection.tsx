import Link from "next/link";

const scheduleItems = [
  {
    time: "07:00 AM",
    task: "Wake Up ☀️",
    color: "bg-orange-100 text-orange-700",
  },
  {
    time: "09:00 AM",
    task: "Deep Work 💻",
    color: "bg-blue-100 text-blue-700",
  },
  {
    time: "12:00 PM",
    task: "Lunch Break 🥗",
    color: "bg-green-100 text-green-700",
  },
  {
    time: "05:00 PM",
    task: "Gym 💪",
    color: "bg-purple-100 text-purple-700",
  },
];

export default function DemoSection() {
  return (
    <section id="demo" className="bg-zinc-100 py-20">
      <div className="mx-auto max-w-5xl px-6">
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-bold">Try it out</h2>
          <p className="mt-2 text-zinc-600">
            See how easy it is to transform text into a visual plan.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Input Side */}
          <div className="flex flex-col rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
            <label className="mb-3 font-semibold text-zinc-900">
              Your Routine
            </label>
            <textarea
              className="min-h-[250px] w-full resize-none rounded-xl border border-zinc-200 bg-zinc-50 p-4 font-mono text-sm text-zinc-900 focus:border-blue-500 focus:outline-none"
              placeholder="08:00 AM - Morning Coffee&#10;09:00 AM - Deep Work&#10;12:00 PM - Lunch Break&#10;01:00 PM - Team Sync&#10;05:00 PM - Gym"
              defaultValue={
                "07:00 AM - Wake Up ☀️\n08:00 AM - Breakfast\n09:00 AM - Deep Work 💻\n12:00 PM - Lunch Break 🥗\n01:30 PM - Meetings\n05:00 PM - Gym 💪"
              }
            />
            <Link
              href="/generate"
              className="mt-4 block w-full rounded-lg bg-zinc-900 py-3 text-center font-medium text-white hover:bg-zinc-700"
            >
              Generate Image
            </Link>
          </div>

          {/* Output Preview Side */}
          <div className="relative flex items-center justify-center rounded-2xl border border-zinc-200 bg-zinc-200/50 p-6">
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
            {/* Visual Representation of a Schedule Card */}
            <div className="relative w-full max-w-sm overflow-hidden rounded-xl bg-white shadow-2xl">
              <div className="bg-blue-600 p-4 text-white">
                <h3 className="font-bold">My Daily Plan</h3>
                <p className="text-xs opacity-80">Tuesday, Oct 24</p>
              </div>
              <div className="space-y-3 p-5">
                {scheduleItems.map((item, i) => (
                  <div
                    key={i}
                    className={`flex items-center gap-3 rounded-lg p-3 ${item.color}`}
                  >
                    <span className="text-xs font-bold opacity-70">
                      {item.time}
                    </span>
                    <span className="font-medium">{item.task}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
