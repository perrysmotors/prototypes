Design = {}

# Colours
################################################################################

Design.colour =
	red: new Color("#EE0000")
	redDark: new Color("#CC0000")
	redLight: new Color("#FFA098")
	difference: new Color("hsla(0,0,50,0.5)")
	dimming: new Color("hsla(0,0,0,0.5)")
	grey10: new Color("#FAFAFA") # greys[0]
	grey20: new Color("#F0F0F0") # greys[1]
	grey30: new Color("#E5E5E5") # greys[2]
	grey40: new Color("#CCCCCC") # greys[3]
	grey50: new Color("#B2B2B2") # greys[4]
	grey60: new Color("#999999") # greys[5]
	grey70: new Color("#7F7F7F") # greys[6]
	grey80: new Color("#595959") # greys[7]
	grey90: new Color("#333333") # greys[8]
	black: new Color("#0A0A0A") # greys[9]

Design.greys = [Design.colour.grey10, Design.colour.grey20, Design.colour.grey30, Design.colour.grey40, Design.colour.grey50, Design.colour.grey60, Design.colour.grey70, Design.colour.grey80, Design.colour.grey90, Design.colour.black]

# Font styles
################################################################################

Design.setFontScale = (scale = "iOS") ->
	if scale is "web"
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
				bold: "700 16px/1.5 Gotham SSm"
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

# Design.icon =
# 	plus: Utils.domLoadDataSync "images/icon-add-s.svg"
# 	tick: Utils.domLoadDataSync "images/tick.svg"
# 	cross: Utils.domLoadDataSync "images/cross.svg"
# 	previous: Utils.domLoadDataSync "images/icon-previous.svg"
# 	next: Utils.domLoadDataSync "images/icon-next.svg"

exports.Design = Design
