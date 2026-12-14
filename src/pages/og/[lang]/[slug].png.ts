import type { APIRoute } from 'astro';
import type { Lang } from '../../../i18n/ui';
import { renderSignalOgPng } from '../../../lib/og-image';
import { getAllSignals, type SignalData } from '../../../lib/signals';

export async function getStaticPaths() {
  const allSignals = await getAllSignals();
  return allSignals.map((signal) => ({
    params: { lang: signal.lang, slug: signal.slug },
    props: { signal },
  }));
}

export const GET: APIRoute = async ({ props }) => {
  const { signal } = props as { signal: SignalData };
  const png = await renderSignalOgPng(signal, signal.lang as Lang);

  return new Response(new Uint8Array(png), {
    headers: {
      'Content-Type': 'image/png',
      'Cache-Control': 'public, max-age=604800',
    },
  });
};
