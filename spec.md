# Specification

## Summary
**Goal:** Build a Class 10 Study Planner web app covering March 2026 – February 2027, with task management, sticker placement, and full UI customization in a vibrant planner/journal aesthetic.

**Planned changes:**
- Backend: Data models and CRUD APIs for planner entries (date, subject, task title, notes, completion status) restricted to March 1, 2026 – February 28, 2027
- Backend: User customization settings storage (planner title, background theme, color scheme, font style) with read/update API
- Backend: Sticker collection with 50+ predefined stickers across categories (Subjects, Achievements, Moods, Seasonal, Decorative), plus sticker placement storage (sticker id + date + position) with add/retrieve/remove API
- Frontend: Monthly calendar view as main screen showing all 12 months, with per-date task count, completion indicator, and placed stickers; month navigation; out-of-range dates disabled
- Frontend: Daily detail view (modal/panel) opened by tapping a date, showing all tasks with subject, title, notes, completion checkbox, and add/edit/delete task actions
- Frontend: Customization panel (accessible from header) for setting planner title, choosing from 5+ background themes (floral, minimal, galaxy, pastel, etc.), 4+ color schemes, and 3+ font styles; changes apply globally and persist
- Frontend: Sticker Collection panel with browsable category-filtered grid (60+ emoji/illustrated stickers); pick-and-place flow to attach stickers to calendar dates; remove stickers via tap; placements persist
- Frontend: Pastel-meets-stationery visual theme with warm accent colors (coral, mint, soft yellow), rounded cards, soft shadows, playful typography, and a physical planner/journal layout applied consistently across all views
- Frontend: Decorative planner cover/hero banner displayed prominently in the app header using the generated cover image

**User-visible outcome:** A single-user web study planner for the 2026–2027 academic year where the student can schedule and track daily study tasks by subject, decorate dates with stickers, and personalize the entire planner's look and feel with themes, colors, and fonts.
