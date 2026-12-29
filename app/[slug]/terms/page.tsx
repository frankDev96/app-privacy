import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PolicyDocument } from "@/components/policy-document";
import { apps, getApp } from "@/content/apps";
import { terms } from "@/content/terms";

export function generateStaticParams() {
  return apps
    .filter((app) => app.slug in terms)
    .map((app) => ({ slug: app.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const app = getApp(slug);

  if (!app || !terms[slug]) {
    return { title: "Terms of Service" };
  }

  return {
    title: `${app.name} Terms of Service`,
    description: `Terms of service for ${app.name}.`,
  };
}

export default async function TermsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const app = getApp(slug);
  const Terms = terms[slug];

  if (!app || !Terms) {
    notFound();
  }

  return (
    <PolicyDocument
      app={app}
      title="Terms of Service"
      theme={slug === "nutstackworkshopsort" ? "nut" : undefined}
    >
      <Terms />
    </PolicyDocument>
  );
}
