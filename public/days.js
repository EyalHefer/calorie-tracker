// פונקציות "טהורות" לתאריכים וחישובים: בלי DOM ובלי localStorage,
// ולכן אפשר לייבא ולבדוק אותן ב-Node (ראה tests/days.test.mjs).

// היום "מתחלף" ב-4 בבוקר ולא בחצות, כדי שמה שנאכל ב-1 בלילה ייספר ליום שעבר
const DAY_START_HOUR = 4;

// ---------- תאריכים ----------

// ממיר תאריך למפתח בפורמט YYYY-MM-DD לפי השעון המקומי.
// (toISOString משתמש בשעון UTC, ולכן אחרי חצות בישראל הוא היה מחזיר את אתמול)
export function formatKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function keyToDate(key) {
  const [year, month, day] = key.split("-").map(Number);
  return new Date(year, month - 1, day);
}

// מזיזים את השעון 4 שעות אחורה ואז לוקחים את התאריך: ב-01:30 עדיין "אתמול"
export function todayKey() {
  const shifted = new Date(Date.now() - DAY_START_HOUR * 60 * 60 * 1000);
  return formatKey(shifted);
}

export function addDays(key, amount) {
  const date = keyToDate(key);
  // setDate מטפל לבד במעבר בין חודשים ושנים (למשל 31 + 1 = 1 בחודש הבא)
  date.setDate(date.getDate() + amount);
  return formatKey(date);
}

// ---------- חישובים ----------

// reduce עובר על כל הפריטים ומסכם את הקלוריות (לפריט שעוד מחושב יש 0)
export function totalCalories(day) {
  return day.items.reduce((sum, item) => sum + item.calories, 0);
}

// סכום החלבון של הפריטים שיש להם נתון. typeof בודק שהשדה קיים ושהוא מספר.
export function totalProtein(day) {
  return day.items.reduce((sum, item) => sum + (typeof item.protein === "number" ? item.protein : 0), 0);
}

// פריט שהחישוב שלו הסתיים, אבל אין לו נתון חלבון (פריט ישן, או הזנה ידנית בלי חלבון)
export function hasUnknownProtein(item) {
  return !item.status && typeof item.protein !== "number";
}

// עיגול לספרה אחת אחרי הנקודה, ובלי ".0" מיותר (12.0 → 12)
export function formatGrams(grams) {
  return String(Math.round(grams * 10) / 10);
}
