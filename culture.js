let birdSound; 
let scene = 0;
let fireworks = [];
let rangoliDots = [];
let finalMapImg;
let curtainWidth = 400; 
let stateIdx = 0;
let isMusicStarted = false; // Isse music pehle click par shuru hoga
let fwSound;

function preload() {
  finalMapImg = loadImage('image_2c3dd6.png'); // Teri map photo
  birdSound = loadSound('birds.mp3');         // Birds ki sound
  bgMusic = loadSound('music.mp3');           // Teri compressed tabla-flute sound
}


function setup() {
  createCanvas(windowWidth, windowHeight);
  angleMode(DEGREES);
  textFont("Georgia");
  document.body.style.overflow = 'hidden'; 
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}
function draw() {
  background(240);

  // Music Logic
  if (scene >= 0 && scene <= 2) {
    if (isMusicStarted && !bgMusic.isPlaying()) {
      bgMusic.loop();
      bgMusic.setVolume(0.4);
    }
  } else {
    bgMusic.stop();
  }

  // Scene Switching (Ek ke baad ek "else if" use karo)
  if (scene == 0) travellerScene();
  else if (scene == 1) {
    sunriseScene();
    if (!birdSound.isPlaying()) birdSound.loop();
  } else {
    birdSound.stop();
  }

  if (scene == 2) rangoliScene();
  if (scene == 3) ghungrooScene();
  if (scene == 4) diyaScene();
  if (scene == 5) indiaScene();

  nextButton();
}


// =========================================================
// UI & NAVIGATION
// =========================================================

function nextButton() {
  push();
  fill(20);
  stroke(255, 200);
  strokeWeight(2);
  rect(width - 160, height - 80, 130, 50, 12);
  noStroke();
  fill(255);
  textAlign(CENTER, CENTER);
  textSize(22);
  text("NEXT ➜", width - 95, height - 55);
  pop();
}
function mousePressed() {
  // Pehla click hote hi music ka flag ON ho jayega
  if (!isMusicStarted) isMusicStarted = true;

  // Next Button ka logic (Jo tune pehle likha tha)
  if (mouseX > width - 160 && mouseX < width - 30 && mouseY > height - 80 && mouseY < height - 30) {
    scene++;
    if (scene > 5) scene = 0;
    if (scene == 3) curtainWidth = 400; 
  }
}


// =========================================================
// SCENE 1 — TRAVELLER (FIXED)
// =========================================================
function travellerScene() {
  background(255, 236, 210);

  fill(60);
  textSize(44);
  textAlign(CENTER);
  text("A Traveller Begins Journey Through India", width / 2, 70);

  // 1. ROAD
  fill(80);
  quad(0, 720, 1280, 720, 850, 350, 430, 350);

  // 2. SUN
  fill(255, 180, 0);
  noStroke();
  ellipse(1100, 120, 120);

  // 3. CLOUDS (Direct code to avoid function error)
  fill(255);
  ellipse(250, 130, 60, 40);
  ellipse(280, 120, 65, 45);
  ellipse(450, 100, 80, 50);
  ellipse(480, 90, 70, 40);

  // 4. PERSON - Constrained to Road boundaries
  // Yahan 450 aur 830 traveller ko road ke andar rakhenge
  let px = constrain(mouseX, 450, 830); 
  drawTraveller(px, 550);

  fill(50);
  textSize(24);
  textAlign(CENTER);
  text("Move mouse to walk through the journey", width / 2, 660);
}

function drawTraveller(x, y) {
  // HEAD
  fill(255, 220, 180);
  stroke(0);
  strokeWeight(1);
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


// =========================================================
// SCENE 1 — SUNRISE (SOUND HERE)
// =========================================================
function sunriseScene() {
  let skyTransition = map(mouseY, 0, height, 1, 0);
  for (let i = 0; i < height * 0.6; i++) {
    let inter = map(i, 0, height * 0.6, 0, 1);
    let c1 = lerpColor(color(255, 100, 50), color(135, 206, 235), skyTransition);
    let c2 = lerpColor(color(255, 200, 100), color(200, 230, 255), skyTransition);
    stroke(lerpColor(c1, c2, inter));
    line(0, i, width, i);
  }

  let sunY = constrain(mouseY, 100, 450);
  noStroke();
  fill(255, 255, 210);
  ellipse(width/2, sunY, 100);

  fill(30, 90, 180);
  rect(0, height * 0.6, width, height * 0.4);

  let textAlpha = map(sunY, 450, 150, 0, 255);
  fill(255, textAlpha);
  textSize(100);
  textAlign(CENTER);
  text("नमस्ते", width / 2, height * 0.8);
}

// =========================================================
// SCENE 3 — INTERACTIVE TRADITIONAL RANGOLI (CRASH-PROOF)
// =========================================================
function rangoliScene() {

  background(20, 12, 28);

  textAlign(CENTER);

  fill(255);

  textSize(44);

  text("Interactive Rangoli", width / 2, 70);

  // BACKGROUND GLOW
  noStroke();

  for (let i = 700; i > 0; i -= 30) {

    fill(120, 40, 80, 4);

    ellipse(width / 2, height / 2, i);
  }

  push();

  translate(width / 2, height / 2);

  rotate(frameCount * 0.05);

  // =====================================================
  // OUTER PETALS
  // =====================================================

  for (let i = 0; i < 16; i++) {

    push();

    rotate(i * 22.5);

    let px = cos(i * 22.5) * 190;
    let py = sin(i * 22.5) * 190;

    let d = dist(mouseX - width / 2, mouseY - height / 2, px, py);

    // HUMAN INTERACTION
    if (d < 90) {

      fill(255, 180, 120);

      rangoliDots.push({
        x: width / 2 + px,
        y: height / 2 + py,
        size: random(3, 8)
      });

    } else {

      fill(140, 60, 120);
    }

    stroke(255, 170);

    strokeWeight(1.5);

    beginShape();

    vertex(100, 0);

    bezierVertex(230, -65, 230, 65, 100, 0);

    endShape(CLOSE);

    // GOLD DETAILS
    noStroke();

    fill(255, 220, 140);

    ellipse(150, 0, 18);

    ellipse(185, 0, 9);

    pop();
  }

  // =====================================================
  // INNER FLOWER
  // =====================================================

  for (let i = 0; i < 12; i++) {

    push();

    rotate(i * 30 - frameCount * 0.2);

    fill(70, 170, 150);

    stroke(255, 120);

    ellipse(100, 0, 90, 40);

    pop();
  }

  // =====================================================
  // CENTER MANDALA
  // =====================================================

  noStroke();

  fill(255, 210, 120);

  ellipse(0, 0, 160);

  fill(255);

  ellipse(0, 0, 90);

  fill(255, 150, 80);

  ellipse(0, 0, 42);

  // CENTER GLOW
  fill(255, 220, 120, 50 + sin(frameCount * 4) * 30);

  ellipse(0, 0, 220);

  pop();

  // =====================================================
  // PARTICLES
  // =====================================================

  for (let i = rangoliDots.length - 1; i >= 0; i--) {

    let p = rangoliDots[i];

    noStroke();

    fill(255, 220, 150, 120);

    ellipse(p.x, p.y, p.size);

    p.size -= 0.08;

    if (p.size <= 0) {

      rangoliDots.splice(i, 1);
    }
  }

  // =====================================================
  // DIYA FOLLOWING MOUSE
  // =====================================================

  drawInteractiveDiya(mouseX, mouseY);

  // MOUSE LIGHT
  noStroke();

  fill(255, 180, 0, 25);

  ellipse(mouseX, mouseY, 120);

  // TEXT
  fill(255);

  textSize(22);

  text("Move the diya to light the rangoli", width / 2, height - 40);
}



// =========================================================
// DIYA
// =========================================================

function drawInteractiveDiya(x, y) {

  push();

  translate(x, y);

  // GLOW
  noStroke();

  for (let i = 70; i > 10; i -= 10) {

    fill(255, 180, 0, 8);

    ellipse(0, -18, i);
  }

  // DIYA BASE
  fill(170, 90, 40);

  arc(0, 0, 44, 24, 0, 180);

  // BORDER
  stroke(255, 170);

  strokeWeight(1);

  noFill();

  arc(0, 0, 44, 24, 0, 180);

  // FLAME
  noStroke();

  fill(255, 220, 0);

  ellipse(0, -18 + sin(frameCount * 8) * 2, 16, 30);

  fill(255);

  ellipse(0, -18 + sin(frameCount * 8) * 2, 7, 14);

  pop();
}
// =========================================================
// SCENE 4 — GHUNGHROO
// =========================================================
// Ye line file ke sabse upar (top) honi chahiye

function ghungrooScene() {
  let localStyles = [
    { name: "RAJASTHANI GHOOMAR", color: [255, 87, 51], glow: [255, 195, 0] },
    { name: "TAMIL BHARATNATYAM", color: [255, 215, 0], glow: [255, 69, 0] },
    { name: "PUNJABI GIDDA", color: [46, 204, 113], glow: [218, 247, 166] }
  ];

  if (typeof stateIdx === 'undefined') stateIdx = 0;
  let current = localStyles[stateIdx];

  background(15, 5, 5); 

  // 1. MOTION & LIGHTING
  let speed = map(mouseX, 0, width, 0.05, 0.3);
  let time = frameCount * speed;
  let bounce = sin(time) * 15;
  let handSwing = cos(time * 0.7) * 50;

  // Stage Glow
  noStroke();
  fill(current.glow[0], current.glow[1], current.glow[2], 25);
  ellipse(width/2, height - 120, 500, 120);

  // 2. DRAW THE DOLL (Pehle Doll taaki wo pardo ke peeche dikhe)
  push();
  translate(width/2, height/2 + 50);

  // Legs
  let legY = 220 + bounce;
  stroke(245, 220, 180); 
  strokeWeight(12);
  line(-25, 50, -35, legY); 
  line(25, 50, 35, legY);  

  // Ghungroo
  noStroke();
  fill(255, 215, 0);
  for(let i = -45; i < -25; i += 7) ellipse(i, legY - 5, 6);
  for(let i = 25; i < 45; i += 7) ellipse(i, legY - 5, 6);

  // Dress
  fill(current.color[0], current.color[1], current.color[2]);
  stroke(255, 215, 0);
  strokeWeight(3);
  let flare = abs(sin(time * 0.5)) * 80;
  beginShape();
  vertex(-35, -20);
  bezierVertex(-80, 50, -120 - flare, 100, -150 - flare, 160);
  vertex(150 + flare, 160);
  bezierVertex(120 + flare, 100, 80, 50, 35, -20);
  endShape(CLOSE);

  // Face & Body
  noStroke();
  fill(current.color[0] * 0.7, current.color[1] * 0.7, current.color[2] * 0.7);
  rectMode(CENTER);
  rect(0, -55, 65, 75, 10); 
  fill(245, 220, 180);
  ellipse(0, -130, 50, 60); 
  fill(20);
  arc(0, -135, 55, 50, 180, 360); 
  ellipse(0, -165, 22); 
  fill(255, 0, 0);
  ellipse(0, -130, 5); 

  // Arms
  stroke(245, 220, 180);
  strokeWeight(10);
  noFill();
  let lx = -130 * cos(time * 0.4);
  let ly = -80 + handSwing;
  bezier(-30, -85, -70, -100, -90, ly, lx, ly);
  let rx = 130 * cos(time * 0.4 + PI);
  let ry = -80 - handSwing;
  bezier(30, -85, 70, -100, 90, ry, rx, ry);
  pop();

  // 3. CURTAIN OPENING ANIMATION
  // Parda dheere dheere khulega (curtainWidth kam hoga)
  if (curtainWidth > 80) {
    curtainWidth -= 2; 
  }

  let curtainCol = color(150, 0, 0); // Royal Red
  noStroke();
  
  // Left Curtain
  fill(curtainCol);
  rect(0, 0, curtainWidth, height);
  // Gold Fringe (Side border)
  fill(255, 215, 0);
  rect(curtainWidth - 5, 0, 5, height);
  
  // Right Curtain
  fill(curtainCol);
  rect(width - curtainWidth, 0, curtainWidth, height);
  // Gold Fringe (Side border)
  fill(255, 215, 0);
  rect(width - curtainWidth, 0, 5, height);

  // Top Fixed Curtain (Valance)
  fill(120, 0, 0);
  rect(0, 0, width, 80);
  fill(255, 215, 0);
  rect(0, 75, width, 5);

  // 4. UI TEXT
  textAlign(CENTER);
  fill(255, 215, 0);
  textSize(22);
  text(current.name, width/2, 120);
}
// =========================================================
// SCENE 5 — diya
// =========================================================
function diyaScene() {

  background(8, 8, 30);

  // STARS
  noStroke();

  for (let i = 0; i < 100; i++) {

    fill(255, random(100, 255));

    ellipse(random(width), random(height * 0.6), random(1, 4));
  }

  // TITLE
  fill(255);

  textAlign(CENTER);

  textSize(48);

  text("Festival Of Lights ✨", width / 2, 70);

  // FLOATING DIYAS
  for (let i = 0; i < 5; i++) {

    let x = 170 + i * 240;

    let floatY = sin(frameCount * 2 + i * 40) * 15;

    let flame = sin(frameCount * 6 + i * 20) * 4;

    // GLOW
    for (let g = 120; g > 10; g -= 12) {

      fill(255, 180, 0, 6);

      ellipse(x, 480 + floatY, g);
    }

    // DIYA
    fill(150, 70, 30);

    arc(x, 530 + floatY, 140, 70, 0, 180);

    fill(220, 120, 40);

    arc(x, 530 + floatY, 100, 45, 0, 180);

    // FLAME
    fill(255, 210, 0);

    ellipse(x, 455 + flame + floatY, 35, 75);

    fill(255);

    ellipse(x, 455 + flame + floatY, 12, 30);
  }

  // FIREWORKS
  if (frameCount % 20 == 0) {

    fireworks.push(new Firework(random(width), random(100, 320)));
  }

  for (let i = fireworks.length - 1; i >= 0; i--) {

    fireworks[i].update();

    fireworks[i].show();

    if (fireworks[i].life <= 0) {

      fireworks.splice(i, 1);
    }
  }

  // MOUSE MAGIC
  fill(255, 180, 0, 30);

  ellipse(mouseX, mouseY, 100);

  fill(255);

  textSize(22);

  text("Move mouse for festive sparkles", width / 2, height - 40);
}



// =========================================================
// FIREWORK
// =========================================================

class Firework {

  constructor(x, y) {

    this.x = x;

    this.y = y;

    this.size = 10;

    this.life = 255;
  }

  update() {

    this.size += 5;

    this.life -= 5;
  }

  show() {

    stroke(random(255), random(255), random(255), this.life);

    strokeWeight(2);

    noFill();

    ellipse(this.x, this.y, this.size);

    for (let i = 0; i < 18; i++) {

      let a = i * 20;

      let sx = this.x + cos(a) * this.size;

      let sy = this.y + sin(a) * this.size;

      line(this.x, this.y, sx, sy);
    }
  }
// =========================================================
// SCENE 6 — INDIA MAP
}
function indiaScene() {
  background(10, 20, 45); // Dark background taaki image chamke

  textAlign(CENTER);
  fill(255, 215, 0); // Golden Color
  textSize(44);
  text("Unity In Diversity", width / 2, 70);

  // --- IMAGE LOGIC START ---
  imageMode(CENTER);
  // Image ko screen ke center mein aur bada dikhayenge
  // width/2 aur height/2 center position hai
  // 950 aur 650 image ka size hai (adjust kar sakte ho)
  image(finalMapImg, width / 2, height / 2, 950, 650); 
  // --- IMAGE LOGIC END ---

  // MOUSE GLOW (Tera purana wala logic, photo ke upar achha lagega)
  noStroke();
  fill(255, 255, 0, 40); // Thoda transparency kam ki hai
  ellipse(mouseX, mouseY, 120);

  fill(255);
  textSize(22);
  text("One Nation • Many Cultures • Infinite Colors", width / 2, height - 60);
}