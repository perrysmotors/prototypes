# Project setup
################################################################################

# Use desktop cursor
document.body.style.cursor = "auto"

# Disable hints
Framer.Extras.Hints.disable()

# Insert CSS file for project with font defaults
Utils.insertCSS('@import url(css/project.css)')

# Load modules
{InputField} = require 'InputField'

# Global Functions
################################################################################

# – Randomly shuffle an array ––––––––––––––––––––––––––––––––––––––––––––––––––
shuffle = (source) ->
	# Arrays with < 2 elements do not shuffle well. Instead make it a noop.
	return source unless source.length >= 2
	# From the end of the list to the beginning, pick element `index`.
	for index in [source.length-1..1]
		# Choose random element `randomIndex` to the front of `index` to swap with.
		randomIndex = Math.floor Math.random() * (index + 1)
		# Swap `randomIndex` with `index`, using destructured assignment
		[source[index], source[randomIndex]] = [source[randomIndex], source[index]]
	source

# – Animate a set of layers to a given state –––––––––––––––––––––––––––––––––––
animateLayersToState = (target, state) ->
	layer.animate(state) for layer in target

# Variables
################################################################################

photoAspectRatio = 1365 / 1024
photoViewWidth = Screen.width - 354
photoViewHeight = Screen.height
photoViewAspectRatio = photoViewWidth / photoViewHeight

if photoViewAspectRatio > photoAspectRatio
	photoHeight = photoViewHeight
	photoWidth = photoHeight * photoAspectRatio
else
	photoWidth = photoViewWidth
	photoHeight = photoWidth / photoAspectRatio

photoScale = photoWidth / 1365

# Data
################################################################################

# Type to search data
peopleDataTable = '''
	Rachel,thumbRachel@2x.png
	Sarah,thumbSarah@2x.png
	Stella,thumbStella@2x.png
	Stevie,thumbStevie@2x.png
	Sue,thumbSue@2x.png
	Summer,thumbSummer@2x.png
'''

# Parse the data into a manageable format
peopleData = []
rows = peopleDataTable.split('\n')
for row in rows
	parts = row.split(",")
	peopleData.push {name: parts[0], photo: parts[1]}

################################################################################

tagData = ["angle", "ant", "apple", "arch", "arm", "army", "baby", "bag", "ball", "band", "basin", "basket", "bath", "bed", "bee", "bell", "berry", "bird", "blade", "board", "boat", "bone", "book", "boot", "bottle", "box", "boy", "brain", "brake", "branch", "brick", "bridge", "brush", "bucket", "bulb", "button", "cake", "camera", "card", "cart", "carriage", "cat", "chain", "cheese", "chest", "chin", "church", "circle", "clock", "cloud", "coat", "collar", "comb", "cord", "cow", "cup", "curtain", "cushion", "dog", "door", "drain", "drawer", "dress", "drop", "ear", "egg", "engine", "eye", "face", "farm", "feather", "finger", "fish", "flag", "floor", "fly", "foot", "fork", "fowl", "frame", "garden", "girl", "glove", "goat", "gun", "hair", "hammer", "hand", "hat", "head", "heart", "hook", "horn", "horse", "hospital", "house", "island", "jewel", "kettle", "key", "knee", "knife", "knot", "leaf", "leg", "library", "line", "lip", "lock", "map", "match", "monkey", "moon", "mouth", "muscle", "nail", "neck", "needle", "nerve", "net", "nose", "nut", "office", "orange", "oven", "parcel", "pen", "pencil", "picture", "pig", "pin", "pipe", "plane", "plate", "plow", "pocket", "pot", "potato", "prison", "pump", "rail", "rat", "receipt", "ring", "rod", "roof", "root", "sail", "school", "scissors", "screw", "seed", "sheep", "shelf", "ship", "shirt", "shoe", "skin", "skirt", "snake", "sock", "spade", "sponge", "spoon", "spring", "square", "stamp", "star", "station", "stem", "stick", "stocking", "stomach", "store", "street", "sun", "table", "tail", "thread", "throat", "thumb", "ticket", "toe", "tongue", "tooth", "town", "train", "tray", "tree", "trousers", "umbrella", "wall", "watch", "wheel", "whip", "whistle", "window", "wing", "wire", "worm"]

################################################################################

manualTags = ["Party", "Birthday"]
# manualTags = []
autoTags = ["Cake", "Depth of field"]

cameraTags = ["iPhone 6S", "Selfie"]

manualTags.sort()
autoTags.sort()



# Colours
################################################################################

colourRed = new Color("#FF4B44")
colourTeal = new Color("#26CFA2")
colourTealDark = new Color("#21B58E")
greyBlack = new Color("#141228")
greySlate = new Color("#4B4F60")
greySteel= new Color("#848C9E")
greySilver= new Color("#B7BED0")
greySmoke = new Color("#D4D9E8")
greyFog = new Color("#E8EBF6")
greySteam = new Color("#F3F4FA")
greySnow = new Color("#FCFDFF")

# Font styles
################################################################################

SX_book = "400 12px/1.6666666666666667 Gotham SSm"
S_book = "400 15px/1.6 Gotham SSm"
M_book = "400 18px/1.3333333333333333 Gotham SSm"
SX_medium = "500 12px/1.6666666666666667 Gotham SSm"
S_medium = "500 15px/1.6 Gotham SSm"
M_medium = "500 18px/1.3333333333333333 Gotham SSm"

iconPencil = Utils.domLoadDataSync "images/iconPencil.svg"

# ///////////////

class NameInput extends Layer
	constructor: (@options = {}) ->
		
		@value = @options.person ?= ""
		
		# Get default layer functionality 
		super(@options)
		# Set default properties 
		@height = @width
		@backgroundColor = "transparent"
		
		self = this

# ///////////////

		faceCircle = new Layer
			parent: this
			x: @width/4
			y: @width/4
			size: @width/2
			backgroundColor: "rgba(20,18,40,0.2)"
			borderColor: "rgba(255,255,255,1)"
			borderWidth: 2
			borderRadius: @width
			opacity: 0

		inputText = new InputField
			parent: this
			name: "inputField"
			type: "search"
			width: @width - 28
			height: 24
			x: 14
			y: @width/2 - 12
			color: "white"
			backgroundColor: "transparent"
			indent: 0
			fontSize: 15
			fontWeight: 500
			fontFamily: "Gotham SSm"
			placeHolder: "Who is this?"
# 			placeHolderFocus: "#_ _ _ _ _ _"
			placeHolderColor: "white"
			autoCapitalize: false
			autoComplete: false
			autoCorrect: false
			maxLength: 16
		# 	pattern: "^#?([a-fA-F0-9]{6}|[a-fA-F0-9]{3})$"
		# 	match: ["orange", "Orange", "red", "Red", "blue", "Blue"]
			value: @value
			lineHeight: 24
			opacity: 0

		inputLine = new Layer
			parent: this
			x: 24
			y: @width/2 + 12
			width: 0
			height: 1
			backgroundColor: "rgba(255,255,255,1)"

		typeAheadWrapper = new Layer
			parent: this
			width: 192
			height: 64
			x: 24
			y: @width/2 + 20
			borderRadius: 4
			opacity: 0
			backgroundColor: greySnow
			clip: true

# ///////////////

		faceCircle.states.default.animationOptions = 
			time: .4
			curve: Bezier.ease

		faceCircle.states.show =
			opacity: 1
			x: 0
			y: 0
			size: @width
			animationOptions:
				time: .2
				curve: Bezier.ease

		inputText.states.default.animationOptions = 
			time: .4
			curve: Bezier.ease

		inputText.states.show =
			opacity: 1
			animationOptions:
				time: .4
				curve: Bezier.ease

		inputLine.states.default.animationOptions = 
			time: .2
			curve: Bezier.ease

		inputLine.states.show =
			width: @width - 48
			animationOptions:
				time: .2
				curve: Bezier.ease

# ///////////////
# State data
# 		Initial values
		@isOver = false
		@isSelected = false
		@justSubmitted = false

# 		Set
		@select = () ->
			@isSelected = true
		
		@deselect = () ->
			@isSelected = false

# Manipulation
		@show = () ->
			if @value == ""
				inputText.clear()
			else
				inputText.value = @value
			faceCircle.animate("show")
			inputText.animate("show")
			Utils.delay 0.2, ->
				if self.isOver
					inputLine.animate("show")

		@hide = () ->
			faceCircle.animate("default")
			inputText.animate("default")
			inputLine.animate("default")
		
		@focusAndSelect = () ->
			inputText.input.focus()
			Utils.delay 0, ->
				inputText.input.select()

		@showTypeAhead = () ->
			typeAheadWrapper.animate
				opacity: 1
				options:
					time: .2
					curve: Bezier.ease

		@hideTypeAhead = () ->
			typeAheadWrapper.animate
				opacity: 0
				options:
					time: .4
					curve: Bezier.ease
					
			Utils.delay 0.4, ->
				for sublayer in typeAheadWrapper.subLayers
					sublayer.destroy()

# Interaction
		this.onMouseOver (event, layer) ->
			@doMouseOver()

		this.onMouseOut (event, layer) ->
			@doMouseOut()

		this.onClick (event, layer) ->
			@doClick()

		inputText.input.addEventListener "search", ->
			self.justSubmitted = true
			self.doSubmit()

		inputText.on "keyup", ->
			self.handleKeyEntry()

# Logic
		@toggle = () ->
			if @isSelected
				@deselect()
			else
				@select()
			for input in inputs
				if input != this and input.isSelected
					input.deselect()

		@doMouseOver = () ->
			@isOver = true
			if not @isSelected
				@show()
				this.thumbnail.showOn()

		@doMouseOut = () ->
			@isOver = false
			if not @isSelected
				@hide()
				this.thumbnail.showOff()

		@doClick = () ->
			if not @isSelected
				@toggle()
				updateInputs()
		
		@doSubmit = () ->
			@hideTypeAhead()
			@focusAndSelect()
			
		@doRowClick = (selectedName) ->
			inputText.value = @value = selectedName
			@hideTypeAhead()
		
		@handleKeyEntry = () ->
			if self.justSubmitted
				self.justSubmitted = false
			else
				self.value = inputText.value
	
				# Clear Everything
				matchedStrings = []
				matched = false
				
				# Garbage collect old layers
				for sublayer in typeAheadWrapper.subLayers
					sublayer.destroy()
				
				# Set values and Regex query
				val = self.value.toLowerCase()
				reg = new RegExp('^' + val, 'i');
				
				# Iterate through data and store names in matchedStrings array
				for item in peopleData
					if item.name.match reg 
						matched = true
						matchedStrings.push(item)
						
				matchedStrings.sort (a,b) ->
					return b.count - a.count
					
				# If names match display the typeahead otherwise hide it
				if val != ""
					if matched is true
						for result, index in matchedStrings[0...6]
							row = new Row
								parent: typeAheadWrapper
								nameTag: result.name
								thumbnail: result.photo
								typeLength: val.length
								y: index * 64
						
						typeAheadWrapper.height = index * 64
						self.showTypeAhead()
	
					if matched is false
						self.hideTypeAhead()
					
				else
					self.hideTypeAhead()

# ///////////////

	updateInputs = () ->
		for input in inputs
			input.hideTypeAhead()
			if input.isSelected
				input.show()
				input.focusAndSelect()
				input.thumbnail.showOn()
			else
				input.hide()
				input.thumbnail.showOff()

class Thumbnail extends Layer
	constructor: (options) ->
		
		# Get default layer functionality 
		super(options)
		
		# Set default properties
		@width = 48
		@height = 48

# ///////////////
# State data
		@isOver = false

# Manipulation
		@showOn = () ->
			this.animate
				scale: 56/48
				options:
					time: .2
					curve: Bezier.ease

		@showOff = () ->
			this.animate
				scale: 1
				options:
					time: .4
					curve: Bezier.ease

# Interaction
		this.onMouseOver (event, layer) ->
			@doMouseOver()

		this.onMouseOut (event, layer) ->
			@doMouseOut()

		this.onClick (event, layer) ->
			@doClick()

# Logic
		@doMouseOver = () ->
			@isOver = true
			if not this.input.isSelected
				@showOn()
				this.input.doMouseOver()

		@doMouseOut = () ->
			@isOver = false
			if not this.input.isSelected
				@showOff()
				this.input.doMouseOut()

		@doClick = () ->
			this.input.doClick()

class Row extends Layer
	constructor: (@options={}) ->
		
		# Get default layer functionality 
		super(@options)
		
		# Set default properties
		@width = @parent.width
		@height = 64
		@backgroundColor = greySnow
		
# 		Data
		@nameTag = @options.nameTag
		@thumbnail = @options.thumbnail
		@typeLength = @options.typeLength
		
		highlight = new Layer
			parent: this
			height: 64
			width: @parent.width
			backgroundColor: greySteam
			opacity: 0
			
		thumbnail = new Layer
			parent: this
			width: 48
			height: 48
			borderRadius: 24
			x: 12
			y: 8
			image: "images/" + @options.thumbnail
			
		name = new Layer
			parent: this
			width: @parent.width - 84
			height: 24
			x: 72
			y: 18
			html: '<span style="color: ' + greySteel + '">' + @nameTag.slice(0,@typeLength) + '</span>' + @nameTag.slice(@typeLength)
			backgroundColor: "transparent"
			
		name.style =
			"font-size" : "15px"
			"font-family" : "Gotham SSm"
			"font-weight" : "400"
			"color" : greySlate

# Interaction / Manipulation / Logic
		this.onMouseOver ->
			highlight.animate
				opacity: 1
				options:
					time: 0.25
		this.onMouseOut ->
			highlight.animate
				opacity: 0
				options:
					time: 0.25
		this.onClick ->
			this.parent.parent.doRowClick(@nameTag)

class TextRow extends Layer
	constructor: (options = {}) ->
		
		# Set default properties
		options.width = options.parent.width
		options.height = 40
		options.backgroundColor = greySnow

		# Get default layer functionality 
		super(options)
				
# 		Data
		@suggestion = options.suggestion
		@typeLength = options.typeLength
		
		highlight = new Layer
			parent: this
			height: 40
			width: @parent.width
			backgroundColor: greySteam
			opacity: 0
			
		suggestedText = new Layer
			parent: this
			width: @parent.width - 24
			height: 24
			x: 12
			y: 6
			html: '<span style="color: ' + greySteel + '">' + @suggestion.slice(0,@typeLength) + '</span>' + @suggestion.slice(@typeLength)
			backgroundColor: "transparent"
			
		suggestedText.style =
			"font-size" : "15px"
			"font-family" : "Gotham SSm"
			"font-weight" : "400"
			"color" : greySlate

# Interaction / Manipulation / Logic
		this.onMouseOver ->
			highlight.animate
				opacity: 1
				options:
					time: 0.25
		this.onMouseOut ->
			highlight.animate
				opacity: 0
				options:
					time: 0.25
		this.onClick ->
			this.parent.doRowClick(@suggestion)

class TypeAhead extends Layer
	constructor: (options = {}) ->
		
		self = this
		pointInScreen = options.inputField.convertPointToScreen()
		
		options.x = pointInScreen.x - 354 # input is off screen when layer is created
		options.y = pointInScreen.y + 48
		options.width ?= 192
		options.height = 40
		options.opacity = 0
		options.backgroundColor = greySnow
		options.clip = true
		options.borderRadius = 4
		options.borderColor = greySteam
		options.borderWidth = 1
		options.shadowColor = "rgba(0,0,0,0.24)"
		options.shadowX = 0
		options.shadowY = 14
		options.shadowBlur = 14
		options.shadowSpread = 0

		# Get default layer functionality 
		super(options)
		
		# Data
		@inputField = options.inputField
		@justSubmitted = false

		# Manipulation
		@showTypeAhead = () ->
			this.animate
				opacity: 1
				options:
					time: .2
					curve: Bezier.ease

		@hideTypeAhead = () ->
			this.animate
				opacity: 0
				options:
					time: .4
					curve: Bezier.ease
					
			Utils.delay 0.4, ->
				for sublayer in self.subLayers
					sublayer.destroy()

		# Interaction
		@inputField.on "keyup", ->
			self.handleKeyEntry(self.inputField.value)

		@inputField.input.addEventListener "search", ->
			self.justSubmitted = true
			self.doSubmit()


		# Logic
		@doRowClick = (selectedValue) ->
			@inputField.value = selectedValue
			@hideTypeAhead()

		@doSubmit = () ->
			@hideTypeAhead()
			@focusAndSelect()
			
		@focusAndSelect = () ->
			@inputField.input.focus()
			Utils.delay 0, ->
				self.inputField.input.select()

		@handleKeyEntry = (inputValue) ->
			if self.justSubmitted
				self.justSubmitted = false
			else
# 				self.value = inputText.value

				# Clear Everything
				matchedStrings = []
				matched = false
				
				# Garbage collect old layers
				for sublayer in this.subLayers
					sublayer.destroy()
				
				# Set values and Regex query
				val = inputValue.toLowerCase()
				reg = new RegExp('^' + val, 'i');
				
				# Iterate through data and store names in matchedStrings array
				for item in tagData
					if item.match reg 
						matched = true
						matchedStrings.push(item)
						
				matchedStrings.sort (a,b) ->
					return b.count - a.count
					
				# If names match display the typeahead otherwise hide it
				if val != ""
					if matched is true
						for result, index in matchedStrings[0...6]
							row = new TextRow
								parent: this
								suggestion: result
								typeLength: val.length
								y: index * 40
						
						@height = index * 40
						@showTypeAhead()
	
					if matched is false
						@hideTypeAhead()
					
				else
					@hideTypeAhead()

class ManualTag extends TextLayer
	constructor: (options = {}) ->
		
		self = this
		
		# Set default properties
		options.font ?= SX_medium
		options.color ?= "white"
		options.backgroundColor ?= colourTeal
		options.height = 24
		options.textAlign = "center"
		options.borderRadius = 2
		options.padding =
			top: 2
			left: 8
			right: 8
		options.style =
			position: "relative"
			margin: "2px 2px"
			
		# Get default layer functionality 
		super(options)
		
		this.states.hover =
			backgroundColor: colourTealDark

		this.onMouseOver (event, layer) ->
			self.animate "hover"
		
		this.onMouseOut (event, layer) ->
			self.animate "default"

class AutoTag extends ManualTag
	constructor: (options = {}) ->
		
		# Set default properties
		options.font = SX_book
		options.color = greySteel
		options.backgroundColor = greySteam
			
		# Get default layer functionality 
		super(options)

		this.states.hover =
# 			backgroundColor: greySmoke
			color: greySlate
			backgroundColor: greyFog

class AutoTagControl extends TextLayer
	constructor: (options = {}) ->
		
		self = this
		
		# Set default properties
		options.font = S_book
		options.color = greySlate
		options.backgroundColor = "transparent"
		options.height = 40
		options.width = 306
		options.textAlign = "left"
		options.borderColor = greySmoke
		options.borderWidth = 1
		options.borderRadius = 4
		options.textTransform = "capitalize"
		options.padding =
			top: 8
			left: 12
			
		# Get default layer functionality 
		super(options)
		
		btnRemove = new Layer
			parent: this
			x: @width - 32
			width: 32
			height: 40
			image: "images/btnRemove.svg"

		btnRemove.onClick (event, layer) ->
# 			self.destroy()
			updateAutoTagControls(self)

class ManualTagControl extends InputField
	constructor: (options = {}) ->
		
		self = this
		
		options.name = "inputManualTag"
		options.type = "search"
		options.width = 306
		options.height = 40
		options.color = greySlate
		options.backgroundColor = "white"
		options.borderColor = greySmoke
		options.borderWidth = 1
		options.borderRadius = 4
		options.indent = 0
		options.fontSize = 15
		options.fontWeight = 400
		options.fontFamily = "Gotham SSm"
		options.placeHolder = "Enter your tag"
		options.placeHolderColor = greySteel
		options.autoCapitalize = false
		options.autoComplete = false
		options.autoCorrect = false
		options.maxLength = 32
		options.lineHeight = 24
		
		# Get default layer functionality 
		super(options)

		btnRemove = new Layer
			parent: this
			x: @width - 32
			width: 32
			height: 40
			image: "images/btnRemove.svg"

		btnRemove.onClick (event, layer) ->
			updateManualTagControls(self)

# ///////////////
Canvas.backgroundColor = greySnow
Screen.backgroundColor = "rgba(20,23,28,1)"

# Photo View layers

image = new Layer
	x: (photoViewWidth - photoWidth)/2
	y: (photoViewHeight - photoHeight)/2
	width: photoWidth
	height: photoHeight
	image: "images/party.png"

imageBG = new Layer
	parent: image
	backgroundColor: "transparent"
	size: image.size

faces = new Layer
	x: 0
	y: 0
	backgroundColor: "transparent"
	width: 1365
	height: 1024
	opacity: 0

faceStella = new Layer
	parent: faces
	x: 406
	y: 425
	backgroundColor: "rgba(20,18,40,0.2)"
	borderColor: "rgba(255,255,255,1)"
	borderWidth: 2
	borderRadius: 100

faceRachel = new Layer
	parent: faces
	x: 562
	y: 197
	width: 200
	height: 200
	backgroundColor: "rgba(20,18,40,0.2)"
	borderColor: "rgba(255,255,255,1)"
	borderWidth: 2
	borderRadius: 100

faceMari = new Layer
	parent: faces
	x: 776
	y: 246
	backgroundColor: "rgba(20,18,40,0.2)"
	borderColor: "rgba(255,255,255,1)"
	borderWidth: 2
	borderRadius: 100

faces.originX = 0
faces.originY = 0
faces.scale = photoScale
faces.x = image.x
faces.y = image.y

# Create name inputs

nameInputStella = new NameInput
	parent: image
	width: 240 * photoScale
	person: "Stella"
	x: (faceStella.x - 20) * photoScale
	y: (faceStella.y - 20) * photoScale

nameInputRachel = new NameInput
	parent: image
	width: 240 * photoScale
	person: "Rachel"
	x: (faceRachel.x - 20) * photoScale
	y: (faceRachel.y - 20) * photoScale

nameInputMari = new NameInput
	parent: image
	width: 240 * photoScale
	x: (faceMari.x - 20) * photoScale
	y: (faceMari.y - 20) * photoScale

# ///////////////

# Navigation layers 
nav = new Layer
	x: 0
	y: 0
	width: photoViewWidth
	height: 56

nav.style.background = "-webkit-linear-gradient(top, rgba(20,18,40,0.2) 0%, rgba(20,18,40,0) 100%)"

icons = new Layer
	parent: nav
	x: Align.right(24)
	y: 12
	width: 244
	height: 32
	image: "images/icons.svg"

btnBack = new Layer
	parent: nav
	x: 24
	y: 12
	width: 32
	height: 32
	image: "images/btnBack.svg"

sidePanelContainer = new Layer
	x: Align.right
	y: 0
	backgroundColor: "rgba(252,253,255,1)"
	width: 354
	height: Screen.height
	clip: true

# ///////////////

# Info Panel layers

infoPanel = new Layer
	parent: sidePanelContainer
	backgroundColor: "rgba(252,253,255,1)"
	width: 354
	height: Screen.height

infoPanelHeader = new Layer
	parent: infoPanel
	width: infoPanel.width
	height: 56
	backgroundColor: "white"
	shadowColor: greySmoke
	shadowX: 0
	shadowY: 1
	shadowBlur: 0
	shadowSpread: 0

titleInfoPanel = new TextLayer
	parent: infoPanel
	x: Align.center
	y: 16
	text: "Information"
	font: M_medium
	textAlign: "center"
	color: greySlate

btnCloseInfoPanel = new Layer
	parent: infoPanel
	x: 298
	y: 12
	width: 32
	height: 32
	image: "images/closeIcon.svg"

# Photo title

valuePhotoTitle = new TextLayer
	parent: infoPanel
	x: 24
	y: 96
	text: "Stella's birthday"
	fontSize: 15
	fontFamily: "Gotham SSm"
	fontWeight: 400
	lineHeight: 1.6
	textAlign: "left"
	color: "rgba(75,79,96,1)"

inputUnderline = new Layer
	parent: infoPanel
	x: 24
	y: valuePhotoTitle.maxY + 4
	width: 306
	height: 1
	backgroundColor: "rgba(183,190,208,1)"

inputUnderlineOnFocus = new Layer
	parent: infoPanel
	x: 24
	y: valuePhotoTitle.maxY + 3.5
	width: 0
	height: 2
	backgroundColor: colourTeal

# Date

dateHoverArea = new Layer
	parent: infoPanel
	x: 0
	y: valuePhotoTitle.maxY + 16
	width: 354
	height: 36
	backgroundColor: "rgba(243,244,250,1)"
	opacity: 0

dateOnHover = new Layer
	parent: infoPanel
	x: 306
	y: valuePhotoTitle.maxY + 18
	width: 32
	height: 32
	backgroundColor: greySteam
	borderRadius: 16
	opacity: 0

valueDate = new TextLayer
	parent: infoPanel
	x: 24
	y: valuePhotoTitle.maxY + 24
	text: "26 December 2016, 11:47"
	fontSize: 12
	fontFamily: "Gotham SSm"
	fontWeight: 400
	lineHeight: 1.6666666666666667
	textAlign: "left"
	color: "rgba(132,140,158,1)"

btnEditDate = new Layer
	parent: infoPanel
	x: 310
	y: valuePhotoTitle.maxY + 22
	size: 24
	html: iconPencil
	color: greySilver
	backgroundColor: "transparent"

btnEditDate.states.hover =
	color: greySlate
	animationOptions:
		time: .2
		curve: Bezier.ease


# Tag list

# tagsOnHover = new Layer
# 	parent: infoPanel
# 	x: 0
# 	y: 327
# 	width: 354
# 	height: 36
# 	backgroundColor: greySteam
# # 	opacity: 0
tagsHoverArea = new Layer
	parent: infoPanel
	x: 0
	y: 327
	width: 354
	height: 36
	backgroundColor: "rgba(243,244,250,1)"
	opacity: 0

tagsOnHover = new Layer
	parent: infoPanel
	x: 306
	y: 329
	width: 32
	height: 32
	backgroundColor: greySteam
	borderRadius: 16
	opacity: 0

labelTags = new TextLayer
	parent: infoPanel
	x: 24
	y: 336
	text: "Tags"
	fontSize: 12
	fontFamily: "Gotham SSm"
	fontWeight: 400
	lineHeight: 1.6666666666666667
	textAlign: "left"
	color: "rgba(132,140,158,1)"

btnEditTags = new Layer
	parent: infoPanel
	x: 310
	y: 333
	size: 24
	html: iconPencil
	color: greySilver
	backgroundColor: "transparent"

btnEditTags.states.hover =
	color: greySlate
	animationOptions:
		time: .2
		curve: Bezier.ease

containerTags = new Layer
	parent: infoPanel
	backgroundColor: "transparent"
	x: 22
	y: labelTags.maxY + 10
	width: 310
	style:
		display: "flex"
		flexWrap: "wrap"
		alignContent: "flex-start"
		height: "auto"

for item in manualTags
	tag = new ManualTag
		parent: containerTags
		text: item
for item in autoTags
	tag = new AutoTag
		parent: containerTags
		text: item

containerTags.height = containerTags._element.offsetHeight
# tagsOnHover.height = containerTags.height + 42

# Camera and lens

labelCamera = new TextLayer
	parent: infoPanel
	x: 24
	y: containerTags.maxY + 46
	text: "Camera and lens"
	fontSize: 12
	fontFamily: "Gotham SSm"
	fontWeight: 400
	lineHeight: 1.6666666666666667
	textAlign: "left"
	color: "rgba(132,140,158,1)"

containerCameraTags = new Layer
	parent: infoPanel
	backgroundColor: "transparent"
	x: 22
	y: labelCamera.maxY + 10
	width: 310
	style:
		display: "flex"
		flexWrap: "wrap"
		alignContent: "flex-start"
		height: "auto"

for item in cameraTags
	tag = new AutoTag
		parent: containerCameraTags
		text: item

containerCameraTags.height = containerCameraTags._element.offsetHeight

# File

labelFileInfo = new TextLayer
	parent: infoPanel
	x: 24
	y: containerCameraTags.maxY + 46
	text: "File: IMG_1318.jpg"
	fontSize: 12
	fontFamily: "Gotham SSm"
	fontWeight: 400
	lineHeight: 1.6666666666666667
	textAlign: "left"
	color: "rgba(132,140,158,1)"

valueFileInfo = new TextLayer
	parent: infoPanel
	x: 24
	y: labelFileInfo.maxY + 6
	text: "JPEG  |  5.81 MB  |  4032 × 3024"
	fontSize: 15
	fontFamily: "Gotham SSm"
	fontWeight: 400
	lineHeight: 1.6
	textAlign: "left"
	color: "rgba(75,79,96,1)"

# Tags

btnAddTag = new TextLayer
	parent: infoPanel
	x: 24
	y: 336
	height: 32
	text: "Tag photo"
	fontSize: 11
	fontFamily: "Gotham SSm"
	fontWeight: 700
	letterSpacing: 1.0
	textAlign: "center"
	textTransform: "uppercase"
	color: greySteel
	borderRadius: 4
	borderColor: greySmoke
	borderWidth: 1.5
	padding:
		top: 10
		left: 16
		right: 16
	visible: false

btnAddTag.states.hover =
	backgroundColor: greySmoke

# ///////////////

# shadow = new Layer
# 	parent: infoPanel
# 	width: 114
# 	height: 126
# 	image: "images/shadow.png"
# 	y: 232-(126-48)/2+14
# 	x: 48-114/2

# Create thumbnails

thumbStella = new Thumbnail
	parent: infoPanel
	x: 24
	y: 232
	image: "images/thumbStella@2x.png"

thumbRachel = new Thumbnail
	parent: infoPanel
	x: 80
	y: 232
	image: "images/thumbRachel@2x.png"

thumbMari = new Thumbnail
	parent: infoPanel
	x: 136
	y: 232
	image: "images/thumbMari@2x.png"

btnAddFace = new Layer
	parent: infoPanel
	x: 192
	y: 232
	width: 48
	height: 48
	image: "images/btnAddFace.svg"

# ///////////////

inputs = [nameInputStella, nameInputRachel, nameInputMari]
thumbnails = [thumbStella, thumbRachel, thumbMari]

# Link name inputs and thumbnails
for layer, i in inputs
	layer.thumbnail = thumbnails[i]

for layer, i in thumbnails
	layer.input = inputs[i]


# ///////////////

# Edit-panel layers
editTagsPanel = new Layer
	parent: sidePanelContainer
	x: 354
	y: 0
	backgroundColor: "rgba(252,253,255,1)"
	width: 354
	height: Screen.height

editTagsPanelHeader = new Layer
	parent: editTagsPanel
	width: editTagsPanel.width
	height: 56
	backgroundColor: "white"
	shadowColor: greySmoke
	shadowX: 0
	shadowY: 1
	shadowBlur: 0
	shadowSpread: 0

titleEditTagsPanel = new TextLayer
	parent: editTagsPanel
	x: Align.center
	y: 16
	text: "Edit tags"
	font: M_medium
	textAlign: "center"
	color: greySlate

btnEditTagsDone = new Layer
	parent: editTagsPanel
	x: 16
	y: 12
	size: 32
	image: "images/icon-arrow-left.svg"

labelAddNewTag = new TextLayer
	parent: editTagsPanel
	x: 24
	y: 88
	text: "Add a new tag"
	font: S_medium
	textAlign: "left"
	color: greySlate

inputAddTag = new InputField
	parent: editTagsPanel
	name: "inputAddTag"
	type: "search"
	width: 306
	height: 40
	x: 24
	y: labelAddNewTag.y + 32
	color: greySlate
	backgroundColor: "white"
	borderColor: greySmoke
	borderWidth: 1
	borderRadius: 4
	indent: 0
	fontSize: 15
	fontWeight: 400
	fontFamily: "Gotham SSm"
	placeHolder: "Enter your tag"
# 	placeHolderFocus: "#_ _ _ _ _ _"
	placeHolderColor: greySteel
	autoCapitalize: false
	autoComplete: false
	autoCorrect: false
	maxLength: 32
# 	pattern: "^#?([a-fA-F0-9]{6}|[a-fA-F0-9]{3})$"
# 	match: ["orange", "Orange", "red", "Red", "blue", "Blue"]
# 	value: @value
	lineHeight: 24
# 	opacity: 0

separator = new Layer
	parent: editTagsPanel
	x: 24
	y: inputAddTag.maxY + 24
	width: 306
	height: 1
	backgroundColor: greyFog

# /////////////////

groupLabelManualTags = new TextLayer
	parent: editTagsPanel
	x: 24
	y: separator.y + 32
	text: "Your tags"
	font: SX_book
	textAlign: "left"
	color: greySteel

manualTagControlList = new Layer
	parent: editTagsPanel
	backgroundColor: "transparent"
	x: 24
	y: (groupLabelManualTags.y + 28)

groupLabelAutoTags = new TextLayer
	parent: editTagsPanel
	x: 24
	y: 396
	text: "Automatic tags"
	font: SX_book
	textAlign: "left"
	color: greySteel

autoTagControlList = new Layer
	parent: editTagsPanel
	backgroundColor: "transparent"
	x: 24
	y: (groupLabelAutoTags.y + 28)



for item, i in manualTags
	control = new ManualTagControl
		parent: manualTagControlList
		y: 48 * i
		value: item

	manualTagTypeAhead = new TypeAhead
		inputField: control

for item, i in autoTags
	control = new AutoTagControl
		parent: autoTagControlList
		y: 48 * i
		text: item

typeAheadAddTag = new TypeAhead
	inputField: inputAddTag

# ///////////////

# Interaction

imageBG.onClick (event, layer) ->
	for input in inputs
		input.deselect()
		input.hide()
		input.thumbnail.showOff()

btnAddTag.onMouseOver (event, layer) ->
	btnAddTag.animate "hover"

btnAddTag.onMouseOut (event, layer) ->
	btnAddTag.animate "default"

tagsHoverArea.onMouseOver (event, layer) ->
	btnEditTags.animate "hover"

	labelTags.animate
		color: greySlate
		options:
			time: .2
			curve: Bezier.ease

	tagsOnHover.animate
		opacity: 1.00
		options:
			time: .2
			curve: Bezier.ease

tagsHoverArea.onMouseOut (event, layer) ->
	btnEditTags.animate "default"

	labelTags.animate
		color: greySteel
		options:
			time: .4
			curve: Bezier.ease

	tagsOnHover.animate
		opacity: 0
		options:
			time: .4
			curve: Bezier.ease

tagsHoverArea.onClick (event, layer) ->
	showEditTagsPanel()

btnEditTagsDone.onClick (event, layer) ->
	hideEditTagsPanel()

valuePhotoTitle.onMouseOver (event, layer) ->
	inputUnderlineOnFocus.animate
		width: 306
		options:
			time: .2
			curve: Bezier.ease

valuePhotoTitle.onMouseOut (event, layer) ->
	inputUnderlineOnFocus.animate
		width: 0
		options:
			time: .4
			curve: Bezier.ease

dateHoverArea.onMouseOver (event, layer) ->
	btnEditDate.animate "hover"

	valueDate.animate
		color: greySlate
		options:
			time: .2
			curve: Bezier.ease
	dateOnHover.animate
		opacity: 1.00
		options:
			time: .2
			curve: Bezier.ease
	
dateHoverArea.onMouseOut (event, layer) ->
	btnEditDate.animate "default"
	valueDate.animate
		color: greySteel
		options:
			time: .4
			curve: Bezier.ease

	dateOnHover.animate
		opacity: 0
		options:
			time: .4
			curve: Bezier.ease

# Manipulation
showEditTagsPanel = () ->
	infoPanel.animate
		x: -354
		options:
			time: .25
			curve: Bezier.easeInOut
	editTagsPanel.animate
		x: 0
		options:
			time: .25
			curve: Bezier.easeInOut

hideEditTagsPanel = () ->
	infoPanel.animate
		x: 0
		options:
			time: .25
			curve: Bezier.easeInOut
	editTagsPanel.animate
		x: 354
		options:
			time: .25
			curve: Bezier.easeInOut

# ///////////////
# Logic

updateManualTagControls = (layer) ->
	layer.destroy()
	for control, i in manualTagControlList.children
		control.animate
			y: 48 * i

updateAutoTagControls = (layer) ->
	layer.destroy()
	for control, i in autoTagControlList.children
		control.animate
			y: 48 * i
