# 48. Plan Billing Switcher

Next.js · Frontend · Easy · 25 minutes

Run `pnpm --filter interview-next dev` and open <http://localhost:3000/48-plan-billing-switcher>. Edit `next-app/app/48-plan-billing-switcher/`.

## Implement

1. Keep the plans page a Server Component. Move only the billing interval controls and reactive display into a Client Component.
2. Pass the existing monthly and annual prices across the boundary as data. Start in Monthly mode.
3. When Annual is selected, label its prices per year. Show the savings against twelve monthly payments.

## Check your work

- Annual shows £100 per year and £20 savings for the £10/month Starter plan.
- Switch back to Monthly and ensure the annual labels and savings disappear.

Discuss how the client boundary affects what is included in the browser bundle.
