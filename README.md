# Operation: Let Me Graduate! (অপারেশন: আমাকে গ্র্যাজুয়েট হতে দিন!)

A satirical single-page crowdfunding site protesting the registration fees of KUET's 4th Convocation (12 January 2027). The protest is a joke; the bKash/Rocket numbers are real personal accounts.

Made by Md. Rifat Hasan Jihan (KUET ME18).

**Not affiliated with, endorsed by, or operated by KUET.** Official site: https://convocation.kuet.ac.bd

Plain HTML, CSS and JavaScript. No build step, no backend, no payment gateway.

```text
convocation-protest/
├── index.html        # markup and all static Bangla copy
├── css/style.css     # styles (CSS custom properties at the top)
├── js/script.js      # CONFIG object + all behaviour
├── assets/images/    # put og-cover.png here (optional)
├── assets/icons/
└── README.md
```

## Run locally

Open `index.html` directly, or serve the folder:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

Clipboard copying uses the modern Clipboard API on `https://` and `localhost`, and falls back to `document.execCommand('copy')` elsewhere (including `file://`).

## Everything you need to edit is in `CONFIG`

Open `js/script.js`. The `CONFIG` object at the top is the single source of truth for every number on the page.

### 1. Set your payment numbers (required before going live)

```js
payment: {
  bkash: '01XXXXXXXXX',    // replace BKASH_NUMBER
  rocket: '01XXXXXXXXXX',  // replace ROCKET_NUMBER (Rocket numbers have an extra digit)
  reference: 'Convocation',
},
```

Until a value looks like a real number (11–14 digits), the card shows "নম্বর এখনো বসানো হয়নি" and its copy button stays disabled, so a placeholder can never be copied by a visitor. Spaces and dashes are stripped automatically.

#### Bangla QR

The third payment card shows the code at `assets/images/bangla_qr_code.png`. To change it:

1. Save your QR image as `assets/images/my-bangla-qr.png` (square, at least 600×600 so it scans cleanly).
2. In `CONFIG.payment.banglaQr`, set `image: 'assets/images/my-bangla-qr.png'` and `ready: true`.
3. Optionally set `accountName` to the name the payer's app will display, so visitors can verify the recipient.

While `ready` is `false` the card shows "QR কোড শীঘ্রই আসছে" over the faded Bangla QR logo (`assets/images/bangla-qr.svg`), which is not a payment code.

The logos in the card headers are `assets/images/bkash.svg`, `rocket.svg` and `bangla-qr.svg`. Keep the Bangla QR logo file when you add the real code; save the code under a different name.

### 2. Update fundraising progress (manual)

After you confirm a transfer in your own bKash/Rocket app:

```js
fundraising: {
  target: null,              // null = graduate fee + all accompanying persons
  raised: 1250,              // total verified so far, in taka
  supporters: 7,             // number of people who sent money
  lastUpdated: '2026-11-25', // optional, shown under the dashboard
},
```

Remaining amount, percentage, the progress bar and the mood line under it are all calculated from these. Only enter amounts you have actually received.

### 3. Other settings

| Key | What it controls |
|---|---|
| `campaign.title`, `campaign.shareText` | Share dialog text (`{total}` is replaced with the total fee) |
| `event.date`, `event.registrationDeadline` | Dates shown in the bill section and the countdown line |
| `event.timeZone` | Clock used for every date check (default `Asia/Dhaka`), so all visitors see the same state |
| `fundraising.status` | `'auto'` closes the campaign after the last day of `registrationDeadline`; `'open'` / `'closed'` force it |
| `feeCoveredMood`, `closedMoods` | Dashboard mood line once the graduate fee is covered, and after the campaign closes (`{raised}` = amount raised) |

### After the registration deadline

From the day after `event.registrationDeadline` (in `event.timeZone`), the page switches to a closed state: the amount picker and share appeal are hidden, while the payment methods stay available under a low-key "campaign over, but the numbers stay open" note; the header donate buttons point to the results, the dashboard shows a "campaign closed" notice and final figures, and the countdown shows the days left until the event. To preview any date, add `?asOf=YYYY-MM-DD` to the URL, e.g. `index.html?asOf=2026-12-01`.
| `fees.graduate`, `fees.accompanyingPerson` | Published fees (currently ৳7,000 and ৳4,000) |
| `fees.accompanyingPersons` | One label per guest. Add or remove an entry and the bill and total update |
| `contact.label`, `contact.value` | Contact line in the transparency section. Hidden while `value` is empty |
| `excessFundsPolicy` | Text shown in the transparency section and the FAQ |
| `donationTiers`, `customTier` | Suggested amounts, labels and the message shown on selection |
| `progressMoods` | Captions under the progress bar by percentage |

**Read `excessFundsPolicy` before publishing.** The default text is a draft promise made in your name (travel costs first, then another graduate's fee, with the accounts published on the page). Change it to whatever you will actually do.

### 4. Things that are not in `CONFIG`

- **SEO and Open Graph tags** in the `<head>` of `index.html` are static, because crawlers and link previews do not run JavaScript. If you change the fees or campaign name, update the `৳১৫,০০০` mentions there too.
- **Social preview image:** `assets/images/og-cover.png` (1200×630). The `og:image`, `og:url` and canonical tags in `index.html` use the absolute URL `https://rhjihan.github.io/let-me-graduate/`; update them if the site moves. The image has ৳১৫,০০০ baked in, so regenerate it if the fees change.
- **Long-form copy** (story, FAQ, transparency cards) lives in `index.html`. Amounts inside it use `data-bind="…"` spans, so they follow `CONFIG`.

## Deploying

Any static host works (GitHub Pages, Netlify, Cloudflare Pages, Vercel). Upload the folder as it is. Use HTTPS so the clipboard and native share features work.

## Ground rules this site follows

- No payment gateway, and no field that asks for a PIN, OTP or password.
- It never says a payment succeeded; visitors are told to rely on their own app's confirmation.
- No invented donors, testimonials or totals. Everything starts at zero.
- The KUET non-affiliation disclaimer appears once, in the footer. No KUET logo or branding is used.
- Fees shown match the official site's published list as of 19 November 2026.
