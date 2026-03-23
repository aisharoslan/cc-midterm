let osc;
let started = false;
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
}

function setup() {
  createCanvas(10, 10, WEBGL);
  layoutCanvas();
  background(255);

  brush.set("marker", color(0, 0, 0), 1);

  osc = new p5.Oscillator('triangle');
  osc.amp(0);
}

function draw() {
  translate(-width/2, -height/2);

  if (mouseIsPressed) {
    if (!started) {
      osc.start();
      started = true;
    }

    brush.stroke(random(255), random(255), random(255));
    brush.line(mouseX, mouseY, mouseX, 0);

    let freq = map(mouseX, 0, width, 200, 1000); // map X to freq
    osc.freq(freq);
    osc.amp(0.5, 0.05); // fade in
  } else {
    osc.amp(0, 0.1); // fade out
  }
}

function windowResized() {
  layoutCanvas();
}