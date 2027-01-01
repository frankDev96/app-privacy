import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { HelpEscapeArrowTesting } from "@/components/help-escape-arrow-testing";
import { HydrofitBeta } from "@/components/hydrofit-beta";
import { MarbleSort } from "@/components/marble-sort";
import { NutStackWorkshopSortTesting } from "@/components/nut-stack-workshop-sort-testing";
import { CastleBurners } from "@/components/castle-burners";
import { apps, getApp } from "@/content/apps";
import { publicPath } from "@/lib/public-path";

const details = {
  hydrofit: HydrofitBeta,
  helpescapearrow: HelpEscapeArrowTesting,
  nutstackworkshopsort: NutStackWorkshopSortTesting,
  marblesort: MarbleSort,
  castleburners: CastleBurners,
};

const pageBackground: Record<string, string> = {
  hydrofit:
    "min-h-full bg-[linear-gradient(180deg,#d7ecff_0%,#e7fff6_220px,#f6f5f2_460px)]",
  helpescapearrow:
    "min-h-full bg-[linear-gradient(180deg,#fce7f3_0%,#ffedd5_200px,#cffafe_420px,#f6f5f2_680px)]",
  nutstackworkshopsort:
    "min-h-full bg-[linear-gradient(180deg,#ffedd5_0%,#fef3c7_200px,#cffafe_420px,#f6f5f2_680px)]",
  marblesort:
    "min-h-full bg-[linear-gradient(180deg,#101b4d_0%,#263a91_280px,#f5f7ff_650px)]",
  castleburners:
    "min-h-full bg-[linear-gradient(180deg,#071b3a_0%,#124a89_320px,#f2f6ff_720px)]",
};

export function generateStaticParams() {
  return apps.map((app) => ({ slug: app.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const app = getApp(slug);

  if (!app) {
    return { title: "App" };
  }

  return {
    title: app.name,
    description: app.summary,
  };
}

export default async function AppDetailsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const app = getApp(slug);
  const Detail = details[slug as keyof typeof details];

  if (!app || !Detail) {
    notFound();
  }

  return (
    <div className={pageBackground[slug]}>
      <header className="mx-auto flex w-full max-w-2xl items-center justify-between gap-4 px-6 pt-14">
        <p
          className={`text-sm font-medium ${slug === "marblesort" ? "text-white/75" : "text-zinc-500"}`}
        >
          PlaystackInteractive
        </p>
        <div className="flex items-center gap-4">
          {slug === "nutstackworkshopsort" && (
            <Link
              href={`/${slug}/terms/`}
              className="text-sm font-medium text-zinc-500 underline underline-offset-4"
            >
              Terms of service
            </Link>
          )}
          <Link
            href={`/${slug}/privacy/`}
            className={`text-sm font-medium underline underline-offset-4 ${slug === "marblesort" ? "text-white/75" : "text-zinc-500"}`}
          >
            Privacy policy
          </Link>
        </div>
      </header>
      <div className="mx-auto flex w-full max-w-2xl items-center gap-4 px-6 pt-8 mb-4">
        <img
          src={publicPath(app.icon)}
          alt=""
          className="size-16 shrink-0 rounded-2xl bg-white object-cover shadow-sm"
        />
        <div>
          <h1
            className={`text-2xl font-semibold tracking-tight ${slug === "marblesort" ? "text-white" : ""}`}
          >
            {app.name}
          </h1>
          <p
            className={`mt-1 text-sm ${slug === "marblesort" ? "text-white/80" : "text-zinc-600"}`}
          >
            {app.summary}
          </p>
        </div>
      </div>
      <Detail />
    </div>
  );
}
