# Project setup
################################################################################
require "myUtils"
{Design} = require "Design"

# Disable hints
Framer.Extras.Hints.disable()

# Insert CSS file for project with font defaults
Utils.insertCSS('@import url(css/project.css)')

# Constants & global variables
################################################################################

TOTAL_PHOTOS = 10
IMAGE_IS_OFF_SCREEN = false
ALBUM_NAMES = ["Landscapes", "After Dark", "Summer"]
COUNT = 0
IN_VIEW_MODE = false
SCROLLERS = []

# Project functions
################################################################################

# Set actual time on statusbar
setTime = () ->
	date = new Date
# 	day = date.getDay()
	minute = date.getMinutes()
	hour = date.getHours()
	
	if hour < 10
		hour = '0' + hour 
	
	if minute < 10
		minute = '0' + minute 
		
	statusBarTime.text = "#{hour}:#{minute}"
	
	Utils.delay 30, ->
		setTime()

# Return random photographic aspect ratio as a fraction
randomAspectRatio = () ->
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
		
	return aspectRatio

# Given aspect ratio, return size object that fits a given frame
fitImage = (aspectRatio, frameWidth = 375, frameHeight = Screen.height - 83 - 88) ->
	if aspectRatio > frameWidth / frameHeight
		width = frameWidth
		height = width / aspectRatio
	else
		height = frameHeight
		width = height * aspectRatio
	
	return {width: width, height: height}


setScaleAdjustedConstraints = (layer, viewingWindow, scale) ->
	
	if scale is undefined then scale = layer.scale
	
	# Calculate constrained area
	constrainedArea = {}
	
	layer.scaledWidth = layer.width * scale
	layer.scaledHeight = layer.height * scale
	
	if layer.scaledWidth < viewingWindow.width
		constrainedArea.x = viewingWindow.x + (viewingWindow.width - layer.scaledWidth) / 2
		constrainedArea.width = layer.scaledWidth
	else
		constrainedArea.x = viewingWindow.x + viewingWindow.width - layer.scaledWidth 
		constrainedArea.width = 2 * layer.scaledWidth - viewingWindow.width
	if layer.scaledHeight < viewingWindow.height
		constrainedArea.y = viewingWindow.y + (viewingWindow.height - layer.scaledHeight) / 2
		constrainedArea.height = layer.scaledHeight
	else
		constrainedArea.y = viewingWindow.y + viewingWindow.height - layer.scaledHeight
		constrainedArea.height = 2 * layer.scaledHeight - viewingWindow.height
	
	# Define scale adjusted constraints
	layer.draggable.constraints =
		x: constrainedArea.x + layer.width * layer.originX * (scale - 1)
		y: constrainedArea.y + layer.height * layer.originY * (scale - 1)
		width: constrainedArea.width - layer.width * (scale - 1)
		height: constrainedArea.height - layer.height * (scale - 1)

################################################################################
# Set initial state

Screen.backgroundColor = Design.colour.black
setTime()

thumbnail.shadow1.spread = -12

thumbnail.states =
	show:
		y: 50
		opacity: 1
		scale: 1
	hide:
		y: 58
		opacity: 0
		scale: .75

thumbnail.stateSwitch("hide")
thumbnail.ignoreEvents = true

# ------------------------------------------------------------------------------
# Create pages

page = new PageComponent
	parent: iPhone
	width: Screen.width
	height: Screen.height
	backgroundColor: Design.colour.black
	scrollVertical: false
	directionLock: true
	
page.sendToBack()
page.content.backgroundColor = "transparent"

for i in [0...TOTAL_PHOTOS]
	scroll = new ScrollComponent
		parent: page.content
		x: (Screen.width + 32) * i
		width: Screen.width
		height: Screen.height
		scrollHorizontal: false
		backgroundColor: "transparent"
		clip: false
		directionLock: true
	SCROLLERS.push scroll
	scroll.content.backgroundColor = "transparent"
	scroll.infoIsVisible = false
	
	# Add info panel to scroll content
	scroll.info = infoPanel.copy()
	scroll.info.x = 0
	scroll.info.y = Screen.height
	scroll.info.parent = scroll.content
	
	# ------------------------------------------------------------------------------
	# Add albums to info panel
	
	albums = new ScrollComponent
		parent: scroll.info
		width: Screen.width
		height: 160
		y: 1209
		backgroundColor: "transparent"
		clip: false
		directionLock: true
		scrollVertical: false
		propagateEvents: false
	albums.contentInset =
		left: 16
		right: 16
	
	gradient = new Gradient
		start: new Color("black").alpha(.2)
		end: new Color("black").alpha(0)

	for name, j in ALBUM_NAMES
		album = new Layer
			parent: albums.content
			size: 160
			x: 176 * j
			image: Utils.randomImage()
			borderRadius: 8
			shadowY: 1
			shadowBlur: 5
			shadowColor: Design.colour.black.alpha(.2)
		overlay = new Layer
			parent: album
			borderRadius: 8
			size: 160
			gradient: gradient
		albumTitle = new TextLayer
			parent: album
			width: 144
			x: 8
			y: Align.bottom(-8)
			text: name
			font: Design.font.M.bold
			textAlign: "left"
			color: "white"
# 			whitespace: "nowrap"
	
	# ------------------------------------------------------------------------------
	
	# Get random image size
	photoSize = fitImage(randomAspectRatio())
	defaultY = 88 + (Screen.height - 83 - 88 - photoSize.height) / 2
	
	if photoSize.height < Screen.height / 2
		scroll.initialScrollUp = (Screen.height - photoSize.height) / 2
	else
		scroll.initialScrollUp = photoSize.height / 2
	
	# Add photo to scroll content
	photo = new Layer
		parent: scroll.content
		width: photoSize.width
		height: photoSize.height
		x: Align.center
		y: defaultY
		image: Utils.randomImage()
		shadow1:
			y: 18
			blur: 24
			spread: -12
			color: Design.colour.black.alpha(.3)
		shadow2:
			y: 18
			blur: 32
			color: Design.colour.black.alpha(.15)
		shadow3:
			blur: 18
			color: Design.colour.black.alpha(.1)
	photo.defaultPosition = {
		x: photo.x
		y: photo.y
	}
	# ------------------------------------------------------------------------------
	# Make photo pinchable
	
	photo.pinchable.enabled = true
	photo.pinchable.rotate = false
	photo.pinchable.minScale = .5
	photo.draggable.propagateEvents = false
	photo.draggable.enabled = false
	
	photo.onTap ->
		if this.draggable.enabled
			if bars.opacity > 0
				opacity = 0
			else
				opacity = 1
			bars.animate
				opacity: opacity
				options:
					curve: Bezier.ease
					time: .4
		else
			if IN_VIEW_MODE
				exitViewMode()
			else
				enterViewMode()
	
	photo.onDragStart ->
		bars.animate
			opacity: 0
			options:
				curve: Bezier.ease
				time: .4
				
	photo.onDrag ->
		this.draggable.propagateEvents = this.draggable.isBeyondConstraints
	

	photo.onPinchStart ->
		if not IN_VIEW_MODE then enterViewMode()
	
	photo.onPinchEnd ->
		
		# Calculate max scale
		if this.width is Screen.width
			maxScale = 2 * Screen.height / this.height
		else
			maxScale = 2 * Screen.width / this.width
				
		# ------------------------------------------------------------------------------
		
		# Scale < 1: Scale up to 1 and centre
		if this.scale <= 1
			this.draggable.enabled = false
			
			this.animate
				x: this.defaultPosition.x
				y: this.defaultPosition.y - this.parent.y
				scale: 1
				options:
					curve: Bezier.ease
					time: .2
		else
			this.draggable.enabled = true
			
			viewingWindow = {
				x: 0
				y: - this.parent.y
				width: Screen.width
				height: Screen.height
			}
		
			# Scale > maxScale: Scale down to maxScale
			if this.scale > maxScale
				setScaleAdjustedConstraints(this, viewingWindow, maxScale)
				this.animate
					scale: maxScale
					options:
						curve: Bezier.ease
						time: .2
			else
				setScaleAdjustedConstraints(this, viewingWindow)
			
	scroll.photo = photo
	
	scroll.info.states =
		onScreen:
			y: photo.maxY + 24
		offScreen:
			y: Screen.height
			
	# ------------------------------------------------------------------------------
	# Handle scrolling
	
	scroll.on Events.ScrollEnd, (event) ->
		scrolled = this.parent
		y = scrolled.content.y
	
		if not scrolled.infoIsVisible and (y <= 0)
			showInfo(scrolled)
		else if y >= -scrolled.initialScrollUp
			hideInfo(scrolled, y)
	
	scroll.onMove ->
		if -this.y > this.parent.photo.maxY - 88
			if not IMAGE_IS_OFF_SCREEN
				IMAGE_IS_OFF_SCREEN = true
				thumbnail.emit "imageOffScreen"
		else
			if IMAGE_IS_OFF_SCREEN
				IMAGE_IS_OFF_SCREEN = false
				thumbnail.emit "imageOnScreen"

# ------------------------------------------------------------------------------
# Blurred Background

pageBackground = new Layer
	parent: page
	backgroundColor: Design.colour.grey90
	width: Screen.width
	height: Screen.height
pageBackground.sendToBack()

blur = new Layer
	parent: pageBackground
	backgroundColor: "transparent"
	width: Screen.width
	height: Screen.height
	blur: 50
	opacity: .3

currentBackground = new Layer
	backgroundColor: "transparent"
	parent: blur
	width: Screen.width
	height: Screen.height
	image: page.currentPage.photo.image

nextBackground = new Layer
	backgroundColor: "transparent"
	parent: blur
	width: Screen.width
	height: Screen.height
	opacity: 0

thumbnail.image = page.currentPage.photo.image

################################################################################
# INTERACTION

navButton.onTap ->
	scroll = page.currentPage

	if not scroll.infoIsVisible
		showInfo(scroll)
	else
		hideInfo(scroll, scroll.content.y)

# ------------------------------------------------------------------------------

page.on "change:currentPage", ->
	scroll = page.currentPage
	
	# Reset button text
	navButton.text = "Info"
	
	# Transition thumbnail
	thumbnail.ignoreEvents = true
	thumbnail.animate "hide",
		curve: Bezier.ease
		time: .2
	Utils.delay 0.2, ->
		thumbnail.image = page.currentPage.photo.image
		
	# Transition background image
	nextBackground.image = scroll.photo.image
	nextBackground.animate
		opacity: 1
		options:
			curve: Bezier.ease
			time: 1
	
	# Reset scroll position of previous page at end of page change animation
	pageChangeAnimation = page.content.animations()[0]
	pageChangeAnimation.on Events.AnimationEnd, (event, layer) ->
		scroll = page.previousPage
		scroll.contentInset = 
			top: 0
			bottom: 83
		
		scroll.info.stateSwitch("offScreen")
		scroll.infoIsVisible = false
		
		# Weirdly, position only updates if animating to new values
		scroll.photo.animate
			x: scroll.photo.defaultPosition.x
			y: scroll.photo.defaultPosition.y
			options:
				time: 0
			
# 		scroll.photo.x = scroll.photo.defaultPosition.x
# 		scroll.photo.y = scroll.photo.defaultPosition.y
		scroll.photo.originX = scroll.photo.originY = .5
		scroll.photo.scale = 1
		
		scroll.photo.draggable.propagateEvents = false
		scroll.photo.draggable.enabled = false
		
		if IN_VIEW_MODE then scroll.info.opacity = 1

nextBackground.onAnimationEnd ->
	currentBackground.image = nextBackground.image
	nextBackground.opacity = 0

# ------------------------------------------------------------------------------

thumbnail.onTap ->
	scroll = page.currentPage
	scroll.scrollToPoint(
		x: 0, y: 0
		true
		curve: Bezier.ease, time: .4
	)

thumbnail.on "imageOffScreen", ->
	# Show thumbnail
	thumbnail.ignoreEvents = false
	thumbnail.animate "show",
# 		curve: Spring(damping: 0.55)
		curve: Bezier.easeInOut
		time: 0.15

thumbnail.on "imageOnScreen", ->
	# Hide thumbnail
	thumbnail.ignoreEvents = true
	thumbnail.animate "hide",
		curve: Bezier.ease
		time: .2

################################################################################
# LOGIC

showInfo = (scroll) ->
	scroll.infoIsVisible = true
	navButton.text = "Hide"
	
	# Scroll up initial amount
	scroll.scrollToPoint(
		x: 0, y: scroll.initialScrollUp
		true
		curve: Bezier.ease, time: .4
	)
	
	# Animate info panel into view
	scroll.info.animate "onScreen",
		curve: Bezier.ease
		time: .4
		
	# When animation ends, offset scroll top to initial scrolled up position 
	Utils.delay .4, ->
		scroll.contentInset = 
			top: -scroll.initialScrollUp
			bottom: 83


hideInfo = (scroll, y) ->
	scroll.infoIsVisible = false
	navButton.text = "Info"
		
	# Reset scroll top to starting position
	scroll.contentInset = 
		top: 0
		bottom: 83
	
	# ...this makes the scroll content jump down so move the layers back up taking to account distance during scroll event
	scroll.info.y = scroll.info.y + y
	scroll.photo.y = scroll.photo.y + y

	# ...and animate them into their default positions with the info panel offscreen 
	scroll.info.animate "offScreen",
		curve: Bezier.ease
		time: .4
	
	scroll.photo.animate
		y: scroll.photo.defaultPosition.y
		options:
			curve: Bezier.ease
			time: .4

enterViewMode = () ->
	IN_VIEW_MODE = true
	
	# Disable scrolling
	for scroller in SCROLLERS
		scroller.scrollVertical = false
	
	scroll = page.currentPage
	
	scroll.photo.animate
		y: scroll.photo.y - scroll.content.y
		options:
			curve: Bezier.ease
			time: .4
	
	scroll.info.animate
		opacity: 0
		options:
			curve: Bezier.ease
			time: .4
	
	pageBackground.animate
		opacity: 0
		options:
			curve: Bezier.ease
			time: .4
	bars.animate
		opacity: 0
		options:
			curve: Bezier.ease
			time: .4

exitViewMode = () ->
	IN_VIEW_MODE = false
	
	# Enable scrolling
	for scroller in SCROLLERS
		scroller.scrollVertical = true
	
	scroll = page.currentPage
	
	scroll.photo.animate
		y: scroll.photo.defaultPosition.y
		options:
			curve: Bezier.ease
			time: .4
	
	scroll.info.animate
		opacity: 1
		options:
			curve: Bezier.ease
			time: .4
	
	pageBackground.animate
		opacity: 1
		options:
			curve: Bezier.ease
			time: .4
			
	bars.animate
		opacity: 1
		options:
			curve: Bezier.ease
			time: .4