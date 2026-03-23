let numCols = 30; numRows = 25;
let colWidth, colHeight;

function setup() {
  createCanvas(windowWidth, windowHeight);
  colWidth = width/numCols;
  colHeight = height/numRows;
  noStroke();
}

function draw() {  
  background(0);

  translate(colWidth/2, colHeight/2);
  for (let x = 0; x < numCols; ++x) {
    for (let y = 0; y < numRows; ++y) {
      let d = dist(random(width), height, x * colWidth,  y * colHeight);
      d = constrain(map(d, 0, width, colWidth * 1.2, 0), 0, colWidth * 1.2);
      
      let waveX = cos(frameCount * 0.1 + y * 0.3) * 100;
      let waveY = sin(frameCount * 0.05 + x * 0.9) * 50;

      fill(random(255), random(255), random(255));
      ellipse(x * colWidth + waveX, y * colHeight + waveY, d);
    }
  }
}