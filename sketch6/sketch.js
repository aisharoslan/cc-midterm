// Balloon pop inspo (https://editor.p5js.org/rileyaskew/sketches/ILiq-Eimv)

let balloons = [];
let pops = [];
let rise = 3;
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

function Balloon(x, y) {
  this.x = x;
  this.y = y;
  this.sizeX = 100;
  this.sizeY = 120;
  this.xmove = random(1, 3) * (random() < 0.5 ? -1 : 1);

  this.show = function() {
    noStroke();
    fill(161, 161, 247);
    ellipse(this.x, this.y, this.sizeX, this.sizeY);

    // balloon string
    stroke(36, 19, 94);
    strokeWeight(4);
    line(this.x, this.y + this.sizeY / 2, this.x, this.y + this.sizeY / 2 + 60);
  };

  this.move = function() {
    this.y -= rise;
    this.x += this.xmove;

    if (this.x < -50 || this.x > width - 50) {
      this.xmove *= -1;
    }

    if (this.y < -this.sizeY) {
      this.reset();
    }
  };

  this.reset = function() {
    this.y = height + random(50, 300);
    this.x = random(100, width - 100);
    this.xmove = random(1, 3) * (random() < 0.5 ? -1 : 1);
  };
}

function StaticPop(x, y, size) {
  this.x = x;
  this.y = y;
  this.size = size;

  this.show = function() {
    loadPixels();
    let step = 2;
    for (let i = -this.size / 2; i < this.size / 2; i += step) {
      for (let j = -this.size / 2; j < this.size / 2; j += step) {
        if (i * i + j * j < (this.size / 2) ** 2) {
          let px = constrain(floor(this.x + i), 0, width - 1);
          let py = constrain(floor(this.y + j), 0, height - 1);
          let idx = 4 * (px + py * width);
          pixels[idx] = random(255);
          pixels[idx + 1] = random(255);
          pixels[idx + 2] = random(255);
          pixels[idx + 3] = 255;
        }
      }
    }
    updatePixels();
  };
}

function setup() {
  createCanvas(10, 10);
  layoutCanvas();
  pixelDensity(1);

  for (let i = 0; i < 10; i++) {
    balloons.push(new Balloon(random(100, width - 100), height + random(50, 300)));
  }
}

function draw() {
  background(184, 203, 242);

  for (let p of pops) {
    p.show();
  }

  for (let b of balloons) {
    b.move();
    b.show();
  }

  if (frameCount % 300 === 0) { // every 5 seconds
    balloons.push(new Balloon(random(100, width - 100), height + 50));
  }
}

function mousePressed() { // pop
  for (let b of balloons) {
    if (dist(mouseX, mouseY, b.x, b.y) < 50) {
      pops.push(new StaticPop(b.x, b.y, 100));
      b.reset();
    }
  }
}

function windowResized() {
  layoutCanvas();
}