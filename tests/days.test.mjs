// בדיקות לתאריכים ולחישובים של היום. להרצה: npm test
import { test } from "node:test";
import assert from "node:assert/strict";
import { formatKey, addDays, todayKey, totalCalories, totalProtein, formatGrams, hasUnknownProtein } from "../public/days.js";

// ---------- תאריכים ----------

test("formatKey מוסיף אפסים לחודש וליום", () => {
  // בתוך new Date החודשים מתחילים מ-0, לכן 0 = ינואר
  assert.equal(formatKey(new Date(2026, 0, 5)), "2026-01-05");
});

test("addDays עובר חודש ושנה", () => {
  assert.equal(addDays("2026-01-31", 1), "2026-02-01");
  assert.equal(addDays("2026-12-31", 1), "2027-01-01");
  assert.equal(addDays("2026-03-01", -1), "2026-02-28");
});

// todayKey תלוי בשעה הנוכחית, אז "מקפיאים" את השעון לשעה שאנחנו בוחרים.
// t.mock נמחק אוטומטית בסוף הטסט, כך שהשעון המזויף לא דולף לטסטים אחרים.
test("todayKey: ב-01:30 בלילה זה עדיין אתמול", (t) => {
  t.mock.timers.enable({ apis: ["Date"], now: new Date(2026, 10, 29, 1, 30) });
  assert.equal(todayKey(), "2026-11-28");
});

test("todayKey: ב-05:00 בבוקר זה כבר היום", (t) => {
  t.mock.timers.enable({ apis: ["Date"], now: new Date(2026, 10, 29, 5, 0) });
  assert.equal(todayKey(), "2026-11-29");
});

// ---------- חישובים ----------

test("totalCalories מסכם את כל הפריטים", () => {
  const day = { items: [{ calories: 150 }, { calories: 300 }] };
  assert.equal(totalCalories(day), 450);
});

test("totalCalories של יום ריק הוא 0", () => {
  assert.equal(totalCalories({ items: [] }), 0);
});

test("totalProtein מדלג על פריטים בלי חלבון", () => {
  const day = { items: [{ protein: 5 }, {}, { protein: 12.5 }] };
  assert.equal(totalProtein(day), 17.5);
});

test("formatGrams מעגל את מספר הגרמים לספרה אחת אחרי הנקודה", () => {
  assert.equal(formatGrams(12.34), "12.3");
  assert.equal(formatGrams(12.0), "12");
});

test("hasUnknownProtein האם להציג את ההערה חלבון לא ידוע", () => {
  assert.equal(hasUnknownProtein({ protein: 5 }), false);
  assert.equal(hasUnknownProtein({}), true);
});