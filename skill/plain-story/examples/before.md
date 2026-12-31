# The epistasis video's captions on 2026-12-30, before its viewer said "it assumes vast built knowledge". Every rule
# in check_story.py fails on them somewhere.
GPT-2 small should finish this sentence with Sal, not April.
Its answer: how much more it favours Sal. Here, 6.48.
A circuit keeps 162 of the model's 32,491 connections and switches off the rest.
Each dot is one of 1,000 sentences. The line is the full model's answer.
A search swaps connections to shrink the average distance to the line.
At the start, 91% of dots fall short of it.
We tried the search's swap 8 here. It lowers the answers: 887 dots move away.
The search kept it right after swap 7 cut head 10.7's line to the output. That head pushes answers down.
Now 56% of dots sit past the line.
And swap 8 pulls those back: 538 closer, 462 further. The average drops.
Same swap, opposite verdict. The paper's name for this is epistasis.
Over three runs, 81 of 197 kept swaps flip like this. The paper found 14%, in another model.
Hold each swap's effect fixed and move only the circuit: that alone reproduces 90% of the change.
So most of the flipping comes from the scoring, not the circuit.
The full check, with its data and code:
