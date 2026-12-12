# Project Info
# This info is presented in a widget when you share.
# http://framerjs.com/docs/#info.info

Framer.Info =
	title: "Suzy Snooze"
	author: "Giles Perry"
	twitter: "giles_perry"
	description: "Drag Suzy's hat to start and stop her Sleep Cycle."

Framer.Extras.Hints.disable()

Canvas.backgroundColor = "#F9F9F9"
Screen.backgroundColor = "#DC4513"

# Create suzyScreen layers

bg = new BackgroundLayer
	backgroundColor: "#2B0F09"
	opacity: 0

suzyScreen = new Layer
	width: 750
	height: 1334
	backgroundColor: "transparent"

suzyBaseOff = new Layer
	width: 708
	height: 418
	x: Align.center
	y: 830
	image: "images/suzyBaseOff.png"
	parent: suzyScreen

suzyBaseOn = new Layer
	width: 708
	height: 418
	x: Align.center
	y: 830
	image: "images/suzyBaseOn.png"
	opacity: 0
	parent: suzyScreen

suzyHatContainer = new Layer
	width: 658
	height: 825
	x: Align.center
	y: 93
	opacity: 1
	backgroundColor: "rgba(0,0,0,0)"
	parent: suzyScreen

constraints = new Layer
	width: 658
	height: 895
	x: Align.center
	y: 93
	backgroundColor: "rgba(0,0,0,0)"
	parent: suzyScreen

suzyHatLightingOff = new Layer
	width: 658
	height: 825
	image: "images/suzyHatLightingOff.png"
	parent: suzyHatContainer

suzyHatLightingOn = new Layer
	width: 658
	height: 825
	image: "images/suzyHatLightingOn.png"
	parent: suzyHatContainer
	opacity: 0

suzyHat = new Layer
	width: 658
	height: 825
	image: "images/suzyHat.png"
	parent: suzyHatContainer

ledGrid = new Layer
	width: 704
	height: 904
	backgroundColor: "rgba(0,0,0,0)"
	x: Align.center
	parent: suzyHatContainer
	opacity: 0
	y: -30

# Create grid of LED layers

leds = []

for i in [0..3]
	for j in [0..5]
		led = new Layer
			width: 404
			height: 404
			image: "images/led.png"
			y: 100*j
			x: 100*i
			parent: ledGrid
		led.states.add
			off:
				opacity: 0
		# after creating each led layer add it to an array
		leds.push led

# leds = ledGrid.children # Create an array containing the led layers


# Create monitorScreen layers

viewBox = 582
radiusInner = 198
radiusOuter = 207

svgPath = """
<svg viewBox="0 0 #{viewBox} #{viewBox}" fill="#DC4513">

  <defs>
    <mask id="hole">
      <rect width="100%" height="100%" fill="white"/>
      <circle
        r="#{radiusInner}"
        cx="50%"
        cy="50%"
        fill="black"/>
    </mask>
  </defs>
  <g>
  <circle id="ring" 
    r="#{radiusOuter}"
    cx="50%"
    cy="50%"
    mask="url(#hole)"/>
  </g>
  </svg>"""

monitorScreen = new Layer
	width: 750
	height: 1334
	opacity: 0
	backgroundColor: "rgba(43,15,9,0.8)"

iconCalm = new Layer
	width: 142
	height: 114
	image: "images/iconCalm.png"
	y: 610
	x: 304
	parent: monitorScreen

ring = new Layer
  width:  viewBox
  height: viewBox
  backgroundColor: "transparent"
  html: svgPath
  parent: monitorScreen

ring.center() 
ring.radiusOuter = radiusOuter

monitorScreen.states.add
	monitorOn:
		opacity: 1

monitorScreen.states.animationOptions =
		time: .25


# Create proxy
proxy = new Layer
	visible: false
	x: 0

proxy.on 'change:x', ->
  offset = Utils.modulate(@.x, [0, 100], [ring.radiusOuter, viewBox/2])
  ring.box.setAttribute 'r', offset 

# Create animation
fill = new Animation
    layer: proxy
    properties: x: 100
    curve: 'spring(50,24,0)'

empty = fill.reverse()

fill.on(Events.AnimationEnd, empty.start)
empty.on(Events.AnimationEnd, fill.start)

# Run animation
Utils.domComplete ->
  ring.box = document.querySelector("#ring")
  fill.start()

# Create UI control layer

ui = new Layer
	width: 88
	height: 88
	y: 1192
	x: 618
	backgroundColor: "transparent"
	opacity: 0

btnMonitor = new Layer
	width: 88
	height: 88
	image: "images/btnMonitor.png"
	parent: ui

btnClose = new Layer
	width: 88
	height: 88
	image: "images/btnClose.png"
	parent: ui
	opacity: 0

ui.states.add
	suzyOn:
		opacity: 1

btnMonitor.states.add
	monitorOn:
		opacity: 0

btnClose.states.add
	monitorOn:
		opacity: 1

ui.states.animationOptions =
		time: .25

btnMonitor.states.animationOptions =
		time: .25

btnClose.states.animationOptions =
		time: .25

# Calculate y value at end of constraint
yEnd = constraints.y + constraints.height - suzyHatContainer.height

# Define layer states

bg.states.add
	suzyOn:
		opacity: 0.90

suzyBaseOn.states.add
	suzyOn:
		opacity: 1

suzyBaseOff.states.add
	suzyOn:
		opacity: 0

suzyHatLightingOn.states.add
	suzyOn:
		opacity: 1

suzyHatLightingOff.states.add
	suzyOn:
		opacity: 0

ledGrid.states.add
	suzyOn:
		opacity: 1

suzyHatContainer.states.add
	suzyOn:
		y: yEnd - 20

# Create an array of all the layers that have a suzyOn state
suzyOnLayers = [bg, suzyBaseOn, suzyBaseOff, suzyHatLightingOn, suzyHatLightingOff, ledGrid, suzyHatContainer, ui]

# Enable dragging, disable vertical dragging, set constraints, disable over-dragging
suzyHatContainer.draggable.enabled = true
suzyHatContainer.draggable.horizontal = false
suzyHatContainer.draggable.constraints = constraints.frame
suzyHatContainer.draggable.overdrag = false

# After dragging
suzyHatContainer.onDragEnd -> 
	if suzyHatContainer.y >= yEnd
		# Toggle suzy on or off
		for layer in suzyOnLayers
			layer.states.next()
	else
		# Return hat to resting position
		suzyHatContainer.states.switch(suzyHatContainer.states.current)

# changeSuzyState function

changeSuzyState = (stateName) ->
	for layer in suzyOnLayers
		layer.states.switch(stateName)

# Random integer function
randomInt = (lower, upper) ->
  [lower, upper] = [0, lower]     unless upper?           # Called with one argument
  [lower, upper] = [upper, lower] if lower > upper        # Lower must be less then upper
  Math.floor(Math.random() * (upper - lower + 1) + lower) # Last statement is a return value

# --------------

# Wait 2 secs then turn Suzy on
Utils.delay 2, ->
	changeSuzyState("suzyOn")

# Animate LEDs
Utils.interval 0.1, ->
	# Randomly select on led in the array
	index = randomInt(0, leds.length-1)
	# Check the opacity of the selected led
	opacity = leds[index].opacity
	# Toggle its state unless it's currently in transition
	if (opacity == 1) or (opacity == 0)
		leds[index].states.next()


ui.onTap (event, layer) ->
	if ui.states.current == "suzyOn"
		if monitorScreen.states.current == "default"
			btnClose.states.switch("monitorOn")
			btnMonitor.states.switch("monitorOn")
			monitorScreen.states.switch("monitorOn")
			suzyScreen.blur = 20
		else
			suzyScreen.blur = 0
			btnClose.states.switch("default")
			btnMonitor.states.switch("default")
			monitorScreen.states.switch("default")