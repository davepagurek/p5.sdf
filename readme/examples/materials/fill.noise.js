let shape

function setup() {
  createCanvas(200, 200, WEBGL)
  shape = buildSDF(() => {
    fill(p => lerpColor(
      color(30, 60, 160),
      color(255, 200, 120),
      noise(p * 0.04)
    ))
    sphere(70)
  })
}

function draw() {
  background(30)
  orbitControl()
  ambientLight(70)
  directionalLight(200, 200, 200, 0.3, 0.6, -1)
  shape.draw()
}
