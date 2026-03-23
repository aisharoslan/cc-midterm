let targetX = 0;
let targetY = 0;
let x = 0;
let y = 0;
let holeDiameter = 0;
let overlay;
let container;

function setup() {
  // attach the canvas to the same container that holds the links
  container = document.querySelector('.container');
  const cnv = createCanvas(windowWidth, windowHeight);
  if (container) {
    cnv.parent(container);
  }
  overlay = createGraphics(width, height);
}

function draw() {
  overlay.background(100, 0, 255); // make it black

  // smooth delay: circle lags slightly behind the mouse
  targetX = mouseX;
  targetY = mouseY;
  x = lerp(x, targetX, 0.1);
  y = lerp(y, targetY, 0.1);

  holeDiameter = 200;
  overlay.erase(); // removes pixels out of the hole
  overlay.noStroke();
  overlay.circle(x, y, holeDiameter);
  overlay.noErase(); // turn erase mode off

  clear(); // clear canvas
  image(overlay, 0, 0);
}