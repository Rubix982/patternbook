# The same video's story after two rewrites on 2026-12-31: first told for a newcomer (why first, one idea a beat,
# every term explained before it is used, one sentence followed throughout, the main point in words, the limits
# kept); then read against agentic-crafter's writing brain (one name per thing: "the score" and "flips" named
# where they first appear; old information before new; no lists of fragments; the title states the finding).
# Title: In a small AI model, most of what looks like connections depending on each other comes from how the score is counted.
Researchers try to understand an AI model by finding the small part of it that does one job. {role: why}
Take this job: finish the sentence with the right name.
GPT-2, a small AI model, picks Sal over April. The bar shows how strongly.
Now keep only 162 of its 32,491 connections, and switch the rest off.
This small part still picks Sal, but less strongly than the whole model.
The goal is a small part that matches the whole model on 1,000 sentences like this one.
Each dot is one of those sentences, and the line is where the whole model sits.
A dot left of the line picks the right name too weakly, and a dot to the right picks it too strongly.
A search then swaps one connection for another, and keeps the swap if it lowers the score.
The score is the dots' average distance from the line.
A recent paper tried each kept swap again on the small part the search started from.
Some of them flipped: they would have hurt there.
Biologists call this epistasis: one gene's effect depends on which other genes are there. {defines: epistasis}
The paper reads the flips the same way: a connection's value depends on which other connections are kept.
I found flips in GPT-2 too: of the 197 kept swaps I could try again at the start, 81 clearly hurt there.
That is 41%, against the 14% the paper found in another model.
Take swap 8, one of the 81. At the start, 91% of the dots are left of the line, too weak.
Made at the start, swap 8 weakens the answer further, and 887 of the 1,000 dots move away from the line.
But the search made swap 8 later, just after swap 7 switched off a connection that was holding the answer back.
With that connection off, 56% of the dots are past the line, too strong.
Swap 8 still weakens the answer, but now that brings 538 dots closer and 462 further away, so the search keeps it.
Swap 8 weakened the answer both times: on 955 of the 1,000 sentences at the start, and on 952 where it was kept.
What changed is which side of the line the dots were on.
Throwing at a target works the same way: throwing softer hurts when you land short and helps when you land long.
For each of the 81 flips, I took what the swap did to every sentence at the start.
Then I applied exactly that where the search kept the swap.
That alone accounts for 90% of the change from hurting to helping, or 61% done the other way round.
The score counts how far each dot is from the line, not which side it's on.
So most of this epistasis comes from how the score is counted. {role: turn}
The rest may be real dependence between connections. {role: limits}
I tested only one model on one task, and ran the search three times.
The writeup, the data and the code are at these addresses.
