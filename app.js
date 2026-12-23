/* Verified Staging Output Snapshots (Apify Cloud 256MB, v1.2.0, 2026-12-22) */
const STAGING_SAMPLES = {
  "apify.com": {
    badge: "HTTP 200 · Grade A Mail",
    badgeClass: "badge-ok",
    billing: "1 event (planned $0.0025)",
    note: "Verified during private Apify Cloud staging (v1.2.0, 256MB, Dec 22, 2026). Detects 8 technologies, Google Workspace MX, RFC 7208 SPF 10/10 lookups, DMARC reject, active DKIM selector 'google', TLSv1.3, and /llms.txt.",
    techs: ["Next.js", "Google Tag Manager", "HubSpot", "Intercom", "G2 Badges", "Google Site Verification", "Apple Domain Verified", "OpenAI Verified"],
    record: {
      domain: "apify.com",
      ok: true,
      httpStatus: 200,
      responseTimeMs: 249,
      techCount: 8,
      emailProvider: "Google Workspace",
      emailAuthScore: 100,
      emailAuthGrade: "A",
      spfValid: true,
      spfLookupCount: 10,
      dmarcPolicy: "reject",
      dkimStatus: "found",
      dkimSelectorsFound: ["google"],
      tlsValid: true,
      tlsVersion: "TLSv1.3",
      tlsIssuer: "Amazon",
      tlsDaysRemaining: 179,
      securityScore: 80,
      securityGrade: "B",
      hasLlmsTxt: true,
      leadReadinessScore: 65,
      pitchTriggers: [],
      deliverabilityNote: "Audits public DNS email authentication posture (MX/SPF/DMARC/BIMI/MTA-STS and common DKIM selectors) only; does not verify SMTP inbox placement, sender IP reputation, or custom unprobed DKIM selectors.",
      errorCode: null
    }
  },
  "stripe.com": {
    badge: "Large TXT · 41 DNS Answers",
    badgeClass: "badge-ok",
    billing: "1 event (planned $0.0025)",
    note: "Demonstrates untruncated DNS-over-HTTPS parsing on enterprise TXT records (41 answers), recursive SPF counting (7 lookups), Security Headers Grade A, and optional RDAP registrar extraction.",
    techs: ["Cloudflare", "Stripe", "Google Workspace", "DNS Verification TXT", "HSTS", "CSP"],
    record: {
      domain: "stripe.com",
      ok: true,
      httpStatus: 200,
      techCount: 9,
      emailProvider: "Google Workspace",
      emailAuthGrade: "B",
      spfValid: true,
      spfLookupCount: 7,
      dmarcPolicy: "reject",
      dkimStatus: "found",
      tlsValid: true,
      securityGrade: "A",
      rdapRegistrar: "SafeNames Ltd.",
      deliverabilityNote: "Audits public DNS email authentication posture only; does not verify SMTP inbox placement.",
      errorCode: null
    }
  },
  "wordpress.org": {
    badge: "CMS + Pitch Trigger",
    badgeClass: "badge-ok",
    billing: "1 event (planned $0.0025)",
    note: "Shows matched evidence snippets (HTML, HTTP headers, DNS TXT), active DKIM selector 's1', optional RDAP age (8,670 days), and an agency-ready pitch trigger for missing CSP header.",
    techs: ["WordPress (/wp-content/)", "Nginx (Server header)", "WooCommerce", "Google Tag Manager", "Google Site Verification"],
    record: {
      domain: "wordpress.org",
      ok: true,
      httpStatus: 200,
      responseTimeMs: 12,
      techCount: 5,
      emailProvider: "Custom / Self-Hosted",
      emailAuthScore: 90,
      emailAuthGrade: "A",
      spfValid: true,
      spfLookupCount: 1,
      spfAll: "-all",
      dmarcPolicy: "reject",
      dkimStatus: "found",
      dkimSelectorsFound: ["s1"],
      tlsValid: true,
      tlsVersion: "TLSv1.3",
      tlsIssuer: "Let's Encrypt",
      tlsDaysRemaining: 73,
      securityScore: 40,
      securityGrade: "D",
      rdapRegistrar: "MarkMonitor Inc.",
      domainAgeDays: 8670,
      hasRobotsTxt: true,
      hasSitemapXml: true,
      hasLlmsTxt: true,
      leadReadinessScore: 65,
      pitchTriggers: ["Missing Content-Security-Policy (CSP) header"],
      errorCode: null
    }
  },
  "example.com": {
    badge: "RFC 7505 Null DKIM",
    badgeClass: "badge-warn",
    billing: "1 event (planned $0.0025)",
    note: "Correctly identifies RFC 7505 explicit key revocation (v=DKIM1; p=) as 'revoked_null_key' instead of falsely reporting active DKIM signing.",
    techs: ["Public Baseline Host"],
    record: {
      domain: "example.com",
      ok: true,
      httpStatus: 200,
      techCount: 1,
      emailAuthGrade: "B",
      spfLookupCount: 0,
      dkimStatus: "revoked_null_key",
      dkimSelectorsFound: [],
      tlsValid: true,
      deliverabilityNote: "Audits public DNS email authentication posture only; does not verify SMTP inbox placement.",
      errorCode: null
    }
  },
  "iana.org": {
    badge: "Honest Unprobed DKIM",
    badgeClass: "badge-neutral",
    billing: "1 event (planned $0.0025)",
    note: "When no public key matches the 6 common probed selectors, the tool reports 'not_detected_in_common_selectors' — never falsely claiming that a domain has no DKIM.",
    techs: ["Security Headers Grade A", "Public Web Stack"],
    record: {
      domain: "iana.org",
      ok: true,
      httpStatus: 200,
      techCount: 3,
      emailAuthGrade: "C",
      spfLookupCount: 4,
      dkimStatus: "not_detected_in_common_selectors",
      dkimSelectorsProbed: ["google", "selector1", "selector2", "k1", "s1", "default"],
      dkimSelectorsFound: [],
      tlsValid: true,
      securityGrade: "A",
      errorCode: null
    }
  },
  "localtest.me": {
    badge: "SSRF Blocked · $0 Billed",
    badgeClass: "badge-danger",
    billing: "$0.00 (unbilled error row)",
    note: "Live public DNS resolves localtest.me to 127.0.0.1. Our IP-pinned SSRF filter blocks private/loopback/metadata targets before any HTTP connection is opened and emits a free error row.",
    techs: ["Blocked pre-connect"],
    record: {
      input: "localtest.me",
      domain: "localtest.me",
      ok: false,
      httpStatus: null,
      errorCode: "ssrf_blocked",
      errorDetail: "ssrf_blocked_ip:127.0.0.1",
      billed: false
    }
  }
};

function renderDemo(domainKey) {
  const sample = STAGING_SAMPLES[domainKey];
  if (!sample) return;

  document.querySelectorAll(".demo-tab").forEach((btn) => {
    const isActive = btn.dataset.domain === domainKey;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-selected", isActive ? "true" : "false");
  });

  const rec = sample.record;
  const badgeEl = document.getElementById("demo-badge");
  const titleEl = document.getElementById("demo-domain-title");
  const noteEl = document.getElementById("demo-note");
  const jsonEl = document.getElementById("demo-json");
  const chipsEl = document.getElementById("demo-chips");
  const signalsEl = document.getElementById("demo-signals");

  if (badgeEl) {
    badgeEl.textContent = sample.badge;
    badgeEl.className = "badge " + sample.badgeClass;
  }
  if (titleEl) titleEl.textContent = domainKey;
  if (noteEl) noteEl.textContent = sample.note;
  if (jsonEl) jsonEl.textContent = JSON.stringify(rec, null, 2);

  if (signalsEl) {
    const rows = [
      ["Status", rec.ok ? "ok: true" : "ok: false (" + (rec.errorCode || "error") + ")"],
      ["HTTP Status", rec.httpStatus !== undefined && rec.httpStatus !== null ? String(rec.httpStatus) : "None"],
      ["Email Auth / SPF", rec.emailAuthGrade ? ("Grade " + rec.emailAuthGrade + (rec.spfLookupCount !== undefined ? " · SPF " + rec.spfLookupCount + " lookups" : "")) : "Not evaluated"],
      ["DKIM Status", rec.dkimStatus || "Not evaluated"],
      ["TLS / Security", rec.tlsValid ? ("Valid TLS" + (rec.securityGrade ? " · Headers Grade " + rec.securityGrade : "")) : "Blocked / None"],
      ["Planned Billing", sample.billing]
    ];
    signalsEl.innerHTML = rows
      .map(([k, v]) => `<li><span class="signal-key">${k}</span><span class="signal-val">${v}</span></li>`)
      .join("");
  }

  if (chipsEl) {
    chipsEl.innerHTML = sample.techs.map((t) => `<span class="chip">${t}</span>`).join("");
  }
}

document.addEventListener("DOMContentLoaded", () => {
  // Mobile menu toggle
  const navToggle = document.getElementById("nav-toggle");
  const navLinks = document.getElementById("nav-links");
  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      const open = navLinks.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    navLinks.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        navLinks.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Demo tab clicks
  const tabs = document.querySelectorAll(".demo-tab");
  if (tabs.length) {
    tabs.forEach((btn) => {
      btn.addEventListener("click", () => renderDemo(btn.dataset.domain));
    });
    renderDemo("apify.com");
  }

  // Copy JSON button
  const copyBtn = document.getElementById("copy-json-btn");
  if (copyBtn) {
    copyBtn.addEventListener("click", () => {
      const jsonEl = document.getElementById("demo-json");
      if (!jsonEl || !navigator.clipboard) return;
      navigator.clipboard.writeText(jsonEl.textContent || "").then(() => {
        const prev = copyBtn.textContent;
        copyBtn.textContent = "Copied";
        setTimeout(() => {
          copyBtn.textContent = prev;
        }, 1600);
      });
    });
  }

  // FAQ accordions
  document.querySelectorAll(".faq-q").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = btn.closest(".faq-item");
      if (!item) return;
      const open = item.classList.toggle("open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      const icon = btn.querySelector(".faq-icon");
      if (icon) icon.textContent = open ? "−" : "+";
    });
  });
});
