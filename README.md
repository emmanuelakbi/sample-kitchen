# Bisi's Kitchen

The practice app for the course **Building Web Apps with React, Next.js and AI Coding Agents**. A one-page website for a small food business in Lagos. In the course you add a menu, an order form that sends the order on WhatsApp, and more, by asking Kiro, then checking what it built.

## Get started

You need Node.js 24 or later, Git and Kiro.

```bash
git clone https://github.com/emmanuelakbi/sample-kitchen.git
cd sample-kitchen
npm install       # once, about 300 MB, needs a good connection
npm run dev       # open http://localhost:3000
npm test          # 3 tests, all should pass
```

Then open the folder in Kiro.

## Where things are

| Path | What it is |
| --- | --- |
| `app/page.tsx` | The home page |
| `app/layout.tsx` | The frame around every page: title, fonts |
| `data/business.ts` | The business name, area, WhatsApp number and opening hours |
| `data/menu.ts` | The menu, with prices in kobo. Not shown on the site yet |
| `lib/money.ts` | `formatNaira`, which shows kobo as naira |
| `tests/` | The tests |
| `.kiro/steering/how-to-help-me.md` | Rules Kiro reads in every chat: explain changes, small steps, money in kobo |

## Start again

`git checkout .` and `git clean -fd` throw away every change since you cloned it.

## Licence

MIT.
