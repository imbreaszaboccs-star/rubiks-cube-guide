# Solve the cube

A small web app that teaches a complete beginner to solve a Rubik's cube.

- Eight lessons, from "what does R mean" to a solved cube
- Two 3D cubes side by side: how it should look, and the slow turns that get you there
- "My pace" mode: the guide does one turn, then waits for you
- A narrator that explains what we do and why
- The special cases for each step, on the same page
- A timer with 10 seconds to look at the cube, best time and average
- Works offline and can be saved on a phone's home screen

The narrator's voice was made with [Kokoro](https://huggingface.co/hexgrad/Kokoro-82M), an open text-to-speech model (Apache 2.0).

Plain HTML, CSS and JavaScript with [three.js](https://threejs.org). There is no build step: open `index.html` through any web server.

    python3 -m http.server
