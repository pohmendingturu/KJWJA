import webpush from "npm:web-push@3.6.7";
import { createClient } from "npm:@supabase/supabase-js@2";

const SUPABASE_URL = Deno.env.get("SUPABASE_URL") ?? "";
const SUPABASE_SERVICE_ROLE_KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "";
const VAPID_PUBLIC_KEY = Deno.env.get("VAPID_PUBLIC_KEY") ?? "";
const VAPID_PRIVATE_KEY = Deno.env.get("VAPID_PRIVATE_KEY") ?? "";
const VAPID_SUBJECT = Deno.env.get("VAPID_SUBJECT") ?? "mailto:admin@kjwja.id";

if (VAPID_PUBLIC_KEY && VAPID_PRIVATE_KEY) {
  webpush.setVapidDetails(VAPID_SUBJECT, VAPID_PUBLIC_KEY, VAPID_PRIVATE_KEY);
}

function buildMessage(payload: Record<string, unknown>) {
  const table = String(payload.table ?? "");
  const record = (payload.record ?? {}) as Record<string, unknown>;

  if (table === "products") {
    return {
      title: "Produk Koperasi Baru",
      body: String(record.name ?? "Produk baru telah ditambahkan."),
      url: "/",
    };
  }
  if (table === "services") {
    return {
      title: "Layanan Jasa Baru",
      body: String(record.title ?? "Layanan jasa baru tersedia."),
      url: "/",
    };
  }
  if (table === "agenda_items") {
    return {
      title: "Berita & Kegiatan Terbaru",
      body: String(record.title ?? "Ada berita atau kegiatan baru."),
      url: "/",
    };
  }
  return {
    title: "Pengumuman KJWJA",
    body: String(record.title ?? "Ada pengumuman terbaru."),
    url: "/",
  };
}

Deno.serve(async (req) => {
  try {
    if (!SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY || !VAPID_PUBLIC_KEY || !VAPID_PRIVATE_KEY) {
      return new Response(
        JSON.stringify({ error: "Environment variable push belum lengkap." }),
        { status: 500, headers: { "Content-Type": "application/json" } }
      );
    }

    const body = await req.json();
    const message = JSON.stringify(buildMessage(body));
    const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);

    const { data: subs, error } = await supabase
      .from("push_subscriptions")
      .select("id, endpoint, p256dh, auth");

    if (error) {
      return new Response(JSON.stringify({ error: "Gagal memuat daftar subscriber." }), {
        status: 500,
        headers: { "Content-Type": "application/json" },
      });
    }

    let sent = 0;
    const expiredIds: string[] = [];

    for (const sub of subs ?? []) {
      try {
        await webpush.sendNotification(
          {
            endpoint: sub.endpoint,
            keys: { p256dh: sub.p256dh, auth: sub.auth },
          },
          message
        );
        sent += 1;
      } catch (err) {
        const statusCode = Number((err as { statusCode?: number })?.statusCode ?? 0);
        if (statusCode === 404 || statusCode === 410) {
          expiredIds.push(sub.id);
        }
      }
    }

    if (expiredIds.length > 0) {
      await supabase.from("push_subscriptions").delete().in("id", expiredIds);
    }

    return new Response(
      JSON.stringify({ ok: true, sent, removed: expiredIds.length }),
      { status: 200, headers: { "Content-Type": "application/json" } }
    );
  } catch {
    return new Response(JSON.stringify({ error: "Permintaan tidak valid." }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }
});