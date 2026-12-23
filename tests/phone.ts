// Finds Brazilian phone numbers in text, for the privacy test. CLAUDE.md: the
// owner's phone must never be written in code, commits or texts.
//
// Matches an optional +55 or 55 country code, a two-digit area code (DDD),
// optionally in parentheses, then a mobile (9 + 8 digits) or landline (8 digits)
// number, with spaces, dots or a hyphen as separators. Digits glued to other
// digits or letters (hashes, sizes, versions) don't count.
const PHONE =
  /(?<![\w.])(?:\+?55[\s.-]?)?(?:\(\s*[1-9]\d\s*\)|[1-9]\d)[\s.-]?(?:9[\s.-]?\d{4}|[2-5]\d{3})[\s.-]?\d{4}(?![\w.]*\d)/g;

export function findPhoneNumbers(text: string): string[] {
  return [...text.matchAll(PHONE)].map((m) => m[0]);
}
