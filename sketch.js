
//Eliaas Moore

//for buildings
let b1;
let b2;
let b3;
let light;
let bench;
let backG;
let buildings = [];
let currentImg;
let buildMode;
let currentBil;
//for road
let roadStartX = 0;
let roadStartY = 0;
let roads = [];
let firstPoint = false
let roadMode;

async function setup() {
  var canvas = createCanvas(1400,800);
  canvas.parent('sketch-holder');

  b1 = await loadImage('./assets/Bu1.png');
  b2 = await loadImage('./assets/Bu2.png');
  backG = await loadImage('./assets/back.png');
  bench = await loadImage('./assets/bench.png');
  b3 = await loadImage('./assets/Bud3.png');
  light = await loadImage('./assets/lightu.png');

  currentBil = b1;
}

function draw(){
  background(50);
  image(backG,0,0,width, height);
  
  drawRoads();
  buildingSide();
  strokeWeight(15);
}

function buildingSide(){
  fill(160);
  push();
  stroke(130);
  rect(-15,-15,300,height+30);
  pop();
  image(b1,30,50,200,200);
  image(b2,40,250,200,200);
  image(light,-130,500,400,400);
  image(b3,30,430,200,200);
  image(bench,-10,500,400,400);

  for (let i = 0; i < buildings.length; i++){
    image(buildings[i][0],buildings[i][1],buildings[i][2], 200,200);
  }

  if (buildMode == 1 && mouseX > 300){
    image(currentBil,mouseX-100,mouseY-100,200,200);
  }

}

function keyPressed (){
  if (key === 'r') {
    firstPoint = false;
  }
  if (key === 'c'){
    roads = [];
    buildings = [];
  }
  if (key == "b"){
    if (buildMode == 0){
      buildMode = 1;
    } else{
      buildMode = 0;
    }
  }
}

function drawRoads(){
  for (let i = 0; i < roads.length; i++){
    push();
    strokeWeight(25);
    stroke(100);
    line(roads[i][0], roads[i][1], roads[i][2], roads[i][3]);
    pop();
    push();
    strokeWeight(20);
    line(roads[i][0], roads[i][1], roads[i][2], roads[i][3]);
    pop();
    push();
    strokeWeight(5);
    stroke('white');
    line(roads[i][0], roads[i][1], roads[i][2], roads[i][3]);
    pop();
    push();
    strokeWeight(2);
    line(roads[i][0], roads[i][1], roads[i][2], roads[i][3]);
    pop();
  }

  if (firstPoint){
    push();
    strokeWeight(25);
    stroke(100);
    line(roadStartX, roadStartY, mouseX, mouseY);
    pop();
    push();
    strokeWeight(20);
    line(roadStartX, roadStartY, mouseX, mouseY);
    pop();
    push();
    strokeWeight(6);
    stroke('white');
    line(roadStartX, roadStartY, mouseX, mouseY);
    pop();
    push();
    strokeWeight(2);
    line(roadStartX, roadStartY, mouseX, mouseY);
    pop();
  }
}

function mousePressed(){
  if (buildMode == 0){
    if (!firstPoint){
      roadStartX = mouseX;
     roadStartY = mouseY;
     firstPoint = true;
   } else {
     let lineX1 = roadStartX;
     let lineY1 = roadStartY;
     let lineX2 = mouseX;
     let lineY2 = mouseY;

     roads.push([lineX1, lineY1, lineX2, lineY2]);

     roadStartX = mouseX;
     roadStartY = mouseY;

    }
  }

  if (buildMode == 1 && mouseX > 300){
    let buildN = currentBil;
    buildings.push([buildN,mouseX-100,mouseY-100]);
  } else if (buildMode == 1 && mouseX < 300){
    if (mouseY > 50 && mouseY < 250){
      currentBil = b1;
    } else if (mouseY > 250 && mouseY < 450){
      currentBil = b2;
    }else if (mouseY > 450 && mouseY < 600){
      currentBil = b3;
    }else if (mouseY > 600 && mouseX < 150){
      currentBil = light;
    }else if (mouseY > 600 && mouseX < 300){
      currentBil = bench;
    }
  }
}
