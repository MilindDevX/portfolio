// ABOUTME: Canonical full-stack case evidence with concise, evidence-bounded AI workflow context.
import Image from "next/image";
import type { projects } from "@/data/portfolio";
import { RevealOnView } from "./RevealOnView";

type Project = (typeof projects)[number];

export function CaseEvidence({ project }: { project: Project }) {
  if (project.slug === "routelens") return <RevealOnView><section className="case-evidence case-artifact shell" data-composition="artifact" aria-labelledby="artifact-title">
    <div className="evidence-heading"><p className="section-label">04 / Authentic artifact</p><h2 id="artifact-title">The comparison starts with structure.</h2></div>
    <figure><Image src="/images/projects/routelens-directory-home.webp" width={1440} height={900} sizes="(max-width: 767px) 92vw, 82vw" alt="RouteLens API Directory home workspace"/><figcaption>RouteLens public API Directory home. Built solo for a Digital Heroes internship qualifying round; not client work or an endorsement.</figcaption></figure>
    <details className="artifact-transcript"><summary>Artifact transcript</summary><p>The screen presents the API Directory home with OpenAPI paste, quick-add, and URL-loading paths plus an empty route state. No account or private data is visible.</p></details>
  </section></RevealOnView>;

  if (project.slug === "feedbackos") return <RevealOnView><section className="case-evidence case-pipeline shell" data-composition="pipeline" aria-labelledby="pipeline-title">
    <div className="evidence-heading"><p className="section-label">04 / System evidence</p><h2 id="pipeline-title">Uncertainty stays in the workflow.</h2></div>
    <figure className="evidence-capture"><Image src="/images/projects/feedbackos-review-queue.webp" width={1440} height={900} sizes="(max-width: 767px) 92vw, 50vw" alt="FeedbackOS feedback list with AI labels and Needs Review flags"/><figcaption>Local build signed in as the seeded demo user: 48 seed items. Needs Review marks low-confidence classifications; not usage or traction.</figcaption></figure>
    <ol className="pipeline-diagram" aria-label="FeedbackOS processing pipeline"><li><span>01</span><strong>Bounded intake</strong><p>CSV files are validated in private storage before any row is written.</p></li><li><span>02</span><strong>Queued work</strong><p>Vercel Queues carry item IDs; leases stop stale writes.</p></li><li><span>03</span><strong>Validation boundary</strong><p>Zod checks model output before persistence.</p></li><li><span>04</span><strong>Human review</strong><p>Low-confidence items remain inspectable.</p></li></ol>
    <aside><strong>AI boundary</strong><p>Reviewed source uses Zod validation and includes a low-confidence review path for malformed output. Failed or rate-limited calls retry up to three times, honouring Retry-After, then mark the item as an error instead of returning a placeholder result.</p><p>The capture comes from a local build signed in as the repository’s seeded demo user, so it shows seed data, not usage. The diagram documents reviewed source behavior.</p></aside>
  </section></RevealOnView>;

  if (project.slug === "skipq") return <RevealOnView><section className="case-evidence case-pipeline shell" data-composition="test-run" aria-labelledby="run-title">
    <div className="evidence-heading"><p className="section-label">04 / Test evidence</p><h2 id="run-title">Every guarantee has a test.</h2></div>
    <figure className="evidence-capture"><Image src="/images/projects/skipq-v0-1-0-test-run.webp" width={1440} height={900} sizes="(max-width: 767px) 92vw, 50vw" alt="Terminal output of go test -race: 60 skipq tests passing against Postgres"/><figcaption>Real run of v0.1.0 on 24 Dec 2026: go test -race against a local Postgres 18. 60 of 60 passed.</figcaption></figure>
    <ol className="pipeline-diagram" aria-label="skipq job lifecycle"><li><span>01</span><strong>Enqueue</strong><p>Idempotency keys return the existing job instead of a duplicate.</p></li><li><span>02</span><strong>Claim</strong><p>SKIP LOCKED hands each worker a different row, with a lease.</p></li><li><span>03</span><strong>Heartbeat</strong><p>Running jobs extend their lease; a crashed worker’s lease expires.</p></li><li><span>04</span><strong>Ack or retry</strong><p>Fenced acks land only for the current lease holder; failures back off, then dead-letter.</p></li></ol>
    <aside><strong>What the tests pin down</strong><p>Killing workers or cutting their connections mid-job loses no work; no job runs twice with many workers; a stale worker cannot record a result after reclaim; a heartbeat keeps a long job from being rescued; graceful shutdown finishes or releases in-flight jobs; the HTTP API replays idempotent requests and protects routes with a token.</p></aside>
  </section></RevealOnView>;

  return <RevealOnView><section className="case-evidence case-roles shell" data-composition="roles" aria-labelledby="roles-title">
    <div className="evidence-heading"><p className="section-label">04 / Role composition</p><h2 id="roles-title">Shared records. Different responsibilities.</h2></div>
    <figure className="evidence-capture"><Image src="/images/projects/medmarket-admin-dashboard.webp" width={1440} height={900} sizes="(max-width: 767px) 92vw, 50vw" alt="MedMarket public demo admin dashboard"/><figcaption>Public demo admin dashboard with seeded data; not usage or traction.</figcaption></figure>
    <div className="roles-diagram" aria-label="MedMarket role and rule map"><article><span>01</span><h3>Customer</h3><p>Discover medicines and place orders.</p></article><article><span>02</span><h3>Pharmacy owner</h3><p>Manage inventory and expiry notices.</p></article><article><span>03</span><h3>Administrator</h3><p>Review applications and complaints.</p></article><div><strong>Controller-enforced rules</strong><p>OTC inventory · recorded price ≤ MRP · role-aware access</p></div></div>
    <p className="evidence-boundary">Extraction is assistance: unreadable documents fall back for human verification. Catalogue eligibility and price invariants remain controller-enforced outside the AI boundary. This is a code-native responsibility map based on reviewed routes and controllers—not a simulated product interface.</p>
  </section></RevealOnView>;
}
