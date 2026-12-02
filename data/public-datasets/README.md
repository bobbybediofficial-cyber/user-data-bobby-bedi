# Authorized public dataset previews

The CSV files in this directory provide the owner-authorized public previews used by the Red Spectrum User Data interface.

- The application reads the exact approved header order and values from these files.
- The public interface enforces a maximum preview of 500 rows per project, shown as five pages of 100 rows.
- Files may contain more than 500 rows, but rows beyond the public ceiling must never be serialized into browser JavaScript.
- Do not add private or complete datasets beside these files.
- Do not move restricted files into `public/` or import them into Client Components.

Before replacing a dataset, confirm publication authority, minimize the fields, preserve the approved header order, remove sensitive information, and run the full validation suite. See `docs/architecture.md` for the replacement and privacy checklist.
