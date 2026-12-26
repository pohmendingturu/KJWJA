import { isSupabaseConfigured, supabase } from "./supabaseClient";

function urlBase64ToUint8Array(base64String) {
  const padding = "=".repeat((4 - (base64String.length % 4)) % 4);
  const base64 = (base64String + padding).replace(/-/g, "+").replace(/_/g, "/");
  const rawData = window.atob(base64);
  const outputArray = new Uint8Array(rawData.length);
  for (let i = 0; i < rawData.length; i += 1) {
    outputArray[i] = rawData.charCodeAt(i);
  }
  return outputArray;
}

export function isPushSupported() {
  return (
    typeof window !== "undefined" &&
    "serviceWorker" in navigator &&
    "PushManager" in window &&
    "Notification" in window
  );
}

export async function subscribeToWebPush() {
  if (!isPushSupported()) {
    return { status: "unsupported", message: "Browser belum mendukung Web Push." };
  }

  const vapidPublicKey = import.meta.env.VITE_VAPID_PUBLIC_KEY;
  if (!vapidPublicKey) {
    return {
      status: "missing_key",
      message: "VITE_VAPID_PUBLIC_KEY belum dikonfigurasi.",
    };
  }

  if (!isSupabaseConfigured || !supabase) {
    return { status: "offline", message: "Supabase belum aktif." };
  }

  const permission =
    Notification.permission === "granted"
      ? "granted"
      : await Notification.requestPermission();

  if (permission !== "granted") {
    return { status: "denied", message: "Izin notifikasi ditolak pengguna." };
  }

  const registration = await navigator.serviceWorker.register("/sw.js");
  await navigator.serviceWorker.ready;

  let subscription = await registration.pushManager.getSubscription();
  if (!subscription) {
    subscription = await registration.pushManager.subscribe({
      userVisibleOnly: true,
      applicationServerKey: urlBase64ToUint8Array(vapidPublicKey),
    });
  }

  const json = subscription.toJSON();
  const endpoint = json?.endpoint || "";
  const p256dh = json?.keys?.p256dh || "";
  const auth = json?.keys?.auth || "";

  if (!endpoint || !p256dh || !auth) {
    return { status: "error", message: "Data subscription tidak lengkap." };
  }

  const { error } = await supabase.from("push_subscriptions").upsert(
    { endpoint, p256dh, auth },
    { onConflict: "endpoint" }
  );

  if (error) {
    return { status: "error", message: error.message };
  }

  return { status: "subscribed", message: "Notifikasi perangkat aktif." };
}