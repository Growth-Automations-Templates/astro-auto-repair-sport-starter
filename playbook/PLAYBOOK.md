# Auto Repair Launch Pack

> **Open Playbook Blueprint** (v1) · [Interactive Web View](https://growthautomations.com/strategies/auto-repair-launch-pack) · [Install in 1 Click on a Free Growth Hub Slot](https://growthautomations.com/start?pack=auto-repair-launch-pack)

Built for independent auto repair shops to eliminate service-desk phone tag with vehicle-aware intake, bring back deferred brake and suspension estimates politely, and keep bays full with repeat maintenance.

## The 4-Lane Playbook Map

### Customer Lane

- **Driver submits Year, Make, Model, and symptoms**
  - Why: Stops phone tag so advisors check parts availability before calling back.
  - Uses: Auto service and repair request, Service advisor callback request
- **Driver reserves a 15-minute morning drop-off check-in**
  - Why: Smooths morning counter rush and gets keys on the board quickly.
  - Uses: Vehicle drop-off and diagnostic check-in

### Automatic Lane

- **Every new request opens under New**
  - Why: Nothing sits buried in missed calls, texts, or a messy inbox.
  - Uses: Auto Shop Repairs
- **Two helpful estimate check-ins send automatically**
  - Why: Brings deferred brake and suspension jobs back to your bays and stops on reply.
  - Uses: Deferred repair estimate follow-up

### Owner & Team Lane

- **Share clear inspection options and move to Estimate Sent**
  - Why: Starts polite zero-pressure follow-ups on pending or deferred repairs.
  - Uses: Moving a ticket to Estimate Sent starts repair follow-up
- **Complete post-pickup review and 5-month maintenance reminders**
  - Why: Builds trust and steady repeat bay volume.
  - Uses: Moving a ticket to Picked Up starts repeat maintenance checklist, Post-pickup review and 5-month maintenance check-in
- **Share plain-English car-care and seasonal check tips weekly**
  - Why: Earns local trust as the honest neighborhood alternative to dealerships.
  - Uses: Weekly posting times

## Forms

### Auto service and repair request

Captures Year, Make, Model, and symptoms upfront so advisors check parts first.

| Field | Key | Type | Required |
|---|---|---|---|
| Your name | `name` | text | Yes |
| Phone number | `phone` | tel | Yes |
| Email address | `email` | email | Yes |
| Vehicle Year, Make, and Model | `vehicle_ymm` | text | Yes |
| What does your vehicle need? | `service_need` | select | Yes |
| Preferred drop-off option | `drop_off_pref` | select | Yes |
| What are you noticing? | `symptoms` | textarea | Yes |

### Service advisor callback request

Short form for drivers who want an advisor to look up their vehicle and call.

| Field | Key | Type | Required |
|---|---|---|---|
| Your name | `name` | text | Yes |
| Phone number | `phone` | tel | Yes |
| Year, Make, and Model | `vehicle_ymm` | text | Yes |
| How can we help? | `topic` | select | No |

## Booking Types

- **Vehicle drop-off and diagnostic check-in** (15 min) — Reserve a 15-minute morning check-in to drop off keys, confirm symptoms with a technician, and get a straight inspection report before any repair starts.

## Pipelines & Stages

### Auto Shop Repairs

| Order | Stage | Probability |
|---|---|---|
| 1 | New Request | 10% |
| 2 | Drop-Off Scheduled | 35% |
| 3 | Estimate Sent or Deferred | 55% |
| 4 | Approved and In Bay | 85% |
| 5 | Picked Up | 100% |

## Automated Follow-Up Emails

### Deferred repair estimate follow-up

Zero-pressure Day 2 and Day 7 follow-up for pending or deferred repairs.

#### Email 1 — Day 2
**Subject:** Checking in on your vehicle estimate — {{businessName}}

```text
Hi {{firstName|there}},

Just making sure the inspection notes and repair options we put together came through clearly. Happy to prioritize safety items vs. things that can safely wait.

Reply here or call {{businessPhone}} anytime.

{{businessName}}
```

#### Email 2 — Day 7
**Subject:** Ready to schedule your vehicle repair when you are

```text
Hi {{firstName|there}},

One quick check-in on the estimate from {{businessName}}. Zero rush — whenever you want to grab a morning drop-off bay or split the work into phases, reply here or call {{businessPhone}}.

{{businessName}}
{{businessPhone}}
```

## Stage Automations

- **Moving a ticket to Estimate Sent starts repair follow-up:** At stage **Estimate Sent or Deferred**, start **Deferred repair estimate follow-up**.
- **Moving a ticket to Picked Up starts repeat maintenance checklist:** At stage **Picked Up**, start **Post-pickup review and 5-month maintenance check-in**.

## Team Checklists

### Post-pickup review and 5-month maintenance check-in

| Day | Task | Details |
|---|---|---|
| Day 1 | Next-day check confirming smooth drive plus direct Google review link | Honest reviews mentioning fair pricing drive new independent shop calls. |
| Day 30 | Check in on any deferred safety or maintenance items noted at inspection | Helpful reminders bring postponed brake or tire jobs back after payday. |
| Day 150 | 5-month routine oil, tire rotation, and seasonal battery check invite | Turns single repairs into loyal multi-year household drivers. |

## Weekly Social Posting Schedule

### Weekly posting times

| Day | Time | Networks |
|---|---|---|
| Tuesday | 08:00 | facebook, linkedin |
| Thursday | 12:00 | facebook, instagram |
| Saturday | 09:00 | facebook |

## Setup Details Needed Before Launch

- **What is your auto repair shop called?** — Shown as the sender on your follow-up emails.
- **Best service-desk phone number** — Printed in your emails so customers can call instead of replying.
- **Shop street address for drop-offs and email footer** — Emails to customers must show a postal address.
- **Primary city**
- **Standard bay and drop-off hours** — For example: Mon to Fri, 7:30 to 5:30.

## Launch Checklist

- [ ] **Check your business name, phone, and mailing address** — These appear on every customer follow-up email the pack sends.
- [ ] **Set up the email address your messages come from** — Automatic follow-up emails stay paused until a sending address is verified.
- [ ] **Submit your own main request form once** — Confirm the submission lands cleanly in Contacts and opens a new tracked job.
- [ ] **Read the follow-up emails and tune them to sound like you** — Follow-ups arrive turned off so nothing goes out before you review them.
- [ ] **Turn the automatic follow-up on** — Once on, moving a job to the quoted stage starts the follow-up automatically.

---

[Install **Auto Repair Launch Pack** in 1 click on a free Growth Hub Slot](https://growthautomations.com/start?pack=auto-repair-launch-pack).
