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

GRID = []
# H_SPACERS = []
# V_SPACERS = []
# V_SPACER_PARENTS = []
# GRID_OF_V_SPACERS = []

# Default configuration
TOTAL_PHOTOS = 20
PADDING = 1
MARGIN = 24
GRID_WIDTH = Screen.width - MARGIN * 2

# Defaults for 'Storytelling in Albums' layout
SPREAD = 64
COLUMNS = 12
TEXT_COLUMN = 3
PAGE_WIDTH = Screen.width - 48 + PADDING * 2

# Responsive layout
switch
	when PAGE_WIDTH <= 414
		COLUMNS = 10
		TEXT_COLUMN = 2
		PADDING = 1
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
		MAX_ASPECT_RATIO = 10
	when PAGE_WIDTH <= 1440
		MAX_ASPECT_RATIO = 10
	when PAGE_WIDTH <= 1680
		MAX_ASPECT_RATIO = 10
	else
		MAX_ASPECT_RATIO = 10

# MIN_ROW_HEIGHT = Math.round(PAGE_WIDTH / MAX_ASPECT_RATIO)
MIN_ROW_HEIGHT = 128
MAX_ROW_HEIGHT = MIN_ROW_HEIGHT

Utils.column.setParameters
	numberOfColumns: COLUMNS
	totalWidth: PAGE_WIDTH
	gutterWidth: PADDING * 2
	gutterOnOutside: true

################################################################################
# Classes

{Photo} = require "Photo"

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

randomSize = (height = 1080, limit = GRID_WIDTH) ->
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
			return maxX + PADDING + image.unscaledSize.width <= GRID_WIDTH
	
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
		maxTotalWidth = GRID_WIDTH - PADDING * (layers.length - 1)
		totalOfWidths = 0
		for layer in layers
			totalOfWidths = totalOfWidths + layer.unscaledSize.width
		return maxTotalWidth / totalOfWidths
		
	y = PADDING
	offset = (SPREAD - PADDING) / 2
	
	for row, i in GRID
		
		x = 0
		scaleFactor = calculateScaleFactor(row)
		
		# Limit scale of last row
		if i is GRID.length - 1 and scaleFactor > MAX_ROW_HEIGHT / MIN_ROW_HEIGHT
			scaleFactor = 1
		
		for layer, j in row
			width = Math.round(layer.unscaledSize.width * scaleFactor)
			height = Math.round(layer.unscaledSize.height * scaleFactor)
			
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

grid = new Layer
	parent: scroll.content
	x: Align.center
	y: 176
	width: GRID_WIDTH
	height: scroll.height
	backgroundColor: "transparent"
	clip: false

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
			detailSelectCount.opacity = 0
			hideSelectBar()
			hideEditBar()
		when Photo.currentMode is "select"
			detailSelectCount.opacity = 1
			showSelectBar()
		when Photo.currentMode is "edit"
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
