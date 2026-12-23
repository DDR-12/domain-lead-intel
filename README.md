# Domain Lead Intel v1.2.0 — Bulk B2B Tech Stack, Email Auth (SPF/DMARC/DKIM/MTA-STS) & Security Audit API + MCP

[![Live on Apify Store](https://img.shields.io/badge/Apify%20Store-Live%20PPE%20%242.50%2F1k-0f6b5d?style=flat-square)](https://apify.com/uplifted_camera_pve/domain-lead-intel)
[![Apify MCP Ready](https://img.shields.io/badge/MCP%20Server-Ready-2563eb?style=flat-square)](https://mcp.apify.com/?actors=uplifted_camera_pve/domain-lead-intel)
[![2026 Benchmark](https://img.shields.io/badge/2026%20Benchmark-20%20SaaS%20Domains-111827?style=flat-square)](https://ddr-12.github.io/domain-lead-intel/benchmark-2026.html)

> **Live Cloud API & Native MCP Server**: Run **Domain Lead Intel** directly on **[Apify Store](https://apify.com/uplifted_camera_pve/domain-lead-intel)** (Pay-Per-Event `$2.50 / 1,000` domains on Free plan, automatic Store discounts down to `$1.75 / 1,000`, `$0.00` on failed/invalid domains) or connect Claude / Cursor / Windsurf via `https://mcp.apify.com/?actors=uplifted_camera_pve/domain-lead-intel`.
>
> **官方爱发电入驻声明**：本项目已正式入驻爱发电，官方创作者主页为 **[https://afdian.com/a/autonomous](https://afdian.com/a/autonomous)** 。

---

## Why Domain Lead Intel?

Traditional technographic subscriptions cost `$250/mo` (Wappalyzer Pro) to `$295/mo` (BuiltWith) and still miss email authentication posture. **Domain Lead Intel v1.2.0** combines 5 B2B intelligence layers in a single browserless, 256 MB deterministic pass:

- **215+ Web Tech & DNS SaaS Fingerprints**: Matched HTML / HTTP headers / cookies / meta tags / DNS TXT verification evidence (`matchedEvidence`).
- **RFC 7208 Email Authentication Audit**: MX provider classification, recursive **SPF 10-lookup counter** (catches `PermError` risk), DMARC policy, **honest 3-state DKIM** (`found` / `revoked_null_key` / `not_detected_in_common_selectors` across 6 selectors), MTA-STS, and BIMI.
- **TLS & HTTP Security Headers**: TLS 1.3 version, certificate expiry days, HSTS, CSP, X-Frame-Options, X-Content-Type-Options, Referrer-Policy, Permissions-Policy.
- **B2B Commercial & AI Readiness Signals**: Pricing/careers/contact links, `robots.txt`, `sitemap.xml`, `llms.txt`, and deterministic `pitchTriggers[]`.
- **Safe & Agent-Friendly**: Zero headless browser, zero port-25 SMTP probing, IP-pinned SSRF protection, `$0.00005` start fee for single-domain MCP calls.

---

## Quick Start (Live Cloud API & MCP)

### 1. Run via Apify Store UI or REST API
- **Apify Store**: [https://apify.com/uplifted_camera_pve/domain-lead-intel](https://apify.com/uplifted_camera_pve/domain-lead-intel)
- **REST API**:
```bash
curl -X POST "https://api.apify.com/v2/acts/uplifted_camera_pve~domain-lead-intel/run-sync-get-dataset-items?token=<YOUR_APIFY_TOKEN>" \
  -H "Content-Type: application/json" \
  -d '{
    "domains": ["stripe.com", "shopify.com", "apify.com"],
    "checkEmailAuth": true,
    "checkDkimSelectors": true,
    "checkTlsAndHeaders": true,
    "checkCommercialFiles": true
  }'
```

### 2. Connect AI Agents via Apify MCP
Point Claude Desktop, Cursor, Windsurf, or any MCP client to:
```text
https://mcp.apify.com/?actors=uplifted_camera_pve/domain-lead-intel
```

---

## Public Links & Bilingual Empirical Benchmarks

- **Official Product Website & Interactive JSON Demo**: [https://ddr-12.github.io/domain-lead-intel/](https://ddr-12.github.io/domain-lead-intel/)
- **2026 Empirical Benchmark Report (EN, 20 Top SaaS & AI Domains in 8.58s)**: [https://ddr-12.github.io/domain-lead-intel/benchmark-2026.html](https://ddr-12.github.io/domain-lead-intel/benchmark-2026.html)
- **2026 中文实测报告与国内套件说明**: [https://ddr-12.github.io/domain-lead-intel/zh-benchmark-2026.html](https://ddr-12.github.io/domain-lead-intel/zh-benchmark-2026.html)
- **LLM-SEO Machine Spec (`llms.txt`)**: [https://ddr-12.github.io/domain-lead-intel/llms.txt](https://ddr-12.github.io/domain-lead-intel/llms.txt)
- **爱发电官方创作者主页**: [https://afdian.com/a/autonomous](https://afdian.com/a/autonomous)
- **Feature Requests & Support**: [GitHub Issues](https://github.com/DDR-12/domain-lead-intel/issues)

---

## 2026 Empirical Benchmark Snapshot (20 Top SaaS & AI Domains · 8.58s)

![20 Top SaaS & AI Domains Empirical Benchmark](./saas_20_email_security_benchmark.svg)

| Domain | Email Provider | SPF Lookups | DMARC | MTA-STS | CSP | Email / Sec Grade |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: |
| `apify.com` | Google Workspace | **10/10** (-all) | `reject` | Yes | Yes | A / B |
| `stripe.com` | Google Workspace | 7/10 (~all) | `reject` | No | Yes | B / A |
| `cloudflare.com` | Custom / Self-Hosted | 7/10 (-all) | `reject` | Yes | Yes | A / A |
| `gitlab.com` | Google Workspace | 1/10 (~all) | `reject` | No | Yes | B / C |
| `vercel.com` | Google Workspace | **10/10** (~all) | `quarantine` | No | Yes | B / A |
| `supabase.com` | Google Workspace | 2/10 (~all) | `reject` | No | Yes | B / A |
| `openai.com` | Google Workspace | 7/10 (-all) | `reject` | No | Yes | A / C |
| `anthropic.com` | Google Workspace | 1/10 (~all) | `reject` | No | Yes | B / B |
| `n8n.io` | Google Workspace | 8/10 (-all) | `reject` | No | No | A / C |
| `zapier.com` | Google Workspace | **9/10** (-all) | `reject` | Yes | Yes | A / A |

*(Public showcase & empirical benchmark repository only. Contains no private backend source code, credentials, or personal data.)*
