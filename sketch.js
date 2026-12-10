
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
  //parent createCanvas to canvas for html
  var canvas = createCanvas(1400,800);
  canvas.parent('sketch-holder');
//pre-load images
  b1 = await loadImage('./assets/Bu1.png');
  b2 = await loadImage('./assets/Bu2.png');
  backG = await loadImage('./assets/back.png');
  bench = await loadImage('./assets/bench.png');
  b3 = await loadImage('./assets/Bud3.png');
  light = await loadImage('./assets/lightu.png');

  currentBil = b1;
}

//main function that draws everything
function draw(){
  //image background
  background(50);
  image(backG,0,0,width, height);
  
  drawRoads();
  buildingSide();
  strokeWeight(15);
}

//This function makes the repository to select buildings
function buildingSide(){
  fill(160);
  push();
  stroke(130);
  rect(-15,-15,300,height+30);
  pop();
  //places the images
  image(b1,30,50,200,200);
  image(b2,40,250,200,200);
  image(light,-130,500,400,400);
  image(b3,30,430,200,200);
  image(bench,-10,500,400,400);

  //for loop that keeps the buildings added to the array from going away
  for (let i = 0; i < buildings.length; i++){
    image(buildings[i][0],buildings[i][1],buildings[i][2], 200,200);
  }

  //allows the selected building to follow the mouse
  if (buildMode == 1 && mouseX > 300){
    image(currentBil,mouseX-100,mouseY-100,200,200);
  }

}

//function that controls the keybinds
function keyPressed (){
  //'R' simply stops the line from drawing from the last point click on
  if (key === 'r') {
    firstPoint = false;
  }
  //'C' deletes everything in roads  and buildings arrays
  if (key === 'c'){
    roads = [];
    buildings = [];
  }
  //'B' simply turns building mode on and off, 0 means no buildings (so roads are placed instead)
  //when buildMode equals 1, buildings are placed instead of roads
  if (key == "b"){
    if (buildMode == 0){
      buildMode = 1;
    } else{
      buildMode = 0;
    }
  }
}

//function that makes the roads
function drawRoads(){
  for (let i = 0; i < roads.length; i++){
    //roads are made of overlapped lines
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

  //contains the lines for the road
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
  //build mode equals 0, roads are activated
  if (buildMode == 0){
    //if there is no first point for the road, this starts one
    if (!firstPoint){
      roadStartX = mouseX;
     roadStartY = mouseY;
     firstPoint = true;
   } else {//if there is a first point, this continues from it
     let lineX1 = roadStartX;
     let lineY1 = roadStartY;
     let lineX2 = mouseX;
     let lineY2 = mouseY;
    //adds roads to array
     roads.push([lineX1, lineY1, lineX2, lineY2]);

     roadStartX = mouseX;
     roadStartY = mouseY;

    }
  }
    //buildMode equals 1, buildings are placed
  if (buildMode == 1 && mouseX > 300){
    let buildN = currentBil;
    //adds buildings to the array
    buildings.push([buildN,mouseX-100,mouseY-100]);
  } else if (buildMode == 1 && mouseX < 300){
    //allows selection of buildings in repository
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
