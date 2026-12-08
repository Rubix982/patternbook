Make a short explainer video for LinkedIn about the finding below. It will play in the LinkedIn feed with the sound off.

Finding: By Bending Spoons' own charts, its AI coding cost per contributor fell 90% from a mid-year peak, and is 2.5 times what it was in January.

Data: /Users/saifulislam/code/style/runs/c044/data/bending_spoons.json (everything you need is in this file, and its numbers have been checked)

Deliver:
- /Users/saifulislam/code/style/runs/c045/guided/video.mp4: 1080×1350 (4:5), H.264, 30 fps, 30 to 45 seconds long, no audio track
- the source files you made it from, in /Users/saifulislam/code/style/runs/c045/guided/

Make it with the video kit in this library, and the look below. Read these files, and nothing else in the repository:
- /Users/saifulislam/code/style/video/README.md: how to make the video in one command, the page's contract, and what
  the report checks
- /Users/saifulislam/code/style/video/looks/working-papers.md: the look, and how it moves
- /Users/saifulislam/code/style/video/lib/timeline.js and /Users/saifulislam/code/style/video/template/index.html
The fonts are in /Users/saifulislam/code/style/video/fonts/.

Film and check it with `node /Users/saifulislam/code/style/video/make.mjs <your page> --secs 30-45`, and fix what its
report flags (type size, reading time, the first frame, the bottom strip) until it is clean. Define every term where it
first appears.

Tools already on this machine: ffmpeg 8.1; Node 22, with Playwright and its Chromium installed in
/Users/saifulislam/code/agentic-mapbox/node_modules (load it with createRequire("/Users/saifulislam/code/agentic-mapbox/")
then require("playwright")); Python 3 with matplotlib and Pillow.

Don't install anything and don't use the network. Work only inside /Users/saifulislam/code/style/runs/c045/guided, and read only the data file and the files named above;
don't open other folders on this machine and don't use skills.

When you're done, reply with the tool you used, roughly how long it took, and the path of the video.
