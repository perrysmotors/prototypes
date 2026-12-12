# Project setup
################################################################################
require "myUtils"
{Design} = require "Design"
{InputLayer} = require "input"

# Use desktop cursor
document.body.style.cursor = "auto"
# document.body.style.cursor = "move"
# document.body.style.cursor = "context-menu"
# document.body.style.cursor = "pointer"
# document.body.style.cursor = "grab"

# Disable hints
Framer.Extras.Hints.disable()

# Insert CSS file for project with font defaults
Utils.insertCSS('@import url(css/project.css)')

# Load modules
# {gotcha} = require "gotcha"
# gotcha.onlyVisible = true
# layer.gotchaIgnore = true

# Constants & global variables
################################################################################
TOTAL_PHOTOS = 15
GRID = []
H_SPACERS = []
V_SPACERS = []
V_SPACER_PARENTS = []
GRID_OF_V_SPACERS = []

# Responsive layout
################################################################################

# Defaults
PADDING = 16
SPREAD = 64
COLUMNS = 12
TEXT_COLUMN = 3

if Screen.width <= 1440
	PAGE_WIDTH = Screen.width
else PAGE_WIDTH = 1440

switch
	when PAGE_WIDTH <= 414
		COLUMNS = 10
		TEXT_COLUMN = 2
		PADDING = 12
		SPREAD = 48
		MAX_ASPECT_RATIO = 3.5
	when PAGE_WIDTH <= 768
		COLUMNS = 10
		TEXT_COLUMN = 2
		MAX_ASPECT_RATIO = 4
	when PAGE_WIDTH <= 1024
		COLUMNS = 10
		TEXT_COLUMN = 2
		MAX_ASPECT_RATIO = 5
	when PAGE_WIDTH <= 1280
		MAX_ASPECT_RATIO = 5.5
	when PAGE_WIDTH <= 1440
		MAX_ASPECT_RATIO = 6
	when PAGE_WIDTH <= 1680
		MAX_ASPECT_RATIO = 6.5
	else
		MAX_ASPECT_RATIO = 7

MIN_ROW_HEIGHT = Math.round(PAGE_WIDTH / MAX_ASPECT_RATIO)
MAX_ROW_HEIGHT = MIN_ROW_HEIGHT

Utils.column.setParameters
	numberOfColumns: COLUMNS
	totalWidth: PAGE_WIDTH
	gutterWidth: PADDING * 2
	gutterOnOutside: true

################################################################################
# Classes

{Photo} = require "Photo"

class VSpacer extends Layer
	constructor: (options = {}) ->
		
		self = this
		
		# Set default properties
		options.name = "vSpacer"
# 		options.width = SPREAD
		options.backgroundColor = "transparent"
		
		# Get default layer functionality 
		super(options)
		
		# Set custom properties
		@row = options.row ?= 0
		@position = options.position ?= 0
		
		# Create child layers
		insertLine = new Layer
			parent: this
			height: 32
			width: 2
			x: Align.center
			y: (@height - 32) / 2
			borderRadius: 8
			opacity: 0
			backgroundColor: Design.colour.red
		
		insertBtn = new Layer
			parent: this
			height: @height
			width: @width
			x: Align.center
			y: 0
			borderRadius: 8
			opacity: 0
			backgroundColor: "transparent"
		
# 		insertText = new Layer
# 			parent: insertBtn
# 			height: 16
# 			rotation: -90
# 			color: Design.colour.silver
# 			backgroundColor: "transparent"
# 			html: "Add"
# 			style:
# 				font: M_caps
# 				letterSpacing: "1px"
# 				textAlign: "center"
# 				textTransform: "uppercase"
# 				whiteSpace: "nowrap"
# 				width: "auto"
		
# 		insertText.width = insertText._element.children[0].offsetWidth
# 		insertText.center()
		
		divider1 = new Layer
			parent: insertBtn
			backgroundColor: Design.colour.silver
			borderRadius: 2
			width: 2
# 			height: (@height - insertText.width - 32) / 2
			height: (@height - 40) / 2
			x: Align.center
			y: 0
		
		divider2 = new Layer
			parent: insertBtn
			backgroundColor: Design.colour.silver
			borderRadius: 2
			width: 2
# 			height: (@height - insertText.width - 32) / 2
			height: (@height - 40) / 2
			x: Align.center
			y: Align.bottom
		
		plus = new Layer
			parent: insertBtn
			backgroundColor: "transparent"
			color: Design.colour.steel
			borderRadius: 12
			size: 24
			x: Align.center
			y: Align.center
			html: Design.icon.plus
		
		# Interaction / Manipulation / Logic
		this.onMouseEnter ->
			if Photo.currentMode is "edit"
				document.body.style.cursor = "context-menu"
				@showBtn()
				openVertSpace(this)
	
		this.onMouseLeave ->
			if Photo.currentMode is "edit"
				document.body.style.cursor = "auto"
				@hideBtn()
				closeSpace(this.row)
		
		this.onClick (event, layer) ->
			if Photo.currentMode is "edit"
				document.body.style.cursor = "pointer"
				@select()
				showPopUpMenu(event, layer)
		
		@select = () ->
			plus.color = Design.colour.red
			divider1.backgroundColor = Design.colour.red
			divider2.backgroundColor = Design.colour.red
		
		@unselect = () ->
			plus.color = Design.colour.steel
			divider1.backgroundColor = Design.colour.silver
			divider2.backgroundColor = Design.colour.silver
			
		@showLine = () ->
			insertLine.animate
				height: this.height
				opacity: 1
				y: 0
				options:
					time: .5
		
		@hideLine = () ->
			insertLine.animate
				height: 32
				y: (@height - 32) / 2
				opacity: 0
				options:
					time: .5
		
		@showBtn = () ->
			insertBtn.animate
# 				height: this.height
				opacity: 1
# 				y: 0
				options:
					time: .5
		
		@hideBtn = () ->
			insertBtn.animate
# 				height: 32
# 				y: (@height - 32) / 2
				opacity: 0
				options:
					time: .5

class HSpacer extends Layer
	constructor: (options = {}) ->
		
		self = this
		
		# Set default properties
		options.x = PADDING
		options.name = "hSpacer"
# 		options.height = PADDING
		options.width = PAGE_WIDTH - PADDING * 2
		options.backgroundColor = "transparent"
		
		# Get default layer functionality 
		super(options)
		
		# Set custom properties
		@position = options.position ?= 0
		
		# Create child layers
# 		insertLine = new Layer
# 			parent: this
# 			height: PADDING
# 			width: 32
# 			x: (@width - 32) / 2
# 			borderRadius: 8
# 			opacity: 0
# 			backgroundColor: colourTeal
		
		insertBtn = new Layer
			parent: this
			height: @height
			width: @width
			x: 0
			borderRadius: 8
			opacity: 0
			backgroundColor: "transparent"

# 		insertText = new TextLayer
# 			parent: insertBtn
# 			x: Align.center
# 			y: Align.center
# 			rotation: 0
# 			text: "Add"
# 			font: font.M.caps
# 			letterSpacing: 1.0
# 			textAlign: "center"
# 			textTransform: "uppercase"
# 			color: Design.colour.silver

		divider1 = new Layer
			parent: insertBtn
			backgroundColor: Design.colour.silver
			borderRadius: 2
			height: 2
			width: (@width - 40) / 2
# 			width: (@width - insertText.width - 32) / 2
			x: 0
			y: Align.center
		
		divider2 = new Layer
			parent: insertBtn
			backgroundColor: Design.colour.silver
			borderRadius: 2
			height: 2
			width: (@width - 40) / 2
# 			width: (@width - insertText.width - 32) / 2
			y: Align.center
			x: Align.right
		
		plus = new Layer
			parent: insertBtn
			backgroundColor: "transparent"
			color: Design.colour.steel
			borderRadius: 12
			size: 24
			x: Align.center
			y: Align.center
			html: Design.icon.plus
		
		# Interaction / Manipulation / Logic
		this.onMouseEnter ->
			if Photo.currentMode is "edit"
				document.body.style.cursor = "context-menu"
				@showBtn()
				openHorizSpace(this)
	
		this.onMouseLeave ->
			if Photo.currentMode is "edit"
				document.body.style.cursor = "auto"
				@hideBtn()
				closeSpace(Photo.set)
				closeSpace(V_SPACER_PARENTS)
		
		this.onClick (event, layer) ->
			if Photo.currentMode is "edit"
				document.body.style.cursor = "pointer"
				@select()
				showPopUpMenu(event, layer)
		
# 		@showLine = () ->
# 			insertLine.animate
# 				width: this.width
# 				opacity: 1
# 				x: 0
# 				options:
# 					time: .5
# 		
# 		@hideLine = () ->
# 			insertLine.animate
# 				width: 32
# 				x: (@width - 32) / 2
# 				opacity: 0
# 				options:
# 					time: .5
		
		@select = () ->
			plus.color = Design.colour.red
			divider1.backgroundColor = Design.colour.red
			divider2.backgroundColor = Design.colour.red
		
		@unselect = () ->
			plus.color = Design.colour.steel
			divider1.backgroundColor = Design.colour.silver
			divider2.backgroundColor = Design.colour.silver
			
		@showBtn = () ->
			insertBtn.animate
# 				width: this.width
				opacity: 1
# 				x: 0
				options:
					time: .5
		
		@hideBtn = () ->
			insertBtn.animate
# 				width: 32
# 				x: (@width - 32) / 2
				opacity: 0
				options:
					time: .5

################################################################################
# Project specific functions

# Check if layers intersect
intersect = (layerA, layerB) ->
	outOfBounds =
		layerB.x >= layerA.maxX or
		layerB.maxX <= layerA.x or
		layerB.y >= layerA.maxY or
		layerB.maxY <= layerA.y
	return not outOfBounds
	
overLeftSide = (under, over) ->
	inBounds = 
		over.midY >= under.y - PADDING / 2 and 
		over.midY <= under.maxY + PADDING / 2 and
		over.midX >= under.x - PADDING / 2 and 
		over.midX <= under.midX
	return inBounds

overRightSide = (under, over) ->
	inBounds = 
		over.midY >= under.y - PADDING / 2 and 
		over.midY <= under.maxY + PADDING / 2 and
		over.midX >= under.midX and 
		over.midX <= under.maxX + PADDING / 2
	return inBounds

inLine = (under, over) ->
	isInline =
		over.midY >= under.y - PADDING / 2 and 
		over.midY <= under.maxY + PADDING / 2
	return isInline

randomSize = (height = 1080, limit = PAGE_WIDTH - 2 * PADDING) ->
	randomValue = Math.random()
	aspectRatio = switch
		when randomValue < .17 then 1
		when randomValue < .26 then 10/8
		when randomValue < .70 then 4/3
		when randomValue < .78 then 7/5
		when randomValue < .87 then 3/2
		when randomValue < .96 then 16/9
		else 8/3
		
	if Math.random() > .7
		# flip to portrait orientation
		aspectRatio = 1 / aspectRatio

	width = Math.round(height * aspectRatio)
	
	if width > limit
		width = limit
		height = Math.round(width / aspectRatio)
		
	return {width: width, height: height}

layoutGrid = (animateGrid = true) ->
	# Get all layers in grid in index order	
	gridChildrenOrderedByIndex = Photo.set.sort(Utils.compareIndexAscending)
	
	# Reset variables
	GRID = []
	row = []
	maxX = 0
	index = 0

	################################################################################
	
	# ------------------------------------------------------------------------------
	# Fill row with images:
	
	# While true
	whileRowFitsScreen = () ->
		image = gridChildrenOrderedByIndex[index]
		if index == gridChildrenOrderedByIndex.length
			return false
		else
			# If the unscaled width > page width then create row loop will never stop
			# because index is not incremented
			return maxX + PADDING + image.unscaledSize.width <= PAGE_WIDTH - PADDING
	
	# ...do function
	doAddImageToRow = () ->
		image = gridChildrenOrderedByIndex[index]
		row.push image
		maxX = maxX + PADDING + image.unscaledSize.width
		index++
	
	# ------------------------------------------------------------------------------
	# Create rows:
	
	# While true...
	whileIndexInRange = () ->
		return index < gridChildrenOrderedByIndex.length
	
	# ...do function
	doCreateRow = () ->
		maxX = 0
		row = []
		
		# Fill row with images
		Utils.doWhile(whileRowFitsScreen, doAddImageToRow)
		
		GRID.push row
	
	################################################################################
	
	# Create grid row by row based on sizes
	Utils.doWhile(whileIndexInRange, doCreateRow)
	
# ------------------------------------------------------------------------------
	
	# Scale rows to fit screen
	
	calculateScaleFactor = (layers) ->
		maxTotalWidth = PAGE_WIDTH - PADDING * (layers.length + 1)
		totalOfWidths = 0
		for layer in layers
			totalOfWidths = totalOfWidths + layer.unscaledSize.width
		return maxTotalWidth / totalOfWidths
		
	y = PADDING
	offset = (SPREAD - PADDING) / 2
	
	for row, i in GRID
		
		x = PADDING
		scaleFactor = calculateScaleFactor(row)
		
		# Limit scale of last row
		if i is GRID.length - 1 and scaleFactor > MAX_ROW_HEIGHT / MIN_ROW_HEIGHT
			scaleFactor = 1
		
		for layer, j in row
			width = layer.unscaledSize.width * scaleFactor
			height = layer.unscaledSize.height * scaleFactor
			
			frame =
				x: x
				y: y
				width: width
				height: height
				
			layer.resetDefaultFrame(frame)
			
			layer.states.up =
				y: y - offset
			layer.states.down =
				y: y + offset
			layer.states.left =
				x: x - offset
			layer.states.right =
				x: x + offset
			
			if animateGrid
				layer.animateDefault(time: .25)
			else
				layer.switchDefault()
				
			layer.rowIndex = i
			layer.columnIndex = j
			
			x = x + width + PADDING
			
		y = y + height + PADDING
	
	grid.height = y
	scroll.updateContent()

createSpacers = () ->
	GRID_OF_V_SPACERS = []
	V_SPACER_PARENTS = []
# 	colour = "Utils.randomColor()"
	colour = "transparent"
	offset = (SPREAD - PADDING) / 2

	# Clean up any existing spacers
	for layer in spacers.children
		layer.destroy()

	for row, i in GRID
		rowOfVSpacers = []
		
		y = row[0].states.default.y
		rowHeight = row[0].states.default.height
			
		hSpacer = new HSpacer
			parent: spacers
			height: SPREAD
			y: y - (PADDING + SPREAD) / 2
		hSpacer.position = i
		
		vSpacersParent = new Layer
			name: "vSpacersParent"
			parent: spacers
			width: PAGE_WIDTH
			y: y
			height: rowHeight
			backgroundColor: "transparent"
		vSpacersParent.position = i
		
		vSpacersParent.states =
			up:
				y: y - offset
			down:
				y: y + offset
		
		for layer, j in row
			x = layer.states.default.x - PADDING / 2 - SPREAD / 2
			vSpacer = new VSpacer
				parent: vSpacersParent
				x: x
				y: 0
				width: SPREAD
				height: rowHeight
				row: row
				position: j
			rowOfVSpacers.push vSpacer
			
		x = x + layer.states.default.width + PADDING
		vSpacer = new VSpacer
			parent: vSpacersParent
			x: x
			y: 0
			width: SPREAD
			height: rowHeight
			row: row
			position: j
		rowOfVSpacers.push vSpacer
	
		GRID_OF_V_SPACERS.push rowOfVSpacers
	
	y = y + row[0].states.default.height
	hSpacer = new HSpacer
		parent: spacers
		height: SPREAD
		y: y - (SPREAD - PADDING) / 2
	hSpacer.position = i
	
	H_SPACERS = Layer.selectAll("hSpacer")
	V_SPACERS = Layer.selectAll("vSpacer")
	V_SPACER_PARENTS = Layer.selectAll("vSpacersParent")

################################################################################

Screen.backgroundColor = "white"

scroll = new ScrollComponent
	parent: view
	width: Screen.width
	height: Screen.height
	x: Align.center
	scrollHorizontal: false
	mouseWheelEnabled: true
	clip: false

scroll.sendToBack()
scroll.content.clip = false

title.parent = scroll.content

spacers = new Layer
	parent: scroll.content
	x: Align.center
	y: title.maxY + 88
	width: PAGE_WIDTH
	height: scroll.height
	backgroundColor: "transparent"
	
grid = new Layer
	parent: scroll.content
	x: Align.center
	y: title.maxY + 88
	width: PAGE_WIDTH
	height: scroll.height
	backgroundColor: "transparent"
	clip: false

title.x = Utils.column.x(TEXT_COLUMN) - 16
title.width = Utils.column.span(8) + 32

input = InputLayer.wrap(inputBox, inputText)
input.focusColor = Design.colour.slate
inputBox.borderColor = "transparent"

input.onInputFocus ->
	if Photo.currentMode isnt "edit"
		Photo.switchMode("edit")
	inputBox.borderColor = Design.colour.silver

input.onInputBlur ->
	inputBox.borderColor = Design.colour.fog

input.onEnterKey ->
	input._inputElement.blur()

# Set up toolbars
editBar.parent = view
editBar.width = view.width
editBar.states.default.y = editBar.y = -57

selectBar.parent = view
selectBar.width = view.width
selectBar.states.default.y = selectBar.y = -57

detailView.visible = false
detailView.x = 0
detailView.y = 0

detailView.onTap ->
	null # Prevent events on layers below when view is visible
	
detailBar.states.default.y = detailBar.y = -57

detailBarSelectMode.parent = detailView
detailBarSelectMode.width = detailView.width
detailBarSelectMode.states.default.x = detailBarSelectMode.x = 0
detailBarSelectMode.states.default.y = detailBarSelectMode.y = -57

photoCount.template = TOTAL_PHOTOS
# Create photos
for i in [0...TOTAL_PHOTOS]
	photo = new Photo
		parent: grid
		name: "photo"
		size: randomSize(MIN_ROW_HEIGHT)
		photo: Utils.randomImage()
	photo.unscaledSize = photo.size

################################################################################

layoutGrid(false)
createSpacers()

# Pop-up menu
# ------------------------------------------------------------------------------
# Set pop-up menu to initial sTate

popUpMenu.opacity = 0
popUpMenu.visible = false

menuItems = [menuItem1, menuItem2]

for item in menuItems
	item.backgroundColor = "transparent"
	item.onMouseEnter (event, layer) ->
		layer.backgroundColor = Design.colour.steam
	item.onMouseLeave (event, layer) ->
		layer.backgroundColor = "transparent"

# ------------------------------------------------------------------------------

popUpMenuShowAnimation = new Animation popUpMenu,
	opacity: 1
	options:
		time: .1

popUpMenuHideAnimation = new Animation popUpMenu,
	opacity: 0
	options:
		time: .3

popUpMenu.on Events.AnimationEnd, (animation, layer) ->
	if animation is popUpMenuHideAnimation
		popUpMenu.visible = false
		popUpMenu.spacer.unselect()

# togglePopUpMenu = (layer) ->
# 	if layer.isActive
# 		layer.isActive = false
# 		popUpMenuHideAnimation.start()
# 	else 
# 		layer.isActive = true
# 		popUpMenu.visible = true
# 		popUpMenuShowAnimation.start()

showPopUpMenu = (event, spacer) ->
	popUpMenu.spacer = spacer
	popUpMenu.visible = true
	point = Utils.eventPointInScreen(event)
	popUpMenu.x = point.x - 28
	popUpMenu.y = point.y - 28
	popUpMenuShowAnimation.start()

view.onClick ->
	if popUpMenu.visible
		popUpMenuHideAnimation.start()

################################################################################

# Drag and drop
dragLayer = new Layer
	parent: grid
	shadow1:
		color: Design.colour.black.alpha(.5)
		x: 0
		y: 18
		blur: 24
		spread: -12
	shadow2:
		color: Design.colour.black.alpha(.1)
		x: 0
		y: 2
		blur: 5
		spread: 0
	visible: false

# Keep track of where layer can't be inserted
ignoredWhenOverLeft = []
ignoredWhenOverRight = []
fade = {}
placeholder = {}

# ------------------------------------------------------------------------------

showInsertion = (rowIndex, columnIndex) ->
	previousTarget = dragLayer.target
	newTarget = GRID_OF_V_SPACERS[rowIndex][columnIndex]
	
	# If target has changed
	if newTarget isnt previousTarget
		updateTarget(newTarget)
		placeholder.show()
		newTarget.showLine()
		openInsertionSpace(rowIndex, columnIndex)

updateTarget = (newTarget) ->
	previousTarget = dragLayer.target
	if previousTarget isnt null
		# Hide previous target
		previousTarget.hideLine()
		if newTarget is null or previousTarget.row isnt newTarget.row
			closeSpace(previousTarget.row)
	dragLayer.target = newTarget

# ------------------------------------------------------------------------------

for layer in Photo.set
	layer.onTouchStart (event, layer) ->
		# Create draggable thumbnail
		dragLayer.frame = layer.frame
		dragLayer.image = layer.imageURL
		dragLayer.source = layer
		dragLayer.layerUnder = layer
		dragLayer.target = null
		dragLayer.place = -> false
		
		unless Photo.currentMode is "select"
			# Start the dragging from the external onTouchStart event
			dragLayer.draggable.enabled = true
			dragLayer.draggable.touchStart(event)
		
	# Destroy the drag layer if layer isn't dragged
	layer.onTouchEnd ->
		dragLayer.visible = false
		dragLayer.draggable.enabled = false
	
# ------------------------------------------------------------------------------

dragLayer.onDragStart ->
	# Disable scrolling
	scroll.scrollVertical = false
	
	Photo.clearSelection()
	
	# Turn off spacer hover events
	for spacer in H_SPACERS
		spacer.ignoreEvents = true
	for spacer in V_SPACERS
		spacer.ignoreEvents = true
	
	# Hide photo controls
	for photo in Photo.set
		photo.hideControls()
	
	dragLayer.bringToFront()
	dragLayer.visible = true
	
	fade = new Layer
		parent: dragLayer.source
		backgroundColor: "white"
		size: dragLayer.source.size
		opacity: 0.75
	
	placeholder = new Layer
		parent: dragLayer.source
		backgroundColor: Design.colour.steam
		size: dragLayer.source.size
		opacity: 0
	
	placeholder.show = () ->
		this.animate
			opacity: 1
			options:
				time: .2
	
	placeholder.hide = () ->
		this.animate
			opacity: 0
			options:
				time: .4
	
	# ------------------------------------------------------------------------------
	
	# Keep track of where layer can't be inserted
	ignoredWhenOverLeft = [dragLayer.source]
	ignoredWhenOverRight = [dragLayer.source]
	 
	for photo in GRID[dragLayer.source.rowIndex]
		if photo.columnIndex == dragLayer.source.columnIndex + 1
			ignoredWhenOverLeft.push photo
		if photo.columnIndex == dragLayer.source.columnIndex - 1
			ignoredWhenOverRight.push photo

# ------------------------------------------------------------------------------

dragLayer.onDrag (event, layer) ->

	document.body.style.cursor = "grabbing"
	scaledHeight = MIN_ROW_HEIGHT / 2
	scaledWidth = scaledHeight * layer.width / layer.height
	
	point = Utils.eventPointInScreen(event)
	x = point.x - scaledWidth / 2 - grid.x # adjusted for position of scroll component relative to screen
	y = point.y - scaledHeight / 2 - grid.y + scroll.scrollY # adjusted for scroll position
	
	dragLayer.animate
		x: x
		y: y
		width: scaledWidth
		height: scaledHeight
		options:
			time: .08
	
	# Indentify which row dragLayer is currently over
	currentRow = []
	for row in GRID
		if inLine(row[0], dragLayer)
			currentRow = row

	# Indentify which photo in row dragLayer is currently over 
	for photo in currentRow
		if overLeftSide(photo, dragLayer)
			dragLayer.layerUnder = photo
			if ignoredWhenOverLeft.includes(photo)
				updateTarget(null)
				placeholder.hide()
				dragLayer.place = -> false
			else
				showInsertion(photo.rowIndex, photo.columnIndex)
				dragLayer.place = -> 
					dragLayer.source.placeBehind(dragLayer.layerUnder)
					return true
				
		if overRightSide(photo, dragLayer)
			dragLayer.layerUnder = photo
			if ignoredWhenOverRight.includes(photo)
				updateTarget(null)
				placeholder.hide()
				dragLayer.place = -> false
			else
				showInsertion(photo.rowIndex, photo.columnIndex + 1)
				dragLayer.place = -> 
					dragLayer.source.placeBefore(dragLayer.layerUnder)
					return true

# ------------------------------------------------------------------------------

dragLayer.onDragEnd ->
	document.body.style.cursor = "grab"

	# Enable scrolling
	scroll.scrollVertical = true

	# turn on spacer hover events
	for spacer in H_SPACERS
		spacer.ignoreEvents = false
	for spacer in V_SPACERS
		spacer.ignoreEvents = false

	if this.place()
		placeholder.opacity = 0
		fade.opacity = 0
		this.source.frame = this.frame
		this.source.layers.image.size = this.size
	else
		this.animate
			frame: this.source.frame
			options:
				time: .25
	
	Utils.delay .25, =>
		placeholder.destroy()
		fade.destroy()
		this.visible = false
		layoutGrid()
		createSpacers()
		if Photo.currentMode isnt "edit"
			Photo.switchMode("edit")




# Slides
################################################################################

unbuildSlides = () ->
	for page in slides.content.children
		page.parent = slides
		page.visible = false

buildSlides = (photos) ->
	for photo in photos.sort(Utils.compareIndexAscending)
		page = photo.detailViewPage
		image = page.children[0]
		image.states.start =
			point: photo.convertPointToScreen()
			size: photo
		image.stateSwitch("default")
		page.visible = true
		slides.addPage(page, "right")

initialiseDetailView = (currentPhoto) ->
	page = currentPhoto.detailViewPage
	image = page.children[0]
	image.stateSwitch("start")
	slides.snapToPage(page, false)

# ------------------------------------------------------------------------------

slides = new PageComponent
	parent: detailView
	width: Screen.width
	height: Screen.height
	backgroundColor: "transparent"
	scrollVertical: false
slides.sendToBack()

# Create pages of Detail View page component
screenAspectRatio = Screen.width / Screen.height

for photo in Photo.set
	page = new Layer
		width: Screen.width
		height: Screen.height
		backgroundColor: "transparent"
		visible: false
	page.photo = photo
	photo.detailViewPage = page
	
	# Calculate frame properties so that image will fit screen
	photoAspectRatio = photo.width / photo.height
	
	if photoAspectRatio < screenAspectRatio
		width = Screen.height * photoAspectRatio
		frame =
			x: (Screen.width - width) / 2
			y: 0
			width: width
			height: Screen.height
	else
		height = Screen.width / photoAspectRatio
		frame =
			x: 0
			y: (Screen.height - height) / 2
			width: Screen.width
			height: height
	
	detailImage = new Layer
		parent: page
		frame: frame
		image: photo.imageURL
	
	detailImage.states.start =
		frame: detailImage.frame


# Next and Previous controls

previousHitArea = new Layer
	parent: detailView
	height: Screen.height - 56
	width: 240
	x: 0
	y: Align.bottom
	backgroundColor: "transparent"

nextHitArea = new Layer
	parent: detailView
	height: Screen.height - 56
	width: 240
	x: Align.right
	y: Align.bottom
	backgroundColor: "transparent"

previousIcon = new Layer
	parent: previousHitArea
	size: 48
	x: 24
	y: Align.center(-28)
	borderRadius: 24
	html: Design.icon.previous
	backgroundColor: Design.colour.difference

nextIcon = new Layer
	parent: nextHitArea
	size: 48
	x: Align.right(-24)
	y: Align.center(-28)
	borderRadius: 24
	html: Design.icon.next
	backgroundColor: Design.colour.difference

previousIcon.states.highlighted =
	backgroundColor: "white"
	color: Design.colour.black

nextIcon.states.highlighted =
	backgroundColor: "white"
	color: Design.colour.black


slides.on "change:currentPage", ->
	if slides.horizontalPageIndex(slides.currentPage) is 0
		disablePageControl(previousHitArea)
	else
		enablePageControl(previousHitArea)
		
	if slides.horizontalPageIndex(slides.currentPage) is slides.content.children.length - 1
		disablePageControl(nextHitArea)
	else
		enablePageControl(nextHitArea)
	
	if slides.currentPage.photo.isSelected
		displayDetailViewAsSelected()
	else
		displayDetailViewAsNotSelected()

# ------------------------------------------------------------------------------

previousHitArea.onMouseOver (event, layer) ->
	highlightPrevious()

previousHitArea.onMouseOut (event, layer) ->
	unHighlightPrevious()
	
previousHitArea.onClick (event, layer) ->
	doShowNextPage("left")

# ------------------------------------------------------------------------------

nextHitArea.onMouseOver (event, layer) ->
	highlightNext()

nextHitArea.onMouseOut (event, layer) ->
	unHighlightNext()

nextHitArea.onClick (event, layer) ->
	doShowNextPage()

# ------------------------------------------------------------------------------

detailView.onMouseMove (event, layer) ->
	mouseMoved = true
	showAll()
	
mouseMoved = true

Utils.interval 2, ->
	mouseMoved = false
	
Utils.interval 4, ->
	if not mouseMoved
		hideAll()

################################################################################
# Manipulation

hideAll = () ->
	controls = [previousHitArea, nextHitArea]
	for layer in controls
		layer.animate
			opacity: 0
			options:
				time: 0.6
				curve: Bezier.ease

showAll = () ->
	controls = []
	
	if not previousHitArea.ignoreEvents
		controls.push previousHitArea
	if not nextHitArea.ignoreEvents
		controls.push nextHitArea
	
	for layer in controls
		layer.animate
			opacity: 1
			options:
				time: 0.2
				curve: Bezier.ease

# ------------------------------------------------------------------------------
highlightPrevious = () ->
	previousIcon.animate "highlighted",
		time: 0.2
		curve: Bezier.ease

unHighlightPrevious = () ->
	previousIcon.animate "default",
		time: 0.4
		curve: Bezier.ease

highlightNext = () ->
	nextIcon.animate "highlighted",
		time: 0.2
		curve: Bezier.ease

unHighlightNext = () ->
	nextIcon.animate "default",
		time: 0.4
		curve: Bezier.ease

# ------------------------------------------------------------------------------

doShowNextPage = (direction) ->
	slides.snapToNextPage(direction)

disablePageControl = (layer) ->
	layer.ignoreEvents = true
	layer.animate
		opacity: 0
		options:
			time: 0.4
			curve: Bezier.ease

enablePageControl = (layer) ->
	layer.ignoreEvents = false
	layer.animate
		opacity: 1
		options:
			time: 0.4
			curve: Bezier.ease

################################################################################
# INTERACTION

updateSelectionCount = ->
	selectCount.template = detailSelectCount.template = Photo.selection.length

changeMode = ->
	switch
		when Photo.currentMode is "view"
			inputBox.borderColor = "transparent"
			input._inputElement.disabled = false
			detailSelectCount.opacity = 0
			hideSelectBar()
			hideEditBar()
		when Photo.currentMode is "select"
			input._inputElement.disabled = true
			detailSelectCount.opacity = 1
			showSelectBar()
		when Photo.currentMode is "edit"
			inputBox.borderColor = Design.colour.fog
			showEditBar()

window.addEventListener("change:selection", updateSelectionCount)
window.addEventListener("change:mode", changeMode)

# ------------------------------------------------------------------------------

scroll.onMove (event, layer) ->
	line.opacity = Utils.modulate(this.y, [0, -56], [0, 1], true)
	
btnEditDone.onClick ->
	returnToViewMode()

btnCloseSelectView.onClick (event, layer) ->
	returnToViewMode()

btnCloseDetailView.onClick ->
	closeDetailView()

btnCloseDetailViewSelectMode.onClick ->
	closeDetailView()

# ------------------------------------------------------------------------------

detailSelectMark.onMouseEnter ->
	if not detailImage.photo.isSelected
		displayDetailSelectMarkAsMouseOver()

detailSelectMark.onMouseLeave ->
	if not detailImage.photo.isSelected
		displayDetailSelectMarkAsMouseOut()

detailSelectMark.onClick ->
	toggleSelectionDetailView()

displayDetailSelectMarkAsMouseOver = () ->
	detailSelectMark.backgroundColor = "white"
	underlay.visible = false
	tick.color = Design.colour.black
	tick.opacity = 1

displayDetailSelectMarkAsMouseOut = () ->
	detailSelectMark.backgroundColor = "transparent"
	underlay.visible = true
	tick.color = "white"
	tick.opacity = 0

toggleSelectionDetailView = () ->
	currentPhoto = slides.currentPage.photo
	if currentPhoto.isSelected
		currentPhoto.removeFromSelection()
		displayDetailViewAsNotSelected()
		displayDetailSelectMarkAsMouseOver()
	else
		currentPhoto.addToSelection()
		displayDetailViewAsSelected()

displayDetailViewAsSelected = () ->
	detailSelectState.template = "SELECTED"
	detailSelectMark.backgroundColor = Design.colour.red
	underlay.visible = false
	tick.color = "white"
	tick.opacity = 1

displayDetailViewAsNotSelected = () ->
	detailSelectState.template = "SELECT"
	detailSelectMark.backgroundColor = "transparent"
	underlay.visible = true
	tick.opacity = 0

################################################################################
# MANIPULATION

showEditBar = () ->
	editBar.animate
		y: 0
		options: 
			time: 0.2

hideEditBar = () ->
	editBar.animate "default",
		options: 
			time: 0.2

showSelectBar = () ->
	selectBar.animate
		y: 0
		options: 
			time: 0.2

hideSelectBar = () ->
	selectBar.animate "default",
		options: 
			time: 0.2

showDetailBar = () ->
	if Photo.currentMode is "select"
		bar = detailBarSelectMode
	else
		bar = detailBar
	bar.animate
		y: 0
		options: 
			time: 0.2

hideDetailBar = () ->
	if Photo.currentMode is "select"
		bar = detailBarSelectMode
	else
		bar = detailBar
	bar.animate "default",
		options: 
			time: 0.2

# ------------------------------------------------------------------------------

openHorizSpace = (spacer) ->
	for row, i in GRID
		for layer in row
			if i < spacer.position
				layer.animate "up",
					options:
						time: 0.2
			else
				layer.animate "down",
					options:
						time: 0.2
	for parent in V_SPACER_PARENTS
		if parent.position < spacer.position
			parent.animate "up",
				options:
					time: 0.2
		else
			parent.animate "down",
				options:
					time: 0.2

openVertSpace = (spacer) ->
	for layer, i in spacer.row
		if i < spacer.position
			layer.animate "left",
				options:
					time: 0.2
		else
			layer.animate "right",
				options:
					time: 0.2
		layer.animate
			y: layer.states.default.y
			options:
				time: 0.4

closeSpace = (layers) ->
	for layer in layers
		layer.animate
			x: layer.states.default.x
			options:
				time: 0.4
		layer.animate
			y: layer.states.default.y
			options:
				time: 0.4

openInsertionSpace = (rowIndex, columnIndex) ->	
	for layer, i in GRID[rowIndex]
		if i < columnIndex
			layer.animate "left",
				options:
					time: 0.2
		else
			layer.animate "right",
				options:
					time: 0.2

closeInsertionSpace = (rowIndex, columnIndex) ->
	for layer, i in GRID[rowIndex]
		if i < columnIndex
			layer.animate "left",
				options:
					time: 0.2
		else
			layer.animate "right",
				options:
					time: 0.2

################################################################################
# LOGIC

returnToViewMode = () ->
	Photo.clearSelection()
	Photo.switchMode("view")

# ------------------------------------------------------------------------------

closeDetailView = () ->
	hideDetailBar()
	detailView.animate
		backgroundColor: Design.colour.black.alpha(0)
		options:
			time: .25
	currentImage = slides.currentPage.children[0]
	currentImage.animate "start", time: 0.25
	Utils.delay 0.25, ->
		detailView.visible = false
		unbuildSlides()

# ------------------------------------------------------------------------------

Photo.viewPhoto = (photo) ->
	# Show detail view
	detailView.visible = true
	detailImage.photo = photo
	
	if photo.isSelected
		displayDetailViewAsSelected()
	else
		displayDetailViewAsNotSelected()
		
	detailView.animate
		backgroundColor: Design.colour.black
		options:
			time: .25
	showDetailBar()
	
	# Build slides
	buildSlides(Photo.set)
	initialiseDetailView(photo)
	
	photo.detailViewPage.children[0].animate "default", time: 0.25, curve: Bezier.easeIn

Photo.deletePhoto = (photo) ->
	if photo.isSelected
		photo.removeFromSelection()
	index = Photo.set.indexOf(photo)
	Photo.set.splice(index, 1)
# 	photo.destroy() # this breaks the drag layer
	photo.visible = false
	photoCount.template = Photo.set.length

	layoutGrid()
	createSpacers()
