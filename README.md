# Instalatérství JB — demo web

Referenční/demo web pro Josefa Berky (Instalatérství JB, Plzeň). Postaveno v **Astro + Tailwind**, 0 kB JS default, statickej output pro nasazení na Netlify.

> Stav: **DEMO**. Web není spuštěný na doméně klienta. Obsah je potřeba před nasazením doladit s JB (telefon, IČ, recenze, fotky).

## Co je na webu

- Hero 2pole formulář (Jméno + Telefon) s Web3Forms
- Sticky hlavička s klikacím telefonem
- Mobilní plovoucí tlačítko „Zavolat"
- Trust bar (loga značek)
- 4 služby
- Postup 4 kroků
- Reference s 1 ověřenou recenzí z Firmy.cz + TODO na 2-3
- FAQ v `<details>` (0 JS)
- Kontaktní formulář
- LocalBusiness JSON-LD pro Google Mapy
- Footer s podpisem „Web co zvoní"

## Lokální spuštění

```bash
npm install
npm run dev
```

Build:

```bash
npm run build
npm run preview
```

## Nasazení na Netlify

1. Hoď tenhle adresář na GitHub jako novej repozitář.
2. Netlify → Add new site → Import from Git.
3. Build command: `npm run build`, Publish directory: `dist`.
4. Hotovo. Web poběží na `jb-instalaterstvi.netlify.app`.

## PO SP UŠTĚNÍ — TODO

Před tím, než se web ukáže JB jako finální:

- [ ] Zaregistruj se na [web3forms.com](https://web3forms.com), získej access key, doplň do `src/consts.ts` (`WEB3FORMS_KEY`). Teď tam je placeholder a formulář nebude fungovat.
- [ ] Zkontaktuj Josefa Berkýho na tel **604 643 766**, získej svolení s použitím:
  - jeho jména a názvu firmy
  - recenzí z Firmy.cz (text a jména hodnotících)
  - log značek, s nimiž reálně dělá
- [ ] Nahraď stock fotku v hero (`images.unsplash.com`) za reálnou fotku JB při práci. Buď od JB, nebo vyfoť sám na telefonu.
- [ ] Doplň IČ, DIČ (má-li), e-mail, přesnou adresu.
- [ ] Ověř skutečný počet let na trhu (v consts je `10` jako odhad).
- [ ] Přidej 2-3 vlastní reference s datem a obcí.
- [ ] Zkontaktuj recenzenty na Firmy.cz se žádostí o svolení s citací, pokud použiješ víc než tu jednu veřejnou.
- [ ] Nahraď doménu `jb-instalaterstvi.netlify.app` v `astro.config.mjs` za finální (jakmile ji budeš mít).
- [ ] Přidej `sitemap` a `robots.txt` (není to pro start nutný).
- [ ] Zvaž nasazení Cloudflare Turnstile na formulář (Web3Forms to podporuje), až začnou chodit spammery.

## Předání klientovi

- Web a doména jsou **vždy majetkem klienta**.
- Po schválení:
  1. Převedeš GitHub repozitář na jeho účet (nebo mu dáš přístup).
  2. Doménu zaregistuješ na jeho IČ.
  3. Předáš přístupy do Netlify.
  4. Vybereš 50% zálohu (pokud je to placenej klient) / domluvíš podmínky reference (fáze 0).
- V patičce zůstává podpis „Web co zvoní" — to je součást tvojí reference, domluv to s JB.

## Struktura

```
src/
  components/   Hero, Services, FAQ, ...
  layouts/      BaseLayout (HTML, meta, JSON-LD, scroll reveal)
  pages/        index.astro, 404.astro
  styles/       global.css (Tailwind + pár utilit)
  consts.ts     všechny údaje o klientovi na jednom místě
public/
  favicon.svg
```

Všechny texty a údaje jsou v `src/consts.ts` a přímo v komponentách. Žádnej CMS.
