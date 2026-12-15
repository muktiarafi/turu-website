import type { APIRoute } from "astro";
import { scripts } from "@/lib/site";

/** The library's search reads this the first time someone types. */
export const GET: APIRoute = () => new Response(JSON.stringify(scripts));
