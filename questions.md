Interview Question 1

What causes garbage collection, and why can it cause frame drops in games?

If they ask a follow-up

Imagine this update loop:

function update() {
    const bullet = {
        x: player.x,
        y: player.y
    };

    bullets.push(bullet);
}

This runs 60 times per second.

What's wrong with this code from a performance perspective?

In JavaScript, you don't manually dispose of most ordinary objects. The garbage collector automatically reclaims memory for objects that are no longer reachable (nothing references them anymore).

The issue isn't that objects weren't disposed. The issue is that you're creating lots of temporary objects, so the GC has to wake up frequently to clean them up.

A stronger answer would be:

"JavaScript uses automatic garbage collection. If the game creates lots of short-lived objects every frame, the garbage collector has to reclaim that memory periodically. Those GC cycles can pause execution briefly, which may appear as frame drops or stuttering, especially in real-time games."

"Instead of creating and destroying bullets continuously, I'd pre-allocate a pool of bullet objects and reuse them. When a bullet is no longer active, I'd return it to the pool instead of destroying it. This reduces allocations and therefore reduces garbage collection."

-----------------------------------------------------------------

Interview Question 2 – Draw Calls

Imagine this scenario:

You have 1,000 enemies on screen.

Each enemy uses:

a separate PNG
a separate material
a separate draw call

The game performs poorly.

Question:

What is a draw call?
Why are lots of draw calls bad?
What's one practical way to reduce them in a 2D game?


A draw call is a command from the CPU to the GPU saying "draw this object."

The GPU is actually very good at drawing thousands of triangles.

The bottleneck is often the CPU repeatedly telling the GPU what to draw.

Some common techniques:

Texture atlases (big one)
Sprite batching
Instancing (for appropriate cases)
Combining meshes where appropriate
Sharing materials instead of unique materials

For a 2D casual game, the interviewer is most likely hoping to hear:

"I'd use a texture atlas so many sprites can share the same texture and be batched into fewer draw calls."

"A draw call is a command sent from the CPU to the GPU to render an object. A large number of draw calls increases CPU overhead because each rendering command has to be prepared and submitted. In a 2D game I'd try to batch sprites together using a texture atlas so multiple objects can be rendered with fewer draw calls."

-----------------------------------------------------------------

Interview Question 3 – Asset Loading

Your game has:

500 MB of textures
200 sound effects
50 music tracks

The loading screen takes 40 seconds.

Interviewer asks:

"How would you improve the loading experience?"


texture atlases can reduce number of individual files needed to be loaded.
compress audio assets and choose formats/bitrates that balance quality and size

interactive loading screen. good UX improvement makes the wait feel shorter

What I was also looking for

A really solid answer would include things like:

Load only what's needed for the first level.
Lazy-load later levels, characters, or cosmetic assets in the background.
Compress textures and audio.
Use loading progress indicators (or a small playable loading screen if appropriate).
Cache assets so repeat visits don't redownload everything.

----------------------------------------------------------------

You and another programmer both modify the same file.

When you pull from Git, you get a merge conflict.

Questions
What is a merge conflict?
Why does it happen?
How would you resolve it?


A merge conflict can happen whenever Git tries to combine two histories:

git merge
git pull (if it performs a merge)
A Pull Request merge on GitHub/GitLab

A PR doesn't cause the conflict—it just exposes it.

The problem is both branches changed the same part of the same file, and Git can't determine which version is correct.

Pull or merge.
Git marks the conflicting files.
Open the file.
Decide which changes to keep (or combine them).
Remove the conflict markers.
Commit the resolved merge.

Interview-quality answer

"A merge conflict occurs when Git can't automatically combine changes because two branches modified the same section of a file. Git doesn't know which version should be kept. I'd open the conflicted files, review both changes, discuss them with the teammate if necessary, combine the correct solution, test that everything still works, and then commit the resolved merge."