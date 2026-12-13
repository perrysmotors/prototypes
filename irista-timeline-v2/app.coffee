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

# Global functions
################################################################################

getMaxOfArray = (numArray) ->
	Math.max.apply(null, numArray)

getMinOfArray = (numArray) ->
	Math.min.apply(null, numArray)

getAspectRatio = () ->
	randomValue = Math.random()
	aspectRatio = switch
		when randomValue < .17 then 1
		when randomValue < .26 then 10/8
		when randomValue < .70 then 4/3
		when randomValue < .78 then 7/5
		when randomValue < .87 then 3/2
		when randomValue < .96 then 16/9
		else 8/3
	if Math.random() < .7
		return aspectRatio
	else
		return 1/aspectRatio

getRandomIntInclusive = (min, max) ->
# 	The maximum is inclusive and the minimum is inclusive
	min = Math.ceil(min)
	max = Math.floor(max)
	return Math.floor(Math.random() * (max - min + 1)) + min 

formatDate = (date) ->
	monthNames = [
		"January", "February", "March",
		"April", "May", "June", "July",
		"August", "September", "October",
		"November", "December"
	]

	day = date.getDate()
	monthIndex = date.getMonth()
	year = date.getFullYear()
	
	return day + ' ' + monthNames[monthIndex] + ' ' + year

################################################################################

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

S_caps = "700 11px/1.4545454545454546 Gotham SSm"
M_caps = "700 12px/1.3333333333333333 Gotham SSm"


# SVG assets
################################################################################

iconTick = Utils.domLoadDataSync "images/tick.svg"
iconPrevious = Utils.domLoadDataSync "images/iconPrevious.svg"
iconNext = Utils.domLoadDataSync "images/iconNext.svg"

# ///////////////

class Photo extends Layer
	constructor: (options = {}) ->
		
		self = this
		scale = 160 / 216
		
		# Set default properties
		options.backgroundColor = greySteam
		
		# Get default layer functionality 
		super(options)
		
		@imageURL = options.photo
		@isSelected = false
		@hasCheckmarkHighlighted = false
		
		zoomX = @width * (1 - scale) / 2
		zoomY = @height * (1 - scale) / 2
		
		clip = new Layer
			parent: this
			size: this.size
			backgroundColor: "transparent"
			shadowColor: "rgba(0,0,0,0)"
			shadowX: 0
			shadowY: 0
			shadowBlur: 20
			shadowSpread: 0
			clip: true

		photo = new Layer
			parent: clip
			size: this.size
			backgroundColor: "transparent"
			image: options.photo

		zoom = new Layer
			parent: this
			size: 40
			x: 0
			y: Align.bottom
			backgroundColor: "transparent"
			image: "images/zoom_blur.svg"
			opacity: 0

		zoomIcon = new Layer
			parent: zoom
			x: 8
			y: 8
			size: 24
			backgroundColor: "transparent"
			image: "images/iconZoom.svg"
			opacity: 0.5
			
		checkMarkBlur = new Layer
			parent: this
			size: 54
			x: Align.right(-2)
			y: 2
			backgroundColor: "transparent"
			image: "images/checkmark_blur.svg"
			opacity: 0

		checkMarkCircle = new Layer
			parent: this
			size: 24
			x: Align.right(-16)
			y: 16
			borderRadius: 12
			backgroundColor: "white"
			opacity: 0

		checkMark = new Layer
			parent: this
			size: 24
			x: Align.right(-16)
			y: 16
			backgroundColor: "transparent"
			color: greyBlack
			html: iconTick
			opacity: 0

# States
		clip.states = 
			highlighted:
				shadowColor: "rgba(0,0,0,0.3)"
				shadowY: 12

		photo.states = 
			highlighted:
				scale: 1.1
			notHighlighted:
				scale: 1
			selected:
				scale: scale

		zoom.states =
			hide:
				opacity: 0
			show:
				opacity: 1
			selected:
				x: zoomX
				y: Align.bottom(-zoomY)
			notSelected:
				x: 0
				y: Align.bottom

		zoomIcon.states =
			mouseOver:
				opacity: 1

		checkMarkBlur.states =
			show:
				opacity: 1

		checkMarkCircle.states =
			show:
				backgroundColor: "white"
				opacity: .5
			mouseOver:
				backgroundColor: "white"
				opacity: 1
			selected:
				backgroundColor: colourRed
				opacity: 1

		checkMark.states = 
			show:
				color: greyBlack
				opacity: 1
			selected:
				color: "white"
				opacity: 1

# Interaction
		checkMarkCircle.onMouseOver (event, layer) ->
			event.stopPropagation()
			self.doCheckMarkMouseOver()
		
		checkMarkCircle.onMouseOut (event, layer) ->
			event.stopPropagation()
			self.doCheckMarkMouseOut()

		checkMarkCircle.onClick (event, layer) ->
			event.stopPropagation()
			self.doCheckMarkClick()

		zoom.onMouseOver (event, layer) ->
			event.stopPropagation()
			self.doZoomMouseOver()
		
		zoom.onMouseOut (event, layer) ->
			event.stopPropagation()
			self.doZoomMouseOut()

		zoom.onClick (event, layer) ->
			event.stopPropagation()
			self.doZoomClick()

		this.onMouseOver (event, layer) ->
			@doMouseOver()
		
		this.onMouseOut (event, layer) ->
			@doMouseOut()
		
		this.onClick (event, layer) ->
			@doClick()

# Manipulation
		@hideZoom = () ->
			zoom.animate "default",
				time: 0.1
				curve: Bezier.ease

		@showZoom = () ->
			zoom.animate "show",
				time: 0.1
				curve: Bezier.ease

		@showZoomAsMouseOver = () ->
			zoomIcon.animate "mouseOver",
				time: 0.2
				curve: Bezier.ease

		@showZoomAsMouseOut = () ->
			zoomIcon.animate "default",
				time: 0.2
				curve: Bezier.ease

		@showZoomAsSelected = () ->
			zoom.animate "selected",
				time: 0.1
				curve: Bezier.ease

		@showZoomAsNotSelected = () ->
			zoom.animate "notSelected",
				time: 0.1
				curve: Bezier.ease

		@hideCheckMark = () ->
			checkMarkBlur.animate "default",
				time: 0.5
				curve: Bezier.ease
			checkMarkCircle.animate "default",
				time: 0.5
				curve: Bezier.ease
			checkMark.animate "default",
				time: 0.5
				curve: Bezier.ease

		@showCheckMark = () ->
			checkMarkBlur.animate "show",
				time: 0.5
				curve: Bezier.ease
			checkMarkCircle.animate "show",
				time: 0.5
				curve: Bezier.ease
			checkMark.animate "show",
				time: 0.2
				curve: Bezier.ease

		@showCheckMarkAsMouseOver = () ->
			checkMarkBlur.animate "show",
				time: 0.2
				curve: Bezier.ease
			checkMarkCircle.animate "mouseOver",
				time: 0.2
				curve: Bezier.ease
			checkMark.animate "show",
				time: 0.2
				curve: Bezier.ease

		@showCheckMarkAsSelected = () ->
			checkMarkBlur.animate "default",
				time: 0.2
				curve: Bezier.ease
			checkMarkCircle.animate "selected",
				time: 0.2
				curve: Bezier.ease
			checkMark.animate "selected",
				time: 0.2
				curve: Bezier.ease


		@showAsDefault = () ->
			photo.animate "default",
				time: 0.1
				curve: Bezier.ease

		@showAsHighlighted = () ->
			clip.animate "highlighted",
				time: 0.5
				curve: Bezier.ease
			photo.animate "highlighted",
				time: 0.25
				curve: Bezier.ease

		@showAsNotHighlighted = () ->
			clip.animate "default",
				time: 1
				curve: Bezier.ease
			photo.animate "notHighlighted",
				time: 1
				curve: Bezier.ease

		@showAsSelected = () ->
			photo.animate "selected",
				time: 0.1
				curve: Bezier.ease


# Logic
		@doCheckMarkMouseOver = () ->
			if not @isSelected
				@hasCheckmarkHighlighted = true
				@showCheckMarkAsMouseOver()

		@doCheckMarkMouseOut = () ->
			if not @isSelected
				@hasCheckmarkHighlighted = false
				@showCheckMark()

		@doCheckMarkClick = () ->
			hasSelectView = true
			@toggle()

		@doZoomMouseOver = () ->
			if hasSelectView
				@hasZoomHighlighted = true
				@showZoomAsMouseOver()

		@doZoomMouseOut = () ->
			if hasSelectView
				@hasZoomHighlighted = false
				@showZoomAsMouseOut()

		@doZoomClick = () ->
			doShowDetailView(this.page)

		@doMouseOver = () ->
			if not @isSelected
				@showAsHighlighted()
				@showCheckMark()

		@doMouseOut = () ->
			if not @isSelected
				@showAsNotHighlighted()
				Utils.delay 0, ->
					if self.hasCheckmarkHighlighted
						self.showCheckMarkAsMouseOver()
					else if not hasSelectView
						self.hideCheckMark()
						
		@doClick = () ->
			if hasSelectView
				@toggle()
			else
				doShowDetailView(this.page)
				
		@toggle = () ->
			if @isSelected
				@isSelected = false
				@showAsDefault()
				@showCheckMark()
				@showZoomAsNotSelected()
				removeFromSelection(this)

			else
				@isSelected = true
				@showAsSelected()
				@showCheckMarkAsSelected()
				@showZoom()
				@showZoomAsSelected()
				addToSelection(this)

# ///////////////

# Variables

dayInMilliseconds = 86400000
numberOfGroups = 10

# Spacing
scrollContentWidth = Screen.width - 48
rowHeight = 9 * 24
marginRight = 32
groupMarginRight = 48
rowMarginBottom = 32
endRowMarginBottom = 88

if rowHeight * 8/3 > scrollContentWidth
	rowHeight = scrollContentWidth * 3 / 8

# Data
selection = []
hasSelectView = false

# Calculate number and sizing of each group of photos
groups = []

for i in [0...numberOfGroups]

	if Math.random() < .5
		size = getRandomIntInclusive(1,10)
	else
		size = 1
	
	items = []
	width = 0
	
	for item in [0...size]
		photoWidth = Math.floor(rowHeight * getAspectRatio())
		width = width + photoWidth + marginRight
		items.push photoWidth
	
	width = width - marginRight
	
	group = {}
	group.size = size
	group.width = width
	group.items = items
	
	groups.push group

# ///////////////

Canvas.backgroundColor = greySnow
Screen.backgroundColor = greySnow

# Photos
scroll = new ScrollComponent
	x: 0
	height: Screen.height
	width: Screen.width
	scrollHorizontal: false
	mouseWheelEnabled: true

scroll.contentInset =
	top: 80
	right: 24
	bottom: 24
	left: 24

tiles = []

xPos = 0
yPos = 56

dateValue = new Date("September 31, 2016 11:13:00")

isMultiRow = false

doNewRow = (marginBottom) ->
	xPos = 0
	yPos = yPos + rowHeight + marginBottom

# Loop to create photo groups
for group in groups
	
	days = getRandomIntInclusive(1,7)
	dateValue = new Date(dateValue.valueOf() - dayInMilliseconds * days)
	
	if isMultiRow
		doNewRow(endRowMarginBottom)
		isMultiRow = false
		
	if xPos isnt 0
		if xPos + marginRight + 1 + group.width > scrollContentWidth
			doNewRow(endRowMarginBottom)
		
# 	Create date label if first in group
	dateLabel = new TextLayer
		parent: scroll.content
		x: xPos
		y: yPos - 32
		text: formatDate(dateValue)
		font: S_book
		textAlign: "left"
		color: greySlate

# 	Create separator if not new row
	if xPos isnt 0
		separator = new Layer
			parent: scroll.content
			x: xPos - groupMarginRight - 1
			y: yPos - 26
			width: 1
			height: rowHeight + 26
			backgroundColor: greyFog

	# Loop to create photos in group
	for photoWidth in group.items

		if xPos + photoWidth > scrollContentWidth
			doNewRow(rowMarginBottom)
			isMultiRow = true

		photo = Utils.randomImage({width:photoWidth, height:rowHeight})
		
# 		Create photo
		tile = new Photo
			parent: scroll.content
			x: xPos
			y: yPos
			photo: photo
			height: rowHeight
			width: photoWidth

		tiles.push tile

# 		Move insertion point
		xPos = xPos + photoWidth + marginRight

# 	Add space at end of group
	xPos = xPos + groupMarginRight * 2 - marginRight + 1


# Navigation 
nav = new Layer
	x: 0
	y: 0
	width: Screen.width
	height: 56
	backgroundColor: "white"
	shadowSpread: 1
	shadowColor: greySmoke

logo = new Layer
	parent: nav
	x: 24
	y: 16
	width: 48
	height: 24
	image: "images/logo_irista_black.svg"

tabs = new Layer
	parent: nav
	x: Align.center
	y: 23
	width: 356
	height: 34
	image: "images/navTabs@2x.png"

navIconsRight = new Layer
	parent: nav
	x: Align.right(-24)
	y: 12
	width: 128
	height: 32
	image: "images/navIconsRight.svg"

nav.states.hide =
	y: -57

# Selection bar
selectionBar = new Layer
	x: 0
	y: -57
	width: Screen.width
	height: 57
	backgroundColor: greySlate

selectionIconsRight = new Layer
	parent: selectionBar
	x: Align.right(-24)
	y: 12
	width: 200
	height: 32
	image: "images/iconsRight.svg"

btnCloseSelectView = new Layer
	parent: selectionBar
	x: 24
	y: 12
	width: 32
	height: 32
	image: "images/iconCloseWhite.svg"

valueSelectionCount = new TextLayer
	parent: selectionBar
	x: Align.center
	y: 16
	text: "0 selected"
	font: M_medium
	textAlign: "center"
	color: "white"

selectionBar.states.show =
	y: 0


# Detail view
detailView = new Layer
	x: 0
	y: Screen.height
	width: Screen.width
	height: Screen.height
	backgroundColor: greyBlack

detailView.states.show =
	y: 0


detailViewPage = new PageComponent
	parent: detailView
	x: 0
	y: 0
	width: Screen.width
	height: Screen.height
	backgroundColor: greyBlack
	scrollVertical: false


# Next and Previous controls
previousHitArea = new Layer
	parent: detailView
	height: Screen.height
	width: 200
	x: 0
	y: 0
	backgroundColor: "transparent"

nextHitArea = new Layer
	parent: detailView
	height: Screen.height
	width: 200
	x: Align.right
	y: 0
	backgroundColor: "transparent"

previousIcon = new Layer
	parent: previousHitArea
	size: 48
	x: 24
	y: Align.center
	borderRadius: 24
	html: iconPrevious
	backgroundColor: "rgba(255,255,255,0.1)"

nextIcon = new Layer
	parent: nextHitArea
	size: 48
	x: Align.right(-24)
	y: Align.center
	borderRadius: 24
	html: iconNext
	backgroundColor: "rgba(255,255,255,0.1)"

previousIcon.states.highlighted =
	backgroundColor: "white"
	color: greyBlack

nextIcon.states.highlighted =
	backgroundColor: "white"
	color: greyBlack


# Detail view toolbar 
detailViewBar = new Layer
	x: 0
	y: -56
	width: Screen.width
	height: 56

detailViewBar.style.background = "-webkit-linear-gradient(top, rgba(20,18,40,0.2) 0%, rgba(20,18,40,0) 100%)"

detailIconsRight = new Layer
	parent: detailViewBar
	x: Align.right(-24)
	y: 12
	width: 244
	height: 32
	image: "images/iconsDetailViewDefault.svg"

detailIconsRightSelect = new Layer
	parent: detailViewBar
	x: Align.right(-24)
	y: 12
	width: 92
	height: 32
	image: "images/iconsDetailViewSelect.svg"

btnCloseDetailView = new Layer
	parent: detailViewBar
	x: 24
	y: 12
	width: 32
	height: 32
	image: "images/btnBack.svg"

detailViewBar.states.show =
	y: 0


# Selection status
selectionStatus = new Layer
	parent: detailViewBar
	height: 32
	width: 124
	x: Align.right(-140)
	y: 12
	backgroundColor: "transparent"
	opacity: 0

detailViewCheckMarkBlur = new Layer
	parent: selectionStatus
	size: 72
	x: Align.right(20)
	y: -20
	backgroundColor: "transparent"
	image: "images/checkmark_blur.svg"
	opacity: 1

detailViewCheckMarkCircle = new Layer
	parent: selectionStatus
	size: 32
	x: Align.right
	y: 0
	borderRadius: 16
	backgroundColor: "white"
	opacity: .5

detailViewCheckMark = new Layer
	parent: selectionStatus
	size: 32
	x: Align.right
	y: 0
	backgroundColor: "transparent"
	color: greyBlack
	html: iconTick
	opacity: 1

selectionStatusText = new TextLayer
	parent: selectionStatus
	x: Align.right(-44)
	y: Align.center
	width: 80
	text: "Select"
	font: M_caps
	letterSpacing: 1.0
	textAlign: "right"
	textTransform: "uppercase"
	color: "white"
	shadowColor: "rgba(0,0,0,0.25)"
	shadowX: 0
	shadowY: 0
	shadowBlur: 8
	opacity: 1

selectionStatus.states.show =
	opacity: 1

detailViewCheckMarkBlur.states =
	hide:
		opacity: 0

detailViewCheckMarkCircle.states =
	highlighted:
		opacity: 1
	selected:
		backgroundColor: colourRed
		opacity: 1

detailViewCheckMark.states = 
	selected:
		color: "white"

# Page component
for tile,i in tiles
	tile.page = i
	
	fullSizePhoto = new Layer
		width: Screen.width
		height: Screen.height
		image: tile.imageURL
		
	detailViewPage.addPage(fullSizePhoto)
	
# ///////////////
# Functions
getCurrentTile = () ->
	pageIndex = detailViewPage.horizontalPageIndex(detailViewPage.currentPage)
	return tiles[pageIndex]

# ///////////////
# Interaction

btnCloseSelectView.onClick (event, layer) ->
	doCloseSelectView()

btnCloseDetailView.onClick (event, layer) ->
	doCloseDetailView()

selectionStatus.onMouseOver (event, layer) ->
	doSelectionStatusMouseOver()

selectionStatus.onMouseOut (event, layer) ->
	doSelectionStatusMouseOut()

selectionStatus.onClick (event, layer) ->
	doSelectionStatusToggle()



previousHitArea.onMouseOver (event, layer) ->
	highlightPrevious()

previousHitArea.onMouseOut (event, layer) ->
	unHighlightPrevious()
	
previousHitArea.onClick (event, layer) ->
	doShowPrevious()


nextHitArea.onMouseOver (event, layer) ->
	highlightNext()

nextHitArea.onMouseOut (event, layer) ->
	unHighlightNext()

nextHitArea.onClick (event, layer) ->
	doShowNext()

# ///////////////

# Manipulation

showDetailView = () ->
	detailViewBar.animate "show",
		time: 0.2
		delay: 0.4
		curve: Bezier.ease
	
	detailView.animate "show",
		time: 0.4
		curve: Bezier.ease

hideDetailView = () ->
	detailViewBar.animate "default",
		time: 0.1
		curve: Bezier.ease
	
	detailView.animate "default",
		time: 0.4
		curve: Bezier.ease


showNav = () ->
	nav.animate "default",
		time: 0.4
		curve: Bezier.ease

hideNav = () ->
	nav.animate "hide",
		time: 0.1
		curve: Bezier.ease


showSelectionBar = () ->
	selectionBar.animate "show",
		time: 0.1
		curve: Bezier.ease

hideSelectionBar = () ->
	selectionBar.animate "default",
		time: 0.2
		curve: Bezier.ease


highlightSelectionStatus = () ->
	detailViewCheckMarkCircle.animate "highlighted",
		time: 0.2
		curve: Bezier.ease

unHighlightSelectionStatus = () ->
	detailViewCheckMarkCircle.animate "default",
		time: 0.4
		curve: Bezier.ease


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


showSelectionStatusAsSelected = () ->
	detailViewCheckMarkBlur.animate "hide",
		time: 0.1
		curve: Bezier.ease
	detailViewCheckMarkCircle.animate "selected",
		time: 0.1
		curve: Bezier.ease
	detailViewCheckMark.animate "selected",
		time: 0.1
		curve: Bezier.ease
	selectionStatusText.text = "Selected"

showSelectionStatusAsNotSelected = () ->
	detailViewCheckMarkBlur.animate "default",
		time: 0.1
		curve: Bezier.ease
	detailViewCheckMarkCircle.animate "default",
		time: 0.1
		curve: Bezier.ease
	detailViewCheckMark.animate "default",
		time: 0.1
		curve: Bezier.ease
	selectionStatusText.text = "Select"

showSelectionStatus = () ->
	selectionStatus.animate "show",
		time: 0.5
		curve: Bezier.ease

hideSelectionStatus = () ->
	selectionStatus.animate "default",
		time: 0.5
		curve: Bezier.ease


# ///////////////
# Logic

doSelectionStatusMouseOver = () ->
	if not getCurrentTile().isSelected
		highlightSelectionStatus()

doSelectionStatusMouseOut = () ->
	if not getCurrentTile().isSelected
		unHighlightSelectionStatus()

		
doSelectionStatusToggle = () ->
	currentTile = getCurrentTile()
	if currentTile.isSelected
		currentTile.isSelected = false
		currentTile.showAsDefault()
		currentTile.showCheckMark()
		currentTile.showZoomAsNotSelected()
		removeFromSelection(currentTile)
		showSelectionStatusAsNotSelected()

	else
		currentTile.isSelected = true
		currentTile.showAsSelected()
		currentTile.showCheckMarkAsSelected()
		currentTile.showZoom()
		currentTile.showZoomAsSelected()
		addToSelection(currentTile)
		showSelectionStatusAsSelected()


doShowDetailView = (pageIndex) ->
	currentPage = detailViewPage.content.children[pageIndex]
	detailViewPage.snapToPage(currentPage, false)
	
	if hasSelectView
		hideSelectionBar()
		showSelectionStatus()
		detailIconsRightSelect.opacity = 1
		detailIconsRight.opacity = 0
				
	else
		hideNav()
		hideSelectionStatus()
		detailIconsRight.opacity = 1
		detailIconsRightSelect.opacity = 0
	
	if getCurrentTile().isSelected
		showSelectionStatusAsSelected()
	else
		showSelectionStatusAsNotSelected()

	showDetailView()


doShowPrevious = () ->
	detailViewPage.snapToNextPage("left")
	
	if getCurrentTile().isSelected
		showSelectionStatusAsSelected()
	else
		showSelectionStatusAsNotSelected()


doShowNext = () ->
	detailViewPage.snapToNextPage()

	if getCurrentTile().isSelected
		showSelectionStatusAsSelected()
	else
		showSelectionStatusAsNotSelected()


doCloseDetailView = () ->
	if hasSelectView
		showSelectionBar()
	else
		showNav()

	hideDetailView()


doCloseSelectView = () ->
# 	Clear selection
	selection.splice(0, selection.length)
	
	hasSelectView = false
	hideSelectionBar()
	showNav()
	
	for tile in tiles
		tile.isSelected = false
		tile.hideCheckMark()
		tile.hideZoom()
		tile.showAsDefault()


removeFromSelection = (photo) ->
	index = selection.indexOf(photo)
	selection.splice(index, 1)
	
	if selection.length is 0
		hasSelectView = false
		hideSelectionBar()
		showNav()
		
		for tile in tiles
			tile.hideCheckMark()
			tile.hideZoom()
	else
		valueSelectionCount.text = selection.length + " selected"


addToSelection = (photo) ->
	selection.push photo
	valueSelectionCount.text = selection.length + " selected"
	
	if selection.length > 0
		hasSelectView = true
		hideNav()
		showSelectionBar()
		
		for tile in tiles
			if not tile.isSelected
				tile.showCheckMark()
				tile.showZoom()

