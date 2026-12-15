# Light Pearls 🦪✨

Hemsida för Star Stable-klubben **Light Pearls** (20+, servern Air Star).
Sidan är byggd med vanlig HTML, CSS och JavaScript och hostas gratis på **GitHub Pages**. 

## Sidor

| Fil | Sida |
|---|---|
| `docs/index.html` | Startsida |
| `docs/html/bli-medlem.html` | Bli Medlem (krav, tips, testperiod, ansökningsformulär) |
| `docs/html/vara-parlor.html` | Våra Pärlor (ledare och medlemmar) |
| `docs/html/klubboutfit.html` | Klubboutfit (häst och ryttare) |
| `docs/html/regler.html` | Regler |
| `docs/html/fotoalbum.html` | Fotoalbum (galleri med förstoring) |
| `docs/404.html` | Visas när en sida inte finns |

Undersidorna ligger i mappen `docs/html`. `index.html` och `404.html` ligger i roten av `docs/`, som är publiceringsmappen för GitHub Pages. I filerna i `html/` börjar sökvägar till bilder, CSS och JS med `../` (t.ex. `../img/galleri/bild1.png`).

Utseendet ligger i `docs/css/style.css`. Färger och typsnitt styrs av variablerna högst upp i filen (`:root`).
Funktionerna (mobilmeny, bildvisning, formulär) ligger i `js/app.js`.

## Publicera på GitHub Pages

1. Pusha repositoryt till GitHub med webbplatsens filer kvar i `docs`.
2. Gå till **Settings → Pages** i repot.
3. Under **Build and deployment** väljer du **Source: Deploy from a branch**, **Branch: `first-version`** (den aktuella grenen) och mappen **`/docs`**. Om du publicerar från en annan gren väljer du den i stället. Klicka på **Save**.
4. Efter någon minut finns sidan på `https://DITT-ANVÄNDARNAMN.github.io/lightpearls/`.

> Vill ni ha en egen domän (t.ex. `lightpearls.se`) kan ni lägga in den under **Settings → Pages → Custom domain**. Ändra då även raden `var root = ...` högst upp i `docs/404.html` till `var root = '/';` (samma sak gäller om repot heter `DITT-ANVÄNDARNAMN.github.io`).

## Koppla ansökningsformuläret (Formspree)

GitHub Pages kan inte ta emot formulär själv, så ansökningarna skickas via [Formspree](https://formspree.io). Formspree är gratis upp till 50 ansökningar i månaden.

1. Skapa ett konto på <https://formspree.io> med den e-postadress som ska få ansökningarna.
2. Klicka på **New Form**, ge formuläret ett namn och kopiera adressen, t.ex. `https://formspree.io/f/abcdwxyz`.
3. Öppna `docs/html/bli-medlem.html`, leta upp `DITT_FORMULAR_ID` och byt ut det mot ert ID (t.ex. `abcdwxyz`).
4. Skicka en testansökan från den publicerade sidan och bekräfta e-posten som Formspree skickar.

## Lägga in egna bilder

Just nu används platshållarbilder från `docs/img/placeholder`. Gör så här för att byta:

1. Lägg era bilder i mappen `docs/img`, t.ex. `img/om-oss.png` eller `img/galleri/bild1.png`.
2. Leta upp `img/placeholder/...` i HTML-filen och byt ut sökvägen mot er bild (i filerna i `docs/html` heter den `../img/...`).
3. Skriv en kort beskrivning av bilden i `alt="..."`.

Tips: Undvik mellanslag och å/ä/ö i filnamn (skriv `event-jul.png`, inte `Event Jul.png`). Skala gärna ner skärmdumpar till högst ca 1600 px bredd så att sidan laddar snabbt.

Det finns kommentarer i HTML-koden (`<!-- ... -->`) som visar vilka bilder som kan bytas ut.

### Logga och ikon

`docs/icon.svg` är pärlikonen som syns i menyn, på startsidan och som flikikon. Byt ut `src="icon.svg"` i HTML-filerna mot er egen logga, t.ex. `img/logga.png`, om ni vill använda den i stället.

## Lägga till medlemmar

I `docs/html/vara-parlor.html` kopierar du ett helt block per medlem:

```html
<article class="member-card">
  <img src="../img/medlemmar/namn.png" alt="Namn">
  <div class="info">
    <h3>Namn</h3>
    <span class="role">Medlem</span>
  </div>
</article>
```

## Lägga till bilder i fotoalbumet

I `docs/html/fotoalbum.html` lägger du till en rad per bild i `<div class="gallery">`:

```html
<button type="button"><img src="../img/galleri/bild1.png" alt="Beskrivning av bilden" loading="lazy"></button>
```

Bilden kan förstoras med ett klick, och man bläddrar med pilarna eller piltangenterna.

## Sociala medier på medlemskort

På `docs/html/vara-parlor.html` kan varje person visa länkar till Instagram, TikTok, YouTube och/eller Discord. Det finns en färdig mall (i en kommentar) i Kaylas kort. Gör så här:

1. Kopiera `<ul class="member-socials"> ... </ul>` till personens `<div class="info">`, under `<span class="role">`, och ta bort kommentartecknen `<!--` och `-->`.
2. Ta bort de rader (`<li>`) som personen inte vill visa, och byt `#` mot rätt länk.
3. Personer utan `<ul>` får inga ikoner alls.

## Sociala medier

Länkarna finns i footern längst ner på varje sida. TikTok och Instagram är redan ifyllda. Byt ut `href="#"` för **YouTube** och **Discord** mot era riktiga länkar, på alla sidor. Tips: använd sök och ersätt i hela projektet.

## Testa lokalt

Öppna `docs/index.html` direkt i webbläsaren från repositoryts rot, eller använd IntelliJ:s inbyggda förhandsvisning (högerklicka på filen och välj **Open In → Browser**).
