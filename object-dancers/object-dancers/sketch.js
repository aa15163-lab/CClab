/*
  Check our the GOAL and the RULES of this exercise at the bottom of this file.
  
  After that, follow these steps before you start coding:

  1. rename the dancer class to reflect your name (line 35).
  2. adjust line 20 to reflect your dancer's name, too.
  3. run the code and see if a square (your dancer) appears on the canvas.
  4. start coding your dancer inside the class that has been prepared for you.
  5. have fun.
*/

let dancer;

function setup() {
  // no adjustments in the setup function needed...
  createCanvas(windowWidth, windowHeight);

  // ...except to adjust the dancer's name on the next line:
  dancer = new Dancemonkey (width / 2, height / 2);
}

function draw() {
  // you don't need to make any adjustments inside the draw loop
  background(0);
  drawFloor(); // for reference only
  

  dancer.update();
  dancer.display();
}

// You only code inside this class.
// Start by giving the dancer your name, e.g. LeonDancer.
class Dancemonkey {
  constructor(startX, startY) {
    this.x = startX;
    this.y = startY;

    // add properties for your dancer here:
    //..
    //..
    //..
  }
  update() {
    // update properties here to achieve
    // your dancer's desired moves and behaviour
  }
  display() {
    
    // the push and pop, along with the translate 
    // places your whole dancer object at this.x and this.y.
    // you may change its position on line 19 to see the effect.
    push();
    translate(this.x, this.y);
    

    // ******** //
    // ⬇️ draw your dancer from here ⬇️
push();
translate(-200,-140)
 beginShape();
    fill(115, 111, 112);
  strokeWeight(3)
vertex(100, 70); //1 — upper left
vertex(300, 70);  //2
vertex(300, 200); //3 — upper right
vertex(240, 240); //4 — lower right
vertex(160, 240); //5
vertex(100, 200); //6 — lower left
endShape(CLOSE);
  square(120, 240, 160)
  rect(280, 250, 50, 150)
  rect(70, 250, 50, 150)

    fill(74, 68, 69)
  square(185, 180, 30)
    line(190, 195, 210, 195)
  line(width/2, 320,width/2, 380 )
  line(180, 340, 220, 340)
  line(180, 360, 220, 360)
  line(180, 380, 220, 380)
  line(140, 310, 190, 310)
  line(210, 310, 260, 310)

  fill(250)
  rect(130, 120, 40, 10);
  rect(225, 120, 40, 10);

  fill(0)
  rect(100, 50, 200, 30)

  line(120, 190, 165, 220)
  line(280, 190, 245, 220)

  fill(0)
  triangle(0, 0, 0, 60, 60, 0)
  triangle(400, 0, 340, 0, 400, 60)
  triangle(0, 400, 0, 340, 60, 400)
  triangle(400, 400, 340, 400, 400, 340)

pop();





    // ⬆️ draw your dancer above ⬆️
    // ******** //

    // the next function draws a SQUARE and CROSS
    // to indicate the approximate size and the center point
    // of your dancer.
    // it is using "this" because this function, too, 
    // is a part if your Dancer object.
    // comment it out or delete it eventually.
    this.drawReferenceShapes()

    pop();
  }
  drawReferenceShapes() {
    noFill();
    stroke(255, 0, 0);
    line(-5, 0, 5, 0);
    line(0, -5, 0, 5);
    stroke(255);
    rect(-100, -100, 200, 200);
    fill(255);
    stroke(0);
  }
}



/*
GOAL:
The goal is for you to write a class that produces a dancing being/creature/object/thing. In the next class, your dancer along with your peers' dancers will all dance in the same sketch that your instructor will put together. 

RULES:
For this to work you need to follow one rule: 
  - Only put relevant code into your dancer class; your dancer cannot depend on code outside of itself (like global variables or functions defined outside)
  - Your dancer must perform by means of the two essential methods: update and display. Don't add more methods that require to be called from outside (e.g. in the draw loop).
  - Your dancer will always be initialized receiving two arguments: 
    - startX (currently the horizontal center of the canvas)
    - startY (currently the vertical center of the canvas)
  beside these, please don't add more parameters into the constructor function 
  - lastly, to make sure our dancers will harmonize once on the same canvas, please don't make your dancer bigger than 200x200 pixels. 
*/