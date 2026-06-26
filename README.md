# Thanal Crafts

A small storefront site for products made by makers at Thanal Vocational
Rehabilitation Centre — bracelets, necklaces, keychains, dishwashing liquid,
floor & toilet cleaner, handwash. Plain HTML/CSS/JS, no build step, so it
works straight on GitHub Pages.

## 1. Put this on GitHub

1. Create a new repository on GitHub (public, so Pages can serve it for free).
2. Upload everything in this folder to the repository, keeping the same
   folder structure (`css/`, `js/`, `images/` must stay as folders).
3. In the repo, go to **Settings → Pages**.
4. Under "Build and deployment", set **Source: Deploy from a branch**,
   branch **main**, folder **/ (root)**. Save.
5. GitHub gives you a link like `https://yourname.github.io/repo-name/` —
   that's your live site, usually live within a minute or two.

You can also just open `index.html` directly in a browser on your laptop
to preview it before uploading anything.

## 2. Add your photos

The site works with no photos at all — empty image slots show a soft
labelled placeholder instead of a broken image. Drop a real photo into
the `images` folder with the **exact file name** below and it replaces
the placeholder automatically. No code editing needed.

| File name (inside `images/`) | What it should be |
|---|---|
| `logo.png` | The Thanal Vocational Rehabilitation Centre emblem, square-ish, transparent background if possible |
| `hero.jpg` | A wide photo for the homepage banner — products laid out, or makers at work |
| `category-accessories.jpg` | A representative photo of the beaded accessories |
| `category-homecare.jpg` | A representative photo of the home care bottles |
| `bracelet.jpg` | Photo of a bracelet |
| `necklace.jpg` | Photo of a necklace |
| `keychain.jpg` | Photo of a keychain |
| `dishwash-liquid.jpg` | Photo of the dishwashing liquid bottle |
| `floor-cleaner.jpg` | Photo of the floor/toilet cleaner bottle |
| `handwash.jpg` | Photo of the handwash bottle |

Square-ish photos (close to 1:1) work best for the product photos; the
hero and category photos can be wider. Get the real Thanal logo from
[thanal.org.in](https://thanal.org.in) or the
[@thanalngo Instagram](https://www.instagram.com/thanalngo/) and save it as
`logo.png` — it isn't included here since it belongs to the organisation.

## 3. Add, remove, or edit products

Open `js/products.js`. Each product is one block like this:

```js
{
  id: "bracelet-01",
  name: "Beaded Bracelet",
  category: "accessories",   // "accessories" or "homecare"
  maker: "centre",            // "home" or "centre"
  price: 150,
  unit: "per piece",
  desc: "Hand-strung beadwork in mixed colourways, made to order.",
  image: "bracelet.jpg",
  featured: true              // shows on the homepage if true
}
```

Copy a block, change the values, give it a new unique `id`, and it
appears on the shop page automatically — no HTML editing required.

## 4. Set your real contact details

Open `js/main.js` and change these two lines near the top:

```js
const CONTACT_WHATSAPP = "919999999999"; // country code + number, no + or spaces
const CONTACT_EMAIL = "info@thanal.org.in";
```

These power the "Enquire" button on every product — it opens a WhatsApp
chat or an email, pre-filled with the product name, since the site
doesn't take payments directly.

Also update the phone/email/address shown in the footer and on the About
page (`about.html`) if your specific centre's contact details are
different from Thanal's general head office.

## 5. Folder structure

```
thanal-crafts/
├── index.html        — homepage
├── shop.html         — full catalogue with filtering
├── about.html        — about Thanal + contact
├── css/style.css     — all styling and the colour/type system
├── js/products.js    — product data (edit this to add products)
├── js/main.js         — site behaviour (nav, cards, modal, contact info)
└── images/            — your photos go here (see table above)
```

## 6. Colours and fonts, if you want to change the look

All colours and fonts are set as variables at the top of `css/style.css`,
under `:root`. Change a value there and it updates everywhere — for
example `--turmeric` is the gold accent used on buttons, and `--teal-800`
is the dark green-blue used in the header and footer.
