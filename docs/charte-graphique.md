# Charte graphique Consign

> Référence unique pour tout ce qui porte la marque : site, cartes de visite, signatures mail, visuels pub, affiches, casiers.
> Source de vérité technique : `src/styles/global.css` (tokens `@theme`). Si le site change, on met ce document à jour dans le même commit.

---

## 1. Le logo

### Construction

Le logo est un **mot-symbole typographique**, pas une image : le mot `Consign` suivi d'un **point corail**.

| Élément | Valeur |
|---|---|
| Police | **Open Sans** (Google Fonts, gratuite) |
| Graisse | **Bold (700)** |
| Approche (letter-spacing) | **−0,045 em** (lettres resserrées) |
| Interlignage | 1 |
| Casse | `C` majuscule, le reste en minuscules : **Consign** (jamais CONSIGN ni consign) |
| Point final | caractère « . » de la même police, couleur **corail `#f65f5f`** |

En HTML/CSS (version de référence, celle de l'en-tête du site) :

```html
<span style="font-family:'Open Sans',Arial,sans-serif;font-weight:700;letter-spacing:-0.045em;line-height:1;color:#1a1a1a;">Consign<span style="color:#f65f5f;">.</span></span>
```

> ⚠️ Le logo est en **700**, pas en 800 (ExtraBold). Le 800 est réservé aux grands titres du site (voir §2). Les anciens supports en 800 (première signature mail) sont à corriger.

### Versions

| Version | Mot | Point | Fond | Usage |
|---|---|---|---|---|
| **Principale** | encre `#1a1a1a` | corail `#f65f5f` | crème `#fafaf7` ou blanc | en-tête du site, carte de visite, signature |
| **Inversée** | blanc `#ffffff` (ou crème `#fafaf7`) | corail `#f65f5f` | encre `#1a1a1a` | pied de page du site, sections sombres |
| **Monogramme** | `C` encre (ou crème en mode sombre) | point corail | libre | favicon, icône d'appli, avatar réseaux sociaux |

Le point reste **toujours corail**. Ne jamais poser le logo sur un fond corail (le point disparaît) : sur corail, utiliser le mot seul en blanc, ou changer de fond.

### Tailles de référence

| Support | Taille du mot « Consign » |
|---|---|
| Site, en-tête et pied de page | 1,6 rem (25,6 px) |
| Signature mail | 28 px |
| Carte de visite, recto (logo seul) | 38 pt |
| Carte de visite, verso (signature) | 13 pt |
| **Minimum écran** | 16 px |
| **Minimum impression** | 8 pt |

### Zone de protection

Laisser autour du logo un espace vide au moins égal à la **hauteur du « o »** de Consign. Aucun texte, trait ou bord de support dans cette zone.

### Interdits

- Changer de police, de graisse ou d'approche.
- Mettre le point dans une autre couleur que le corail, ou le supprimer.
- Déformer, incliner, ajouter une ombre, un contour ou un dégradé.
- Écrire « CONSIGN », « consign » ou « Consign Locker » comme logo.
- Poser le logo sur une photo chargée sans bandeau ou fond uni.

### Fichiers

| Fichier | Contenu |
|---|---|
| `public/favicon.svg` | monogramme « C. » vectoriel, s'adapte au mode clair/sombre |
| `public/favicon.ico` | favicon navigateur |
| `public/apple-touch-icon.png` | icône iPhone/iPad |
| `public/icon-192.png`, `public/icon-512.png` | icônes d'appli (manifeste) |

---

## 2. Typographie

**Une seule famille : Open Sans**, pour tout (logo, titres, texte, boutons).
Chargement web : `https://fonts.googleapis.com/css2?family=Open+Sans:ital,wght@0,300..800;1,300..800&display=swap`
Polices de secours : `ui-sans-serif, system-ui, -apple-system, Arial, sans-serif` (Arial dans les mails).

| Rôle | Graisse | Taille (site) | Approche | Exemple |
|---|---|---|---|---|
| Logo | 700 | 1,6 rem | −0,045 em | Consign. |
| Grand titre (hero) | 800 | 2,25 → 6,25 rem | −0,025 à −0,035 em | We store, you explore. |
| Titre de section (`.heading-display`) | 800 | selon section | −0,025 em, interligne 0,95 | |
| Bouton | 700 | 0,95 rem (1,1 rem dès 700 px) | −0,005 em | Get directions |
| Sur-titre (`.eyebrow`) | 700, MAJUSCULES | 0,75 rem | **+0,18 em** | COMMENT ÇA MARCHE |
| Texte courant | 400 | **17 px**, interligne 1,55 | normale | |
| Chiffres clés (`.stat-value`) | 800 | 1 → 1,5 rem | −0,02 em | 4,9 ★ |

Règles :
- Titres serrés (approche négative), sur-titres espacés en capitales : c'est le contraste qui fait la marque.
- Pas d'italique décoratif, pas de deuxième police.
- En print : texte jamais sous **6,5 pt** ; fonction/sur-titre en capitales 6,5 pt avec +0,14 em.

---

## 3. Couleurs

### Palette

| Nom | Hex | Token CSS | Rôle |
|---|---|---|---|
| **Corail** | `#f65f5f` | `--color-coral` | couleur signature : le point du logo, pastilles, accents graphiques |
| Corail foncé | `#cf3b3b` | `--color-coral-dark` | **boutons** et **texte corail** sur fond clair (accessible) |
| Corail profond | `#b32f2f` | `--color-coral-deeper` | survol des boutons |
| Corail doux | `#fde0e0` | `--color-coral-soft` | fonds légers, badges |
| **Jaune** | `#f8f8b0` | `--color-yellow` | surlignage, pastille jaune, sélection de texte, focus sur fond sombre |
| Jaune doux | `#fbfbcc` | `--color-yellow-soft` | fonds légers |
| Jaune soutenu | `#efe87a` | `--color-yellow-deep` | accents jaunes plus visibles |
| **Encre** | `#1a1a1a` | `--color-ink` | texte, logo, sections sombres, pied de page |
| Encre douce | `#4a4a47` | `--color-ink-soft` | texte secondaire |
| Encre pâle | `#6b6a64` | `--color-ink-faint` | mentions, petites légendes |
| **Crème** | `#fafaf7` | `--color-bg` | fond principal du site et des supports |
| Crème chaude | `#f3f1ea` | `--color-bg-warm` | sections alternées |
| Filet | `#e5e3da` | `--color-rule` | séparateurs, bordures |

Proportions à viser : **crème ~70 %, encre ~20 %, corail + jaune ~10 %**. Le corail est un accent, pas un fond de page.

### Corail : quelle teinte, où ?

Le corail `#f65f5f` est **trop clair pour du petit texte** (contraste 3 : 1 sur crème). Donc :

| Usage | Couleur |
|---|---|
| Point du logo, pastille, illustration, grand titre ≥ 24 px | `#f65f5f` |
| Texte corail < 24 px (fonction sur une carte, lien, sur-titre) | `#cf3b3b` |
| Fond de bouton avec texte blanc | `#cf3b3b` (survol `#b32f2f`) |

### Contrastes vérifiés (WCAG)

| Texte / fond | Ratio | Verdict |
|---|---|---|
| Encre `#1a1a1a` / crème | 16,6 : 1 | ✅ tout |
| Encre douce `#4a4a47` / crème | 8,5 : 1 | ✅ tout |
| Encre pâle `#6b6a64` / crème | 5,2 : 1 | ✅ tout |
| Corail foncé `#cf3b3b` / crème | 4,6 : 1 | ✅ texte normal |
| Blanc / corail foncé `#cf3b3b` | 4,8 : 1 | ✅ boutons |
| Corail `#f65f5f` / encre `#1a1a1a` | 5,6 : 1 | ✅ (pied de page) |
| Encre / jaune `#f8f8b0` | 15,8 : 1 | ✅ |
| Corail `#f65f5f` / crème | 3,0 : 1 | ⚠️ grand texte et graphisme seulement |
| Blanc / corail `#f65f5f` | 3,1 : 1 | ⚠️ pas pour un bouton |

### Équivalents impression (indicatifs)

Les valeurs CMJN ci-dessous sont des conversions approchées ; demander une épreuve à l'imprimeur pour le corail.

| Couleur | RVB | CMJN approx. |
|---|---|---|
| Corail `#f65f5f` | 246 / 95 / 95 | 0 / 75 / 55 / 0 |
| Corail foncé `#cf3b3b` | 207 / 59 / 59 | 0 / 85 / 70 / 10 |
| Jaune `#f8f8b0` | 248 / 248 / 176 | 3 / 0 / 38 / 0 |
| Encre `#1a1a1a` | 26 / 26 / 26 | 0 / 0 / 0 / 95 (ou noir riche 60/40/40/100) |
| Crème `#fafaf7` | 250 / 250 / 247 | 0 / 0 / 2 / 1 |

---

## 4. Éléments graphiques

| Élément | Règle |
|---|---|
| **Boutons** | forme pilule (`border-radius: 999px`), contour 1,5 px, texte 700. Principal : fond `#cf3b3b`, texte blanc. Secondaire : transparent, contour et texte encre ; au survol fond encre, texte crème. Hauteur min. 46 px (56 px dès 700 px). |
| **Pastilles** (`.pill-coral`, `.pill-yellow`) | surlignage d'un mot dans un titre : fond corail + texte blanc, ou fond jaune + texte encre ; arrondi 0,18 em ; **à plat, sans ombre**. Ex. le mot « store, » du hero. |
| **Arrondis** | cartes 14–22 px ; petits éléments 4–12 px ; boutons et badges en pilule ; avatars et pastilles rondes 50 %. |
| **Filets** | 1–1,5 px, couleur `#e5e3da` sur fond clair, encre pour les contours de boutons/stats. |
| **Icônes** | traits simples (épaisseur 2,25, bouts arrondis), couleur du texte. Flèche « ↗ » en SVG pour les liens sortants. Pas d'emoji. |
| **Focus clavier** | contour 2,5 px encre, décalé de 3 px ; jaune sur les sections sombres. |
| **Sections sombres** | fond encre `#1a1a1a`, texte crème (ex. « Comment ça marche », pied de page). |
| **Animations** | courtes (< 0,9 s), entrée douce `cubic-bezier(0.16, 1, 0.3, 1)` ; désactivées si l'utilisateur réduit les animations. |

À éviter : ombres portées décalées, dégradés, bordure colorée sur un seul côté des cartes, effets « verre ».

---

## 5. Ton et textes de marque

| Élément | EN | FR |
|---|---|---|
| Accroche principale | **We store, you explore.** | (on garde l'anglais) |
| Accroche secondaire | Paris, hands free. | Paris, les mains libres. |

- Phrases courtes, directes, concrètes (prix, horaires, adresse).
- Pas de tirets cadratins « — » dans les textes visibles : on écrit avec des virgules et des points.
- Le nom s'écrit **Consign** (avec majuscule) dans le texte ; le domaine s'écrit **consignlocker.com** (sans tiret).

---

## 6. Informations de référence

À reprendre telles quelles sur tous les supports (source : `src/lib/site.ts`).

| Champ | Valeur |
|---|---|
| Site | **consignlocker.com** (`https://www.consignlocker.com`) |
| Email générique | **contact@consignlocker.com** |
| Téléphone / WhatsApp | **+33 6 14 01 04 48** |
| Réseau | 11 emplacements dans Paris intra-muros (le site affiche encore un seul point, 67 rue de Cléry, à mettre à jour) |

---

## 7. Gabarits

### Carte de visite

Fichiers : `carte-visite/carte.html` (source) → `carte-visite/Carte-visite-Simon-Delmarre.pdf`.

| Paramètre | Valeur |
|---|---|
| Format fini | **85 × 55 mm** |
| Fond perdu | 3 mm de chaque côté → fichier **91 × 61 mm** |
| Marge de sécurité | texte à ≥ 4 mm de la coupe (7 mm du bord du fichier) |
| Recto | fond crème `#fafaf7` (le même qu'au verso), logo principal (encre + point corail) 38 pt centré, accroche « We store, you explore. » 10 pt `#6b6a64`, espacées de 3,8 mm |
| Verso | fond crème `#fafaf7` ; nom 13 pt 700 ; fonction 6,5 pt 700 capitales +0,14 em `#cf3b3b` ; filet `#e5e3da` ; coordonnées 7,5 pt `#4a4a47`, site en 700 encre ; logo 13 pt en bas à gauche |

Choix validés avec Simon : pas de fond noir (les deux faces sur crème), et pas de nombre d'emplacements ni d'adresse, qui rendraient la carte obsolète à chaque ouverture.

Pour une nouvelle personne : dupliquer `carte.html`, changer nom/fonction/coordonnées, générer le PDF (Chrome → Imprimer → Enregistrer en PDF, marges « Aucune », graphiques d'arrière-plan cochés ; ou Playwright `page.pdf({ preferCSSPageSize: true, printBackground: true })`).

### Signature mail

Structure : deux colonnes séparées par un filet vertical `#e5e3da`.

- **Gauche** : logo 28 px, 700, approche −1,26 px (= −0,045 em), encre + point corail ; accroche « We store, you explore. » 11 px `#6b6a64`.
- **Droite** : nom 16 px 700 encre ; fonction 11 px 700 capitales, approche 1,2 px, **`#cf3b3b`** ; coordonnées 13 px `#4a4a47` ; site en 700 encre.
- En mail, toujours des styles en ligne, des tableaux, et Arial en secours (Open Sans n'est pas installée chez tout le monde).

Code de référence (remplacer nom, fonction, téléphone) :

```html
<table cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;font-family:'Open Sans',Arial,Helvetica,sans-serif;color:#1a1a1a;">
  <tr>
    <td style="padding:0 18px 0 0;vertical-align:top;border-right:1px solid #e5e3da;">
      <a href="https://www.consignlocker.com" style="text-decoration:none;color:#1a1a1a;"><span style="font-size:28px;font-weight:700;letter-spacing:-1.26px;line-height:30px;color:#1a1a1a;">Consign<span style="color:#f65f5f;">.</span></span></a>
      <div style="font-size:11px;line-height:16px;color:#6b6a64;padding-top:4px;white-space:nowrap;">We store, you explore.</div>
    </td>
    <td style="padding:0 0 0 18px;vertical-align:top;">
      <div style="font-size:16px;font-weight:700;line-height:20px;color:#1a1a1a;">Prénom Nom</div>
      <div style="font-size:11px;font-weight:700;letter-spacing:1.2px;text-transform:uppercase;line-height:18px;color:#cf3b3b;padding-bottom:8px;">Fonction</div>
      <div style="font-size:13px;line-height:20px;color:#4a4a47;">
        <a href="tel:+33614010448" style="color:#4a4a47;text-decoration:none;">+33 6 14 01 04 48</a><br>
        <a href="mailto:contact@consignlocker.com" style="color:#4a4a47;text-decoration:none;">contact@consignlocker.com</a><br>
        <a href="https://www.consignlocker.com" style="color:#1a1a1a;font-weight:700;text-decoration:none;">consignlocker.com</a>
      </div>
    </td>
  </tr>
</table>
```

> Différences avec la première signature de Simon (novembre 2026) : logo passé de 800 à 700, fonction de `#f65f5f` à `#cf3b3b` et accroche de `#87867f` à `#6b6a64` (lisibilité), domaine `consign-locker.com` → `consignlocker.com`, email Gmail → `contact@consignlocker.com`.

### Visuels réseaux sociaux / pub

- Fond crème ou encre, un seul accent (corail **ou** jaune) par visuel.
- Titre en Open Sans 800 serré, un mot mis en avant par une pastille corail ou jaune, comme le hero du site.
- Logo principal ou inversé dans un coin, avec sa zone de protection.

---

## 8. Mettre à jour cette charte

1. Toute modification de couleur ou de police se fait d'abord dans `src/styles/global.css` (bloc `@theme`).
2. Reporter la modification ici dans le même commit.
3. Regénérer les supports concernés (cartes, signatures).
