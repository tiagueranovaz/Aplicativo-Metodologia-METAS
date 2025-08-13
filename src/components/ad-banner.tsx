
'use client';

import { useEffect } from 'react';

type AdBannerProps = {
  isPremium: boolean;
};

export default function AdBanner({ isPremium }: AdBannerProps) {
  const publisherId = process.env.NEXT_PUBLIC_ADSENSE_PUBLISher_ID;
  const adSlot = process.env.NEXT_PUBLIC_ADSENSE_AD_SLOT;

  useEffect(() => {
    if (publisherId && publisherId !== 'CHANGE_ME' && adSlot && adSlot !== 'CHANGE_ME' && !isPremium) {
      try {
        // @ts-ignore
        (window.adsbygoogle = window.adsbygoogle || []).push({});
      } catch (err: any) {
        // This specific error is common in development with React 18 Strict Mode.
        // It's safe to ignore it because it won't happen in production.
        // We log other errors for debugging.
        if (err && err.message && !err.message.includes("All 'ins' elements in the DOM with class=adsbygoogle already have ads in them.")) {
            console.error('AdSense error:', err);
        }
      }
    }
  }, [isPremium, publisherId, adSlot]);
  
  if (isPremium) {
    return null;
  }

  if (publisherId && publisherId !== 'CHANGE_ME' && adSlot && adSlot !== 'CHANGE_ME') {
    return (
      <div className="text-center my-4" key={Math.random()}>
        <ins
          className="adsbygoogle"
          style={{ display: 'block' }}
          data-ad-client={publisherId}
          data-ad-slot={adSlot}
          data-ad-format="auto"
          data-full-width-responsive="true"
        ></ins>
      </div>
    );
  }

  let message =
    'Espaço para anúncio. Para ativar, configure seu ID de editor e de bloco de anúncios do AdSense no arquivo `.env`.';
  if (publisherId && publisherId !== 'CHANGE_ME' && (!adSlot || adSlot === 'CHANGE_ME')) {
    message =
      'Seu ID de editor AdSense está configurado! Agora, só falta o ID do Bloco de Anúncios para ativar os anúncios.';
  }

  return (
    <div className="text-center text-xs text-muted-foreground p-4 bg-muted/50 rounded-lg my-4">
      {message}
    </div>
  );
}
