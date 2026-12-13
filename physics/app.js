// Compiled from app.coffee (CoffeeScript 1.10.0)
(function() {
  var Attraction, Behaviour, Collision, ConstantForce, EdgeBounce, EdgeWrap, Euler, Gravity, ImprovedEuler, Integrator, Particle, Physics, Spring, Vector, Verlet, Wander, avoid, avoidLayer, background, ball, balls, blue, collision, colourCycler, colours, frameRate, green, i, j, lightGrey, orange, particle, physics, pink, position, pullToCenter, red, ref, yellow;

  ref = require('coffeePhysics'), Integrator = ref.Integrator, Euler = ref.Euler, ImprovedEuler = ref.ImprovedEuler, Verlet = ref.Verlet, Particle = ref.Particle, Physics = ref.Physics, Vector = ref.Vector, Spring = ref.Spring, Behaviour = ref.Behaviour, Attraction = ref.Attraction, Collision = ref.Collision, ConstantForce = ref.ConstantForce, EdgeBounce = ref.EdgeBounce, EdgeWrap = ref.EdgeWrap, Wander = ref.Wander, Gravity = ref.Gravity;

  red = new Color("rgba(224,32,36,1)");

  orange = new Color("rgba(255,128,21,1)");

  yellow = new Color("rgba(255,224,0,1)");

  green = new Color("rgba(55,191,0,1)");

  blue = new Color("rgba(0,150,212,1)");

  pink = new Color("rgba(213,45,177,1)");

  lightGrey = new Color("rgba(239,239,239,1)");

  colours = [red, orange, yellow, green, blue, pink];

  colourCycler = Utils.cycle(colours);

  background = new BackgroundLayer({
    backgroundColor: lightGrey
  });

  physics = new Physics();

  physics.integrator = new Verlet();

  collision = new Collision();

  avoid = new Attraction();

  pullToCenter = new Attraction();

  pullToCenter.target.x = Screen.width / 2;

  pullToCenter.target.y = Screen.height / 2;

  pullToCenter.strength = 120;

  avoid.setRadius(100);

  avoid.strength = -1000;

  avoidLayer = new Layer({
    borderRadius: 100,
    size: 100,
    opacity: 0.30
  });

  avoidLayer.center();

  avoidLayer.draggable.enabled = true;

  avoidLayer.draggable.constraints = {
    x: 0,
    y: 0,
    width: Screen.width,
    height: Screen.height
  };

  balls = [];

  for (i = j = 0; j <= 200; i = ++j) {
    particle = new Particle(Utils.randomNumber(.1, 1));
    position = new Vector(Utils.randomNumber(0, Screen.width), Utils.randomNumber(0, Screen.height));
    particle.setRadius(particle.mass * 10);
    particle.moveTo(position);
    particle.behaviours.push(avoid, pullToCenter, collision);
    collision.pool.push(particle);
    physics.particles.push(particle);
    ball = new Layer({
      x: particle.pos.x - particle.radius,
      y: particle.pos.y - particle.radius,
      size: particle.radius * 2,
      borderRadius: particle.radius,
      backgroundColor: colourCycler()
    });
    ball.particle = particle;
    balls.push(ball);
  }

  frameRate = 1 / 60;

  Utils.interval(frameRate, function() {
    var k, len, results;
    avoid.target.x = avoidLayer.x + 50;
    avoid.target.y = avoidLayer.y + 50;
    physics.step();
    results = [];
    for (i = k = 0, len = balls.length; k < len; i = ++k) {
      ball = balls[i];
      ball.x = ball.particle.pos.x - ball.particle.radius;
      results.push(ball.y = ball.particle.pos.y - ball.particle.radius);
    }
    return results;
  });

}).call(this);
