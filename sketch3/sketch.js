let x = 0, y = 0;
let xCoord, yCoord;
let offset = 1;
let col, c1, c2, t, maxRadius;

function setup() {
  createCanvas(windowWidth, windowHeight);
  rectMode(CENTER);
  c1 = color("#6156C4");
  c2 = color("#C24EA1");
  background(0)
}

function draw() {
  x += 0.8
  xCoord = sin(x) * offset
  
  y += 0.8
  yCoord = cos(y) * offset
  
  maxRadius = min(width, height) / 2
  t = map(offset, 0, maxRadius, 0, 1)
  t = constrain(t, 0, 1)
  
  col = lerpColor(c1, c2, t)
  fill(col)
  ellipse(xCoord + width/2, yCoord + height/2, 50);
  offset += 1.02; // multiply, lines instead of ellipse
  
}