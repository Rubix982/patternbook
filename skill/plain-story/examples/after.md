# The same video's story after the rewrite of 2026-12-31: why first, one idea a beat, every term explained before
# it is used, one sentence followed throughout, the main point said in words, the limits kept.
Researchers try to understand an AI model by finding the small part of it that does one job. {role: why}
Take this job: finish the sentence with the right name.
GPT-2, a small language model, picks Sal over April. The bar shows how strongly.
Now keep only 162 of its 32,491 connections, and switch the rest off.
This small part still picks Sal, but less strongly than the whole model.
The goal is a small part that matches the whole model on 1,000 sentences like this one.
Each dot is one sentence. The line is the whole model.
Dots left of the line pick the right name too weakly. Dots to the right pick it too strongly.
A search swaps one connection for another, and keeps the swap if the dots get closer to the line on average.
A recent paper found that swaps the search kept would often have hurt if made at the very start.
Biologists call this epistasis: one gene's effect depends on which other genes are there.
The paper reads it the same way: a connection's value depends on which others are kept.
I found it in GPT-2 too, and more often: of 197 kept swaps I could try at the start, 81 would clearly have hurt.
That is 41%. The paper found 14%, in another model.
Take swap 8. At the start, 91% of the dots are left of the line: too weak.
Swap 8 makes the answers weaker still, and 887 of the 1,000 dots move away from the line.
But the search made swap 8 later, just after swap 7 cut off a part of the model that holds the answer back.
That pushed most dots past the line: now 56% are too strong.
Swap 8 again makes the answers weaker. Now that brings 538 dots closer and 462 further, so the search keeps it.
Swap 8 weakened the answer both times: on 955 of the 1,000 sentences at the start, and on 952 where it was kept.
What changed is which side of the line they were on.
It's like throwing at a target. Throwing softer hurts when you land short and helps when you land long.
I tested every swap that flipped: take what it did to each sentence at the start, and apply that where the search kept it.
That alone gives 90% of the flip, or 61% measured the other way round.
The score counts how far each dot is from the line, not which side it's on. That is where most of this epistasis comes from. {role: turn}
The rest may be real dependence between connections. This is one model, one task and three runs. {role: limits}
The full check, with its data and code:
