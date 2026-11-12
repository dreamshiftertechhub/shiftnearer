# Dreamshifter Tech Hub marketplace

## Goal
Build the first usable screen for a Lagos-first service marketplace, with a polished client flow for finding and requesting local vendors. The supplied Figma link resolves publicly to Figma’s marketing page rather than the design, so use the user's product brief as the visual and content source.

## Experience
- Create a branded, responsive marketplace home with Lagos location context, service search, category browsing, and realistic local providers.
- Make search, category/location filters, saved vendors, app navigation, and booking requests interactive; include empty and confirmation states.
- Keep this frontend-only with sample listings and in-session state; no real vendor directory, accounts, payments, or booking backend is requested or available.

## Visual direction
A confident Lagos city-service identity: crisp editorial typography, warm light surfaces, deep ink, and vivid green/coral accents; generous whitespace, clear service photography, tactile controls, and restrained motion. Use semantic design tokens throughout and ensure phone and desktop layouts work well.

## Technical details
- Implement the experience at `/` in the existing TanStack Start route.
- Define the palette, typography, and shared visual treatments in `src/styles.css`.
- Add page-specific metadata; preserve the existing app shell and routing setup.
- Validate the main browse-to-book flow and mobile layout in the running preview; run the existing routing test.
