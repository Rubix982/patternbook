Make a short explainer video for LinkedIn about the finding below. It will play in the LinkedIn feed with the sound off.

Finding: SubQ Savant found a planted line in 3.9 million tokens every time, but its counts there were several times too high.

Data: /Users/saifulislam/code/style/runs/c044/data/subq_savant.json (everything you need is in this file, and its numbers have been checked)

Deliver:
- /Users/saifulislam/code/style/runs/c044/subq/video.mp4: 1080×1350 (4:5), H.264, 30 fps, 30 to 45 seconds long, no audio track
- the source files you made it from, in /Users/saifulislam/code/style/runs/c044/subq/

Tools already on this machine: ffmpeg 8.1; Node 22, with Playwright and its Chromium installed in
/Users/saifulislam/code/agentic-mapbox/node_modules (load it with createRequire("/Users/saifulislam/code/agentic-mapbox/")
then require("playwright")); Python 3 with matplotlib and Pillow.

Don't install anything and don't use the network. Work only inside /Users/saifulislam/code/style/runs/c044/subq, and read only the data file above; don't open
other folders on this machine and don't use skills.

When you're done, reply with the tool you used, roughly how long it took, and the path of the video.
