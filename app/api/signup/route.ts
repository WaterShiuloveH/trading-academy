import { schema } from "../../../lib/schema";
export async function POST(request: Request) {
  const result = schema.safeParse(await request.json().catch(() => null));
  if (!result.success)
    return Response.json(
      { success: false, errors: result.error.flatten().fieldErrors },
      { status: 400 },
    );
  // Replace this simulated operation with a server-side CRM request.
  await new Promise((resolve) => setTimeout(resolve, 350));
  return Response.json({ success: true });
}
