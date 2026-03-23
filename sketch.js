let targetX = 0;
let targetY = 0;
let x = 0;
let y = 0;
let holeDiameter = 0;
let overlay;
let container;
let links = [];

const BASE_DIAMETER = 200;
const MIN_DIAMETER = 8;
const SHRINK_SPEED = 3;
const GROW_SPEED = 3;

function setup() {
  // attach the canvas to the same container that holds the links
  container = document.querySelector('.container');
  const cnv = createCanvas(windowWidth, windowHeight);
  if (container) {
    cnv.parent(container);
  }
  overlay = createGraphics(width, height);
  holeDiameter = BASE_DIAMETER;
  links = [
    ...Array.from({ length: 6 }, (_, i) => document.getElementById(`sketch${i + 1}`)),
    document.getElementById('heartsketch'),
  ].filter(Boolean);
}

function draw() {
  overlay.background(100, 0, 255);

  // smooth delay: circle lags slightly behind the mouse
  targetX = mouseX;
  targetY = mouseY;
  x = lerp(x, targetX, 0.1);
  y = lerp(y, targetY, 0.1);

  const isHoveringLink = links.some((link) => link.matches(':hover'));
  if (isHoveringLink) {
    holeDiameter = max(MIN_DIAMETER, holeDiameter - SHRINK_SPEED);
  } else {
    holeDiameter = min(BASE_DIAMETER, holeDiameter + GROW_SPEED);
  }
  overlay.erase(); // removes pixels out of the hole
  overlay.noStroke();
  overlay.circle(x, y, holeDiameter);
  overlay.noErase(); // turn erase mode off

  clear(); // clear canvas
  image(overlay, 0, 0);
}