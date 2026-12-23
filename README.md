## Local dashboard

The app uses bundled JSON by default, so Git deployments show the data committed with the app without depending on an existing MongoDB document. To opt in to MongoDB, configure `MONGODB_URI` and set `DASHBOARD_DATA_SOURCE=mongodb`.

To explicitly run in static mode locally:

```bash
DASHBOARD_DATA_SOURCE=static npm run dev
```

Place `invoice_*.csv` files in this project folder and preview their import:

```bash
npm run import:invoices
```

Apply the import to `data/dashboardData.json` and `data/discountData.json` with `npm run import:invoices -- --write`. Existing invoice months are replaced, not duplicated. Partial months are detected from usage dates, and invoice-level CCB discount savings are added to the discount history.

To import specific invoices by usage month, pass their paths and a cutoff for that month. For example:

```bash
npm run import:invoices -- --write --through=2026-12-22 /path/to/first-invoice.csv /path/to/second-invoice.csv
```

The cutoff includes only usage dates in the specified month through that day. To include late-billed usage from a later invoice, pass all relevant invoices together with `--usage-month=YYYY-MM` and the cutoff for that month:

```bash
npm run import:invoices -- --write --usage-month=2026-11 --through=2026-11-30 /path/to/november.csv /path/to/december.csv
```

In usage-month mode, each supplied invoice contributes matching usage dates only. Supply each invoice once, and verify that records are not duplicated across invoices. Import different usage months separately.

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
