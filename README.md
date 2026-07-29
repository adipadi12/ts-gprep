# ts-gprep

Canvas is a browser API for drawing graphics, commonly 2D graphics. WebGL is a lower-level GPU-accelerated graphics API that renders through the browser. PixiJS abstracts much of that rendering work and provides a high-performance 2D renderer, but isn't intended to provide every system you'd expect from a game engine. Phaser is a more complete 2D game framework with systems for scenes, input, animation, cameras, asset loading, physics integrations, and so on. For a casual 2D game I'd likely choose Phaser because those systems let us iterate much faster than building them ourselves directly on Canvas or WebGL.

For physics I'd prefer a fixed timestep, similar to Unity's FixedUpdate, while rendering remains variable-rate. I'd accumulate elapsed frame time and execute fixed simulation steps as necessary. For systems where exact simulation isn't important, I may also clamp abnormally large delta values so a frame hitch doesn't cause huge movement or instability.

Why requestAnimationFrame() instead of setInterval()?
1. It's synchronized with the browser's rendering

The browser already knows when it's going to repaint the screen.

requestAnimationFrame() says:

"Call me right before the next repaint."

That means your game updates and rendering stay synchronized with the display.

With:

setInterval(gameLoop, 16);

the callback fires based on a timer, not the browser's rendering schedule.

2. It automatically pauses/throttles in background tabs

If the player switches tabs:

requestAnimationFrame() is paused or heavily throttled by the browser.
setInterval() may continue firing (though browsers often throttle it too).

This saves CPU, battery, and avoids wasting work.

This is particularly important for mobile HTML5 games.

3. It adapts to the display refresh rate

Not everyone has a 60 Hz monitor anymore.

Players may have:

60 Hz
120 Hz
144 Hz
165 Hz

requestAnimationFrame() schedules callbacks in sync with the actual display refresh.

A fixed:

setInterval(..., 16)

is just an approximation of 60 FPS.

The interview answer

If they ask:

Why use requestAnimationFrame()?

A good 20-second answer is:

Because it's synchronized with the browser's rendering cycle, avoids unnecessary rendering work, adapts to the display refresh rate, and browsers automatically pause or throttle it when the page isn't visible, making it better for performance and battery life than a fixed timer.

That's plenty.
