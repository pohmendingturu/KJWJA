import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

interface RegistrationPayload {
  full_name?: string;
  whatsapp?: string;
  address?: string;
  mandatory_plan?: string;
  mandatory_amount?: number;
  voluntary_amount?: number;
  total_amount?: number;
  notes?: string;
  created_at?: string;
}

function formatRupiah(amount: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(Number(amount) || 0);
}

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  if (req.method !== "POST") {
    return new Response(
      JSON.stringify({ error: "Method tidak diizinkan" }),
      {
        status: 405,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  }

  try {
    const webhookUrl = Deno.env.get("DISCORD_WEBHOOK_URL");
    if (!webhookUrl) {
      return new Response(
        JSON.stringify({ error: "Webhook Discord belum dikonfigurasi" }),
        {
          status: 500,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    const body = (await req.json()) as RegistrationPayload;
    const fullName = String(body.full_name || "").trim();
    const whatsapp = String(body.whatsapp || "").trim();
    const address = String(body.address || "").trim();
    const mandatoryPlan =
      body.mandatory_plan === "tahunan" ? "Tahunan (Rp 300.000)" : "Bulanan (Rp 25.000)";
    const mandatoryAmount = Number(body.mandatory_amount || 0);
    const voluntaryAmount = Number(body.voluntary_amount || 0);
    const totalAmount = Number(body.total_amount || mandatoryAmount + voluntaryAmount);
    const notes = String(body.notes || "-").trim() || "-";
    const timestamp = body.created_at
      ? new Date(body.created_at).toLocaleString("id-ID", {
          timeZone: "Asia/Jakarta",
        })
      : new Date().toLocaleString("id-ID", { timeZone: "Asia/Jakarta" });

    if (!fullName || !whatsapp) {
      return new Response(
        JSON.stringify({ error: "Nama lengkap dan nomor WhatsApp wajib diisi" }),
        {
          status: 400,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    const discordMessage = {
      content: "📢 **Pendaftar Anggota Baru KJWJA**",
      embeds: [
        {
          title: "Formulir Pendaftaran Anggota Koperasi",
          color: 0x1786b4,
          fields: [
            { name: "Nama Lengkap", value: fullName, inline: true },
            { name: "No. WhatsApp", value: whatsapp, inline: true },
            { name: "Alamat", value: address || "-", inline: false },
            { name: "Simpanan Wajib", value: mandatoryPlan, inline: true },
            {
              name: "Simpanan Sukarela",
              value: formatRupiah(voluntaryAmount),
              inline: true,
            },
            {
              name: "Total Transfer",
              value: `**${formatRupiah(totalAmount)}**`,
              inline: false,
            },
            { name: "Catatan", value: notes, inline: false },
            { name: "Waktu Daftar", value: `${timestamp} WIB`, inline: false },
          ],
          footer: {
            text: "KJWJA Koperasi Indonesia • Demi keamanan, NIK & foto KTP hanya tampil di Dashboard Admin",
          },
        },
      ],
    };

    const discordRes = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(discordMessage),
    });

    if (!discordRes.ok) {
      return new Response(
        JSON.stringify({ error: "Gagal mengirim notifikasi ke Discord" }),
        {
          status: 502,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    return new Response(JSON.stringify({ success: true }), {
      status: 200,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch {
    return new Response(
      JSON.stringify({ error: "Terjadi kesalahan saat memproses notifikasi" }),
      {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  }
});