import { publicPath } from "@/lib/public-path";

const features = [
  {
    title: "Physics-based artillery",
    body: "Aim shots, account for dynamic wind, and bring down fortified castles.",
  },
  {
    title: "Elemental destruction",
    body: "Spread fire and trigger chain reactions across vulnerable structures.",
  },
  {
    title: "Mobile war machines",
    body: "Battle with castles mounted on tank treads, cannons, and catapults.",
  },
  {
    title: "Active castle gadgets",
    body: "Upgrade walls and defenses, then launch a coordinated assault.",
  },
];

const testingSteps = [
  {
    step: "1",
    title: "Join the Google Group",
    detail: "Join the Castle Burners tester group.",
    href: "https://groups.google.com/g/castle-burners-testers",
    className: "bg-[#174f8f]",
  },
  {
    step: "2",
    title: "Join on the web",
    detail: "Opt in to the Castle Burners closed test.",
    href: "https://play.google.com/apps/testing/com.castleburners",
    className: "bg-[#ca8a04]",
  },
  {
    step: "3",
    title: "Join on Android",
    detail: "Open the Google Play listing for Castle Burners.",
    href: "https://play.google.com/store/apps/details?id=com.castleburners",
    className: "bg-[#071b3a]",
  },
];

export function CastleBurners() {
  return (
    <section className="mx-auto mt-8 w-full max-w-2xl px-6 pb-16">
      <div className="overflow-hidden rounded-3xl bg-white shadow-[0_24px_70px_-30px_rgba(7,27,58,0.75)]">
        <img
          src={publicPath("/images/castle-burners-feature.png")}
          alt="Castle Burners siege battle feature graphic"
          className="aspect-[16/9] w-full object-cover"
        />
        <div className="px-6 py-6">
          <p className="inline-flex rounded-full bg-[#dbeafe] px-3 py-1 text-xs font-semibold tracking-wide text-[#174f8f]">
            Android · Turn-based artillery
          </p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[#071b3a]">
            Build, burn, destroy
          </h2>
          <p className="mt-2 text-[15px] leading-7 text-zinc-700">
            Castle Burners combines turn-based artillery with physics-driven
            castle destruction. Build your war machine, manage the changing
            wind, and unleash elemental chain reactions.
          </p>

          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {features.map((feature) => (
              <li
                key={feature.title}
                className="rounded-2xl bg-gradient-to-br from-[#eff6ff] to-[#fef3c7] px-4 py-4"
              >
                <p className="text-sm font-semibold text-[#071b3a]">
                  {feature.title}
                </p>
                <p className="mt-1 text-sm leading-6 text-zinc-600">
                  {feature.body}
                </p>
              </li>
            ))}
          </ul>

          <div className="mt-6 rounded-2xl bg-[#071b3a] px-5 py-5 text-white">
            <p className="text-sm font-semibold">Every shot changes the battle</p>
            <p className="mt-1 text-sm leading-6 text-white/80">
              Upgrade defenses, exploit fire and wind, and break enemy castles
              with clever timing and devastating artillery.
            </p>
          </div>

          <div className="mt-8">
            <h3 className="text-lg font-semibold text-[#071b3a]">
              How to join the closed test
            </h3>
            <ol className="mt-3 space-y-3">
              {testingSteps.map((step) => (
                <li key={step.href}>
                  <a
                    href={step.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${step.className} flex items-center gap-4 rounded-2xl px-4 py-4 text-white transition hover:brightness-95`}
                  >
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-white/20 text-sm font-semibold">
                      {step.step}
                    </span>
                    <span>
                      <span className="block font-semibold">{step.title}</span>
                      <span className="mt-0.5 block text-sm text-white/90">
                        {step.detail}
                      </span>
                    </span>
                  </a>
                </li>
              ))}
            </ol>
          </div>

          <div className="mt-6 rounded-2xl bg-[#eff6ff] px-5 py-5 text-[#071b3a]">
            <p className="text-sm font-semibold">Testing participation</p>
            <p className="mt-1 text-sm leading-6 text-[#334155]">
              Install Castle Burners from Google Play and keep it installed for
              the full 14-day testing period. Playing regularly and sharing
              feedback on gameplay, bugs, and screen scaling helps a lot.
            </p>
          </div>

          <div className="mt-4 rounded-2xl bg-gradient-to-br from-[#071b3a] via-[#174f8f] to-[#ca8a04] px-5 py-5 text-white">
            <h3 className="text-lg font-semibold">Mutual support</h3>
            <p className="mt-2 text-sm leading-6 text-white/95">
              I need to fulfill the 14-day closed testing phase and will keep
              your app installed and actively test it for the full 14 days in
              return.
            </p>
            <p className="mt-3 text-sm leading-6 text-white/95">
              Share your Google Group and testing links. I will join your group,
              install your app, and reply with proof right away.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
