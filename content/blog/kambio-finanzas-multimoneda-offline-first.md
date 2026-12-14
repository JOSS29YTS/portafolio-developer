---
title: 'Kambio: Finanzas Multimoneda Offline-First y Multiplataforma'
date: '2026-12-14'
tags: ['React', 'TypeScript', 'PostgreSQL', 'Tauri']
excerpt: 'Cómo diseñé y desplegué Kambio: una app de finanzas personales offline-first para Venezuela con tasas en tiempo real (BCV, Binance y Euro), pagos divididos e instaladores nativos para Windows y Android.'
---

## Kambio: Finanzas Multimoneda Offline-First y Multiplataforma

**Kambio** nació de una necesidad real del día a día en Venezuela: llevar el control exacto de tus finanzas cuando manejas **dólares en efectivo, USDT en Binance y bolívares en bancos nacionales**, y donde una misma compra muchas veces se paga dividida entre dos cuentas y a distintas tasas.

### El problema

La mayoría de las apps de finanzas personales asumen una sola moneda estable y conexión permanente a internet. En economías multimoneda, eso se rompe rápidamente:
- El valor real de tus bolívares cambia según si miras la tasa **BCV**, **Binance P2P** o **Euro**.
- A menudo pagas un gasto fijo (como internet o mercado) parte en bolívares y parte en USDT.
- Si te quedas sin señal en la calle, no puedes registrar el gasto al momento.

### La solución

Construí un **monorepo en TypeScript** (`Turborepo` + `pnpm`) con arquitectura **Offline-First**: cada movimiento se guarda primero al instante en **IndexedDB** en el dispositivo y se sincroniza automáticamente con la nube en cuanto hay conexión.

### Stack técnico

- **Frontend:** React 19 + TypeScript + Vite + Tailwind CSS + IndexedDB (Dexie)
- **Backend:** Node.js + Fastify + Zod (esquemas compartidos en `@app-gasto/shared`)
- **Base de datos y seguridad:** PostgreSQL en Supabase con Prisma ORM, **Row Level Security (RLS)** y respaldos automáticos cada 3 días en GitHub Actions
- **Multiplataforma:** Web + PWA optimizada para iPhone, **Windows `.exe` nativo con Tauri v2 (Rust)** de ~1.8 MB y **Android `.apk` con Capacitor**, compilados automáticamente con CI/CD en GitHub Actions

### Funcionalidades clave

1. **Multi-tasa en 1 toque** — Alterna todo tu balance consolidado entre BCV, Binance P2P y Euro en tiempo real.
2. **Cuentas por categoría** — Crypto (USDT), Bancos (Bs.) y Efectivo (USD) con saldos y equivalencias siempre claras.
3. **Pagos mixtos divididos** — Registra un gasto o pago de deuda dividido entre 2 cuentas distintas con validación automática.
4. **Deudas y gastos fijos recurrentes** — Control de pagos pendientes, abonos parciales e historial paginado.
5. **Sincronización multidispositivo** — Usa el mismo correo en Web, iPhone, Android y Windows con todo sincronizado.

### Lecciones aprendidas

Este proyecto me permitió llevar una idea de principio a fin a producción real: desde diseñar un esquema relacional multimoneda con Prisma y endurecer Supabase con RLS, hasta automatizar compilaciones nativas multiplataforma con Tauri v2 y Capacitor en GitHub Actions.

Puedes probar la aplicación en vivo en [kambio-ve.vercel.app](https://kambio-ve.vercel.app/) y explorar el código en [GitHub](https://github.com/JOSS29YTS/app-gasto).
