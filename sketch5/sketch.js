function setup() {
    createCanvas(windowWidth, windowHeight, WEBGL);
    background(255);
  
    // brush.set(name, color, size)
    brush.set("marker", color(0, 0, 0), 2);
  }
  
  function draw() {
    if (mouseIsPressed) {
      translate(-width/2, -height/2);
      brush.stroke(random(255), random(255), random(255));
      brush.circle(mouseX, mouseY, 20);
    }
  }
  
  