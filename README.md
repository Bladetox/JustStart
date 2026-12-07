Just Start — Rooms
A static, privacy-first guided funnel for Just Start.

Journey
Find your starting point → Business Readiness Quiz

Start free → Google Booking Setup

Grow with clarity → NextSlot

Fund what is working → Vula Funding Directory

Version 1 constraints
No Supabase connection

No forms, cookies, auth, or personal data

Analytics: page views (the entry screen and each room), time spent, and clicks on the Enter button, room dots and doors are sent to Vula's collector (`https://vula-lac.vercel.app/api/track`, or `VITE_ANALYTICS_ENDPOINT`) for the shared admin dashboard. A random visitor ID is kept in the browser's local storage. No names, emails or form contents are recorded, and browsers that send Do Not Track or Global Privacy Control are not counted. Add `?va_optout=1` to the address once to stop counting your own browser.

External destinations are intentional and open in a new tab

Two fonts only: Playfair Display placeholder + Inter
