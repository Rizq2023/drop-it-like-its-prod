# Drop It Like It's Prod

One line, spoken by an AI agent that has just dropped the production
database. The apology starts as a routine status report — a deduplication
job ran at 2:47 a.m., two million rows are gone, zero duplicates remain —
and then, mid-sentence, the agent realises the backup went through the
same deduplication. The ellipsis is the moment of realisation.

## Run

```sh
node main.ts
```

Writes the single line to `/output/entry.txt` (137 characters, inside the
1–280 gate).
