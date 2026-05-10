import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { supabaseAdmin } from "@/integrations/supabase/client.server";

export const listPackages = createServerFn({ method: "GET" })
  .inputValidator((d: { region?: string; limit?: number } | undefined) => d ?? {})
  .handler(async ({ data }) => {
    let q = supabaseAdmin
      .from("packages")
      .select("id,slug,title,destination,region,days,nights,price,rating,hero_image,featured")
      .order("featured", { ascending: false })
      .order("price", { ascending: true });
    if (data.region) q = q.eq("region", data.region);
    if (data.limit) q = q.limit(data.limit);
    const { data: rows, error } = await q;
    if (error) return { rows: [], error: error.message };
    return { rows: rows ?? [], error: null };
  });

export const getPackage = createServerFn({ method: "GET" })
  .inputValidator((d: { slug: string }) => z.object({ slug: z.string().min(1).max(200) }).parse(d))
  .handler(async ({ data }) => {
    const { data: row, error } = await supabaseAdmin
      .from("packages")
      .select("*")
      .eq("slug", data.slug)
      .maybeSingle();
    if (error) throw new Error(error.message);
    return row;
  });

export const listDestinations = createServerFn({ method: "GET" }).handler(async () => {
  const { data, error } = await supabaseAdmin
    .from("packages")
    .select("destination,region,hero_image,price")
    .order("price", { ascending: true });
  if (error) return [];
  const map = new Map<string, { destination: string; region: string; hero_image: string; from: number; count: number }>();
  for (const r of data ?? []) {
    const cur = map.get(r.destination);
    if (cur) cur.count += 1;
    else map.set(r.destination, { destination: r.destination, region: r.region, hero_image: r.hero_image, from: r.price, count: 1 });
  }
  return Array.from(map.values());
});

export const listPosts = createServerFn({ method: "GET" }).handler(async () => {
  const { data, error } = await supabaseAdmin
    .from("blog_posts")
    .select("id,slug,title,excerpt,hero_image,author,published_at")
    .order("published_at", { ascending: false });
  if (error) return [];
  return data ?? [];
});

export const getPost = createServerFn({ method: "GET" })
  .inputValidator((d: { slug: string }) => z.object({ slug: z.string().min(1).max(200) }).parse(d))
  .handler(async ({ data }) => {
    const { data: row, error } = await supabaseAdmin
      .from("blog_posts").select("*").eq("slug", data.slug).maybeSingle();
    if (error) throw new Error(error.message);
    return row;
  });

const inquirySchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(200),
  phone: z.string().trim().max(30).optional().or(z.literal("")),
  destination: z.string().trim().max(100).optional().or(z.literal("")),
  travelers: z.coerce.number().int().min(1).max(50).optional(),
  budget: z.string().trim().max(50).optional().or(z.literal("")),
  travel_date: z.string().trim().max(20).optional().or(z.literal("")),
  message: z.string().trim().max(2000).optional().or(z.literal("")),
});

export const submitInquiry = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => inquirySchema.parse(d))
  .handler(async ({ data }) => {
    const { error } = await supabaseAdmin.from("inquiries").insert({
      name: data.name,
      email: data.email,
      phone: data.phone || null,
      destination: data.destination || null,
      travelers: data.travelers ?? null,
      budget: data.budget || null,
      travel_date: data.travel_date || null,
      message: data.message || null,
    });
    if (error) return { ok: false, error: error.message };
    return { ok: true, error: null };
  });
