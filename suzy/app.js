// Compiled from app.coffee (CoffeeScript 1.10.0)
(function() {
  var bg, btnClose, btnMonitor, changeSuzyState, constraints, empty, fill, i, iconCalm, j, k, l, led, ledGrid, leds, monitorScreen, proxy, radiusInner, radiusOuter, randomInt, ring, suzyBaseOff, suzyBaseOn, suzyHat, suzyHatContainer, suzyHatLightingOff, suzyHatLightingOn, suzyOnLayers, suzyScreen, svgPath, ui, viewBox, yEnd;

  Framer.Info = {
    title: "Suzy Snooze",
    author: "Giles Perry",
    twitter: "giles_perry",
    description: "Drag Suzy's hat to start and stop her Sleep Cycle."
  };

  Framer.Extras.Hints.disable();

  Canvas.backgroundColor = "#F9F9F9";

  Screen.backgroundColor = "#DC4513";

  bg = new BackgroundLayer({
    backgroundColor: "#2B0F09",
    opacity: 0
  });

  suzyScreen = new Layer({
    width: 750,
    height: 1334,
    backgroundColor: "transparent"
  });

  suzyBaseOff = new Layer({
    width: 708,
    height: 418,
    x: Align.center,
    y: 830,
    image: "images/suzyBaseOff.png",
    parent: suzyScreen
  });

  suzyBaseOn = new Layer({
    width: 708,
    height: 418,
    x: Align.center,
    y: 830,
    image: "images/suzyBaseOn.png",
    opacity: 0,
    parent: suzyScreen
  });

  suzyHatContainer = new Layer({
    width: 658,
    height: 825,
    x: Align.center,
    y: 93,
    opacity: 1,
    backgroundColor: "rgba(0,0,0,0)",
    parent: suzyScreen
  });

  constraints = new Layer({
    width: 658,
    height: 895,
    x: Align.center,
    y: 93,
    backgroundColor: "rgba(0,0,0,0)",
    parent: suzyScreen
  });

  suzyHatLightingOff = new Layer({
    width: 658,
    height: 825,
    image: "images/suzyHatLightingOff.png",
    parent: suzyHatContainer
  });

  suzyHatLightingOn = new Layer({
    width: 658,
    height: 825,
    image: "images/suzyHatLightingOn.png",
    parent: suzyHatContainer,
    opacity: 0
  });

  suzyHat = new Layer({
    width: 658,
    height: 825,
    image: "images/suzyHat.png",
    parent: suzyHatContainer
  });

  ledGrid = new Layer({
    width: 704,
    height: 904,
    backgroundColor: "rgba(0,0,0,0)",
    x: Align.center,
    parent: suzyHatContainer,
    opacity: 0,
    y: -30
  });

  leds = [];

  for (i = k = 0; k <= 3; i = ++k) {
    for (j = l = 0; l <= 5; j = ++l) {
      led = new Layer({
        width: 404,
        height: 404,
        image: "images/led.png",
        y: 100 * j,
        x: 100 * i,
        parent: ledGrid
      });
      led.states.add({
        off: {
          opacity: 0
        }
      });
      leds.push(led);
    }
  }

  viewBox = 582;

  radiusInner = 198;

  radiusOuter = 207;

  svgPath = "<svg viewBox=\"0 0 " + viewBox + " " + viewBox + "\" fill=\"#DC4513\">\n\n  <defs>\n    <mask id=\"hole\">\n      <rect width=\"100%\" height=\"100%\" fill=\"white\"/>\n      <circle\n        r=\"" + radiusInner + "\"\n        cx=\"50%\"\n        cy=\"50%\"\n        fill=\"black\"/>\n    </mask>\n  </defs>\n  <g>\n  <circle id=\"ring\" \n    r=\"" + radiusOuter + "\"\n    cx=\"50%\"\n    cy=\"50%\"\n    mask=\"url(#hole)\"/>\n  </g>\n  </svg>";

  monitorScreen = new Layer({
    width: 750,
    height: 1334,
    opacity: 0,
    backgroundColor: "rgba(43,15,9,0.8)"
  });

  iconCalm = new Layer({
    width: 142,
    height: 114,
    image: "images/iconCalm.png",
    y: 610,
    x: 304,
    parent: monitorScreen
  });

  ring = new Layer({
    width: viewBox,
    height: viewBox,
    backgroundColor: "transparent",
    html: svgPath,
    parent: monitorScreen
  });

  ring.center();

  ring.radiusOuter = radiusOuter;

  monitorScreen.states.add({
    monitorOn: {
      opacity: 1
    }
  });

  monitorScreen.states.animationOptions = {
    time: .25
  };

  proxy = new Layer({
    visible: false,
    x: 0
  });

  proxy.on('change:x', function() {
    var offset;
    offset = Utils.modulate(this.x, [0, 100], [ring.radiusOuter, viewBox / 2]);
    return ring.box.setAttribute('r', offset);
  });

  fill = new Animation({
    layer: proxy,
    properties: {
      x: 100
    },
    curve: 'spring(50,24,0)'
  });

  empty = fill.reverse();

  fill.on(Events.AnimationEnd, empty.start);

  empty.on(Events.AnimationEnd, fill.start);

  Utils.domComplete(function() {
    ring.box = document.querySelector("#ring");
    return fill.start();
  });

  ui = new Layer({
    width: 88,
    height: 88,
    y: 1192,
    x: 618,
    backgroundColor: "transparent",
    opacity: 0
  });

  btnMonitor = new Layer({
    width: 88,
    height: 88,
    image: "images/btnMonitor.png",
    parent: ui
  });

  btnClose = new Layer({
    width: 88,
    height: 88,
    image: "images/btnClose.png",
    parent: ui,
    opacity: 0
  });

  ui.states.add({
    suzyOn: {
      opacity: 1
    }
  });

  btnMonitor.states.add({
    monitorOn: {
      opacity: 0
    }
  });

  btnClose.states.add({
    monitorOn: {
      opacity: 1
    }
  });

  ui.states.animationOptions = {
    time: .25
  };

  btnMonitor.states.animationOptions = {
    time: .25
  };

  btnClose.states.animationOptions = {
    time: .25
  };

  yEnd = constraints.y + constraints.height - suzyHatContainer.height;

  bg.states.add({
    suzyOn: {
      opacity: 0.90
    }
  });

  suzyBaseOn.states.add({
    suzyOn: {
      opacity: 1
    }
  });

  suzyBaseOff.states.add({
    suzyOn: {
      opacity: 0
    }
  });

  suzyHatLightingOn.states.add({
    suzyOn: {
      opacity: 1
    }
  });

  suzyHatLightingOff.states.add({
    suzyOn: {
      opacity: 0
    }
  });

  ledGrid.states.add({
    suzyOn: {
      opacity: 1
    }
  });

  suzyHatContainer.states.add({
    suzyOn: {
      y: yEnd - 20
    }
  });

  suzyOnLayers = [bg, suzyBaseOn, suzyBaseOff, suzyHatLightingOn, suzyHatLightingOff, ledGrid, suzyHatContainer, ui];

  suzyHatContainer.draggable.enabled = true;

  suzyHatContainer.draggable.horizontal = false;

  suzyHatContainer.draggable.constraints = constraints.frame;

  suzyHatContainer.draggable.overdrag = false;

  suzyHatContainer.onDragEnd(function() {
    var layer, len, m, results;
    if (suzyHatContainer.y >= yEnd) {
      results = [];
      for (m = 0, len = suzyOnLayers.length; m < len; m++) {
        layer = suzyOnLayers[m];
        results.push(layer.states.next());
      }
      return results;
    } else {
      return suzyHatContainer.states["switch"](suzyHatContainer.states.current);
    }
  });

  changeSuzyState = function(stateName) {
    var layer, len, m, results;
    results = [];
    for (m = 0, len = suzyOnLayers.length; m < len; m++) {
      layer = suzyOnLayers[m];
      results.push(layer.states["switch"](stateName));
    }
    return results;
  };

  randomInt = function(lower, upper) {
    var ref, ref1;
    if (upper == null) {
      ref = [0, lower], lower = ref[0], upper = ref[1];
    }
    if (lower > upper) {
      ref1 = [upper, lower], lower = ref1[0], upper = ref1[1];
    }
    return Math.floor(Math.random() * (upper - lower + 1) + lower);
  };

  Utils.delay(2, function() {
    return changeSuzyState("suzyOn");
  });

  Utils.interval(0.1, function() {
    var index, opacity;
    index = randomInt(0, leds.length - 1);
    opacity = leds[index].opacity;
    if ((opacity === 1) || (opacity === 0)) {
      return leds[index].states.next();
    }
  });

  ui.onTap(function(event, layer) {
    if (ui.states.current === "suzyOn") {
      if (monitorScreen.states.current === "default") {
        btnClose.states["switch"]("monitorOn");
        btnMonitor.states["switch"]("monitorOn");
        monitorScreen.states["switch"]("monitorOn");
        return suzyScreen.blur = 20;
      } else {
        suzyScreen.blur = 0;
        btnClose.states["switch"]("default");
        btnMonitor.states["switch"]("default");
        return monitorScreen.states["switch"]("default");
      }
    }
  });

}).call(this);
