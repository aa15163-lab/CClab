// wait 60 seconds without the bomb = the second ending
// press S = secret sun :)

let state = "start"; // start, garden, falling, boom, endBlack, endWhite

let clouds = [];
let flowers = [];
let bees = [];

// buttons (circles)
let redX = 180;
let redY = 500;
let greenX = 820;
let greenY = 500;
let btnSize = 144;
let redPressed = 0;
let greenPressed = 0;

// clicks: 1, 2, 3, 4, 5 ...
let clicks = 0;
let clicksNeeded = 1;

// timer
let startTime = 0;
let timeLeft = 60;

// bees
let beeTimer = 0;
let beeInterval = 300; // 5 sec
let beeVol = 0.03; // every new bee is 7% louder

// bomb
let bombX = 700;
let bombY = -100;
let bombSpeed = 0.5;
let boomTimer = 0;

// sun
let sun;
function preload() {
  sun = loadImage('sun.png.jpg');
}
let secretSun = false;

// trees
let treeX = [790, 860, 935];
let treeY = [235, 205, 240];
let treeSize = [0.7, 1, 0.75];

// sounds
let plink;
let plinkTimer = 0;
let whistle;
let boomNoise;
let rumble;
let music;
let musicStep = 0;
let rustle;
let rustleTimer = 0;
let sniff;
let sniffTimer = -1;

// calm melody (C major pentatonic), 0 = pause
let melody = [
  523.25,
  659.25,
  783.99,
  659.25,
  880.0,
  783.99,
  659.25,
  587.33,
  523.25,
  587.33,
  659.25,
  783.99,
  659.25,
  587.33,
  523.25,
  0,
];

// grass tufts (3 blades each, like in cartoons)
let grassX = [60, 330, 420, 640, 700, 950, 280, 560];
let grassY = [400, 380, 560, 380, 580, 420, 590, 520];

async function setup() {
  createCanvas(1000, 600);

  for (let i = 0; i < 5; i++) {
    clouds.push({
      x: random(width),
      y: random(60, 200),
      size: random(60, 110),
      speed: random(0.3, 0.8),
      angle: random(TWO_PI),
    });
  }

  // 3 flowers at the start
  for (let i = 0; i < 3; i++) {
    addFlower();
  }
}

function draw() {
  // ending 1: bomb
  if (state == "endBlack") {
    background(0);
    drawQuote(
      255,
      '"Sometimes creation demands great sacrifice,',
      'but creating is always harder, and always better, than destroying."'
    );
    return;
  }

  // ending 2: patience
  if (state == "endWhite") {
    background(255);
    drawQuote(
      0,
      '"Patience is bitter, but its fruit is sweet."',
      "— Jean-Jacques Rousseau"
    );
    playMusic();
    return;
  }

  background(60, 180, 255);

  drawSun();
  drawClouds();
  drawMountain();

  // far hill behind the left one
  noStroke();
  fill(140, 200, 120);
  ellipse(380, 350, 500, 200);

  if (state == "falling") {
    bombSpeed = bombSpeed + 0.02;
    bombY = bombY + bombSpeed;

    // whistle goes lower and lower
    let f = map(bombY, -100, 330, 1400, 250, true);
    whistle.freq(f, 0.05);

    drawBomb(bombX, bombY);

    if (bombY > 330) {
      explode();
    }
  }

  if (state == "boom") {
    boomTimer = boomTimer + 1;
    drawMushroom();

    // after 3 seconds everything is black
    if (boomTimer > 180) {
      goBlack();
    }
  }

  drawHills();

  for (let i = 0; i < treeX.length; i++) {
    drawTree(treeX[i], treeY[i], treeSize[i]);
  }
  drawBush(300, 345, 1);

  // ground
  noStroke();
  fill(170, 225, 100);
  rect(0, 340, width, 260);

  drawGrass();

  for (let i = 0; i < flowers.length; i++) {
    drawFlower(flowers[i]);
  }

  drawMainFlower();
  drawBush(500, 470, 0.8);

  // new bee every 5 seconds
  if (state == "garden") {
    beeTimer = beeTimer + 1;
    if (beeTimer > beeInterval) {
      addBee();
      beeTimer = 0;
    }
  }

  for (let i = 0; i < bees.length; i++) {
    moveBee(bees[i]);
    drawBee(bees[i]);
  }

  drawButtons();

  // counter
  fill(0);
  noStroke();
  textAlign(CENTER, CENTER);
  textSize(22);
  text(clicks + " / " + clicksNeeded, greenX, greenY - 100);

  // timer
  if (state == "garden") {
    timeLeft = 60 - floor((millis() - startTime) / 1000);
    if (timeLeft <= 0) {
      goWhite();
    }
  }
  if (state != "start") {
    textSize(28);
    text(timeLeft, width / 2, 30);
  }

  updateSounds();

  if (state == "start") {
    fill(0, 120);
    rect(0, 0, width, height);
    fill(255);
    textSize(32);
    text("click to enter the garden", width / 2, height / 2);
  }
}

function drawQuote(col, line1, line2) {
  fill(col);
  noStroke();
  textAlign(CENTER, CENTER);
  textFont("Georgia");
  textStyle(ITALIC);
  textSize(26);
  text(line1, width / 2, height / 2 - 25);
  text(line2, width / 2, height / 2 + 25);
}

// ================= INTERACTION =================

function mousePressed() {
  if (state == "start") {
    userStartAudio(); // browser needs a click for sound
    startSounds();
    startTime = millis();
    state = "garden";
    return;
  }

  if (state != "garden") {
    return; // after the bomb nothing works
  }

  // green button
  if (dist(mouseX, mouseY, greenX, greenY) < btnSize / 2) {
    greenPressed = 8;
    clicks = clicks + 1;

    plink.freq(random(500, 900));
    plink.amp(0.3, 0.01);
    plinkTimer = 6;

    if (clicks >= clicksNeeded) {
      addFlower();
      clicks = 0;
      clicksNeeded = clicksNeeded + 1;
    }
  }

  // red button
  if (dist(mouseX, mouseY, redX, redY) < btnSize / 2) {
    redPressed = 8;
    state = "falling";
    whistle.amp(0.15, 0.3);
  }

  // trees = leaves rustle
  for (let i = 0; i < treeX.length; i++) {
    if (dist(mouseX, mouseY, treeX[i], treeY[i] - 20) < 60 * treeSize[i]) {
      rustleTimer = 40;
    }
  }

  // big flower = sniff
  if (dist(mouseX, mouseY, 500, 240) < 70) {
    sniffTimer = 0;
  }
}

function keyPressed() {
  // secret sun
  if (key == "s") {
    secretSun = !secretSun;
  }
  // restart for presenting
  if (key == "r") {
    location.reload();
  }
}

// ================= SCENE =================

function drawButtons() {
  stroke(0);
  strokeWeight(4);

  // red
  if (redPressed > 0) {
    fill(150, 0, 0);
    redPressed = redPressed - 1;
  } else {
    fill(230, 30, 30);
  }
  circle(redX, redY, btnSize);

  // green
  if (greenPressed > 0) {
    fill(0, 140, 30);
    greenPressed = greenPressed - 1;
  } else {
    fill(40, 210, 60);
  }
  circle(greenX, greenY, btnSize);

  noStroke();
  fill(255);
  textAlign(CENTER, CENTER);
  textSize(18);
  text("DESTROY", redX, redY);
  text("CREATE", greenX, greenY);
}

function drawSun() {
  push();
  translate(90, 80);

  // rays spinning
  stroke(255, 210, 0);
  strokeWeight(5);
  for (let i = 0; i < 16; i++) {
    let a = (TWO_PI / 16) * i + frameCount * 0.01;
    line(cos(a) * 65, sin(a) * 65, cos(a) * 95, sin(a) * 95);
  }

  // secret sun hehe
  if (secretSun == true) {
    imageMode(CENTER);
    image(sun, 0, 0, 130, 130);
    pop();
    return;
  }

  noStroke();
  fill(255, 220, 30);
  circle(0, 0, 120);

  // face
  fill(0);
  circle(-18, -10, 10);
  circle(18, -10, 10);
  if (state == "falling" || state == "boom") {
    ellipse(0, 22, 18, 24); // :O scared
  } else {
    noFill();
    stroke(0);
    strokeWeight(4);
    arc(0, 8, 50, 30, 0, PI); // smile
  }
  pop();
}

function drawClouds() {
  noStroke();
  fill(255);
  for (let i = 0; i < clouds.length; i++) {
    let c = clouds[i];
    c.x = c.x + c.speed;
    c.angle = c.angle + 0.02;
    if (c.x > width + 100) {
      c.x = -100;
    }
    let y = c.y + sin(c.angle) * 15; // up and down

    circle(c.x, y, c.size);
    circle(c.x + c.size * 0.5, y + 10, c.size * 0.8);
    circle(c.x - c.size * 0.5, y + 10, c.size * 0.8);
  }
}

function drawMountain() {
  noStroke();
  fill(120, 130, 160);
  triangle(420, 340, 580, 110, 740, 340);
  // snow
  fill(255);
  triangle(535, 175, 580, 110, 625, 175);
}

function drawHills() {
  noStroke();
  fill(110, 190, 80);
  ellipse(150, 380, 700, 260);
  fill(100, 180, 70);
  ellipse(850, 370, 700, 240);
}

function drawTree(x, y, s) {
  // shake when you click it
  let shake = 0;
  if (rustleTimer > 0) {
    shake = random(-2, 2);
  }

  noStroke();
  fill(110, 70, 40);
  rect(x - 11 * s, y, 22 * s, 120 * s);
  fill(60, 140, 50);
  circle(x + shake, y - 5 * s, 90 * s);
  circle(x - 35 * s + shake, y + 20 * s, 70 * s);
  circle(x + 35 * s + shake, y + 20 * s, 70 * s);
  circle(x + shake, y - 40 * s, 70 * s);
}

function drawBush(x, y, s) {
  noStroke();
  fill(70, 150, 60);
  circle(x - 25 * s, y, 45 * s);
  circle(x + 25 * s, y, 45 * s);
  circle(x, y - 15 * s, 50 * s);
}

function drawGrass() {
  stroke(80, 160, 50);
  strokeWeight(3);
  for (let i = 0; i < grassX.length; i++) {
    let x = grassX[i];
    let y = grassY[i];
    line(x, y, x - 8, y - 15);
    line(x, y, x, y - 20);
    line(x, y, x + 8, y - 15);
  }
}

// ================= FLOWERS =================

function addFlower() {
  let x = random(30, width - 30);
  let y = random(420, 590);

  // not on the buttons, not on the big flower, not on other flowers
  let tries = 0;
  while (badPlace(x, y) && tries < 200) {
    x = random(30, width - 30);
    y = random(420, 590);
    tries = tries + 1;
  }

  flowers.push({
    x: x,
    y: y,
    r: random(200, 255),
    g: random(80, 200),
    b: random(80, 255),
  });
}

function badPlace(x, y) {
  if (
    dist(x, y, redX, redY) < 130 ||
    dist(x, y, greenX, greenY) < 130 ||
    abs(x - 500) < 90
  ) {
    return true;
  }
  for (let i = 0; i < flowers.length; i++) {
    if (dist(x, y, flowers[i].x, flowers[i].y) < 55) {
      return true;
    }
  }
  return false;
}

function drawFlower(f) {
  // stem
  stroke(70, 150, 60);
  strokeWeight(4);
  line(f.x, f.y, f.x, f.y - 60);

  // petals = circles
  noStroke();
  fill(f.r, f.g, f.b);
  circle(f.x - 15, f.y - 60, 26);
  circle(f.x + 15, f.y - 60, 26);
  circle(f.x, f.y - 75, 26);
  circle(f.x, f.y - 45, 26);

  // middle
  fill(255, 210, 40);
  circle(f.x, f.y - 60, 18);
}

function drawMainFlower() {
  let sway = sin(frameCount * 0.03) * 10;
  let headX = 500 + sway;
  let headY = 240;

  // stem
  stroke(120, 180, 70);
  strokeWeight(14);
  line(500, 470, headX, headY);

  // leaves
  noStroke();
  fill(130, 190, 80);
  ellipse(460, 400, 80, 35);
  ellipse(545, 340, 80, 35);

  // petals
  fill(255);
  for (let i = 0; i < 6; i++) {
    let a = (TWO_PI / 6) * i;
    circle(headX + cos(a) * 45, headY + sin(a) * 45, 60);
  }

  // middle
  fill(240, 220, 110);
  circle(headX, headY, 50);
}

// ================= BEES =================

function addBee() {
  let bee = {
    x: random([-30, width + 30]), // from left or right
    y: random(80, 300),
    angle: random(TWO_PI),
    speed: random(0.02, 0.05),
    orbit: random(40, 120),
    freq: random(170, 260),
    osc: null,
  };

  // own buzz, 7% louder than the bee before
  if (bees.length < 14) {
    bee.osc = new p5.Oscillator("sawtooth");
    bee.osc.freq(bee.freq);
    bee.osc.amp(0);
    bee.osc.start();
    bee.osc.amp(beeVol, 1);
  }
  beeVol = beeVol * 1.07;

  bees.push(bee);
}

function moveBee(b) {
  // fly around the big flower
  b.angle = b.angle + b.speed;
  let goalX = 500 + cos(b.angle) * b.orbit;
  let goalY = 240 + sin(b.angle * 2) * b.orbit * 0.5;
  b.x = lerp(b.x, goalX, 0.03) + random(-1, 1);
  b.y = lerp(b.y, goalY, 0.03) + random(-1, 1);

  // wobbly buzz
  if (b.osc != null) {
    b.osc.freq(b.freq + sin(frameCount * 0.3) * 15, 0.05);
  }
}

function drawBee(b) {
  // wings
  noStroke();
  fill(255, 255, 255, 180);
  let flap = sin(frameCount * 0.9) * 5;
  ellipse(b.x - 4, b.y - 12, 14, 20 + flap);
  ellipse(b.x + 4, b.y - 12, 12, 18 + flap);

  // body
  fill(255, 200, 0);
  ellipse(b.x, b.y, 32, 22);
  stroke(0);
  strokeWeight(4);
  line(b.x - 5, b.y - 9, b.x - 5, b.y + 9);
  line(b.x + 4, b.y - 10, b.x + 4, b.y + 10);
}

// ================= BOMB =================

function drawBomb(x, y) {
  push();
  translate(x, y + sin(frameCount * 0.3) * 2);

  // fire on top
  noStroke();
  fill(255, random(80, 160), 0);
  triangle(-12, -50, 12, -50, random(-6, 6), -90 - random(20));
  fill(255, 230, 0);
  triangle(-6, -50, 6, -50, random(-3, 3), -70 - random(10));

  // fins
  fill(60);
  triangle(-22, -45, -8, -45, -8, -20);
  triangle(22, -45, 8, -45, 8, -20);
  rect(-10, -50, 20, 15);

  // body
  fill(40);
  ellipse(0, 0, 50, 90);
  fill(220, 20, 20);
  arc(0, 0, 50, 90, 0, PI, CHORD); // red nose

  // radiation sign
  fill(255, 210, 0);
  circle(0, -10, 32);
  fill(0);
  for (let i = 0; i < 3; i++) {
    let a = (TWO_PI / 3) * i - HALF_PI;
    arc(0, -10, 28, 28, a - 0.5, a + 0.5, PIE);
  }
  fill(255, 210, 0);
  circle(0, -10, 8);
  fill(0);
  circle(0, -10, 5);
  pop();
}

function drawMushroom() {
  // grows for 1.5 seconds
  let s = map(boomTimer, 0, 90, 0.1, 1, true);
  noStroke();
  fill(255, 140, 30);
  rect(bombX - 25 * s, 330 - 220 * s, 50 * s, 220 * s);
  fill(255, 100, 30);
  circle(bombX - 60 * s, 330 - 230 * s, 120 * s);
  circle(bombX + 60 * s, 330 - 230 * s, 120 * s);
  circle(bombX, 330 - 260 * s, 140 * s);
}

// ================= SOUND =================

function startSounds() {
  plink = new p5.Oscillator("sine");
  plink.amp(0);
  plink.start();

  whistle = new p5.Oscillator("sine");
  whistle.amp(0);
  whistle.start();

  boomNoise = new p5.Noise("brown");
  boomNoise.amp(0);
  boomNoise.start();

  rumble = new p5.Oscillator("sine");
  rumble.freq(45);
  rumble.amp(0);
  rumble.start();

  music = new p5.Oscillator("triangle");
  music.amp(0);
  music.start();

  rustle = new p5.Noise("pink");
  rustle.amp(0);
  rustle.start();

  sniff = new p5.Noise("white");
  sniff.amp(0);
  sniff.start();
}

function updateSounds() {
  // plink off after a few frames
  if (plinkTimer > 0) {
    plinkTimer = plinkTimer - 1;
    if (plinkTimer == 0) {
      plink.amp(0, 0.1);
    }
  }

  if (state == "garden" || state == "falling") {
    playMusic();
  }

  // leaves: noise that jumps up and down
  if (rustleTimer > 0) {
    rustle.amp(random(0, 0.3), 0.02);
    rustleTimer = rustleTimer - 1;
    if (rustleTimer == 0) {
      rustle.amp(0, 0.1);
    }
  }

  // sniff: two short sniffs + one long breath in (made with sin)
  if (sniffTimer >= 0) {
    let t = sniffTimer;
    let a = 0;
    if (t < 12) {
      a = sin((t / 12) * PI);
    } else if (t >= 18 && t < 30) {
      a = sin(((t - 18) / 12) * PI);
    } else if (t >= 36 && t < 90) {
      a = sin(((t - 36) / 54) * PI);
    }
    sniff.amp(a * 0.12, 0.02);
    sniffTimer = sniffTimer + 1;
    if (sniffTimer > 90) {
      sniffTimer = -1;
    }
  }
}

function playMusic() {
  // one note every 30 frames (half a second)
  if (frameCount % 30 == 0) {
    let note = melody[musicStep];
    if (note > 0) {
      music.freq(note);
      music.amp(0.08, 0.05);
    }
    musicStep = (musicStep + 1) % melody.length;
  }
  // note fades a bit, so it sounds soft
  if (frameCount % 30 == 20) {
    music.amp(0.01, 0.2);
  }
}

function explode() {
  state = "boom";
  whistle.amp(0, 0.05);
  music.amp(0, 0.1);
  boomNoise.amp(1, 0.02);
  rumble.amp(0.9, 0.02);
}

function silence() {
  plink.amp(0, 0.3);
  whistle.amp(0, 0.3);
  boomNoise.amp(0, 0.3);
  rumble.amp(0, 0.3);
  rustle.amp(0, 0.3);
  sniff.amp(0, 0.3);
  for (let i = 0; i < bees.length; i++) {
    if (bees[i].osc != null) {
      bees[i].osc.amp(0, 0.3);
    }
  }
}

// ending 1
function goBlack() {
  state = "endBlack";
  silence();
  music.amp(0, 0.3);
}

// ending 2 (music keeps playing)
function goWhite() {
  state = "endWhite";
  silence();
}
