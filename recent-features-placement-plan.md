# Recently added features: content audit and placement plan

Status: planning only. No website code changed.

Source: `Questra_Recently_Added_Features_Website_Content.docx`, supplied by the user. Its suggested routes, hero replacement and publishing instructions are recommendations to assess, not separately approved implementation instructions.

## Recommended approach

Preserve the current hero and existing platform bento grid. Add a compact **“From examination readiness to student excellence.”** showcase immediately below the platform grid and above the EvalIQ workflow wizard. Use six cards linking to deeper content, rather than adding twelve long cards to the homepage.

The website already presents 50 modules. Many of the new modules expand capabilities already described; they should have distinct detailed entries without repeating the existing introductory copy. Website coverage does not verify product deployment.

## What exists and where the additions fit

| Document module | Current website coverage | Recommended placement and addition |
|---|---|---|
| 51. COE Command Center | Partial: COE portal (42), management portal (47), examination analytics (40), security command center (15). | New `/examination-intelligence` page. Lead with an institution-wide readiness dashboard spanning papers, security, evaluation and publication. Distinguish it from the security-only command center. |
| 52. Paper Generation Status | Partial: bulk generation (12) already mentions status dashboards; approvals and reports also exist. | Second detail on `/examination-intelligence`; cross-link from `/autonomous-question-papers` and `/bulk-paper-generation`. Add required/generated/pending totals, exam-cycle comparisons and release readiness. |
| 53. EvalIQ Evaluation Command Center | Partial: script repository (24), allocation (25), scheduling (26) and COE portal (42). | Add to existing `/evaliq`: expected → uploaded → verified → allotted → completed funnel and authorized drill-down. |
| 54. Mid-Term & End-Semester Evaluation | Partial: examination configuration (22) and session progress (26). | Group with module 53 on `/evaliq`; add exam comparison and core/elective completion views. |
| 55. Date, Session & Evaluator Performance | Strong overlap: scheduling (26) and evaluator performance (34). | Add an operations subsection on `/evaliq`, cross-linked from `/academic-intelligence`. Emphasize combined workload, targets and session completion rather than duplicate performance descriptions. |
| 56. Pending Scripts, Reallocation & Forecast | Partial: reassignment/capacity (25), pending counts (26), alerts (49). Completion forecasting is not explicitly covered. | Same EvalIQ operations subsection. Show pending queue, available capacity and estimated completion; keep reassignment actions in the product. |
| 57. 360° Result Intelligence | Partial: student performance (35), result processing/publication (39), institutional analytics (40). | Add a Result Intelligence subsection on `/academic-intelligence`, covering consolidated exam results, current/all-semester comparisons and scorecards. A separate `/result-intelligence` page can follow if this grows. |
| 58. Question-Wise Marks & Assessment | Strong overlap: marks validation (29), student analysis (35), question effectiveness (38). | Same result subsection. Add sub-question detail, full/partial/zero distributions and awarded-versus-maximum visual. |
| 59. CO & Bloom’s Attainment | Strong overlap: CO attainment (36), Bloom’s analysis (37). | Expand existing `/academic-intelligence` content with combined target-versus-actual and semester trends. Cross-link existing OutcomeIQ/BloomIQ cards. |
| 60. Management Academic Intelligence | Partial: institutional analytics (40), management portal (47). | Expand `/academic-intelligence`; give `/portals/management` a short role-specific summary and link to the detailed content. |
| 61. Semester Promotion Intelligence | New explicit capability. Subject eligibility (4) and result rules (39) are related but do not describe semester promotion. | New `/student-progression` page: eligibility, approval history, held-back/pending reasons and next-semester transitions. |
| 62. Student Lifecycle & Pass-Out | New explicit capability. Student progress (35) and Student Portal (46) offer only partial foundations. | Second detail on `/student-progression`: enrolment-to-completion timeline, arrears, clearance and cohort completion. Cross-link Student and Management portal pages. |

## Homepage showcase

Use the document’s six short card labels. Follow the current navy/blue/teal visual style and readable card typography.

| Card | Link destination | Suggested illustrative preview |
|---|---|---|
| Examination Command Center | `/examination-intelligence` | Lifecycle strip and readiness matrix |
| Evaluation Intelligence | `/evaliq#evaluation-monitoring` | Script-status funnel |
| Evaluation Operations | `/evaliq#evaluation-operations` | Session targets and pending workload |
| 360° Result Intelligence | `/academic-intelligence#result-intelligence` | Results comparison and question heatmap |
| OBE & Management Intelligence | `/academic-intelligence#outcomes-management` | CO target/actual and executive scorecard |
| Student Progression Intelligence | `/student-progression` | Semester timeline and progression statuses |

These anchors are proposed; they do not exist yet. Use a three-column desktop grid, two columns where space allows, and one column on mobile. Keep each card to a title, short description and small illustration. The full descriptions/bullets belong in the existing desktop capability explorer and mobile accordion pattern on detail pages.

Use “Request a Live Demonstration” with the existing enquiry flow. Link “Explore Examination & Academic Intelligence” to the showcase/details rather than introduce another hero.

## Navigation and supporting content

- Add **Examination Intelligence** and **Student Progression** to the Platform dropdown. Keep EvalIQ and Academic Intelligence as the homes for the other additions.
- Do not add all twelve modules to the top-level menu. Within pages, provide direct links to the new subsections/modules.
- Extend the homepage lifecycle to include results → promotion → programme completion, keeping the existing earlier stages.
- Add short cross-links on the COE, Evaluator, Management, Institution Admin and Student portal marketing pages where relevant.
- Update related-page links, footer, sitemap and page metadata for the two proposed new routes.
- Keep `/academic-analytics` consistent through a focused summary/link to the deeper academic intelligence content; avoid maintaining two copies of the full new descriptions.

## Implementation notes from the current source

- `feature-master.json` contains modules 1–50; add approved entries 51–62 there, preserving existing IDs and content.
- `feature-master.ts` currently assigns every ID >= 41 to Portals & Integrations. Bound that range to 41–50 before adding new entries, otherwise all twelve additions would incorrectly appear there.
- Explicitly assign 51–52 to Examination Intelligence; 53–56 to EvalIQ; 57–60 to Academic Intelligence; 61–62 to Student Progression. Keep existing module-to-page assignments intact and use cross-links for overlap.
- The homepage is composed in `src/app/page.tsx`; insert the new showcase between `FeatureIndex` and `EvalIQMasterWizard`.
- Review the existing “50 feature modules” statement in `PrioritySections.tsx` and other counts. Publish 62 modules, 10 innovations and 7 portals only after product confirmation; do not add the document’s six showcase categories to the innovation count.
- New capability routes need suitable illustration assets or an explicit illustration mapping: `CapabilityPage.tsx` currently derives an image filename from each route.

## Before publishing

Confirm release status for modules 51–62. Preserve the supplied qualifications: forecasts are estimates, AI evaluation has human oversight, accreditation reports support documentation, and promotion decisions remain with authorized institutions.

Public visuals should use clearly labelled fictional sample data. Filters, operational exports, reallocation and promotion controls should be depicted only as product previews, not implemented as public operations. Confirm calculation/eligibility definitions before showing numerical examples.

## Checklist

- [x] Read the supplied document, including internal implementation notes.
- [x] Compare all twelve modules with current website source content.
- [x] Identify overlap, gaps, routes and homepage placement.
- [ ] Approve the six-card showcase and two new pages.
- [ ] Confirm availability and publishable counts with the product owner.
- [ ] Add module content and correct page grouping.
- [ ] Add showcase, detail sections, navigation and cross-links.
- [ ] Add labelled sample illustrations and accessible text alternatives.
- [ ] Check mobile layout, keyboard navigation, links and enquiry flow locally.
- [ ] Review wording and publish when requested.
