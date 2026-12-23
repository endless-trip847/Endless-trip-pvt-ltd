/**
 * Server functions module.
 *
 * Routes call listPosts, getPost, and submitInquiry. Supabase queries, slug
 * validation, and inquiry persistence stay inside this module.
 */

import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { supabaseAdmin } from "@/integrations/supabase/client.server";

export const listPosts = createServerFn({ method: "GET" }).handler(async () => {
  const { data, error } = await supabaseAdmin
    .from("blog_posts")
    .select("id,slug,title,excerpt,hero_image,author,published_at")
    .order("published_at", { ascending: false });
  if (error) return [];
  return data ?? [];
});

export const getPost = createServerFn({ method: "GET" })
  .validator((d: { slug: string }) => z.object({ slug: z.string().min(1).max(200) }).parse(d))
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
  travel_date: z.string().trim().max(40).optional().or(z.literal("")),
  message: z.string().trim().max(2000).optional().or(z.literal("")),
});

export const submitInquiry = createServerFn({ method: "POST" })
  .validator((d: unknown) => inquirySchema.parse(d))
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
