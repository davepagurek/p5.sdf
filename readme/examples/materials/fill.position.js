let shape

function setup() {
  createCanvas(200, 200, WEBGL)
  shape = buildSDF(() => {
    smoothUnion(30)

    push()
    translate(-30, 0, 0)
    fill(p => lerpColor(
      color(255, 80, 80),
      color(80, 80, 255),
      p.y / 100 + 0.5
    ))
    sphere(50)
    pop()

    push()
    translate(45, 0, 0)
    rotateZ(PI / 4)
    fill(p => 127 + 127 * sin(p.x * 0.3))
    box(45)
    pop()
  })
}

function draw() {
  background(30)
  orbitControl()
  ambientLight(70)
  directionalLight(200, 200, 200, 0.3, 0.6, -1)
  shape.draw()
}
