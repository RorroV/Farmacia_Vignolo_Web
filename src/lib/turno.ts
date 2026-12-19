const cacheAfiche = new Map<string, string>();

function hrefAbsoluto(href: string, base: string) {
  try {
    return new URL(href, base).href;
  } catch {
    return href;
  }
}

export function buscarHrefTurnos(html: string, base: string) {
  const hrefs = [...html.matchAll(/href\s*=\s*["']([^"']+)["']/gi)].map((match) => match[1]);
  const porTurnos = hrefs.find((href) => /turnos/i.test(href));
  if (porTurnos) return hrefAbsoluto(porTurnos, base);
  const porAfiche = hrefs.find((href) => /afiche/i.test(href));
  if (porAfiche) return hrefAbsoluto(porAfiche, base);
  return null;
}

export async function urlAficheTurnos(turnoUrl: string) {
  const cached = cacheAfiche.get(turnoUrl);
  if (cached) return cached;
  try {
    const respuesta = await fetch(turnoUrl);
    if (!respuesta.ok) return turnoUrl;
    const html = await respuesta.text();
    const resuelta = buscarHrefTurnos(html, turnoUrl) || turnoUrl;
    cacheAfiche.set(turnoUrl, resuelta);
    return resuelta;
  } catch {
    return turnoUrl;
  }
}
