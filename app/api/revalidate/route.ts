import { revalidatePath, revalidateTag } from "next/cache";
import { LISTINGS_TAG } from "@/lib/ownerrez-listings";

// Forces an immediate refresh of both admin-panel content and OwnerRez data,
// instead of waiting for the hourly ISR/fetch-cache cycle. Triggered by the
// "Refresh site" button in the admin panel, using the same per-site API key
// already issued for the public CMS API. OwnerRez changes are also pushed
// automatically via app/api/ownerrez/webhook — this is the manual fallback.
export async function POST(request: Request) {
  const apiKey = request.headers.get("x-api-key");
  if (!apiKey || apiKey !== process.env.ADMIN_PANEL_API_KEY) {
    return new Response("Unauthorized", { status: 401 });
  }

  revalidatePath("/", "layout");
  revalidateTag(LISTINGS_TAG, { expire: 0 });

  return Response.json({ ok: true });
}
