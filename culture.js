// =========================================================
// INDIA CULTURAL JOURNEY
// FINAL CLEAN VERSION (WITHOUT SAREE SCENE)
// p5.js
// =========================================================

let scene = 0;

let fireworks = [];
let rangoliRotation = 0;

function setup() {

  createCanvas(windowWidth, windowHeight);

  angleMode(DEGREES);

  textFont("Georgia");
}

function draw() {

  background(240);

  // SCENES
  if (scene == 0) travellerScene();

  if (scene == 1) sunriseScene();

  if (scene == 2) rangoliScene();

  if (scene == 3) ghungrooScene();

  if (scene == 4) diyaScene();

  if (scene == 5) indiaScene();

  // NEXT BUTTON
  nextButton();
}

// =========================================================
// NEXT BUTTON
// =========================================================

function nextButton() {

  push();

  fill(20);

  stroke(255);

  strokeWeight(2);

  rect(width - 160, height - 80, 130, 50, 12);

  noStroke();

  fill(255);

  textAlign(CENTER, CENTER);

  textSize(24);

  text("NEXT ➜", width - 95, height - 55);

  pop();
}

// =========================================================
// MOUSE CLICK
// =========================================================

function mousePressed() {

  if (
    mouseX > width - 160 &&
    mouseX < width - 30 &&
    mouseY > height - 80 &&
    mouseY < height - 30
  ) {

    scene++;

    if (scene > 5) {

      scene = 0;
    }
  }
}

// =========================================================
// SCENE 1 — TRAVELLER
// =========================================================

function travellerScene() {

  background(255, 236, 210);

  fill(60);

  textSize(44);

  textAlign(CENTER);

  text("A Traveller Begins Journey Through India", width / 2, 70);

  // ROAD
  fill(80);

  quad(0, 720, 1280, 720, 850, 350, 430, 350);

  // SUN
  fill(255, 180, 0);

  ellipse(1100, 120, 120);

  // CLOUDS
  drawCloud(250, 130);

  drawCloud(450, 100);

  // PERSON
  let px = constrain(mouseX, 150, width - 150);

  drawTraveller(px, 500);

  fill(50);

  textSize(24);

  text("Move mouse to walk through the journey", width / 2, 660);
}

function drawTraveller(x, y) {

  // HEAD
  fill(255, 220, 180);

  ellipse(x, y - 110, 45);

  // BODY
  stroke(30);

  strokeWeight(5);

  line(x, y - 90, x, y);

  // ARMS
  line(x, y - 50, x - 25, y - 10);

  line(x, y - 50, x + 25, y - 10);

  // LEGS
  line(x, y, x - 20, y + 45);

  line(x, y, x + 20, y + 45);

  // BAG
  noStroke();

  fill(160, 70, 40);

  rect(x - 20, y - 80, 28, 35, 6);
}

function drawCloud(x, y) {

  fill(255);

  noStroke();

  ellipse(x, y, 60);

  ellipse(x + 30, y - 10, 65);

  ellipse(x + 70, y, 55);
}

// =========================================================
// SCENE 2 — INTERACTIVE SUNRISE (HINDI TEXT + MIDDLE POSITION)
// =========================================================
function sunriseScene() {
  // 1. SKY GRADIENT
  let skyTransition = map(mouseY, 0, height, 1, 0); 
  noStroke();
  for (let i = 0; i < 420; i++) {
    let inter = map(i, 0, 420, 0, 1);
    let c1 = lerpColor(color(255, 100, 50), color(135, 206, 235), skyTransition);
    let c2 = lerpColor(color(255, 200, 100), color(200, 230, 255), skyTransition);
    let skyColor = lerpColor(c1, c2, inter);
    stroke(skyColor);
    line(0, i, width, i);
  }

  // 2. USER CONTROLLED SUN (No Shadow)
  let sunX = width / 2;
  let sunY = constrain(mouseY, 100, 450); 
  
  noStroke();
  fill(255, 255, 210); 
  ellipse(sunX, sunY, 110);

  // 3. NATURAL WAVES
  fill(30, 90, 180);
  noStroke();
  rect(0, 420, width, 300);

  for (let j = 0; j < 5; j++) {
    let yOffset = 440 + j * 50;
    stroke(255, 255, 255, 80 - j * 10);
    strokeWeight(2);
    noFill();
    beginShape();
    for (let x = 0; x <= width; x += 20) {
      let waveHeight = sin(x * 0.02 + frameCount * (1.5 + j * 0.5)) * 15;
      vertex(x, yOffset + waveHeight);
    }
    endShape();
  }

  // 4. HINDI NAMASTE TEXT (Large & Centered in Waves)
  let textAlpha = map(sunY, 450, 150, 0, 255); 
  
  push();
  fill(255, 255, 255, textAlpha);
  textAlign(CENTER);
  
  // Hindi ke liye "Aparajita" ya default "Arial" accha kaam karta hai
  // Kunstler Script Hindi support nahi karta, isliye bold elegant look diya hai
  textFont("Aparajita"); 
  textStyle(BOLD);
  textSize(140); // Size bada kar diya hai taaki middle area cover ho jaye
  
  // Waves ke bilkul middle mein (Y = 580)
  text("नमस्ते", width / 2, 580); 
  pop();

  // 5. INSTRUCTION
  noStroke();
  fill(255);
  textStyle(NORMAL);
  textFont("Georgia"); 
  textSize(18);
  textAlign(CENTER);
  text("Drag mouse up to see the sunrise and greeting", width / 2, 690);
}
// =========================================================
// SCENE 3 — INTERACTIVE TRADITIONAL RANGOLI
// =========================================================

let litPetals = [false, false, false, false, false, false, false, false];
let centerLit = false;

function rangoliScene() {
  background(35, 25, 20); // Darker floor for lighting effect

  push();
  translate(width / 2, height / 2);

  // 1. OUTER GREEN LEAVES
  for (let i = 0; i < 8; i++) {
    push();
    rotate(i * 45 + 22.5);
    // Check if mouse is near this petal to light it up
    let d = dist(mouseX - width/2, mouseY - height/2, cos(i * 45 + 22.5) * 200, sin(i * 45 + 22.5) * 200);
    if (d < 60) litPetals[i] = true;

    fill(litPetals[i] ? color(50, 200, 50) : color(20, 60, 20)); 
    stroke(255, 150);
    strokeWeight(1);
    beginShape();
    vertex(180, 0);
    bezierVertex(230, -40, 230, 40, 180, 0);
    endShape(CLOSE);
    pop();
  }

  // 2. RED PETALS
  for (let i = 0; i < 8; i++) {
    push();
    rotate(i * 45);
    fill(litPetals[i] ? color(255, 50, 50) : color(100, 20, 20));
    stroke(255, 200);
    arc(140, 0, 100, 120, -90, 90, PIE);
    
    // White decorative lines
    stroke(255, litPetals[i] ? 255 : 50);
    for(let j = -2; j <= 2; j++) {
       line(190, j*12, 210, j*15);
       ellipse(212, j*15, 4);
    }
    pop();
  }

  // 3. YELLOW INNER CIRCLE
  fill(240, 190, 40);
  noStroke();
  ellipse(0, 0, 205);
  
  // White border detail
  noFill();
  stroke(255, 200);
  strokeWeight(4);
  drawingContext.setLineDash([4, 8]);
  ellipse(0, 0, 210);
  drawingContext.setLineDash([]);

  // 4. CENTER DIYA
  // If all petals are lit, light the center
  if (!litPetals.includes(false)) centerLit = true;
  drawTraditionalDiya(0, 0, centerLit);

  pop();

  // 5. USER'S CANDLE (MOUSE)
  drawUserCandle();

  // INSTRUCTIONS
  textAlign(CENTER);
  fill(255, 220, 150);
  textSize(22);
  if (!centerLit) {
    text("🕯️ Move the candle to light up each petal", width / 2, height - 120);
  } else {
    text("✨ Beautiful! The Rangoli is fully glowing", width / 2, height - 120);
    textSize(14);
    text("Press 'R' to reset", width/2, height - 90);
  }
}

function drawTraditionalDiya(x, y, isLit) {
  push();
  translate(x, y + 25);
  
  // Base
  fill(60, 30, 120);
  stroke(255);
  arc(0, 0, 100, 70, 0, 180, CHORD);
  
  if (isLit) {
    // Flame
    for (let i = 10; i > 0; i--) {
      fill(255, 100 + i * 15, 0, 50);
      noStroke();
      ellipse(0, -35 - sin(frameCount * 10) * 2, 20 + i*4, 40 + i*4);
    }
    fill(255, 255, 200);
    ellipse(0, -35, 15, 30);
  } else {
    // Unlit wick
    stroke(50);
    line(0, -5, 0, -25);
  }
  pop();
}

function drawUserCandle() {
  let cx = mouseX;
  let cy = mouseY;
  
  noStroke();
  // Candle Light Glow
  for(let i=5; i>0; i--) {
    fill(255, 150, 0, 30);
    ellipse(cx, cy, i * 25);
  }
  // Candle Body
  fill(255, 230, 200);
  rect(cx - 10, cy, 20, 40, 5);
  // Small Flame
  fill(255, 255, 0);
  ellipse(cx, cy - 5, 10, 18);
}

function keyPressed() {
  if (key === 'r' || key === 'R') {
    litPetals = [false, false, false, false, false, false, false, false];
    centerLit = false;
  }
}
// =========================================================
// SCENE 4 — GHUNGHROO
// =========================================================

function ghungrooScene() {

  background(20, 15, 10);

  fill(255, 215, 0);

  textSize(46);

  textAlign(CENTER);

  text("Kathak Ghungroo Rhythm", width / 2, 70);

  // FLOOR
  noStroke();

  fill(70, 35, 10);

  rect(0, 560, width, 160);

  // FOOT CONTROL
  let move = map(mouseX, 0, width, -35, 35);

  // LEGS
  stroke(240);

  strokeWeight(18);

  line(500, 220, 470, 500);

  line(730, 220, 760, 500 + move);

  // FEET
  strokeWeight(10);

  line(440, 520, 510, 520);

  line(730, 520 + move, 800, 520 + move);

  // GHUNGHROO BELTS
  noStroke();

  fill(180, 40, 20);

  rect(445, 390, 65, 38, 10);

  rect(735, 390 + move / 2, 65, 38, 10);

  // BELLS
  fill(255, 200, 0);

  for (let i = 0; i < 12; i++) {

    ellipse(450 + i * 6, 410, 11);

    ellipse(740 + i * 6, 410 + move / 2, 11);
  }

  // SOUND WAVES
  noFill();

  for (let r = 20; r < 200; r += 22) {

    stroke(255, 180, 0, 220 - r);

    ellipse(770, 530 + move, r);
  }

  // HAND MUDRA
  push();

  translate(260, 310);

  rotate(-20);

  stroke(255);

  strokeWeight(12);

  noFill();

  arc(0, 0, 120, 120, 0, 180);

  line(-35, -10, -70, -110);

  line(-10, -30, -15, -145);

  line(20, -30, 20, -150);

  line(50, -10, 70, -105);

  pop();

  noStroke();

  fill(255);

  textSize(22);

  text(
    "Move mouse left-right to create rhythm",
    width / 2,
    660
  );
}

// =========================================================
// SCENE 5 — DIYA
// =========================================================

function diyaScene() {

  background(10, 10, 30);

  fill(255);

  textSize(46);

  textAlign(CENTER);

  text("Festival of Lights", width / 2, 70);

  // DIYAS
  for (let i = 0; i < 5; i++) {

    let x = 170 + i * 230;

    // BOWL
    fill(180, 90, 20);

    arc(x, 520, 130, 70, 0, 180);

    // GLOW
    fill(255, 180, 0, 120);

    ellipse(x, 450, 70);

    // FLAME
    fill(255, 220, 0);

    ellipse(
      x,
      450 + sin(frameCount * 5 + i * 20) * 5,
      35,
      70
    );
  }

  // FIREWORKS
  if (frameCount % 15 == 0) {

    fireworks.push(
      new Firework(
        random(width),
        random(120, 350)
      )
    );
  }

  for (let f of fireworks) {

    f.update();

    f.show();
  }

  fill(255);

  textSize(22);

  text(
    "Move mouse for festive sparkles",
    width / 2,
    660
  );

  fill(
    random(255),
    random(255),
    random(255),
    150
  );

  ellipse(mouseX, mouseY, 25);
}

class Firework {

  constructor(x, y) {

    this.x = x;

    this.y = y;

    this.size = 10;

    this.life = 255;
  }

  update() {

    this.size += 4;

    this.life -= 4;
  }

  show() {

    noFill();

    stroke(
      random(255),
      random(255),
      random(255),
      this.life
    );

    strokeWeight(3);

    ellipse(this.x, this.y, this.size);
  }
}

// =========================================================
// SCENE 6 — INDIA MAP
// =========================================================

// =========================================================
// IMPROVED INDIA MAP SCENE
// =========================================================

function indiaScene() {

  background(235, 245, 255);

  textAlign(CENTER);

  fill(20);

  textSize(48);

  text("Different Cultures • One India", width / 2, 70);

  push();

  translate(width / 2, height / 2 + 20);

  scale(1.25);

  // INDIA MAP
  fill(255, 153, 51);

  stroke(40);

  strokeWeight(3);

  beginShape();

  // NORTH
  vertex(-40, -250);
  vertex(20, -280);
  vertex(80, -250);
  vertex(140, -210);

  // NORTHEAST
  vertex(190, -150);
  vertex(210, -80);

  // EAST
  vertex(200, 20);
  vertex(250, 100);
  vertex(220, 190);

  // SOUTH
  vertex(180, 300);
  vertex(120, 380);
  vertex(70, 450);
  vertex(20, 520);

  // TIP
  vertex(-10, 560);

  // WEST SOUTH
  vertex(-40, 500);
  vertex(-90, 420);
  vertex(-150, 330);

  // WEST
  vertex(-210, 200);
  vertex(-250, 70);
  vertex(-240, -30);

  // NORTHWEST
  vertex(-180, -140);
  vertex(-120, -220);

  endShape(CLOSE);

  // KASHMIR
  beginShape();

  fill(255, 180, 70);

  vertex(-80, -280);
  vertex(-40, -330);
  vertex(0, -300);
  vertex(-20, -250);

  endShape(CLOSE);

  // ASHOK CHAKRA
  fill(0, 0, 150);

  ellipse(20, 120, 60);

  stroke(255);

  strokeWeight(1.5);

  for (let i = 0; i < 360; i += 15) {

    line(
      20,
      120,
      20 + cos(i) * 25,
      120 + sin(i) * 25
    );
  }

  pop();

  // CULTURAL LIGHTS
  let cities = [
    [580, 190],   // Delhi
    [710, 300],   // Kolkata
    [620, 430],   // Mumbai
    [720, 540],   // Chennai
    [820, 420]    // Bangalore
  ];

  // GLOWING CONNECTIONS
  stroke(0, 150, 255, 180);

  strokeWeight(4);

  for (let i = 0; i < cities.length - 1; i++) {

    line(
      cities[i][0],
      cities[i][1],
      cities[i + 1][0],
      cities[i + 1][1]
    );
  }

  // CITY LIGHTS
  for (let i = 0; i < cities.length; i++) {

    fill(
      random(255),
      random(255),
      random(255)
    );

    ellipse(
      cities[i][0],
      cities[i][1],
      20 + sin(frameCount * 4 + i * 30) * 6
    );
  }

  // MOUSE GLOW
  noStroke();

  fill(255, 255, 0, 80);

  ellipse(mouseX, mouseY, 90);

  fill(50);

  textSize(22);

  text(
    "Move mouse across India to spread unity",
    width / 2,
    660
  );
}