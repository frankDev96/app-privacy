import { publicPath } from "@/lib/public-path";

const steps = [
  {
    step: "1",
    title: "Join the Google Group",
    detail: "Dummy testing step. The link is not active.",
    link: "https://groups.google.com/g/dummy-nut-stack-workshop-sort",
    className: "bg-[#d97706]",
  },
  {
    step: "2",
    title: "Opt in as a closed tester",
    detail: "Dummy testing step. The link is not active.",
    link: "https://play.google.com/apps/testing/com.nutstackworkshopsort",
    className: "bg-[#ea580c]",
  },
  {
    step: "3",
    title: "Download and test the game",
    detail: "Dummy testing step. The link is not active.",
    link: "https://play.google.com/store/apps/details?id=com.nutstackworkshopsort",
    className: "bg-[#0891b2]",
  },
];

const features = [
  {
    title: "Hex nut sorting",
    body: "Match colorful hex nuts onto the right bolts.",
    className: "bg-[#fef3c7] text-[#92400e]",
  },
  {
    title: "Workshop puzzles",
    body: "Progress through level-based 3D sorting challenges.",
    className: "bg-[#ffedd5] text-[#9a3412]",
  },
  {
    title: "Helpful controls",
    body: "Use undo, restart, and booster dock controls.",
    className: "bg-[#cffafe] text-[#155e75]",
  },
  {
    title: "Offline play",
    body: "The game is designed to run entirely offline.",
    className: "bg-[#dcfce7] text-[#166534]",
  },
];

export function NutStackWorkshopSortTesting() {
  return (
    <section className="mx-auto mt-8 w-full max-w-2xl px-6 pb-16">
      <div className="overflow-hidden rounded-3xl shadow-[0_20px_50px_-24px_rgba(234,88,12,0.55)]">
        <img
          src={publicPath("/images/nut-stack-workshop-sort-feature.png")}
          alt="Nut Stack Workshop Sort feature graphic"
          className="aspect-[1024/500] w-full object-cover"
        />
        <div className="bg-gradient-to-br from-[#d97706] via-[#ea580c] to-[#0891b2] px-6 py-8 text-white">
          <p className="inline-flex rounded-full bg-white/20 px-3 py-1 text-xs font-semibold tracking-wide">
            Android · Puzzle
          </p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight">
            Looking for closed testers
          </h2>
          <p className="mt-2 text-sm text-white/90">
            Nut Stack Workshop Sort, a 3D hex nut sorting puzzle
          </p>
        </div>

        <div className="space-y-4 bg-white px-6 py-6">
          <p className="text-[15px] leading-7 text-[#243044]">
            This page follows the closed-testing format while the Nut Stack
            Workshop Sort testing links are being prepared.
          </p>

          <div className="rounded-2xl bg-gradient-to-r from-[#fff7ed] via-[#fffbeb] to-[#ecfeff] px-4 py-4">
            <p className="text-xs font-semibold tracking-wide text-[#c2410c]">
              About the game
            </p>
            <p className="mt-2 text-[15px] leading-7 text-[#243044]">
              Sort colored hex nuts onto bolts in a tactile 3D workshop puzzle.
            </p>
          </div>

          <ul className="grid gap-3 sm:grid-cols-2">
            {features.map((feature) => (
              <li
                key={feature.title}
                className={`rounded-2xl px-4 py-4 ${feature.className}`}
              >
                <p className="text-sm font-semibold">{feature.title}</p>
                <p className="mt-1 text-sm leading-6 opacity-90">
                  {feature.body}
                </p>
              </li>
            ))}
          </ul>

          <div>
            <h3 className="text-lg font-semibold text-[#7c2d12]">
              How to participate
            </h3>
            <p className="mt-2 text-sm leading-6 text-zinc-600">
              Dummy links below are plain text and are not clickable.
            </p>
            <ol className="mt-3 space-y-3">
              {steps.map((step) => (
                <li
                  key={step.step}
                  className={`${step.className} flex items-center gap-4 rounded-2xl px-4 py-4 text-white`}
                >
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-white/20 text-sm font-semibold">
                    {step.step}
                  </span>
                  <span className="min-w-0">
                    <span className="block font-semibold">{step.title}</span>
                    <span className="mt-0.5 block text-sm text-white/90">
                      {step.detail}
                    </span>
                    <span className="mt-1 block break-all text-xs text-white/75">
                      {step.link}
                    </span>
                  </span>
                </li>
              ))}
            </ol>
          </div>

          <div className="rounded-2xl bg-[#fff7ed] px-4 py-4 text-[#9a3412]">
            <p className="text-sm font-semibold">Testing period placeholder</p>
            <p className="mt-1 text-sm leading-6">
              The final testing instructions and 14-day requirements will be
              added when the test track is ready.
            </p>
          </div>

          <div className="rounded-2xl bg-gradient-to-br from-[#d97706] via-[#ea580c] to-[#0891b2] px-5 py-5 text-white">
            <h3 className="text-lg font-semibold">Let&apos;s support each other</h3>
            <p className="mt-2 text-sm leading-6 text-white/95">
              Closed-testing links and participation details for Nut Stack
              Workshop Sort will be shared here once finalized.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
