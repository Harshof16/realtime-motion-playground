## Canvas:
Think of it as a grid of pixels. you manually draw everything on every frame. If you don't redraw, it dissapears.
So every frame, clear screen -> Update Physics -> Draw again.

## requestAnimationFrame(callback)  -
window.requestAnimationFrame() method tells the browser you wish to perform an animation. It requests the browser to call a user-supplied callback function before the next repaint.
The frequency of calls varies according to refresh rate, like if refresh rate is 60hz i.e. 60cycles/frames per second. requestAnimationFrame() calls are paused in most browsers in order to improve performance and battery life.

## HTMLCanvasElement.getContext() - 
method gets that element's context—the thing onto which the drawing will be rendered.

## getBoundingClientRect() - 
Element.getBoundingClientRect() returns the size of an element and its position relative to the viewport (the visible area of the browser window).

# clearRect() -
method to erase pixels in a specified rectangular area,

## setTransform() -
setTransform() method resets the current transformation matrix to the identity matrix, and then applies a new transformation based on the arguments provided. This allows precise control over scaling, rotating, translating (moving), and skewing the context. ctx.setTransform(a, b, c, d, e, f);

## Negative Velocity ≠ Stop
Velocity has direction + speed.
Positive velocity → moving downward
Negative velocity → moving upward
Zero velocity → stopped