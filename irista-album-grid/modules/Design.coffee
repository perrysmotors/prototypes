Design = {}

# Colours
################################################################################

Design.colour =
	red: new Color("#FF4B44")
	redDark: new Color("#CC0000")
	redLight: new Color("#FFA098")
	teal: new Color("#26CFA2")
	tealDark: new Color("#21B58E")
	tealLight: new Color("#70DEBF")
	difference: new Color("hsla(0,0,50,0.5)")
	snow: new Color("#FCFDFF") # greys[0]
	steam: new Color("#F3F4FA") # greys[1]
	fog: new Color("#E8EBF6") # greys[2]
	smoke: new Color("#D4D9E8") # greys[3]
	silver: new Color("#B7BED0") # greys[4]
	steel: new Color("#848C9E") # greys[5]
	slate: new Color("#4B4F60") # greys[6]
	black: new Color("#141228") # greys[7]

Design.greys = [Design.colour.snow, Design.colour.steam, Design.colour.fog, Design.colour.smoke, Design.colour.silver, Design.colour.steel, Design.colour.slate, Design.colour.black]

# Font styles
################################################################################

Design.setFontScale = (scale = "web") ->
	if scale is "web"
		Design.font =
			SX:
				book: "400 12px/1.6666666666666667 Gotham SSm"
				medium: "500 12px/1.6666666666666667 Gotham SSm"
			S:
				book: "400 15px/1.6 Gotham SSm"
				medium: "500 15px/1.6 Gotham SSm"
				caps: "700 11px/1.4545454545454546 Gotham SSm"
			M:
				book: "400 19px/1.6842105263157894 Gotham SSm"
				medium: "500 19px/1.6842105263157894 Gotham SSm"
				caps: "700 12px/1.3333333333333333 Gotham SSm"
			L:
				book: "400 24px/1.3333333333333333 Gotham SSm"
				medium: "500 24px/1.3333333333333333 Gotham SSm"
				caps: "700 16px/1.5 Gotham SSm"
			LX:
				book: "400 39px/1.2307692307692308 Gotham SSm"
				medium: "500 39px/1.2307692307692308 Gotham SSm"
			LXX:
				book: "400 63px/1.14285714 Gotham SSm"
				medium: "500 63px/1.14285714 Gotham SSm"
	else
		Design.font =
			SX:
				book: "400 12px/1.3333333333333333 Gotham SSm"
				medium: "500 12px/1.3333333333333333 Gotham SSm"
			S:
				book: "400 14px/1.71428571 Gotham SSm"
				medium: "500 14px/1.71428571 Gotham SSm"
				caps: "700 11px/1.4545454545454546 Gotham SSm"
			M:
				book: "400 16px/1.5 Gotham SSm"
				medium: "500 16px/1.5 Gotham SSm"
				caps: "700 12px/1.3333333333333333 Gotham SSm"
			L:
				book: "400 18px/1.3333333333333333 Gotham SSm"
				medium: "500 18px/1.3333333333333333 Gotham SSm"
				caps: "700 16px/1.5 Gotham SSm"
			LX:
				book: "400 21px/1.3333333333333333 Gotham SSm"
				medium: "500 21px/1.3333333333333333 Gotham SSm"
			LXX:
				book: "400 24px/1.3333333333333333 Gotham SSm"
				medium: "500 24px/1.3333333333333333 Gotham SSm"

Design.setFontScale()

Design.letterSpacing =
	SX: 0
	S: 0
	M: 0
	L: 0
	LX: -0.3
	LXX: -1.5
	caps: 1

# CSS styles
################################################################################

Design.style =
	outline:
		outlineStyle: "solid"
		outlineWidth: "3px"
		outlineColor: Design.colour.red
		outlineOffset: "1px"
	noOutline:
		outlineStyle: "none"

# SVG assets
################################################################################

Design.icon =
	plus: Utils.domLoadDataSync "images/icon-add-s.svg"
	tick: Utils.domLoadDataSync "images/tick.svg"
	cross: Utils.domLoadDataSync "images/cross.svg"
	previous: Utils.domLoadDataSync "images/icon-previous.svg"
	next: Utils.domLoadDataSync "images/icon-next.svg"

exports.Design = Design
