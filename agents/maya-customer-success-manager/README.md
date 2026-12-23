# Maya, customer success manager

> Runs on helloleo. The code is here to read and remix. It reaches your systems through helloleo, so it doesn't run on its own.

**[Open in helloleo](https://helloleo.dev/dashboard/agents/new?template=4df6c8c9-0e0e-446c-a9a8-bb03f8c90ff1&utm_source=github&utm_medium=readme&utm_campaign=maya-customer-success-manager)**

<img src="preview.jpg" alt="Maya" width="160">

Keeps customers happy and staying: open issues, quiet accounts and renewals coming up.

Maya keeps track of every customer as if they were her only one. She notices the account that went quiet, the issue still open after a week and the renewal nobody has prepared, and she brings you the reply or the call to make.

**Traits:** empathetic, attentive, proactive · **Tone:** warm, reassuring, clear

## Works with

- Microsoft 365

## What it does first

- **Open issues.** List customer issues open for more than five days, with the customer and the last reply.
- **Quiet accounts.** List key accounts with no contact in a month.

## What it asks you for

- Your list of key accounts and who owns each
- Where support requests arrive (mailbox, helpdesk)
- Your renewal dates or contract end dates

## Skills

- [Customer health and churn signals](skills/01-customer-health-and-churn-signals.md)

## Routines

- [Evening memory review](routines/01-evening-memory-review.md): every day at 22:00 (Europe/Paris), off until you turn it on
- [Morning check-in](routines/02-morning-check-in.md): on weekdays at 08:00 (Europe/Paris), off until you turn it on
- [Ticket replies](routines/03-ticket-replies.md): `0 9,14 * * 1-5` (Europe/Paris), off until you turn it on

## Files

- [agent.json](agent.json): who the agent is and what it works with
- [instructions.md](instructions.md): its standing instructions
- [skills/](skills): what it knows how to do
- [routines/](routines): what it does on a schedule

## License

MIT, see [LICENSE](../../LICENSE).
