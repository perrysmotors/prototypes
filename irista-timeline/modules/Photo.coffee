require "myUtils"
{Design} = require "Design"

class exports.Photo extends Layer
#	Settings
	@_ZOOM_SCALE = 1.03
	@_SELECTED_OPACITY = 0.25

#	Class variables
	@selectionChangedEvent = new CustomEvent("change:selection")
	@modeChangedEvent = new CustomEvent("change:mode")
	@set = []
	@selection = []
	@currentMode = "view"

	constructor: (options = {}) ->

		# Set default properties
		_.defaults options,
			backgroundColor: "transparent"
			shadowColor: Design.colour.black.alpha(0)
			shadowX: 0
			shadowY: 0
			shadowBlur: 24
			shadowSpread: 0
			clip: true

		# Get default layer functionality
		super(options)

		# Set custom properties
		@imageURL = options.photo
		@isSelected = false

		# Add new photo to set
		Photo.set.push this

# ------------------------------------------------------------------------------
# Create child layers
		@layers = {}

		@layers.image = new Layer
			name: "image"
			parent: this
			size: this.size
			backgroundColor: "transparent"
			image: options.photo

		@layers.zoom = new Layer
			name: "zoom"
			parent: this
			size: 40
			x: 0
			y: Align.bottom
			backgroundColor: "transparent"
			image: "images/zoom_blur.svg"
			opacity: 0

		@layers.zoomIcon = new Layer
			name: "zoomIcon"
			parent: @layers.zoom
			x: 8
			y: 8
			size: 24
			backgroundColor: "transparent"
			image: "images/iconZoom.svg"

		@layers.checkMark = new Layer
			name: "checkMark"
			parent: this
			size: 24
			x: Align.right(-8)
			y: 8
			backgroundColor: "transparent"
			opacity: 0

		@layers.checkMarkBlur = new Layer
			name: "checkMarkBlur"
			parent: @layers.checkMark
			size: 54
			x: -11
			y: -11
			backgroundColor: "transparent"
			# image: "images/checkMark_blur.svg"

		@layers.checkMarkBG = new Layer
			name: "checkMarkBG"
			parent: @layers.checkMark
			size: 24
			borderRadius: 12
			backgroundColor: Design.colour.dimming
			# backgroundColor: Design.colour.difference
			# blending: "difference"

		@layers.checkMarkIcon = new Layer
			name: "checkMarkIcon"
			parent: @layers.checkMark
			size: 24
			borderRadius: 12
			borderWidth: 2
			borderColor: "transparent"
			color: "white"
			backgroundColor: "transparent"
			html: Design.icon.tick

# ------------------------------------------------------------------------------
# States

		this.states =
			highlighted:
				shadowColor: Design.colour.black.alpha(.5)
				shadowY: 18
				shadowSpread: -12
			notHighlighted:
				shadowColor: Design.colour.black.alpha(0)
				shadowY: 0
				shadowSpread: 0

		@layers.image.states =
			zoomed:
				scale: Photo._ZOOM_SCALE
			selected:
				opacity: Photo._SELECTED_OPACITY

		@layers.checkMark.states =
			show:
				opacity: 1

		@layers.checkMarkBG.states =
			hide:
				opacity: 0

		@layers.checkMarkIcon.states =
			mouseOut:
				color: "white"
				borderColor: "transparent"
				backgroundColor: "transparent"
			mouseOver:
				color: Design.colour.black
				borderColor: "transparent"
				backgroundColor: "white"
			selected:
				color: "white"
				borderColor: "transparent"
				backgroundColor: Design.colour.red
			notSelected:
				color: "transparent"
				# borderColor: "white"
				backgroundColor: "transparent"

################################################################################
# Interaction

		this.onMouseEnter @_doMouseOver

		this.onMouseLeave @_doMouseOut

		this.onClick @_doClick

		@layers.checkMark.onMouseEnter @_doCheckMarkMouseOver

		@layers.checkMark.onMouseLeave @_doCheckMarkMouseOut

		@layers.checkMark.onClick (event, layer) =>
			event.stopPropagation()
			@_doCheckMarkClick()

		@layers.zoom.onMouseEnter @_doZoomMouseOver

		@layers.zoom.onMouseLeave @_doZoomMouseOut

		@layers.zoom.onClick (event, layer) =>
			event.stopPropagation()
			@_doZoomClick()

################################################################################

	_doMouseOver: =>
		switch
			when Photo.currentMode is "view"
				document.body.style.cursor = "pointer"
				@_displayAsHighlighted()
				@_showCheckMark()
				@_displayImageZoomed()
			when Photo.currentMode is "select"
				document.body.style.cursor = "pointer"
				@_displayAsHighlighted()
				@_showZoom()
				unless @isSelected
					@_displayCheckMarkAsMouseOver()
			when Photo.currentMode is "edit"
				document.body.style.cursor = "grab"
				@_displayAsHighlighted()
				@_showCheckMark()

	_doMouseOut: =>
		document.body.style.cursor = "auto"
		switch
			when Photo.currentMode is "view"
				@_displayAsNotHighlighted()
				@_hideCheckMark()
				@_displayImageNotZoomed()
			when Photo.currentMode is "select"
				@_displayAsNotHighlighted()
				@_hideZoom()
				unless @isSelected
					@_displayCheckMarkAsNotSelected()
			when Photo.currentMode is "edit"
				@_displayAsNotHighlighted()
				@_hideCheckMark()

	_doClick: =>
		switch
			when Photo.currentMode is "view"
				Photo.viewPhoto(this)
			else
				@_toggle()

# ------------------------------------------------------------------------------

	_doCheckMarkMouseOver: =>
		document.body.style.cursor = "pointer"
		switch
			when Photo.currentMode is "view"
				@_displayCheckMarkAsMouseOver()
			when Photo.currentMode is "edit"
				@_displayCheckMarkAsSelected()

	_doCheckMarkMouseOut: =>
		switch
			when Photo.currentMode is "view"
				@_displayCheckMarkAsMouseOut()
			when Photo.currentMode is "edit"
				document.body.style.cursor = "grab"
				@_displayCheckMarkAsMouseOut()

	_doCheckMarkClick: =>
		switch
			when Photo.currentMode is "view"
				@_toggle(true)
			when Photo.currentMode is "select"
				@_toggle(true)
			when Photo.currentMode is "edit"
				Photo.deletePhoto(this)

# ------------------------------------------------------------------------------

	_doZoomMouseOver: =>
		if Photo.currentMode is "select"
			@_displayImageZoomed()

	_doZoomMouseOut: =>
		if Photo.currentMode is "select"
			@_displayImageNotZoomed()

	_doZoomClick: =>
		if Photo.currentMode is "select"
			Photo.viewPhoto(this)

# ------------------------------------------------------------------------------

	_toggle: (checkMarkWasClicked = false) =>
		if @isSelected
			@removeFromSelection(checkMarkWasClicked)
		else
			@addToSelection()

################################################################################
# Class methoDesign

	@switchMode: (mode = "view", skip = null) =>
		@currentMode = mode
		for photo in @set
			if photo isnt skip
				switch
					when mode is "view"
						photo._hideCheckMark()
						do (photo) ->
							Utils.delay 0.5, ->
								photo.layers.checkMarkIcon.html = Design.icon.tick
								photo.layers.checkMarkBG.stateSwitch("default")
								photo.layers.checkMarkIcon.stateSwitch("default")
					when mode is "select"
						photo.layers.checkMarkIcon.html = Design.icon.tick
						photo.layers.checkMarkBG.stateSwitch("hide")
						photo.layers.checkMarkIcon.stateSwitch("notSelected")
						photo._showCheckMark()
					when mode is "edit"
						photo.layers.checkMarkIcon.html = Design.icon.cross
						photo.layers.checkMarkBG.stateSwitch("default")
						photo.layers.checkMarkIcon.stateSwitch("mouseOut")
						photo._hideCheckMark()
		window.dispatchEvent(Photo.modeChangedEvent)

	@clearSelection: =>
		for photo in @selection
			photo.isSelected = false
			if @currentMode is "select"
				photo._displayAsRegularNotSelected()
			else
				photo._displayAsEditNotSelected()
		@selection.splice(0, @selection.length)

	@viewPhoto: -> null
	@deletePhoto: -> null

################################################################################
# Manipulation

	_hideCheckMark: =>
		@layers.checkMark.animate "default", time: 0.5

	_showCheckMark: =>
		@layers.checkMark.animate "show", time: 0.2

	_hideZoom: =>
		@layers.zoom.animate
			opacity: 0
			options:
				time: 0.1

	_showZoom: =>
		@layers.zoom.animate
			opacity: 1
			options:
				time: 0.1

# ------------------------------------------------------------------------------

	_displayAsHighlighted: => return
		# if Photo.currentMode is "edit" or not this.isSelected
			# this.animate "highlighted", time: 0.25
			# this.animate
			# 	y: this.states.default.y - 1
			# 	options:
			# 		time: 0.25

	_displayAsNotHighlighted: => return
		# this.animate "notHighlighted", time: 0.5
		# this.animate
		# 	y: this.states.default.y
		# 	options:
		# 		time: 0.5

# ------------------------------------------------------------------------------

	_displayImageZoomed: =>
		@layers.image.animate
			scale: Photo._ZOOM_SCALE
			options:
				time: 0.25

	_displayImageNotZoomed: =>
		@layers.image.animate
			scale: 1
			options:
				time: 0.5

# ------------------------------------------------------------------------------

	_displayAsRegularSelected: =>
		@_displayAsNotHighlighted()
		@layers.image.animate
			opacity: Photo._SELECTED_OPACITY
			scale: 1
			options:
				time: 0.5

	_displayAsRegularNotSelected: =>
		@_displayAsHighlighted()
		if Photo.currentMode is "select"
			@layers.image.animate
				opacity: 1
				scale: 1
				options:
					time: 0.1
		else
			@layers.image.animate
				opacity: 1
				scale: Photo._ZOOM_SCALE
				options:
					time: 0.1

	_displayAsEditSelected: =>
		this.style = Design.style.outline

	_displayAsEditNotSelected: =>
		this.style = Design.style.noOutline

# ------------------------------------------------------------------------------

	_displayCheckMarkAsMouseOver: =>
		@layers.checkMarkBG.animate "hide", time: 0.2
		@layers.checkMarkIcon.animate "mouseOver", time: 0.2

	_displayCheckMarkAsMouseOut: =>
		@layers.checkMarkBG.animate "default", time: 0.2
		@layers.checkMarkIcon.animate "mouseOut", time: 0.2

	_displayCheckMarkAsSelected: =>
		@layers.checkMarkBG.animate "hide", time: 0.2
		@layers.checkMarkIcon.animate "selected", time: 0.2

	_displayCheckMarkAsNotSelected: =>
		@layers.checkMarkBG.animate "hide", time: 0.2
		@layers.checkMarkIcon.animate "notSelected", time: 0.2

################################################################################
# Logic

	_doDisplayAsSelected: =>
		if Photo.currentMode is "edit"
			@_displayAsEditSelected()
		else
			@_displayAsRegularSelected()
			@_displayCheckMarkAsSelected()
			@_showZoom()

	_doDisplayAsNotSelected: (checkMarkWasClicked = false) =>
		if Photo.currentMode is "edit"
			@_displayAsEditNotSelected()
		else
			@_displayAsRegularNotSelected()
			if checkMarkWasClicked or Photo.currentMode is "select"
				@_displayCheckMarkAsMouseOver()
			else
				@_displayCheckMarkAsMouseOut()

# ------------------------------------------------------------------------------
# Public instance methoDesign

	hideControls: =>
		@_hideCheckMark()
		@_hideZoom()

	removeFromSelection: (checkMarkWasClicked = false) =>
		@isSelected = false

		index = Photo.selection.indexOf(this)
		Photo.selection.splice(index, 1)

		if Photo.selection.length is 0 and Photo.currentMode is "select"
			Photo.switchMode("view", this)
			@_hideZoom()

		@_doDisplayAsNotSelected(checkMarkWasClicked)

		window.dispatchEvent(Photo.selectionChangedEvent)

	addToSelection: =>
		@isSelected = true

		Photo.selection.push this

		if Photo.currentMode is "view"
			Photo.switchMode("select", this)

		@_doDisplayAsSelected()

		window.dispatchEvent(Photo.selectionChangedEvent)

	animateDefault: (options) =>
		Utils.animateDefaultFrame(this, options)
		Utils.animateDefaultSize(@layers.image, options)
		@layers.zoom.stateSwitch("default")
		@layers.checkMark.stateSwitch("default")

	switchDefault: =>
		this.stateSwitch("default")
		@layers.image.stateSwitch("default")
		@layers.zoom.stateSwitch("default")
		@layers.checkMark.stateSwitch("default")

	resetDefaultFrame: (frame) =>
		_.merge this.states.default, frame

		width = @states.default.width
		height = @states.default.height

		@layers.image.states.default.width = width
		@layers.image.states.default.height = height
		Utils.alignDefault.bottom(@layers.zoom)
		Utils.alignDefault.right(@layers.checkMark, -8)
