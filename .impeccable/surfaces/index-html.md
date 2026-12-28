---
version: 1
slug: "index-html"
primary_target: "index.html"
related_targets: []
---

# Surface brief: landing (index.html)

Scope: the public landing at tiqueapp.vercel.app (prelaunch waitlist + Android testers; on 22 Dec the same page swaps the form for store buttons). Mode: Persuade. Audience and product truth: PRODUCT.md. Brand is fixed (logo, colors, fonts); only composition, hierarchy, imagery and details change.

Job: understand Tique in seconds on a phone and join the list; Android visitors give their Google email for the closed test.
Proof on hand: real app captures from the fictional demo account (Piso Lavapiés), the fictional receipt «Súper del Barrio», the demo dinner «La Musa» 84,60 €. No users, reviews or numbers exist; none are invented.
Constraints: static HTML/CSS/JS, Supabase anon insert only into waitlist; 409 = success.
Open decision: optional segment question after signup needs an RPC (set_waitlist_segment) — DB change pending owner approval; the page hides it if the call fails.

## Direction contract

THESIS: Tique is named after a receipt, so the page is a pile of real receipts on a dark table, and the one in front is already split between friends. It refuses the category default of headline + phone mockup + feature cards.

OWN-WORLD: Night table (noche/grafito ground) with hueso thermal-paper slips: torn zigzag edges, dashed rules, every line and amount in Geist Mono tabular, Bricolage 800 for the few things that shout. Fills only: azul for the primary action and the logo bar, verde stamp «Repartido»/«Estáis en paz» set at the logo's −20°, coral for «Le debes». No rounded cards, no eyebrows, no numbered steps.

STORY: A visitor sees a dinner receipt turn into three shares, believes the photo-to-split is effortless and bank-free, picks their phone, gives their email (Google email if Android) and ends on a printed «Estás dentro» slip they can pass to their flat by WhatsApp.

FIRST VIEWPORT: Desktop: headline left over a blank receipt that is the working form (phone choice first, then email, consent, «Apúntame»); right, three fanned receipts (Iberdrola, Súper del Barrio, La Musa) with the front one split per person and the verde «Repartido» stamp. Mobile: short headline, the La Musa slip cropped, then the form slip, all above ~1.3 screens.

FORM: surface structure «Un montón de tiques», dealt lead (ordered-list position 7 of 7), seed:227f86a275fd82a4

FINISH: "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"
