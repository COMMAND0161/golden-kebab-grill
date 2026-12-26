# Golden Kebab & Grill — permanent website

Permanent customer address: https://command0161.github.io/golden-kebab-grill/
The printed QR code encodes that address. Update the website behind the same address; never change the QR.
Assets are stored as .b64 text and decoded by the Pages workflow during deployment.

## Connection with the Golden Kebab app
This website IS the customer version of the Golden Kebab app: same menu, items, prices and WhatsApp-pickup / Glovo order flow as the live app. The printed QR opens this address.
- Live-synced without republishing: offers, offer prices, opening hours and open/closed state are read live from the Golden Owner Control Google Sheet (gviz CSV) on every page load.
- Republish-on-update: menu items, photos, prices in code and design changes are published by pushing the updated site to this repository (main branch). The Pages workflow redeploys to the SAME address, so the SAME printed QR shows the update. Never change the address or QR.
- No Muse app link or branding on the customer site.
