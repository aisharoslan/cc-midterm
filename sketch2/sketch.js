let numCols = 40; numRows = 20;
let colWidth, colHeight;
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
  colWidth = width / numCols;
  colHeight = height / numRows;
}

function setup() {
  createCanvas(10, 10);
  layoutCanvas();
  rectMode(CENTER);
}

function draw() {
  background(0);
  let counter = 0;
  for (let x = 0; x < numCols; ++x) {
    for (let y = 0; y < numRows; ++y) {

      // center each ellipse in its grid cell so edges are covered
      let cx = (x + 0.5) * colWidth;
      let cy = (y + 0.5) * colHeight;

      // let b = 255 * noise(counter); // noise is between 0 and 1
      let r = 140 * noise(x / 5, y / 5, frameCount / 100); // 2D noise, framecount
      let g = 100 * noise(x / 5, y / 5, frameCount / 100); // 2D noise, framecount
      let b = 250 * noise(x / 5, y / 5, frameCount / 100); // 2D noise, framecount
      fill(r, g, b);

      let d = dist(mouseX, mouseY, cx, cy);
      let maxDist = 150;
      let scale = map(d, 0, maxDist, 2, 1);
      scale = constrain(scale, 1, 2);

      noStroke()
      ellipse(cx, cy, colWidth * scale, colHeight * scale);
      // ellipse(x * colWidth, y * colHeight, colWidth, colHeight);
    }
  }
}

function windowResized() {
  layoutCanvas();
}