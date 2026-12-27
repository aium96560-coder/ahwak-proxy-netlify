export default async (request) => {
  const url = new URL(request.url);
  const target = url.searchParams.get("url");
  if (!target || !target.startsWith("https://tye.ahwaktv.net/")) {
    return new Response("bad url", { status: 400 });
  }
  const vid = new URL(target).searchParams.get("vid");
  const res = await fetch(target, {
    headers: {
      "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
      "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8",
      "Accept-Language": "ar-EG,ar;q=0.9,en;q=0.8",
      "Referer": vid ? `https://tye.ahwaktv.net/watch.php?vid=${vid}` : "https://tye.ahwaktv.net/",
      "Upgrade-Insecure-Requests": "1",
      "Sec-Fetch-Dest": "document",
      "Sec-Fetch-Mode": "navigate",
      "Sec-Fetch-Site": "same-origin",
      "Sec-Fetch-User": "?1",
    },
    redirect: "follow",
  });
  const body = await res.text();
  return new Response(body, {
    status: res.status,
    headers: { "Content-Type": "text/html; charset=utf-8" },
  });
};
