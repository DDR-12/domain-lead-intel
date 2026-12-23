# Domain Lead Intel v1.2.0 — 域名技术栈、邮件安全（SPF/DMARC/DKIM）与网站安全头实测项目

> **官方爱发电入驻声明**：本项目已正式入驻爱发电，官方创作者主页为 **[https://afdian.com/a/autonomous](https://afdian.com/a/autonomous)** 。

**Domain Lead Intel** 是一款面向 B2B 增长团队、外贸获客、邮件送达/安全顾问及 AI Agent 开发者的轻量级域名公开态势审计工具与技术实测项目：
- **网站技术栈与 DNS SaaS 指纹识别**：215+ 公开规则（HTML / HTTP 响应头 / Cookie / Meta / DNS TXT 证据匹配）
- **邮件认证深度体检**：MX 服务商识别、RFC 7208 递归 SPF 10 次查询计数、DMARC 策略、三态 DKIM 探测（`found` / `revoked_null_key` / `not_detected_in_common_selectors`）、MTA-STS 与 BIMI
- **TLS 证书与 HTTP 安全头评分**：TLS 1.3、证书剩余有效期、HSTS、CSP、X-Frame-Options、Permissions-Policy
- **纯 Python 零依赖架构**：无头浏览器免装、IP 固定 SSRF 防护，支持批量 CLI（UTF-8 BOM CSV / Markdown / JSON）与本地 Stdio MCP Server

---

## 在线公开入口（免登录直达）

- **官方产品展示与交互演示页（EN）**：[https://ddr-12.github.io/domain-lead-intel/](https://ddr-12.github.io/domain-lead-intel/)
- **2026 中文实测报告与套件介绍**：[https://ddr-12.github.io/domain-lead-intel/zh-benchmark-2026.html](https://ddr-12.github.io/domain-lead-intel/zh-benchmark-2026.html)
- **2026 Empirical Benchmark Report (EN)**：[https://ddr-12.github.io/domain-lead-intel/benchmark-2026.html](https://ddr-12.github.io/domain-lead-intel/benchmark-2026.html)
- **爱发电官方创作者主页**：[https://afdian.com/a/autonomous](https://afdian.com/a/autonomous)
- **公开问题反馈与需求追踪**：[GitHub Issues](https://github.com/DDR-12/domain-lead-intel/issues)

---

## 2026 真实公开基准实测摘要（20 家头部 SaaS & AI 官网，耗时 8.58 秒）

![20 家头部 SaaS 与 AI 域名实测基准图](./saas_20_email_security_benchmark.svg)

| 域名 | 邮件服务商 | SPF 递归查询 | DMARC 策略 | MTA-STS | CSP | 邮件 / 安全评级 |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: |
| `apify.com` | Google Workspace | **10/10** (-all) | `reject` | 是 | 是 | A / B |
| `stripe.com` | Google Workspace | 7/10 (~all) | `reject` | 否 | 是 | B / A |
| `cloudflare.com` | 自建/定制 | 7/10 (-all) | `reject` | 是 | 是 | A / A |
| `gitlab.com` | Google Workspace | 1/10 (~all) | `reject` | 否 | 是 | B / A |
| `vercel.com` | Google Workspace | **10/10** (~all) | `quarantine` | 否 | 是 | B / A |
| `supabase.com` | Google Workspace | 2/10 (~all) | `reject` | 否 | 是 | B / A |
| `openai.com` | Google Workspace | 7/10 (-all) | `reject` | 否 | 是 | A / C |
| `anthropic.com` | Google Workspace | 1/10 (~all) | `reject` | 否 | 是 | B / B |
| `n8n.io` | Google Workspace | 8/10 (-all) | `reject` | 否 | 否 | A / C |
| `zapier.com` | Google Workspace | **9/10** (-all) | `reject` | 是 | 是 | A / A |

*(完整 20 家域名实测数据与评分透明说明见 [2026 Empirical Benchmark](https://ddr-12.github.io/domain-lead-intel/benchmark-2026.html) 与 [中文实测报告](https://ddr-12.github.io/domain-lead-intel/zh-benchmark-2026.html)。本仓库仅用于公开静态产品展示与实测报告发布，不含私密源码、凭据或个人信息。)*
