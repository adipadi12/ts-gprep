# ts-gprep

Canvas is a browser API for drawing graphics, commonly 2D graphics. WebGL is a lower-level GPU-accelerated graphics API that renders through the browser. PixiJS abstracts much of that rendering work and provides a high-performance 2D renderer, but isn't intended to provide every system you'd expect from a game engine. Phaser is a more complete 2D game framework with systems for scenes, input, animation, cameras, asset loading, physics integrations, and so on. For a casual 2D game I'd likely choose Phaser because those systems let us iterate much faster than building them ourselves directly on Canvas or WebGL.

For physics I'd prefer a fixed timestep, similar to Unity's FixedUpdate, while rendering remains variable-rate. I'd accumulate elapsed frame time and execute fixed simulation steps as necessary. For systems where exact simulation isn't important, I may also clamp abnormally large delta values so a frame hitch doesn't cause huge movement or instability.

