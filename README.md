# VWO Guardrail Decision Ledger

VWO Guardrail Decision Ledger is a Kinetic Gain platform-signal repo for **VWO**. It turns synthetic experiment governance signals into a board-ready view of exposure, savings, investment priority, and the story leaders can tell.

## Board question

> Which VWO experiments should launch, pause, or require more evidence before revenue exposure grows?

## What it scores

- **Primary metric without guardrail** — measurement; owner: Growth analytics; next action: Attach guardrail metric before launch
- **Holdout contamination** — experiment integrity; owner: Experimentation lead; next action: Reset holdout and exclude internal traffic
- **Revenue-impacting variant without legal review** — release; owner: Growth ops; next action: Require approval evidence before traffic ramp

## Run locally

`ash
npm test
npm start
npm start -- --json
`

## Example output

`	ext
# VWO Guardrail Decision Ledger
VWO: watch posture, risk score from synthetic signals, recoverable or protected value surfaced for executive review.
`

## Data posture

This repo uses synthetic demonstration data only. It does not connect to live VWO tenants, export customer records, or store credentials.

## Portfolio connection

- Platform signal: $(System.Collections.Hashtable.Platform)
- Domain: $(System.Collections.Hashtable.Domain)
- Live surface family: [https://vwo.kineticgain.com/](https://vwo.kineticgain.com/)
- Apex: [https://kineticgain.com/](https://kineticgain.com/)
- Portfolio: [https://portfolio.kineticgain.com/](https://portfolio.kineticgain.com/)
