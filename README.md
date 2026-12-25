# Om Sai Kabadi Bazar

A responsive, bilingual static website for Om Sai Kabadi Bazar, a doorstep scrap collection business serving Buxar, Bihar. Customers can review clearly marked sample rates, learn how collection works, and prepare a pickup request in WhatsApp.

## Technology

- HTML5, CSS3, and vanilla JavaScript
- No backend, database, build step, or runtime JavaScript dependencies
- Static-hosting friendly, including GitHub Pages

## Project structure

```text
.
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── assets/
│   └── images/
│       ├── recycling-mark.svg
│       └── scrap-collection.svg
└── README.md
```

## Run locally

Open `index.html` in a browser, or open the project folder in VS Code and use a local static preview extension. No install or build command is required. For a local web-server preview, run `npx serve .` from the project directory if Node.js is already installed (the site itself does not depend on Node.js).

## Update scrap prices

Edit the `rates` array in `js/script.js`. Each entry includes an English name, Hindi name, icon, and sample price in rupees per kilogram. These prices are illustrative only; update the `Sample Rates` notice in `index.html` and the translations in `js/script.js` if the business verifies and changes how the rates should be described.

## Change phone or WhatsApp number

Update the `phone` and `whatsapp` values in the `BUSINESS` object at the top of `js/script.js`. Also update the matching `tel:` and `wa.me` links in `index.html` so the static call and contact links use the same numbers. Use the international country code without a plus sign for WhatsApp.

## Deploy with GitHub Pages

1. Create a GitHub repository and upload the project files, keeping the folder structure intact.
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select the branch containing the site and the `/ (root)` folder, then save.
5. Open the published Pages URL after deployment completes.

All local resources use relative paths, so the site can be hosted at a repository subpath.

## Basic testing

- Open `index.html`; check the hero, seven sample-rate cards, process, about, and contact sections.
- Follow each navigation link and verify the sticky header and mobile menu (resize to a narrow viewport).
- Switch between English and Hindi and confirm navigation, rates, labels, buttons, and validation copy change.
- Submit the pickup form empty, with invalid mobile numbers, and with valid details. Valid details should open a prefilled WhatsApp chat to the configured business number; review the message and press **Send** in WhatsApp to actually submit it.
- Test `tel:` links on a device with a dialer, and check the published URL after deploying to GitHub Pages.

The pickup form does not submit or store personal information itself. It prepares a click-to-chat message; the customer must manually send it in WhatsApp.
