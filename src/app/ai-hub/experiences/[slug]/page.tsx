import { permanentRedirect } from "next/navigation";

export default async function AIExperienceDetailRedirectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  permanentRedirect(`/my-journey/${slug}`);
}
