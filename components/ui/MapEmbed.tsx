import type { SiteConfig } from "@/lib/content";
import { cn } from "@/lib/utils";

/**
 * Mapa da sede (Google Maps incorporado, sem chave de API). Carrega só quando
 * chega perto da tela (loading="lazy"). O link "Como chegar" continua sendo a
 * rota principal: o iframe é complemento visual.
 *
 * VERIFICAR com o jurídico: o iframe do Google carrega cookies de terceiros.
 * Se a política exigir consentimento prévio, trocar por imagem estática + link.
 */
export function MapEmbed({ address, className }: { address: SiteConfig["address"]; className?: string }) {
  const query = encodeURIComponent(`${address.street}, ${address.district}, ${address.city} - ${address.state}, ${address.postalCode}`);
  return (
    <div className={cn("overflow-hidden rounded-xl border border-escala bg-osso", className)}>
      <iframe
        title={`Mapa: ${address.street}, ${address.district}, ${address.city}/${address.state}`}
        src={`https://maps.google.com/maps?q=${query}&z=16&output=embed`}
        className="block h-full min-h-72 w-full border-0"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
  );
}
