let cam;
let scale = 16;
let t = 0;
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
  if (cam) {
    cam.size(width / scale, height / scale);
  }
}

function setup() {
  createCanvas(10, 10);
  layoutCanvas();
  cam = createCapture(VIDEO, { flipped: true });
  cam.size(width / scale, height / scale);
  cam.hide(); // hides default video
  pixelDensity(1);
}

function draw() {
  background(10);
  cam.loadPixels();

  translate(scale / 2, scale / 2);

  let index = 0;

  for (let y = 0; y < cam.height; y++) {
    for (let x = 0; x < cam.width; x++) {

      let r = cam.pixels[index];
      let g = cam.pixels[index + 1];
      let b = cam.pixels[index + 2];

      let bright = (r + g + b) / 3;

      // y offset based on brightness
      let offset = map(bright, 0, 255, -scale * 2, scale * 2);

      // animated wave
      let wave = sin(t + x * 0.3 + y * 0.2) * scale;

      // colorful fill instead of grayscale
      fill(
        (r + t * 20) % 255, // t is used to change colors over time
        (g + x * 5) % 255, // g changes in x dir
        (b + y * 5) % 255 // b changes in y dir
      );

      noStroke();

      circle(
        x * scale,
        y * scale + offset + wave,
        map(bright, 0, 255, 2, scale)
      );

      index += 4;
    }
  }

  t += 0.05;
}

function windowResized() {
  layoutCanvas();
}