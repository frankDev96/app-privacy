import { publicPath } from "@/lib/public-path";

const features = [
  {
    title: "40 handcrafted levels",
    body: "Progress through four worlds with a gentle, guaranteed-solvable difficulty curve.",
  },
  {
    title: "Tactile color sorting",
    body: "Tap crates, pour glossy marbles, and fill matching collector trays.",
  },
  {
    title: "Four puzzle mechanics",
    body: "Discover mystery crates, frozen ice, keys and padlocks, and rainbow wild marbles.",
  },
  {
    title: "No ads or in-app purchases",
    body: "Earn coins and boosters through play, stars, combos, and free treasure chests.",
  },
];

export function MarbleSort() {
  return (
    <section className="mx-auto mt-8 w-full max-w-2xl px-6 pb-16">
      <div className="overflow-hidden rounded-3xl bg-white shadow-[0_24px_70px_-30px_rgba(29,62,136,0.7)]">
        <img
          src={publicPath("/images/marble-sort-feature.png")}
          alt="Marble Sort color-sorting puzzle game"
          className="aspect-[16/9] w-full object-cover"
        />
        <div className="px-6 py-6">
          <p className="inline-flex rounded-full bg-[#e0e7ff] px-3 py-1 text-xs font-semibold tracking-wide text-[#3730a3]">
            Android · Puzzle
          </p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[#172554]">
            Sort, pour, and shine
          </h2>
          <p className="mt-2 text-[15px] leading-7 text-zinc-700">
            Marble Sort is a bright, tactile color-sorting puzzle game with
            satisfying marble pours, sparkling feedback, and 40 kid-friendly
            levels.
          </p>

          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {features.map((feature) => (
              <li
                key={feature.title}
                className="rounded-2xl bg-gradient-to-br from-[#eef2ff] to-[#faf5ff] px-4 py-4"
              >
                <p className="text-sm font-semibold text-[#312e81]">
                  {feature.title}
                </p>
                <p className="mt-1 text-sm leading-6 text-zinc-600">
                  {feature.body}
                </p>
              </li>
            ))}
          </ul>

          <div className="mt-6 rounded-2xl bg-[#172554] px-5 py-5 text-white">
            <p className="text-sm font-semibold">Designed for short play sessions</p>
            <p className="mt-1 text-sm leading-6 text-white/80">
              Clear levels at your own pace, earn stars, unlock new worlds,
              and collect free rewards without ads or real-money purchases.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
