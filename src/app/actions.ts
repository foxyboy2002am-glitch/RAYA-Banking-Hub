"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

type ModuleKey = "banks" | "products" | "tasks" | "dn-tickets";

export async function createRecord(formData: FormData) {
  const module = String(formData.get("module") ?? "") as ModuleKey;
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: profile } = await (supabase.from("profiles") as any)
    .select("role,is_active").eq("id", user.id).maybeSingle();
  if (!profile?.is_active || !["admin", "manager", "engineer"].includes(profile.role) || (module === "products" && !["admin", "manager"].includes(profile.role))) {
    redirect(`/${module}?error=not_allowed`);
  }

  let table: "banks" | "products" | "tasks" | "dn_tickets";
  let payload: Record<string, string | null>;

  const field = (key: string) => {
    const value = String(formData.get(key) ?? "").trim();
    return value || null;
  };

  switch (module) {
    case "banks":
      table = "banks";
      if (!field("name")) redirect("/banks?error=missing_name");
      payload = {
        name: field("name")!, short_name: field("short_name"),
        country: field("country") ?? "Egypt", status: field("status") ?? "active",
        notes: field("notes"),
      };
      break;
    case "products":
      table = "products";
      if (!field("name")) redirect("/products?error=missing_name");
      payload = { name: field("name")!, vendor: field("vendor"), description: field("description") };
      break;
    case "tasks":
      table = "tasks";
      if (!field("title")) redirect("/tasks?error=missing_title");
      payload = {
        title: field("title")!, description: field("description"),
        status: field("status") ?? "open", priority: field("priority") ?? "medium",
        due_at: field("due_at"), created_by: user.id, owner_id: user.id,
      };
      break;
    case "dn-tickets":
      table = "dn_tickets";
      if (!field("ticket_number") || !field("title")) redirect("/dn-tickets?error=missing_fields");
      payload = {
        ticket_number: field("ticket_number")!, title: field("title")!,
        description: field("description"), status: field("status") ?? "open",
        priority: field("priority") ?? "medium", owner_id: user.id,
        escalation_level: field("escalation_level"),
      };
      break;
    default:
      redirect("/");
  }

  const { error } = await (supabase.from(table as never) as any).insert(payload);
  if (error) redirect(`/${module}?error=save_failed`);
  revalidatePath("/");
  revalidatePath(`/${module}`);
  redirect(`/${module}?created=1`);
}
