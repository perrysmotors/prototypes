# doWhile will recursively call itself until the condition is false
Utils.doWhile = (condition, doFunction) ->
	if condition() is true
		doFunction()
		Utils.doWhile(condition, doFunction)

# Sort array by lowest-index-first with array.sort(compareIndexAscending)
Utils.compareIndexAscending = (a,b) ->
	return a.index - b.index

# Convert event x and y to point in screen
Utils.eventPointInScreen = (event) ->
	point =
		x: event.x
		y: event.y
	return Canvas.convertPointToScreen(point)

# Calculate column values
Utils.column =
	numberOfColumns: 12
	totalWidth: 1440
	gutterWidth: 32
	gutterOnOutside: true

	setParameters: (options) ->
		_.merge this, options

	margin: ->
		if @gutterOnOutside
			return @gutterWidth / 2
		else
			return 0

	widthPlusGutter: ->
		if @gutterOnOutside
			return @totalWidth / @numberOfColumns
		else
			return (@totalWidth + @gutterWidth) / @numberOfColumns

	x: (columnPosition = 1) ->
		margin = @margin()

		if @totalWidth < Screen.width
			offset = (Screen.width - @totalWidth) / 2 + margin
		else
			offset = margin

		return (columnPosition - 1) * @widthPlusGutter() + offset

	maxX: (columnPosition = 1) ->
		return @x(columnPosition) + @widthPlusGutter() - @gutterWidth

	span: (numberOfColumns) ->
		return @widthPlusGutter() * numberOfColumns - @gutterWidth

# Set default state of layer to align with defalt state of parent
Utils.alignDefault =
	right: (layer, offset = 0) ->
		layer.states.default.x = layer.parent.states.default.width - layer.states.default.width + offset
	bottom: (layer, offset = 0) ->
		layer.states.default.y = layer.parent.states.default.height - layer.states.default.height + offset

Utils.animateDefaultFrame = (layer, options) ->
	layer.animate
		x: layer.states.default.x
		options: options
	layer.animate
		y: layer.states.default.y
		options: options
	layer.animate
		width: layer.states.default.width
		height: layer.states.default.height
		options: options

Utils.animateDefaultSize = (layer, options) ->
	layer.animate
		width: layer.states.default.width
		height: layer.states.default.height
		options: options

Utils.animateDefaultPoint = (layer, options) ->
	layer.animate
		x: layer.states.default.x
		y: layer.states.default.y
		options: options
