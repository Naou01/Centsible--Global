# Centsible

A personal finance manager in Philippine pesos (₱), adapted from the existing Peso Ledger project.

## What changed in this edition

- No login, user account, Firebase, Firestore, or cloud sync.
- Records are stored locally in this browser on this device.
- Works offline after the app has been installed/loaded once from its HTTPS website.
- Removed the dedicated Miami 2028 travel fund and its travel-budget screens/actions.
- Kept the existing finance modules, calculations, transaction ledger, debt logic, budgets, reports, exports, backup/restore, and responsive navigation.
- Added optional browser notifications for bill and debt reminders at 7, 3 and 1 day before, on the due date, and while overdue.
- Added a phone-calendar (.ics) reminder export as a dependable alternative for alerts while the app is closed.
- Updated the appearance to a pastel, cutesy, anime/meme-inspired style while retaining the original page layout and navigation structure.
- Added a dedicated Global Exchange page with total assets, a standalone converter, per-account conversions, savings-goal target conversions, and current-savings conversions. Each section has exactly three independently selectable display currencies.
- Added manual exchange-rate entry and local persistence, plus online reference rates from open.er-api.com with cached offline fallback. Exchange conversions are display-only and never rewrite ledger values.
- Added a searchable directory of common ISO 4217 currency codes with currency names, symbols, and decimal precision.

## Run and publish

The app is a static PWA. It does not need a server-side database or build step. The live exchange-rate page requires internet access and uses the public open.er-api.com endpoint; its feed is updated by the provider (typically daily), not tick-by-tick. Manual rates and previously downloaded rates remain stored locally.

1. Upload all files in this folder to the root of a GitHub repository.
2. In **Settings → Pages**, publish the `main` branch from `/ (root)`.
3. Open the resulting `https://YOUR-USERNAME.github.io/REPOSITORY/` address in Chrome on Android.
4. Let it load once while online. Choose **⋮ → Add to Home screen** or **Install app**.
5. Open Centsible from the home screen. It can then load offline using its cached app shell.

For local testing, serve the folder from `localhost` (for example, with VS Code Live Server). Service workers do not work from an ordinary `file://` URL.

## Notifications — important limitation

Choose **Settings → Enable notifications** and allow browser notifications. Centsible checks upcoming bills and debt due dates when it is open, when it returns to the foreground, and periodically while it remains open. It can show alerts for 7, 3 and 1 day before, on the due date, and for overdue items.

A fully offline website cannot reliably wake itself up and send scheduled notifications after Android has force-closed or suspended the app. For reliable alerts when Centsible is closed, use **Bills and reminders → Add reminders to phone calendar**. The generated calendar file includes the reminder schedule and can be imported into Google Calendar or the Android calendar app. Android battery optimization may also delay background activity.

## Data, privacy, and backups

- All finance data stays in the browser's local storage. It is not uploaded anywhere.
- Data does not automatically sync to another browser, phone, or computer.
- Do not clear this site's browser storage unless you have a backup.
- Use **Backup and settings → Download backup** regularly. Keep the JSON file somewhere safe.
- Use **Restore from backup** to restore a previous Centsible backup. A backup exported from the earlier Firebase edition may also be compatible; test with a copy first.
- Export reports as Excel, PDF, or CSV from the Reports page.
- Only the last four digits of account numbers should be entered. Never store banking passwords or PINs.

## Financial logic retained

- Money is represented internally as integer centavos.
- Transfers between the user's own accounts are not income or expenses.
- Savings goals are allocations of existing assets, not additional assets.
- Debt payments separate principal, interest, and fees; principal is not treated as an operating expense.
- Transaction edits/deletions replay the ledger so the previous financial effect is reversed before the corrected result is applied.

## Storage note

This edition uses browser `localStorage`, not IndexedDB. It is simple and fully local, but browser storage quotas are limited and large receipt images can fill the available space. Download backups regularly. If you need multi-device sync or reliable closed-app push notifications, those require an online service and are intentionally not included in this no-login/no-Firebase edition.


## Global Exchange notes

- The finance ledger remains denominated in PHP. Currency selectors affect display only.
- Each of the five exchange sections has exactly three independently configurable target currencies.
- The quick converter is separate from the ledger and does not create transactions.
- Manual rates are stored locally. A manual rate is entered as units of target currency per one unit of source currency.
- Online rates are fetched on demand and automatically refreshed when the Global Exchange page is opened if the last successful refresh is older than six hours. The provider may update its own rates less frequently.
- The directory is a curated broad list of currency codes, not a guarantee that every currency is supported by the live provider or freely convertible.
- Exchange rates are indicative reference rates and may differ from bank, card, remittance, or cash-exchange rates.


## Centsible Global edition (multi-currency additions)
- Preferred currency is configurable in Settings and controls the main ledger's currency display format. Changing it changes formatting only; it does not perform a currency exchange on existing numeric balances.
- The Multi-Currency page stores separate foreign-currency records (savings, cash, bank account, income, expense, debt, or other), with original amounts and converted equivalents in the preferred currency when an exchange rate is available.
- Multi-Currency records are deliberately independent of the main ledger in this build. They are not included in the main dashboard totals, avoiding duplicate counting. Linked-record integration and per-account currency-aware transaction arithmetic are not implemented in this release.
- Exchange rates are reference rates; verify actual bank/card/cash exchange rates independently.
