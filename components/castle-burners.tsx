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
        </div>
      </div>
    </section>
  );
}
