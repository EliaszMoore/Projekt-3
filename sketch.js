
//Eliaas Moore

let img
//Image, Colour, and Alpha exercise 
async function setup() {
  createCanvas(950,600)
  //Image load
  img = await loadImage('assets/one.jpg')
  background(50)
  image(img,0,0,950,600)
}

function draw() {
  //yellow side
  fill(255,232,0,80)
  //noStroke()
  quad(285,-20,597,279,596,508,289,492)
  //pink side
  fill(255,72,176,80)
  quad(62,10,285,-20,289,492,52,495)
  //blue lines
  fill(0, 120, 191,80)
  quad(301,-20,336,-5,336,498,301,492)
  quad(383,42,407,66,407,500,383,497)
  quad(443,104,460,121,460,501,443,499)
  quad(487,150,500,162,500,504,487,502)
  quad(523,185,534,198,534,506,523,503)
  quad(552,217,561,226,561,508,552,506)
  qaud(576,241,584,250,584,510,576,508)
  //yellow line
  fill(255,232,0,80)
  quad(71,9,165,-5,162,493,65,494)

}



