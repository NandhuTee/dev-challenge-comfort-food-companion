# Comfort Food Companion

Frontend Challenge submission - Comfort Food Edition, Perfect Landing prompt.
Deadline: Monday, submissions close 11:59 PM PDT (roughly 12:30 PM IST Monday).

## Setup

```
npm install
npm run dev
```

## What's built

- Sticky header with search, mobile menu, dark/light toggle
- Hero with a floating food-icon ring
- "What is comfort food" section
- Popular foods grid: search, veg/non-veg filter, calorie-range slider,
  per-card quantity stepper that recalculates calories/macros live
- Standalone calculator demo (same mechanic, zoomed in on one dish at a time)
- Sortable nutrition comparison table (sort by calories or health score)
- Healthy alternatives swap cards
- Build Your Plate - the signature piece, a literal plate that fills up
  with food as you add items, with a running list and live totals
- Healthy eating tips
- FAQ accordion
- Footer with nutrition disclaimer
- Scroll-to-top button

## Before you submit

- [ ] Run through on mobile width, not just desktop
- [ ] Tab through the whole page with keyboard only, check focus rings are visible
- [ ] Toggle dark mode and re-check contrast on the plate section specifically
- [ ] Double check the nutrition disclaimer is still in the footer (it's estimated
      data, not sourced from anywhere official, don't want it read as fact)
- [ ] Fill in the submission template with a real screenshot/demo link, not a placeholder

## Notes to self

- Colors/type are locked in `tailwind.config.js`, reuse `coral` / `ink` / `inkSoft`
  etc. rather than introducing new ones this late.
- quantities and plateIds both live in App.jsx because Foods and Plate need to
  share them - a card's stepper should read the same number in both places.
- Nutrition numbers are estimates for the write-up, not pulled from any database.
