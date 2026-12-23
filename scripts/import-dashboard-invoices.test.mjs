import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { copyFileSync, mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

test('usage-month import includes late-billed rows and excludes other months and dates', t => {
  const root = mkdtempSync(path.join(os.tmpdir(), 'dashboard-invoice-test-'));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  mkdirSync(path.join(root, 'scripts'));
  mkdirSync(path.join(root, 'data'));
  const script = path.join(root, 'scripts/import-dashboard-invoices.mjs');
  copyFileSync(fileURLToPath(new URL('./import-dashboard-invoices.mjs', import.meta.url)), script);
  writeFileSync(path.join(root, 'data/dashboardData.json'), JSON.stringify({
    months: [], clusters: [], monthly_totals: {}, partialMonths: [],
  }));
  writeFileSync(path.join(root, 'data/discountData.json'), JSON.stringify({
    discountByMonth: {}, summary: { contractStart: '2026-01' },
  }));
  const header = 'Date,Usage Date,Description,SKU,Cluster,Amount,Discount Percent,Quantity';
  const invoice = (period, rows) => [
    `Billing Period,"${period}"`,
    'Organization Name,darwinbox-master',
    header,
    ...rows,
  ].join('\n');
  const november = path.join(root, 'november.csv');
  const december = path.join(root, 'december.csv');
  writeFileSync(november, invoice('November 1, 2026 - December 1, 2026', [
    ',11/28/2026,Tier 1,Continuous Cloud Backup Storage,cluster,80,20,10',
  ]));
  writeFileSync(december, invoice('December 1, 2026 - January 1, 2027', [
    ',11/29/2026,Tier 1,Continuous Cloud Backup Storage,cluster,40,20,4',
    ',11/30/2026,Tier 1,Continuous Cloud Backup Storage,cluster,100,20,10',
    ',12/01/2026,Tier 1,Continuous Cloud Backup Storage,cluster,300,20,30',
  ]));
  execFileSync(process.execPath, [script, '--write', '--usage-month=2026-11', '--through=2026-11-29', november, december]);
  const data = JSON.parse(readFileSync(path.join(root, 'data/dashboardData.json'), 'utf8'));
  const discount = JSON.parse(readFileSync(path.join(root, 'data/discountData.json'), 'utf8'));
  assert.equal(data.monthly_totals['2026-11'].total, 120);
  assert.equal(data.monthly_totals['2026-11'].avgBackupGB, 7);
  assert.equal(data.partialMonthDays['2026-11'], 2);
  assert.equal(discount.discountByMonth['2026-11'].ccbDiscount, 30);
});
