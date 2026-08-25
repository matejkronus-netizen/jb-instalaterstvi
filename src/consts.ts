// Centrální konfigurace pro JB Instalatérství
// TODO po spuštění: doplň Web3Forms access key, vyměň fotky za reálné, doplň recenze.

export const SITE = {
  name: 'Instalatérství JB',
  legalName: 'Josef Berky',
  city: 'Plzeň',
  street: 'Klatovská třída 385/2',
  zip: '301 00',
  phoneDisplay: '604 643 766',
  phoneHref: '+420604643766',
  email: '', // TODO doplnit
  ic: '', // TODO doplnit
  dic: '',
  yearsOnMarket: 10, // TODO ověřit skutečný počet let
  rating: '5,0',
  reviewCount: 14,
  hours: 'Po–Pá 7:00–19:00',
  emergency247: true, // Nonstop pohotovost - dle Firmy.cz "Příjem zakázek nonstop"
}

// Nahraď svým Web3Forms access key po registraci na web3forms.com
export const WEB3FORMS_KEY = '7bf53173-3e33-42b0-b09b-aa20bd7ca840'

// WhatsApp číslo pro plovoucí tlačítko (formát bez mezer, s 420)
// TODO: pokud JB nechce WhatsApp, odstraň FloatingWhatsApp v BaseLayout
export const WHATSAPP_HREF = 'https://wa.me/420604643766'
