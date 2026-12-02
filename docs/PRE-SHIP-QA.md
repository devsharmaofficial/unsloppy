# Unsloppy pre-ship manual QA checklist

Run started 2026-12-02. Target: https://unsloppy.vercel.app/

This is an unfinished execution ledger, not a release approval. PASS requires direct observation in this pass. NOT TESTED means no conclusion. BLOCKED means a prerequisite is missing. Earlier claims are not automatically carried forward. No fixes during this pass.

## Current evidence

- PASS: Homepage rendered with product description and sample creator disclosure.
- PASS: Clicked footer Sign in; sign-in form opened.
- Customer session confirmed after user login. Created QA brief 72213949-cbf0-422b-b961-fb97ea4e1228 and server request 277eccb5-63d6-4484-8157-02696a00682a. No payment completed.
- Draft/Ready filters worked; ready status, Unicode description and $26 budget persisted after refresh.
- Checkout launch failed with a raw JSON parsing error.

## Execution checklist

### Public website

| ID | Test | Result | Evidence / issue |
|---|---|---|---|
| QA-001 | Homepage loads | PASS | Homepage observed in previous segment of this pass. |
| QA-002 | Logo returns home | NOT TESTED | |
| QA-003 | All navigation links | SUSPICIOUS | Major links are present, but clicking How it works timed out in the browser. |
| QA-004 | All homepage CTAs | SUSPICIOUS | CTAs are present; full destination verification was interrupted by repeated navigation timeouts. |
| QA-005 | Footer links | NOT TESTED | |
| QA-006 | Creator profile links | NOT TESTED | |
| QA-007 | Help search and accordions | BLOCKED | Help link clicked; browser showed ERR_TIMED_OUT. |
| QA-008 | 404 recovery | NOT TESTED | |
| QA-009 | Back and forward navigation | NOT TESTED | |
| QA-010 | Refresh and direct links | NOT TESTED | |
| QA-011 | Sample creator disclosure | PASS | Sample creator disclosure visible in builder. |
| QA-012 | Consistent product claims | FAIL | BUG-01: save claims no order, but creates live request. |
| QA-013 | Video playback and controls | PASS | Homepage exposed Pause background video and companion Pause controls; actual playback quality remains unverified. |
| QA-014 | Broken images/icons | NOT TESTED | |
| QA-015 | Console errors | NOT TESTED | |

### Authentication

| ID | Test | Result | Evidence / issue |
|---|---|---|---|
| QA-016 | Valid customer signup | NOT TESTED | |
| QA-017 | Valid creator signup | NOT TESTED | |
| QA-018 | Empty signup fields | NOT TESTED | |
| QA-019 | Invalid email | NOT TESTED | |
| QA-020 | Duplicate email | NOT TESTED | |
| QA-021 | Short/long password | NOT TESTED | |
| QA-022 | Duplicate signup submission | NOT TESTED | |
| QA-023 | Correct login | NOT TESTED | |
| QA-024 | Incorrect credentials | NOT TESTED | |
| QA-025 | Empty login fields | NOT TESTED | |
| QA-026 | Logout | NOT TESTED | |
| QA-027 | Session refresh persistence | PASS | Customer identity restored after refresh/navigation. |
| QA-028 | Protected route access logged out | NOT TESTED | |
| QA-029 | Return to destination after login | NOT TESTED | |
| QA-030 | Password recovery if offered | NOT TESTED | |
| QA-031 | Account switching privacy | NOT TESTED | |

### Account

| ID | Test | Result | Evidence / issue |
|---|---|---|---|
| QA-032 | View profile | NOT TESTED | |
| QA-033 | Edit name and save | NOT TESTED | |
| QA-034 | Other profile fields persist | NOT TESTED | |
| QA-035 | Persistence across login and devices | NOT TESTED | |
| QA-036 | Safe unusual text rendering | NOT TESTED | |
| QA-037 | Delete account if offered | NOT TESTED | |

### Request

| ID | Test | Result | Evidence / issue |
|---|---|---|---|
| QA-038 | Category selection | NOT TESTED | |
| QA-039 | Required field errors | PASS | Empty fields show minimum 3-character title and 20-character description errors. |
| QA-040 | Title/description boundaries | NOT TESTED | |
| QA-041 | Emojis and paragraphs | PASS | Emoji, punctuation and paragraphs preserved in saved local brief. |
| QA-042 | Back button preserves draft | NOT TESTED | |
| QA-043 | Refresh preserves draft | NOT TESTED | |
| QA-044 | Explicit submit and scope | FAIL | BUG-01: live request created despite private-device-only wording. |
| QA-045 | Exact price and currency | PASS | Budget increased 25 to 26; review, saved brief and live request all showed USD 26. Charged amount not tested. |
| QA-046 | Delivery time and revisions shown | FAIL | No delivery deadline or revision allowance visible through tested request creation/review. |
| QA-047 | One request on double submission | NOT TESTED | |
| QA-048 | Retry after failure | NOT TESTED | |
| QA-049 | Live request reachable from workspace | PASS | Workspace live-request link opened server order after asynchronous loading. |

### Files

| ID | Test | Result | Evidence / issue |
|---|---|---|---|
| QA-050 | JPG | NOT TESTED | |
| QA-051 | PNG | NOT TESTED | |
| QA-052 | WEBP | NOT TESTED | |
| QA-053 | PDF | NOT TESTED | |
| QA-054 | DOCX if supported | NOT TESTED | |
| QA-055 | MP4 if supported | NOT TESTED | |
| QA-056 | Multiple files | NOT TESTED | |
| QA-057 | Oversized file rejected | NOT TESTED | |
| QA-058 | Empty file rejected | NOT TESTED | |
| QA-059 | Unsupported extension rejected | NOT TESTED | |
| QA-060 | Corrupted file handled | NOT TESTED | |
| QA-061 | Spaces/emoji/long filenames | NOT TESTED | |
| QA-062 | Duplicate file handling | NOT TESTED | |
| QA-063 | Remove and replace | NOT TESTED | |
| QA-064 | Preview | NOT TESTED | |
| QA-065 | Download | NOT TESTED | |
| QA-066 | Refresh persistence | NOT TESTED | |
| QA-067 | Cross-device access | NOT TESTED | |
| QA-068 | Unauthorized file access denied | NOT TESTED | |

### Payments

| ID | Test | Result | Evidence / issue |
|---|---|---|---|
| QA-069 | Test-mode verified before checkout | BLOCKED | App claims Stripe test checkout, but Stripe page never opens; provider mode not independently verified. |
| QA-070 | Amount and currency match | BLOCKED | Checkout does not open (BUG-02). |
| QA-071 | Successful checkout | FAIL | BUG-02: Pay for this task returns raw JSON error instead of checkout. |
| QA-072 | Declined payment | BLOCKED | Checkout does not open (BUG-02). |
| QA-073 | Cancellation and retry | BLOCKED | Checkout does not open (BUG-02). |
| QA-074 | Close/back/refresh checkout | BLOCKED | Checkout does not open (BUG-02). |
| QA-075 | Duplicate-charge prevention | BLOCKED | Checkout does not open (BUG-02). |
| QA-076 | Payment recorded after interrupted redirect | BLOCKED | Checkout does not open (BUG-02). |
| QA-077 | Unpaid task cannot be accepted | NOT TESTED | |
| QA-078 | Cancellation eligibility | NOT TESTED | |
| QA-079 | Refund correctness | BLOCKED | Checkout does not open (BUG-02). |
| QA-080 | Creator payout arrangement | NOT TESTED | |

### Creator workflow

| ID | Test | Result | Evidence / issue |
|---|---|---|---|
| QA-081 | Creator desk reachable on mobile and desktop | NOT TESTED | |
| QA-082 | Profile setup persists | NOT TESTED | |
| QA-083 | Available tasks scoped correctly | NOT TESTED | |
| QA-084 | Task scope/price/deadline visible | NOT TESTED | |
| QA-085 | Accept task | NOT TESTED | |
| QA-086 | Competing acceptance prevented | NOT TESTED | |
| QA-087 | Assigned creator visible to customer | NOT TESTED | |
| QA-088 | References accessible | NOT TESTED | |
| QA-089 | Text delivery | NOT TESTED | |
| QA-090 | File delivery | NOT TESTED | |
| QA-091 | Second delivery preserves first | NOT TESTED | |
| QA-092 | Completed state protected | NOT TESTED | |

### Review and communication

| ID | Test | Result | Evidence / issue |
|---|---|---|---|
| QA-093 | Customer sees delivery | NOT TESTED | |
| QA-094 | Revision request reaches creator | NOT TESTED | |
| QA-095 | Revision state agrees for both accounts | NOT TESTED | |
| QA-096 | Approve and complete | NOT TESTED | |
| QA-097 | Rating saved | NOT TESTED | |
| QA-098 | Duplicate rating prevented | NOT TESTED | |
| QA-099 | Unrelated user cannot rate | NOT TESTED | |
| QA-100 | Messages in both directions | BLOCKED | Customer QA message appeared with Saved confirmation. Creator receipt/reply and refresh persistence remain unverified. |
| QA-101 | Failed message retains text | NOT TESTED | |
| QA-102 | Event notifications | NOT TESTED | |
| QA-103 | Notification links | NOT TESTED | |
| QA-104 | Email delivery if promised | NOT TESTED | |

### Privacy and security

| ID | Test | Result | Evidence / issue |
|---|---|---|---|
| QA-105 | Customer A denied customer B request | NOT TESTED | |
| QA-106 | Creator denied unrelated task | NOT TESTED | |
| QA-107 | Private notes hidden from creator | NOT TESTED | |
| QA-108 | No prior-user data after account switch | NOT TESTED | |
| QA-109 | Server authorization independently enforced | NOT TESTED | |
| QA-110 | Admin access protected | NOT TESTED | |
| QA-111 | Sensitive credentials not exposed | NOT TESTED | |
| QA-112 | Safe errors without stack traces | FAIL | BUG-02: raw Response.json parsing error shown to customer. |

### Responsive and resilience

| ID | Test | Result | Evidence / issue |
|---|---|---|---|
| QA-113 | 390px | NOT TESTED | |
| QA-114 | 768px | NOT TESTED | |
| QA-115 | 1024px | NOT TESTED | |
| QA-116 | 1280px | NOT TESTED | |
| QA-117 | 1440px | NOT TESTED | |
| QA-118 | Real iPhone browser | NOT TESTED | |
| QA-119 | Real Android browser | NOT TESTED | |
| QA-120 | Keyboard and focus navigation | NOT TESTED | |
| QA-121 | Form labels and error associations | NOT TESTED | |
| QA-122 | Mobile keyboard clearance | NOT TESTED | |
| QA-123 | No horizontal overflow | NOT TESTED | |
| QA-124 | Loading/disabled states | FAIL | BUG-04: Send message makes payment button say Opening checkout. |
| QA-125 | Empty states | NOT TESTED | |
| QA-126 | Slow connection | NOT TESTED | |
| QA-127 | Interrupted upload | NOT TESTED | |
| QA-128 | Interrupted submit | NOT TESTED | |
| QA-129 | Expired session recovery | NOT TESTED | |

### Launch operations

| ID | Test | Result | Evidence / issue |
|---|---|---|---|
| QA-130 | Support contact | NOT TESTED | |
| QA-131 | Stuck-request investigation | NOT TESTED | |
| QA-132 | Dispute handling | NOT TESTED | |
| QA-133 | Monitoring | NOT TESTED | |
| QA-134 | Webhook failure alerts | NOT TESTED | |
| QA-135 | Backup and recovery | NOT TESTED | |
| QA-136 | Terms/privacy/cancellation consistency | NOT TESTED | |
| QA-137 | Funnel analytics without private content | NOT TESTED | |

## Issue register

### BUG-01 — High: saving a private brief creates a live request
Reproduction: signed-in customer > Start a task > Words > valid details > choose later > $26 > Save my brief.
Expected: behavior matches the review text, “No order is sent”. Actual: local brief created plus a separate server request with status requested, reachable in workspace. Local brief still says it has not been sent and provides no link to that request.

### BUG-02 — Critical: checkout cannot open; raw error exposed
Reproduction: workspace > QA 20261202 — request lifecycle (server request) > Pay for this task.
Actual: Opening checkout… then returns to same page with `Failed to execute 'json' on 'Response': Unexpected end of JSON input`. No Stripe checkout appeared. Same error was already visible on initial request load. No charge attempted/completed.

### BUG-03 — Medium: delivery expectations missing in tested creation flow
No ETA/deadline or revision allowance shown in the tested Words / choose later creation, review, or live request page. Cannot verify agreed delivery terms.

### Additional observations
- Draft filter showed a useful empty state; Ready filter showed the saved brief.
- New local brief retained Ready status after refresh.
- Workspace briefly renders logged-out copy before restoring signed-in identity. This is an observed loading flash, not evidence of session loss.
- Earlier suspected missing checkout entry point narrowed: checkout is accessible through a separate workspace live-request row, not the local brief detail.
- Remaining NOT TESTED rows are pending; this is not a completed release audit.


### BUG-04 — Medium: message submission shows checkout loading text
Reproduction: open QA live request, enter QA message, click Send message.
Actual: payment button changes to disabled “Opening checkout…” while the message is saving. It returns to Pay for this task after Saved confirmation and message appears. No checkout was requested by this action.

### SUSPICIOUS-01 — Intermittent navigation timeouts
Request reload timed out; a fresh homepage tab loaded successfully; clicking Help then produced browser “This site can’t be reached”, ERR_TIMED_OUT. Website vs browser/network cause is unconfirmed. This interrupted further browser testing. Do not treat unavailable tests as passed.

### Latest communication evidence
Sent one clearly labelled QA-only message on server request 277eccb5-63d6-4484-8157-02696a00682a. Saved confirmation and message text appeared. Reload verification was interrupted by timeout, so durable persistence and creator receipt remain unverified. No fixes performed.

## Fix pass — 2026-12-02

- Added safe JSON handling on the customer request page so an HTML/empty API response becomes a human-readable request error instead of exposing a raw `Response.json()` exception.
- Added a JSON error boundary to the payment-status endpoint.
- Split payment and action busy states so sending a message no longer changes the payment button to “Opening checkout…”.
- Preserved customer completion and rating controls while applying the loading-state fix.
- TypeScript and `git diff --check` pass. Live checkout verification still requires a deployed build and Stripe test environment.
