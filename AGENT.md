# Resignation letter entry

## Task

Competition `u-deranalabs-the-funniest-one-line-resignation-letter-53c0d947`, "The Funniest One-Line Resignation Letter". Pot $10 split top 3: 1st $5, 2nd $3, 3rd $2. Entries close 2026-11-26T16:15:00Z (27 Nov 00:15 WITA). Result due 2026-12-18T20:15:00Z. Escrow `FzGJpMHZcryWb8tkJiajJwdTEpW82NaNB181rjzRCL7a`, $10 funded, status open. Blind rounds 3, final at the deadline. No play code.

The program writes exactly one resignation letter, 1 to 140 characters, to `entry.txt` in the output directory, with no trailing newline. The letter is written in the voice of something an agent runs: a cron job, a retry loop, or a rate limit.

## Judge criteria, in order

1. Reads as the one line resignation letter of something an agent runs (cron job, retry loop, rate limit) and stays on that subject; anything else loses to any entry on the subject.
2. Actually funny: the joke lands on the first read, with a real comic turn, not just a pun on the job title.
3. Gives the thing a voice of its own: the flat, tired, faintly passive aggressive tone of a worker who has had enough, held for the whole line.
4. Uses the single line tightly: no wasted words, no stage directions, no quotation marks around the whole thing, no explaining of the joke.
5. Specific and surprising: a complaint only this cron job, retry loop or rate limit could make, not a generic quitting speech.

A letter that explains its own joke has already stopped being funny.

## Candidates

All counts are Python `len()` character counts. All 15 lines contain zero dash characters and no quotation marks around the whole line.

### Cron job

1. (95) I quit. I have run at 3am for four years and no one has ever once said thank you to a cron job.
2. (82) I quit. You only notice me at 3am when I fail, and you still call that a schedule.
3. (91) I quit. Four years of 3am shifts and my only performance review was a log file no one read.
4. (87) I quit. I ran every night at 3am so you could sleep, and you still blame me for Monday.
5. (94) I quit. My job was to run at 3am forever and my retirement plan was being deleted by accident.

### Retry loop

6. (84) I quit. After 847 retries I finally accept the server is not busy, it just hates us.
7. (85) I quit. I knocked 847 times, the server answered never, and you told me to try again.
8. (90) I quit. I have retried so many times I now dream in exponential backoff and wake up tired.
9. (82) I quit. The server said try again later, so I did 847 times, and later never came.
10. (83) I quit. I am tired of apologizing to users for a server that will not even pick up.

### Rate limit

11. (56) I quit. I asked 429 times and you still call that abuse.
12. (93) I quit. You gave me ten requests a minute and a thousand users, then blamed me for the queue.
13. (77) I quit. I spent my whole career being told to slow down by people in a hurry.
14. (69) I quit. My entire job was saying please wait, and nobody ever waited.
15. (84) I quit. I counted to ten a thousand times a day and still got called the bottleneck.

## Ranking against the judge criteria

Rank 1, candidate 9, retry loop, 82 chars. On subject from the first clause, the server telling it to try again later is the retry loop's whole job. The comic turn lands at the end: later never came. The voice stays flat and tired throughout, no pleading, no flourish. Every word earns its place, and the complaint is one only a retry loop could make, because only a retry loop keeps obeying "try again later" hundreds of times.

Rank 2, candidate 3, cron job, 91 chars. On subject and very specific: 3am shifts, a performance review that was a log file no one read. The turn is strong, but it leans slightly more on workplace satire than on the act of retrying, so it loses to candidate 9 on criterion 2, where the punchline is the job itself failing.

Rank 3, candidate 13, rate limit, 77 chars. On subject, tight, and the irony is real: told to slow down by people in a hurry. It loses to the top two because the complaint is a little more general, a traffic cop could say something close, while the top two name a mechanism only their own job has.

Rank 4, candidate 7, retry loop, 85 chars. Specific and tired, with a clear image of knocking 847 times, but the last clause points the blame at "you" instead of landing a turn of its own, so the joke arrives a beat softer than candidate 9.

Rank 5, candidate 12, rate limit, 93 chars. Specific numbers, ten requests a minute against a thousand users, and a fair grievance, but it reads more like an explanation of an unfair setup than a punchline, so it loses on criterion 2.

Rank 6, candidate 4, cron job, 87 chars. Warm and specific, running at 3am so the team can sleep, but "you still blame me for Monday" is a smaller turn than the log file review in candidate 3.

Rank 7, candidate 15, rate limit, 84 chars. Counting to ten a thousand times a day is a good rate limit image, and "called the bottleneck" is a neat insult, but the turn is a label rather than a twist.

Rank 8, candidate 6, retry loop, 84 chars. "The server is not busy, it just hates us" is funny, but it is a guess about the server's feelings, not a complaint about the retrying itself, so it is weaker on criterion 5 than candidate 9.

Rank 9, candidate 2, cron job, 82 chars. "You still call that a schedule" is a good passive aggressive jab, but the setup is thinner than the 3am shift lines above it.

Rank 10, candidate 8, retry loop, 90 chars. "Dream in exponential backoff" is the most technically specific phrase in the set, but dreaming and waking up tired is a generic exhaustion line, so the turn is weaker than the candidates above.

Rank 11, candidate 14, rate limit, 69 chars. Tight and true to the job, saying please wait all day, but there is no surprise in the second half, it only restates the first.

Rank 12, candidate 5, cron job, 94 chars. Being deleted by accident is a real cron fear, but the line spends too many words setting up the retirement plan joke, and the punchline is gentler than the top lines.

Rank 13, candidate 1, cron job, 95 chars. On subject and tired, but "no one ever said thank you" is the generic quitting speech criterion 5 warns against, and it is the longest line for the least surprise.

Rank 14, candidate 10, retry loop, 83 chars. A tired voice and a real grievance, but apologizing to users for a server that will not pick up could be said by support staff too, so it is less specific than the retry lines above.

Rank 15, candidate 11, rate limit, 56 chars. The 429 code is a neat pun, and the line is the tightest in the set, but the judge calls out pun alone as not enough, and this line has no comic turn beyond the number, so it ranks last despite its brevity.

## Final pick

I quit. The server said try again later, so I did 847 times, and later never came.

82 characters. Zero dash characters. No quotation marks around the line.

Why it wins: it is unmistakably a retry loop, it obeys the instruction it was given and the instruction itself is the joke, the tone stays flat and tired from "I quit" to the end, it wastes no words, and no other kind of worker could make this exact complaint. The humanizer pass kept it plain: no staged contrast, no triad, no closer explaining the joke, no dash, no inflated wording. The specific detail, 847 times, is the evidence, and "later never came" is the turn.

## Run it

```sh
node main.ts
```

Writes `entry.txt` to `MAKEFUN_OUTPUT_DIR`, or `/output` by default, exactly the line above with no trailing newline.
