---
title: 'Kambio: Offline-First Multi-Currency & Cross-Platform Finance App'
date: '2026-12-14'
tags: ['React', 'TypeScript', 'PostgreSQL', 'Tauri']
excerpt: 'How I architected and shipped Kambio: an offline-first personal finance app with live exchange rates (BCV, Binance, Euro), split payments, and automated native builds for Windows and Android.'
---

## Kambio: Offline-First Multi-Currency & Cross-Platform Finance App

**Kambio** was built to solve a real everyday challenge in multi-currency economies like Venezuela: tracking your true net worth across **USD cash, Binance USDT, and local bank accounts in VES**, where a single purchase is often split across two different accounts and exchange rates.

### The problem

Most personal finance apps assume a single stable currency and constant internet connectivity. In practice:
- Your local currency balance shifts depending on whether you evaluate it at **BCV**, **Binance P2P**, or **Euro** rates.
- Everyday expenses are frequently paid partly in local currency and partly in USDT.
- Poor mobile connectivity makes cloud-only apps frustrating to use on the go.

### The solution

I designed a **TypeScript monorepo** (`Turborepo` + `pnpm`) powered by an **Offline-First** architecture: every transaction is saved instantaneously to **IndexedDB** on the device and automatically synced to the cloud as soon as connectivity returns.

### Tech Stack

- **Frontend:** React 19 + TypeScript + Vite + Tailwind CSS + IndexedDB (Dexie)
- **Backend:** Node.js + Fastify + shared Zod validation schemas
- **Database & Security:** PostgreSQL on Supabase with Prisma ORM, **Row Level Security (RLS)**, and automated backups via GitHub Actions
- **Cross-Platform Packaging:** Web + iOS-ready PWA, native **Windows `.exe` (~1.8 MB) with Tauri v2 (Rust)**, and **Android `.apk` with Capacitor**, all built automatically via GitHub Actions CI/CD

### Key Features

1. **One-tap Multi-Rate Switching** — Toggle your consolidated balance between BCV, Binance P2P, and Euro rates in real time.
2. **Categorized Accounts** — Organize Crypto (USDT), Banks (VES), and Cash (USD) with clear live equivalents.
3. **Split Payments across 2 Accounts** — Pay any expense or debt using two different accounts with automatic validation.
4. **Debts & Recurring Expenses** — Track installments, partial payments, and recurring bills effortlessly.
5. **Cross-Device Sync** — Seamless sync across Web, iPhone, Android, and Windows with one account.

### Lessons Learned

Shipping Kambio end-to-end deepened my experience in TypeScript monorepos, offline-first synchronization, PostgreSQL/Supabase RLS hardening, and automated multi-platform native builds with Tauri v2 and Capacitor.

Try the live app at [kambio-ve.vercel.app](https://kambio-ve.vercel.app/) or inspect the source code on [GitHub](https://github.com/JOSS29YTS/app-gasto).
