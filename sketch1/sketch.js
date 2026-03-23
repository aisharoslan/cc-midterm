let song;
let fft;

let numCols = 30, numRows = 25;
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

function preload() {
  song = loadSound('audio.mp3');
}

function setup() {
  createCanvas(10, 10);
  layoutCanvas();

  fft = new p5.FFT(0.1); // low smoothing = responsive
  noStroke();
}

function draw() {
  background(0);

  let spectrum = fft.analyze();

  translate(colWidth / 2, colHeight / 2);

  for (let x = 0; x < numCols; x++) {
    // col to freq bin
    let bin = floor(map(x, 0, numCols, 0, spectrum.length - 1));
    let amp = spectrum[bin] / 255; // normalize

    for (let y = 0; y < numRows; y++) {
      let waveX = cos(frameCount * 0.05 + y * 0.3) * (50 + amp * 150);
      let waveY = sin(frameCount * 0.05 + x * 0.3) * (30 + amp * 100);
      let size = amp * colWidth * 1.5;
      let r = amp * 255;
      let g = 150 + amp * 100;
      let b = 255 - amp * 200;

      fill(r, g, b);

      ellipse(
        x * colWidth + waveX,
        y * colHeight + waveY,
        size
      );
    }
  }
}

function mousePressed() {
  if (song.isPlaying()) {
    song.pause();
  } else {
    song.play();
  }
}

function windowResized() {
  layoutCanvas();
}
