let x = 0, y = 0;
let offsetIncrement = 1.01;
let spirals = [];
let maxRadius;
let navHeight = 0;

function getNavHeight() {
  const topNav = document.getElementById('container');
  return topNav ? topNav.offsetHeight : 0;
}

function layoutCanvas() {
  navHeight = getNavHeight();
  resizeCanvas(windowWidth, windowHeight - 2 * navHeight);
  const cnv = document.querySelector('canvas');
  if (cnv) {
    cnv.style.position = 'fixed';
    cnv.style.left = '0px';
    cnv.style.top = `${navHeight}px`;
  }
  maxRadius = min(width, height) / 2;
}

function setup() {
  createCanvas(10, 10);
  layoutCanvas();
  rectMode(CENTER);
  background(0);
}

function createSpiral(xPos, yPos) {
  return {
    centerX: xPos,
    centerY: yPos,
    offset: 1,
    c1: color(random(255), random(255), random(255)),
    c2: color(random(255), random(255), random(255))
  };
}

function draw() {
  x += 0.8;
  y += 0.8;

  for (let s of spirals) {
    let xCoord = sin(x) * s.offset;
    let yCoord = cos(y) * s.offset;

    // gradient color based on offset
    let t = map(s.offset, 0, maxRadius, 0, 1);
    t = constrain(t, 0, 1);
    let col = lerpColor(s.c1, s.c2, t);
    fill(col);
    ellipse(xCoord + s.centerX, yCoord + s.centerY, 50);

    // grow the spiral
    if (s.offset < maxRadius) {
      s.offset += offsetIncrement;
    }
  }
}

function mousePressed() {
  spirals.push(createSpiral(mouseX, mouseY));
}

function windowResized() {
  layoutCanvas();
  background(0);
}