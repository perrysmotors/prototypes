// Compiled from app.coffee (CoffeeScript 1.10.0)
(function() {
  var COLUMNS, Design, GRID, GRID_WIDTH, InputLayer, MARGIN, MAX_ASPECT_RATIO, MAX_ROW_HEIGHT, MIN_ROW_HEIGHT, PADDING, PAGE_WIDTH, Photo, SPREAD, TEXT_COLUMN, TOTAL_PHOTOS, buildSlides, changeMode, closeDetailView, detailImage, disablePageControl, displayDetailSelectMarkAsMouseOut, displayDetailSelectMarkAsMouseOver, displayDetailViewAsNotSelected, displayDetailViewAsSelected, doShowNextPage, enablePageControl, frame, grid, height, hideAll, hideDetailBar, hideEditBar, hideSelectBar, highlightNext, highlightPrevious, i, inLine, initialiseDetailView, intersect, k, l, layoutGrid, len, mouseMoved, nextHitArea, nextIcon, overLeftSide, overRightSide, page, photo, photoAspectRatio, previousHitArea, previousIcon, randomSize, ref, ref1, returnToViewMode, screenAspectRatio, scroll, showAll, showDetailBar, showEditBar, showSelectBar, slides, toggleSelectionDetailView, unHighlightNext, unHighlightPrevious, unbuildSlides, updateSelectionCount, width;

  require("myUtils");

  Design = require("Design").Design;

  InputLayer = require("input").InputLayer;

  document.body.style.cursor = "auto";

  Framer.Extras.Hints.disable();

  Utils.insertCSS('@import url(css/project.css)');

  GRID = [];

  TOTAL_PHOTOS = 20;

  PADDING = 1;

  MARGIN = 24;

  GRID_WIDTH = Screen.width - MARGIN * 2;

  SPREAD = 64;

  COLUMNS = 12;

  TEXT_COLUMN = 3;

  PAGE_WIDTH = Screen.width - 48 + PADDING * 2;

  switch (false) {
    case !(PAGE_WIDTH <= 414):
      COLUMNS = 10;
      TEXT_COLUMN = 2;
      PADDING = 1;
      SPREAD = 48;
      MAX_ASPECT_RATIO = 3.5;
      break;
    case !(PAGE_WIDTH <= 768):
      COLUMNS = 10;
      TEXT_COLUMN = 2;
      MAX_ASPECT_RATIO = 4;
      break;
    case !(PAGE_WIDTH <= 1024):
      COLUMNS = 10;
      TEXT_COLUMN = 2;
      MAX_ASPECT_RATIO = 5;
      break;
    case !(PAGE_WIDTH <= 1280):
      MAX_ASPECT_RATIO = 10;
      break;
    case !(PAGE_WIDTH <= 1440):
      MAX_ASPECT_RATIO = 10;
      break;
    case !(PAGE_WIDTH <= 1680):
      MAX_ASPECT_RATIO = 10;
      break;
    default:
      MAX_ASPECT_RATIO = 10;
  }

  MIN_ROW_HEIGHT = 128;

  MAX_ROW_HEIGHT = MIN_ROW_HEIGHT;

  Utils.column.setParameters({
    numberOfColumns: COLUMNS,
    totalWidth: PAGE_WIDTH,
    gutterWidth: PADDING * 2,
    gutterOnOutside: true
  });

  Photo = require("Photo").Photo;

  intersect = function(layerA, layerB) {
    var outOfBounds;
    outOfBounds = layerB.x >= layerA.maxX || layerB.maxX <= layerA.x || layerB.y >= layerA.maxY || layerB.maxY <= layerA.y;
    return !outOfBounds;
  };

  overLeftSide = function(under, over) {
    var inBounds;
    inBounds = over.midY >= under.y - PADDING / 2 && over.midY <= under.maxY + PADDING / 2 && over.midX >= under.x - PADDING / 2 && over.midX <= under.midX;
    return inBounds;
  };

  overRightSide = function(under, over) {
    var inBounds;
    inBounds = over.midY >= under.y - PADDING / 2 && over.midY <= under.maxY + PADDING / 2 && over.midX >= under.midX && over.midX <= under.maxX + PADDING / 2;
    return inBounds;
  };

  inLine = function(under, over) {
    var isInline;
    isInline = over.midY >= under.y - PADDING / 2 && over.midY <= under.maxY + PADDING / 2;
    return isInline;
  };

  randomSize = function(height, limit) {
    var aspectRatio, randomValue, width;
    if (height == null) {
      height = 1080;
    }
    if (limit == null) {
      limit = GRID_WIDTH;
    }
    randomValue = Math.random();
    aspectRatio = (function() {
      switch (false) {
        case !(randomValue < .17):
          return 1;
        case !(randomValue < .26):
          return 10 / 8;
        case !(randomValue < .70):
          return 4 / 3;
        case !(randomValue < .78):
          return 7 / 5;
        case !(randomValue < .87):
          return 3 / 2;
        case !(randomValue < .96):
          return 16 / 9;
        default:
          return 8 / 3;
      }
    })();
    if (Math.random() > .7) {
      aspectRatio = 1 / aspectRatio;
    }
    width = Math.round(height * aspectRatio);
    if (width > limit) {
      width = limit;
      height = Math.round(width / aspectRatio);
    }
    return {
      width: width,
      height: height
    };
  };

  layoutGrid = function(animateGrid) {
    var calculateScaleFactor, doAddImageToRow, doCreateRow, frame, gridChildrenOrderedByIndex, height, i, index, j, k, l, layer, len, len1, maxX, offset, row, scaleFactor, whileIndexInRange, whileRowFitsScreen, width, x, y;
    if (animateGrid == null) {
      animateGrid = true;
    }
    gridChildrenOrderedByIndex = Photo.set.sort(Utils.compareIndexAscending);
    GRID = [];
    row = [];
    maxX = 0;
    index = 0;
    whileRowFitsScreen = function() {
      var image;
      image = gridChildrenOrderedByIndex[index];
      if (index === gridChildrenOrderedByIndex.length) {
        return false;
      } else {
        return maxX + PADDING + image.unscaledSize.width <= GRID_WIDTH;
      }
    };
    doAddImageToRow = function() {
      var image;
      image = gridChildrenOrderedByIndex[index];
      row.push(image);
      maxX = maxX + PADDING + image.unscaledSize.width;
      return index++;
    };
    whileIndexInRange = function() {
      return index < gridChildrenOrderedByIndex.length;
    };
    doCreateRow = function() {
      maxX = 0;
      row = [];
      Utils.doWhile(whileRowFitsScreen, doAddImageToRow);
      return GRID.push(row);
    };
    Utils.doWhile(whileIndexInRange, doCreateRow);
    calculateScaleFactor = function(layers) {
      var k, layer, len, maxTotalWidth, totalOfWidths;
      maxTotalWidth = GRID_WIDTH - PADDING * (layers.length - 1);
      totalOfWidths = 0;
      for (k = 0, len = layers.length; k < len; k++) {
        layer = layers[k];
        totalOfWidths = totalOfWidths + layer.unscaledSize.width;
      }
      return maxTotalWidth / totalOfWidths;
    };
    y = PADDING;
    offset = (SPREAD - PADDING) / 2;
    for (i = k = 0, len = GRID.length; k < len; i = ++k) {
      row = GRID[i];
      x = 0;
      scaleFactor = calculateScaleFactor(row);
      if (i === GRID.length - 1 && scaleFactor > MAX_ROW_HEIGHT / MIN_ROW_HEIGHT) {
        scaleFactor = 1;
      }
      for (j = l = 0, len1 = row.length; l < len1; j = ++l) {
        layer = row[j];
        width = Math.round(layer.unscaledSize.width * scaleFactor);
        height = Math.round(layer.unscaledSize.height * scaleFactor);
        frame = {
          x: x,
          y: y,
          width: width,
          height: height
        };
        layer.resetDefaultFrame(frame);
        layer.states.up = {
          y: y - offset
        };
        layer.states.down = {
          y: y + offset
        };
        layer.states.left = {
          x: x - offset
        };
        layer.states.right = {
          x: x + offset
        };
        if (animateGrid) {
          layer.animateDefault({
            time: .25
          });
        } else {
          layer.switchDefault();
        }
        layer.rowIndex = i;
        layer.columnIndex = j;
        x = x + width + PADDING;
      }
      y = y + height + PADDING;
    }
    grid.height = y;
    return scroll.updateContent();
  };

  Screen.backgroundColor = "white";

  scroll = new ScrollComponent({
    parent: view,
    width: Screen.width,
    height: Screen.height,
    x: Align.center,
    scrollHorizontal: false,
    mouseWheelEnabled: true,
    clip: false
  });

  scroll.sendToBack();

  scroll.content.clip = false;

  title.parent = scroll.content;

  grid = new Layer({
    parent: scroll.content,
    x: Align.center,
    y: 176,
    width: GRID_WIDTH,
    height: scroll.height,
    backgroundColor: "transparent",
    clip: false
  });

  editBar.parent = view;

  editBar.width = view.width;

  editBar.states["default"].y = editBar.y = -57;

  selectBar.parent = view;

  selectBar.width = view.width;

  selectBar.states["default"].y = selectBar.y = -57;

  detailView.visible = false;

  detailView.x = 0;

  detailView.y = 0;

  detailView.onTap(function() {
    return null;
  });

  detailBar.states["default"].y = detailBar.y = -57;

  detailBarSelectMode.parent = detailView;

  detailBarSelectMode.width = detailView.width;

  detailBarSelectMode.states["default"].x = detailBarSelectMode.x = 0;

  detailBarSelectMode.states["default"].y = detailBarSelectMode.y = -57;

  photoCount.template = TOTAL_PHOTOS;

  for (i = k = 0, ref = TOTAL_PHOTOS; 0 <= ref ? k < ref : k > ref; i = 0 <= ref ? ++k : --k) {
    photo = new Photo({
      parent: grid,
      name: "photo",
      size: randomSize(MIN_ROW_HEIGHT),
      photo: Utils.randomImage()
    });
    photo.unscaledSize = photo.size;
  }

  layoutGrid(false);

  unbuildSlides = function() {
    var l, len, page, ref1, results;
    ref1 = slides.content.children;
    results = [];
    for (l = 0, len = ref1.length; l < len; l++) {
      page = ref1[l];
      page.parent = slides;
      results.push(page.visible = false);
    }
    return results;
  };

  buildSlides = function(photos) {
    var image, l, len, page, ref1, results;
    ref1 = photos.sort(Utils.compareIndexAscending);
    results = [];
    for (l = 0, len = ref1.length; l < len; l++) {
      photo = ref1[l];
      page = photo.detailViewPage;
      image = page.children[0];
      image.states.start = {
        point: photo.convertPointToScreen(),
        size: photo
      };
      image.stateSwitch("default");
      page.visible = true;
      results.push(slides.addPage(page, "right"));
    }
    return results;
  };

  initialiseDetailView = function(currentPhoto) {
    var image, page;
    page = currentPhoto.detailViewPage;
    image = page.children[0];
    image.stateSwitch("start");
    return slides.snapToPage(page, false);
  };

  slides = new PageComponent({
    parent: detailView,
    width: Screen.width,
    height: Screen.height,
    backgroundColor: "transparent",
    scrollVertical: false
  });

  slides.sendToBack();

  screenAspectRatio = Screen.width / Screen.height;

  ref1 = Photo.set;
  for (l = 0, len = ref1.length; l < len; l++) {
    photo = ref1[l];
    page = new Layer({
      width: Screen.width,
      height: Screen.height,
      backgroundColor: "transparent",
      visible: false
    });
    page.photo = photo;
    photo.detailViewPage = page;
    photoAspectRatio = photo.width / photo.height;
    if (photoAspectRatio < screenAspectRatio) {
      width = Screen.height * photoAspectRatio;
      frame = {
        x: (Screen.width - width) / 2,
        y: 0,
        width: width,
        height: Screen.height
      };
    } else {
      height = Screen.width / photoAspectRatio;
      frame = {
        x: 0,
        y: (Screen.height - height) / 2,
        width: Screen.width,
        height: height
      };
    }
    detailImage = new Layer({
      parent: page,
      frame: frame,
      image: photo.imageURL
    });
    detailImage.states.start = {
      frame: detailImage.frame
    };
  }

  previousHitArea = new Layer({
    parent: detailView,
    height: Screen.height - 56,
    width: 240,
    x: 0,
    y: Align.bottom,
    backgroundColor: "transparent"
  });

  nextHitArea = new Layer({
    parent: detailView,
    height: Screen.height - 56,
    width: 240,
    x: Align.right,
    y: Align.bottom,
    backgroundColor: "transparent"
  });

  previousIcon = new Layer({
    parent: previousHitArea,
    size: 48,
    x: 24,
    y: Align.center(-28),
    borderRadius: 24,
    html: Design.icon.previous,
    backgroundColor: Design.colour.difference
  });

  nextIcon = new Layer({
    parent: nextHitArea,
    size: 48,
    x: Align.right(-24),
    y: Align.center(-28),
    borderRadius: 24,
    html: Design.icon.next,
    backgroundColor: Design.colour.difference
  });

  previousIcon.states.highlighted = {
    backgroundColor: "white",
    color: Design.colour.black
  };

  nextIcon.states.highlighted = {
    backgroundColor: "white",
    color: Design.colour.black
  };

  slides.on("change:currentPage", function() {
    if (slides.horizontalPageIndex(slides.currentPage) === 0) {
      disablePageControl(previousHitArea);
    } else {
      enablePageControl(previousHitArea);
    }
    if (slides.horizontalPageIndex(slides.currentPage) === slides.content.children.length - 1) {
      disablePageControl(nextHitArea);
    } else {
      enablePageControl(nextHitArea);
    }
    if (slides.currentPage.photo.isSelected) {
      return displayDetailViewAsSelected();
    } else {
      return displayDetailViewAsNotSelected();
    }
  });

  previousHitArea.onMouseOver(function(event, layer) {
    return highlightPrevious();
  });

  previousHitArea.onMouseOut(function(event, layer) {
    return unHighlightPrevious();
  });

  previousHitArea.onClick(function(event, layer) {
    return doShowNextPage("left");
  });

  nextHitArea.onMouseOver(function(event, layer) {
    return highlightNext();
  });

  nextHitArea.onMouseOut(function(event, layer) {
    return unHighlightNext();
  });

  nextHitArea.onClick(function(event, layer) {
    return doShowNextPage();
  });

  detailView.onMouseMove(function(event, layer) {
    var mouseMoved;
    mouseMoved = true;
    return showAll();
  });

  mouseMoved = true;

  Utils.interval(2, function() {
    return mouseMoved = false;
  });

  Utils.interval(4, function() {
    if (!mouseMoved) {
      return hideAll();
    }
  });

  hideAll = function() {
    var controls, layer, len1, m, results;
    controls = [previousHitArea, nextHitArea];
    results = [];
    for (m = 0, len1 = controls.length; m < len1; m++) {
      layer = controls[m];
      results.push(layer.animate({
        opacity: 0,
        options: {
          time: 0.6,
          curve: Bezier.ease
        }
      }));
    }
    return results;
  };

  showAll = function() {
    var controls, layer, len1, m, results;
    controls = [];
    if (!previousHitArea.ignoreEvents) {
      controls.push(previousHitArea);
    }
    if (!nextHitArea.ignoreEvents) {
      controls.push(nextHitArea);
    }
    results = [];
    for (m = 0, len1 = controls.length; m < len1; m++) {
      layer = controls[m];
      results.push(layer.animate({
        opacity: 1,
        options: {
          time: 0.2,
          curve: Bezier.ease
        }
      }));
    }
    return results;
  };

  highlightPrevious = function() {
    return previousIcon.animate("highlighted", {
      time: 0.2,
      curve: Bezier.ease
    });
  };

  unHighlightPrevious = function() {
    return previousIcon.animate("default", {
      time: 0.4,
      curve: Bezier.ease
    });
  };

  highlightNext = function() {
    return nextIcon.animate("highlighted", {
      time: 0.2,
      curve: Bezier.ease
    });
  };

  unHighlightNext = function() {
    return nextIcon.animate("default", {
      time: 0.4,
      curve: Bezier.ease
    });
  };

  doShowNextPage = function(direction) {
    return slides.snapToNextPage(direction);
  };

  disablePageControl = function(layer) {
    layer.ignoreEvents = true;
    return layer.animate({
      opacity: 0,
      options: {
        time: 0.4,
        curve: Bezier.ease
      }
    });
  };

  enablePageControl = function(layer) {
    layer.ignoreEvents = false;
    return layer.animate({
      opacity: 1,
      options: {
        time: 0.4,
        curve: Bezier.ease
      }
    });
  };

  updateSelectionCount = function() {
    return selectCount.template = detailSelectCount.template = Photo.selection.length;
  };

  changeMode = function() {
    switch (false) {
      case Photo.currentMode !== "view":
        detailSelectCount.opacity = 0;
        hideSelectBar();
        return hideEditBar();
      case Photo.currentMode !== "select":
        detailSelectCount.opacity = 1;
        return showSelectBar();
      case Photo.currentMode !== "edit":
        return showEditBar();
    }
  };

  window.addEventListener("change:selection", updateSelectionCount);

  window.addEventListener("change:mode", changeMode);

  scroll.onMove(function(event, layer) {
    return line.opacity = Utils.modulate(this.y, [0, -56], [0, 1], true);
  });

  btnEditDone.onClick(function() {
    return returnToViewMode();
  });

  btnCloseSelectView.onClick(function(event, layer) {
    return returnToViewMode();
  });

  btnCloseDetailView.onClick(function() {
    return closeDetailView();
  });

  btnCloseDetailViewSelectMode.onClick(function() {
    return closeDetailView();
  });

  detailSelectMark.onMouseEnter(function() {
    if (!detailImage.photo.isSelected) {
      return displayDetailSelectMarkAsMouseOver();
    }
  });

  detailSelectMark.onMouseLeave(function() {
    if (!detailImage.photo.isSelected) {
      return displayDetailSelectMarkAsMouseOut();
    }
  });

  detailSelectMark.onClick(function() {
    return toggleSelectionDetailView();
  });

  displayDetailSelectMarkAsMouseOver = function() {
    detailSelectMark.backgroundColor = "white";
    underlay.visible = false;
    tick.color = Design.colour.black;
    return tick.opacity = 1;
  };

  displayDetailSelectMarkAsMouseOut = function() {
    detailSelectMark.backgroundColor = "transparent";
    underlay.visible = true;
    tick.color = "white";
    return tick.opacity = 0;
  };

  toggleSelectionDetailView = function() {
    var currentPhoto;
    currentPhoto = slides.currentPage.photo;
    if (currentPhoto.isSelected) {
      currentPhoto.removeFromSelection();
      displayDetailViewAsNotSelected();
      return displayDetailSelectMarkAsMouseOver();
    } else {
      currentPhoto.addToSelection();
      return displayDetailViewAsSelected();
    }
  };

  displayDetailViewAsSelected = function() {
    detailSelectState.template = "SELECTED";
    detailSelectMark.backgroundColor = Design.colour.red;
    underlay.visible = false;
    tick.color = "white";
    return tick.opacity = 1;
  };

  displayDetailViewAsNotSelected = function() {
    detailSelectState.template = "SELECT";
    detailSelectMark.backgroundColor = "transparent";
    underlay.visible = true;
    return tick.opacity = 0;
  };

  showEditBar = function() {
    return editBar.animate({
      y: 0,
      options: {
        time: 0.2
      }
    });
  };

  hideEditBar = function() {
    return editBar.animate("default", {
      options: {
        time: 0.2
      }
    });
  };

  showSelectBar = function() {
    return selectBar.animate({
      y: 0,
      options: {
        time: 0.2
      }
    });
  };

  hideSelectBar = function() {
    return selectBar.animate("default", {
      options: {
        time: 0.2
      }
    });
  };

  showDetailBar = function() {
    var bar;
    if (Photo.currentMode === "select") {
      bar = detailBarSelectMode;
    } else {
      bar = detailBar;
    }
    return bar.animate({
      y: 0,
      options: {
        time: 0.2
      }
    });
  };

  hideDetailBar = function() {
    var bar;
    if (Photo.currentMode === "select") {
      bar = detailBarSelectMode;
    } else {
      bar = detailBar;
    }
    return bar.animate("default", {
      options: {
        time: 0.2
      }
    });
  };

  returnToViewMode = function() {
    Photo.clearSelection();
    return Photo.switchMode("view");
  };

  closeDetailView = function() {
    var currentImage;
    hideDetailBar();
    detailView.animate({
      backgroundColor: Design.colour.black.alpha(0),
      options: {
        time: .25
      }
    });
    currentImage = slides.currentPage.children[0];
    currentImage.animate("start", {
      time: 0.25
    });
    return Utils.delay(0.25, function() {
      detailView.visible = false;
      return unbuildSlides();
    });
  };

  Photo.viewPhoto = function(photo) {
    detailView.visible = true;
    detailImage.photo = photo;
    if (photo.isSelected) {
      displayDetailViewAsSelected();
    } else {
      displayDetailViewAsNotSelected();
    }
    detailView.animate({
      backgroundColor: Design.colour.black,
      options: {
        time: .25
      }
    });
    showDetailBar();
    buildSlides(Photo.set);
    initialiseDetailView(photo);
    return photo.detailViewPage.children[0].animate("default", {
      time: 0.25,
      curve: Bezier.easeIn
    });
  };

  Photo.deletePhoto = function(photo) {
    var index;
    if (photo.isSelected) {
      photo.removeFromSelection();
    }
    index = Photo.set.indexOf(photo);
    Photo.set.splice(index, 1);
    photo.visible = false;
    photoCount.template = Photo.set.length;
    layoutGrid();
    return createSpacers();
  };

}).call(this);
