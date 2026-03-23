function setup() {
    createCanvas(400, 400);
    pixelDensity(1);
  }
  
  function draw() {
    background(0);
    loadPixels();
    
    // can use gradients, math functions, etc
    let index = 0;
    for (let x = 0; x < width; ++x) {
      for (let y = 0; y < height; ++y) {
        pixels[index] = random(255);
        pixels[index + 1] = random(255); // get noise
        pixels[index + 2] = random(255);
        pixels[index + 3] = 255;
        // ++index;
        index += 4
      }
    }
    
    // pixels[0] = 255 // red, then pixels[1] = 255 is green, pixels[3] = alpha
    
    updatePixels();
  }