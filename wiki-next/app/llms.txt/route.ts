import { texteLlms } from "@/lib/seo";

// /llms.txt: a short description of the site for the tools that read it. Built from public data only.
export function GET() {
  return new Response(texteLlms(), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
