# Stretch 1: Dark mode ⭐

**Goal:** the app follows the phone or laptop's dark-mode setting, and there's a button to switch by hand.

**Why it's interesting:** you'll see how CSS variables let you re-theme a whole app by changing a few colors in one place.

## Prompt idea

> Add dark mode. Use the CSS variables in app/globals.css: add a dark set of colors under @media (prefers-color-scheme: dark), so it follows the device setting. Then add a small toggle button in the header that switches between light, dark, and "auto", and remembers the choice in localStorage. Keep the maroon header. Keep the QR code dark on a white background in both modes so it still scans.

## Done looks like

- Switching your computer or phone to dark mode makes the app dark without reloading.
- The toggle overrides the device setting and survives a page refresh.
- Text is easy to read in both modes (no dark-gray-on-black).
- The QR code still scans in dark mode.

## Watch out for

- **QR codes need contrast.** A white QR on a black background often won't scan. Keep a white box behind it.
- **A flash of the wrong theme on load:** the page appears light for a split second, then turns dark. Ask the agent to "prevent the flash of the wrong theme on page load."
