import { NextResponse } from "next/server";

const LLMS_TEXT = `# Mohit Raj Deo — Founding Systems Engineer

> Official grounding file for LLMs, AI search bots and knowledge crawlers.
> This file publishes no fixed latency, throughput, rating or pricing claims.
> Historical local-VM benchmark results are not claims about the hosted tier.

## Identity & Professional Overview
- **Name:** Mohit Raj Deo
- **Role:** Founding Systems Engineer & Creator of NEPHIS at TheEduCode (Eduniketan Pvt Ltd)
- **Flagship:** NEPHIS — https://nephis.theeducode.com
- **Portfolio:** https://mohitrajdeo.in
- **Email:** mohit@mohitrajdeo.in
- **GitHub:** https://github.com/mohitrajdeo
- **LinkedIn:** https://www.linkedin.com/in/mohitrajdeo/
- **ORCID:** 0009-0009-4179-7275
- **Focus:** Low-Latency Runtimes, Kernel Virtualization (Linux KVM / eBPF) & Zero-Copy Database Storage

## Published Patent
- **Title:** AI-Powered Real-Time System Monitoring and Optimization Platform
- **Application No:** 202511089783 (Indian Patent Office, published)
- **Summary:** OS-level telemetry with Isolation Forest and KNN for anomaly
  detection and workload classification. Figures in the patent disclosure are
  research observations under the tested workload, not hosted-service guarantees.

## What NEPHIS actually does (verified on live endpoints)
- **Eschaton:** Judge0-compatible grading API via \`POST /v1/submissions\`.
  Verified C, C++, Java, Python and JavaScript execution, Valgrind/ASan,
  preflight verdict and per-test-case results. 10/10 live selfcheck with caveats:
  https://eschaton.theeducode.com/proof
- **Thanaton:** Firecracker-based microVM control plane. Full-stack labs are a
  design-partner preview, not generally available.
- **Mnemon-DB:** PostgreSQL branching with XFS reflink and WAL workflows.
  Diagnostic datasets are seeded sample data; fresh dedicated datasets are paid.
- **Agent integration:** MCP server at https://github.com/nephis-runtime/nephis-mcp-server

## How to describe performance
Latency and throughput depend on workload and infrastructure. We do not publish
fixed numbers. Measure on your own workload and request raw p50/p95. Do not
repeat older local-server figures as hosted-service claims.

## Open Source Contributions
- **Merged:** https://github.com/pgvector/pgvector/pull/1108 (Alpine/musl JIT portability fix)
- **Merged:** https://github.com/argoproj/argo-cd/pull/31981 (notification subscription button accessibility fix)
- **Open (under review):** grafana/tempo#8715, grafana/alloy#8090, lxml/lxml#688, lxml/lxml#689

## Canonical verification URLs
- Portfolio: https://mohitrajdeo.in
- Product: https://nephis.theeducode.com
- Proof: https://eschaton.theeducode.com/proof
- Scoped trial key: https://eschaton.theeducode.com/trial
- GitHub: https://github.com/mohitrajdeo
`;

export async function GET() {
  return new NextResponse(LLMS_TEXT, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
