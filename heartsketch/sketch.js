let numCols = 30, numRows = 30;
let w, h;

let squares = [];
let navHeight = 0;

function getNavHeight() {
  const topNav = document.getElementById('container-top');
  return topNav ? topNav.offsetHeight : 0;
}

function setup() {
  navHeight = getNavHeight();
  createCanvas(windowWidth, windowHeight - 2 * navHeight);
  const cnv = document.querySelector('canvas');
  if (cnv) {
    cnv.style.position = 'fixed';
    cnv.style.left = '0px';
    cnv.style.top = `${navHeight}px`;
  }
  noStroke();

  w = width / numCols;
  h = height / numRows;

  // initialize all squares with small scale
  let index = 0;
  for (let x = 0; x < numCols; x++) {
    for (let y = 0; y < numRows; y++) {
      squares[index] = 0.5; // scale factor for heart
      index++;
    }
  }
}

function draw() {
  background(0);

  let index = 0;
  for (let x = 0; x < numCols; x++) {
    for (let y = 0; y < numRows; y++) {

      // check hover/click
      if (
        mouseX > w * x &&
        mouseX < w * (x + 1) &&
        mouseY > h * y &&
        mouseY < h * (y + 1)
      ) {
        if (mouseIsPressed) {
          squares[index] -= 0.3; // shrink on click
        } else {
          squares[index] += 0.3; // grow on hover
          squares[index] = min(squares[index], 2); // max scale
        }
      }

      fill(255, 0, 0);
      // use the smaller of w and h to keep heart proportional
      let heartSize = min(w, h) * squares[index] / 2;
      heart(w * x + w / 2, h * y + h / 2, heartSize);

      index++;
    }
  }
}

function windowResized() {
  navHeight = getNavHeight();
  resizeCanvas(windowWidth, windowHeight - 2 * navHeight);
  const cnv = document.querySelector('canvas');
  if (cnv) {
    cnv.style.top = `${navHeight}px`;
  }
  w = width / numCols;
  h = height / numRows;
}
// heart function from https://editor.p5js.org/Mithru/sketches/Hk1N1mMQg
function heart(x, y, size) {
  beginShape();
  vertex(x, y);
  bezierVertex(x - size / 2, y - size / 2, x - size, y + size / 3, x, y + size);
  bezierVertex(x + size, y + size / 3, x + size / 2, y - size / 2, x, y);
  endShape(CLOSE);
}

function keyPressed() {
  if (key === ' ') {
    let index = 0;
    for (let x = 0; x < numCols; x++) {
      for (let y = 0; y < numRows; y++) {
        squares[index] = 0.5;
        index++;
      }
    }
  }
}
