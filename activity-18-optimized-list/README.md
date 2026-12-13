# Activity 18 — Optimized List

> **🛠️ Stack for this lesson** — Expo SDK 58 / React Native 0.88 · runs in Expo Go on a real phone.
> 📥 Template: [/learn/m1/template/activity-18-optimized-list](/learn/m1/template/activity-18-optimized-list)

The same 1,000-item list, twice — once unoptimized (visibly stutters on a phone), once that you'll tune until it scrolls at 60 FPS. The bottom-tab navigation, the slow `UnoptimizedList` baseline, the `ImageOptimizer`/`PerformanceMonitor` utilities, and the 1,000-item dataset are wired up. You'll fill in the optimized screen, the optimized card, and the custom hook that reuses the optimization recipe.

**Time:** two or three hours in two sittings: about 45 minutes for the core path (TODOs 2, 3 and 6) · **Concept:** Concept 18 — Performance Optimization

---

## What You'll Build

| # | Outcome | File |
|---|---------|------|
| 1 | Each image address goes through `ImageOptimizer.optimizeForList(uri, 400)` in parallel, and the result is stored as `optimizedImage` | `screens/OptimizedList.js` |
| 2 | The `FlatList` gets `removeClippedSubviews`, `maxToRenderPerBatch`, `windowSize`, `initialNumToRender` and `updateCellsBatchingPeriod` | `screens/OptimizedList.js` |
| 3 | `OptimizedCard` is exported through `React.memo` so identical props skip a redraw | `components/OptimizedCard.js` |
| 4 | Per-item formatting (date, price, read time, "new" flag) is computed with `useMemo` keyed on `data` | `screens/OptimizedList.js` |
| 5 | `useOptimizedData(rawData)` packages the memoisation and image work and returns `{ data, loading }` | `hooks/useOptimizedData.js` |
| 6 | `getItemLayout` uses the card's fixed height (320 plus 8 margin on each side) | `screens/OptimizedList.js` |
| 7 | `PerformanceMonitor` logs render counts and a load time for the optimised screen | `screens/OptimizedList.js` |

`OptimizedCard`'s height is fixed at 320pt + 8 × 2 margin — that's your `ITEM_HEIGHT` for `getItemLayout`.

## Run It

```bash
npm install --legacy-peer-deps
npx expo start
```

Scan the QR code with **Expo Go** on a phone that's on the same Wi-Fi as your computer, or press `w` to preview in a browser. On an iPhone, run `npx expo login` first and sign in to the same Expo account in Expo Go (a parent or tutor creates the account). If the QR code will not load, try `npx expo start --tunnel`; see `TROUBLESHOOTING.md`.

## Verify

Your activity is done when, on a real device:

- [ ] the Unoptimized tab visibly stutters on a fling and the Optimized tab scrolls to the bottom of 1,000 items smoothly
- [ ] the console shows fewer renders for Optimized than for Unoptimized
- [ ] the Optimized tab logs a load-time number
- [ ] switching tabs back and forth adds no new lag
- [ ] `OptimizedCard` is exported through `React.memo`, visible by name in the dev tools

## Stretch

Pick one and write what you tried in your Notes Doc:

- **Your theme.** Swap the mock data for entries about something you collect (cards, songs, places) and rerun the comparison.
- Add a search box with `keyboardShouldPersistTaps="handled"` and check scrolling still works.
- Load the next 100 items with `onEndReached`.
- Use the dev tools to find the component that renders for the least obvious reason.

## Show It

In a Notes Doc named `Activity 18 write-up`, answer three prompts: **what I built**, **how I know it works** (name your phone and OS), and **one thing I would change**. Add one AI-use line: "I asked the tutor ___. I decided ___ myself." The lesson page has the full prompts and your Explore question.

## 🪞 Reflect on Your Work

Answer in 2-3 sentences each, in your Notes doc. Your tutor reads these as part of grading.

1. **What did you learn that you didn't know before?** Name the most surprising thing — a bug you hit, a syntax quirk, a way the simulator and real device differ.
2. **How did you collaborate with AI?** If you used Claude / ChatGPT / Cursor / Copilot, what part of the work did *you* contribute — the prompt, the verification, the design decision, the bug-fix? If you didn't use AI, what was the hardest thing to figure out alone?
3. **How do you know your code works?** Describe one specific thing you did to confirm — a test you ran, a screenshot you took, a behavior you watched on the device.

> AI is a great collaborator. Owning your thinking, verifying the output, and explaining your design choices is what *learning* looks like in this course.

## Submit

When the Verify checklist is green, submit the link to your Notes doc, then Mark as Complete.

<!-- claude-template-fix: readme-v3 -->
