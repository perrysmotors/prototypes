// Compiled from app.coffee (CoffeeScript 1.10.0)
(function() {
  var COLUMNS, Design, GRID, GRID_OF_V_SPACERS, HSpacer, H_SPACERS, InputLayer, MAX_ASPECT_RATIO, MAX_ROW_HEIGHT, MIN_ROW_HEIGHT, PADDING, PAGE_WIDTH, Photo, SPREAD, TEXT_COLUMN, TOTAL_PHOTOS, VSpacer, V_SPACERS, V_SPACER_PARENTS, buildSlides, changeMode, closeDetailView, closeInsertionSpace, closeSpace, createSpacers, detailImage, disablePageControl, displayDetailSelectMarkAsMouseOut, displayDetailSelectMarkAsMouseOver, displayDetailViewAsNotSelected, displayDetailViewAsSelected, doShowNextPage, dragLayer, enablePageControl, fade, frame, grid, height, hideAll, hideDetailBar, hideEditBar, hideSelectBar, highlightNext, highlightPrevious, i, ignoredWhenOverLeft, ignoredWhenOverRight, inLine, initialiseDetailView, input, intersect, item, k, l, layer, layoutGrid, len, len1, len2, m, menuItems, mouseMoved, n, nextHitArea, nextIcon, openHorizSpace, openInsertionSpace, openVertSpace, overLeftSide, overRightSide, page, photo, photoAspectRatio, placeholder, popUpMenuHideAnimation, popUpMenuShowAnimation, previousHitArea, previousIcon, randomSize, ref, ref1, ref2, returnToViewMode, screenAspectRatio, scroll, showAll, showDetailBar, showEditBar, showInsertion, showPopUpMenu, showSelectBar, slides, spacers, toggleSelectionDetailView, unHighlightNext, unHighlightPrevious, unbuildSlides, updateSelectionCount, updateTarget, width,
    extend = function(child, parent) { for (var key in parent) { if (hasProp.call(parent, key)) child[key] = parent[key]; } function ctor() { this.constructor = child; } ctor.prototype = parent.prototype; child.prototype = new ctor(); child.__super__ = parent.prototype; return child; },
    hasProp = {}.hasOwnProperty;

  require("myUtils");

  Design = require("Design").Design;

  InputLayer = require("input").InputLayer;

  document.body.style.cursor = "auto";

  Framer.Extras.Hints.disable();

  Utils.insertCSS('@import url(css/project.css)');

  TOTAL_PHOTOS = 15;

  GRID = [];

  H_SPACERS = [];

  V_SPACERS = [];

  V_SPACER_PARENTS = [];

  GRID_OF_V_SPACERS = [];

  PADDING = 16;

  SPREAD = 64;

  COLUMNS = 12;

  TEXT_COLUMN = 3;

  if (Screen.width <= 1440) {
    PAGE_WIDTH = Screen.width;
  } else {
    PAGE_WIDTH = 1440;
  }

  switch (false) {
    case !(PAGE_WIDTH <= 414):
      COLUMNS = 10;
      TEXT_COLUMN = 2;
      PADDING = 12;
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
      MAX_ASPECT_RATIO = 5.5;
      break;
    case !(PAGE_WIDTH <= 1440):
      MAX_ASPECT_RATIO = 6;
      break;
    case !(PAGE_WIDTH <= 1680):
      MAX_ASPECT_RATIO = 6.5;
      break;
    default:
      MAX_ASPECT_RATIO = 7;
  }

  MIN_ROW_HEIGHT = Math.round(PAGE_WIDTH / MAX_ASPECT_RATIO);

  MAX_ROW_HEIGHT = MIN_ROW_HEIGHT;

  Utils.column.setParameters({
    numberOfColumns: COLUMNS,
    totalWidth: PAGE_WIDTH,
    gutterWidth: PADDING * 2,
    gutterOnOutside: true
  });

  Photo = require("Photo").Photo;

  VSpacer = (function(superClass) {
    extend(VSpacer, superClass);

    function VSpacer(options) {
      var divider1, divider2, insertBtn, insertLine, plus, self;
      if (options == null) {
        options = {};
      }
      self = this;
      options.name = "vSpacer";
      options.backgroundColor = "transparent";
      VSpacer.__super__.constructor.call(this, options);
      this.row = options.row != null ? options.row : options.row = 0;
      this.position = options.position != null ? options.position : options.position = 0;
      insertLine = new Layer({
        parent: this,
        height: 32,
        width: 2,
        x: Align.center,
        y: (this.height - 32) / 2,
        borderRadius: 8,
        opacity: 0,
        backgroundColor: Design.colour.red
      });
      insertBtn = new Layer({
        parent: this,
        height: this.height,
        width: this.width,
        x: Align.center,
        y: 0,
        borderRadius: 8,
        opacity: 0,
        backgroundColor: "transparent"
      });
      divider1 = new Layer({
        parent: insertBtn,
        backgroundColor: Design.colour.silver,
        borderRadius: 2,
        width: 2,
        height: (this.height - 40) / 2,
        x: Align.center,
        y: 0
      });
      divider2 = new Layer({
        parent: insertBtn,
        backgroundColor: Design.colour.silver,
        borderRadius: 2,
        width: 2,
        height: (this.height - 40) / 2,
        x: Align.center,
        y: Align.bottom
      });
      plus = new Layer({
        parent: insertBtn,
        backgroundColor: "transparent",
        color: Design.colour.steel,
        borderRadius: 12,
        size: 24,
        x: Align.center,
        y: Align.center,
        html: Design.icon.plus
      });
      this.onMouseEnter(function() {
        if (Photo.currentMode === "edit") {
          document.body.style.cursor = "context-menu";
          this.showBtn();
          return openVertSpace(this);
        }
      });
      this.onMouseLeave(function() {
        if (Photo.currentMode === "edit") {
          document.body.style.cursor = "auto";
          this.hideBtn();
          return closeSpace(this.row);
        }
      });
      this.onClick(function(event, layer) {
        if (Photo.currentMode === "edit") {
          document.body.style.cursor = "pointer";
          this.select();
          return showPopUpMenu(event, layer);
        }
      });
      this.select = function() {
        plus.color = Design.colour.red;
        divider1.backgroundColor = Design.colour.red;
        return divider2.backgroundColor = Design.colour.red;
      };
      this.unselect = function() {
        plus.color = Design.colour.steel;
        divider1.backgroundColor = Design.colour.silver;
        return divider2.backgroundColor = Design.colour.silver;
      };
      this.showLine = function() {
        return insertLine.animate({
          height: this.height,
          opacity: 1,
          y: 0,
          options: {
            time: .5
          }
        });
      };
      this.hideLine = function() {
        return insertLine.animate({
          height: 32,
          y: (this.height - 32) / 2,
          opacity: 0,
          options: {
            time: .5
          }
        });
      };
      this.showBtn = function() {
        return insertBtn.animate({
          opacity: 1,
          options: {
            time: .5
          }
        });
      };
      this.hideBtn = function() {
        return insertBtn.animate({
          opacity: 0,
          options: {
            time: .5
          }
        });
      };
    }

    return VSpacer;

  })(Layer);

  HSpacer = (function(superClass) {
    extend(HSpacer, superClass);

    function HSpacer(options) {
      var divider1, divider2, insertBtn, plus, self;
      if (options == null) {
        options = {};
      }
      self = this;
      options.x = PADDING;
      options.name = "hSpacer";
      options.width = PAGE_WIDTH - PADDING * 2;
      options.backgroundColor = "transparent";
      HSpacer.__super__.constructor.call(this, options);
      this.position = options.position != null ? options.position : options.position = 0;
      insertBtn = new Layer({
        parent: this,
        height: this.height,
        width: this.width,
        x: 0,
        borderRadius: 8,
        opacity: 0,
        backgroundColor: "transparent"
      });
      divider1 = new Layer({
        parent: insertBtn,
        backgroundColor: Design.colour.silver,
        borderRadius: 2,
        height: 2,
        width: (this.width - 40) / 2,
        x: 0,
        y: Align.center
      });
      divider2 = new Layer({
        parent: insertBtn,
        backgroundColor: Design.colour.silver,
        borderRadius: 2,
        height: 2,
        width: (this.width - 40) / 2,
        y: Align.center,
        x: Align.right
      });
      plus = new Layer({
        parent: insertBtn,
        backgroundColor: "transparent",
        color: Design.colour.steel,
        borderRadius: 12,
        size: 24,
        x: Align.center,
        y: Align.center,
        html: Design.icon.plus
      });
      this.onMouseEnter(function() {
        if (Photo.currentMode === "edit") {
          document.body.style.cursor = "context-menu";
          this.showBtn();
          return openHorizSpace(this);
        }
      });
      this.onMouseLeave(function() {
        if (Photo.currentMode === "edit") {
          document.body.style.cursor = "auto";
          this.hideBtn();
          closeSpace(Photo.set);
          return closeSpace(V_SPACER_PARENTS);
        }
      });
      this.onClick(function(event, layer) {
        if (Photo.currentMode === "edit") {
          document.body.style.cursor = "pointer";
          this.select();
          return showPopUpMenu(event, layer);
        }
      });
      this.select = function() {
        plus.color = Design.colour.red;
        divider1.backgroundColor = Design.colour.red;
        return divider2.backgroundColor = Design.colour.red;
      };
      this.unselect = function() {
        plus.color = Design.colour.steel;
        divider1.backgroundColor = Design.colour.silver;
        return divider2.backgroundColor = Design.colour.silver;
      };
      this.showBtn = function() {
        return insertBtn.animate({
          opacity: 1,
          options: {
            time: .5
          }
        });
      };
      this.hideBtn = function() {
        return insertBtn.animate({
          opacity: 0,
          options: {
            time: .5
          }
        });
      };
    }

    return HSpacer;

  })(Layer);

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
      limit = PAGE_WIDTH - 2 * PADDING;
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
        return maxX + PADDING + image.unscaledSize.width <= PAGE_WIDTH - PADDING;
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
      maxTotalWidth = PAGE_WIDTH - PADDING * (layers.length + 1);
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
      x = PADDING;
      scaleFactor = calculateScaleFactor(row);
      if (i === GRID.length - 1 && scaleFactor > MAX_ROW_HEIGHT / MIN_ROW_HEIGHT) {
        scaleFactor = 1;
      }
      for (j = l = 0, len1 = row.length; l < len1; j = ++l) {
        layer = row[j];
        width = layer.unscaledSize.width * scaleFactor;
        height = layer.unscaledSize.height * scaleFactor;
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

  createSpacers = function() {
    var colour, hSpacer, i, j, k, l, layer, len, len1, len2, m, offset, ref, row, rowHeight, rowOfVSpacers, vSpacer, vSpacersParent, x, y;
    GRID_OF_V_SPACERS = [];
    V_SPACER_PARENTS = [];
    colour = "transparent";
    offset = (SPREAD - PADDING) / 2;
    ref = spacers.children;
    for (k = 0, len = ref.length; k < len; k++) {
      layer = ref[k];
      layer.destroy();
    }
    for (i = l = 0, len1 = GRID.length; l < len1; i = ++l) {
      row = GRID[i];
      rowOfVSpacers = [];
      y = row[0].states["default"].y;
      rowHeight = row[0].states["default"].height;
      hSpacer = new HSpacer({
        parent: spacers,
        height: SPREAD,
        y: y - (PADDING + SPREAD) / 2
      });
      hSpacer.position = i;
      vSpacersParent = new Layer({
        name: "vSpacersParent",
        parent: spacers,
        width: PAGE_WIDTH,
        y: y,
        height: rowHeight,
        backgroundColor: "transparent"
      });
      vSpacersParent.position = i;
      vSpacersParent.states = {
        up: {
          y: y - offset
        },
        down: {
          y: y + offset
        }
      };
      for (j = m = 0, len2 = row.length; m < len2; j = ++m) {
        layer = row[j];
        x = layer.states["default"].x - PADDING / 2 - SPREAD / 2;
        vSpacer = new VSpacer({
          parent: vSpacersParent,
          x: x,
          y: 0,
          width: SPREAD,
          height: rowHeight,
          row: row,
          position: j
        });
        rowOfVSpacers.push(vSpacer);
      }
      x = x + layer.states["default"].width + PADDING;
      vSpacer = new VSpacer({
        parent: vSpacersParent,
        x: x,
        y: 0,
        width: SPREAD,
        height: rowHeight,
        row: row,
        position: j
      });
      rowOfVSpacers.push(vSpacer);
      GRID_OF_V_SPACERS.push(rowOfVSpacers);
    }
    y = y + row[0].states["default"].height;
    hSpacer = new HSpacer({
      parent: spacers,
      height: SPREAD,
      y: y - (SPREAD - PADDING) / 2
    });
    hSpacer.position = i;
    H_SPACERS = Layer.selectAll("hSpacer");
    V_SPACERS = Layer.selectAll("vSpacer");
    return V_SPACER_PARENTS = Layer.selectAll("vSpacersParent");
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

  spacers = new Layer({
    parent: scroll.content,
    x: Align.center,
    y: title.maxY + 88,
    width: PAGE_WIDTH,
    height: scroll.height,
    backgroundColor: "transparent"
  });

  grid = new Layer({
    parent: scroll.content,
    x: Align.center,
    y: title.maxY + 88,
    width: PAGE_WIDTH,
    height: scroll.height,
    backgroundColor: "transparent",
    clip: false
  });

  title.x = Utils.column.x(TEXT_COLUMN) - 16;

  title.width = Utils.column.span(8) + 32;

  input = InputLayer.wrap(inputBox, inputText);

  input.focusColor = Design.colour.slate;

  inputBox.borderColor = "transparent";

  input.onInputFocus(function() {
    if (Photo.currentMode !== "edit") {
      Photo.switchMode("edit");
    }
    return inputBox.borderColor = Design.colour.silver;
  });

  input.onInputBlur(function() {
    return inputBox.borderColor = Design.colour.fog;
  });

  input.onEnterKey(function() {
    return input._inputElement.blur();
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

  createSpacers();

  popUpMenu.opacity = 0;

  popUpMenu.visible = false;

  menuItems = [menuItem1, menuItem2];

  for (l = 0, len = menuItems.length; l < len; l++) {
    item = menuItems[l];
    item.backgroundColor = "transparent";
    item.onMouseEnter(function(event, layer) {
      return layer.backgroundColor = Design.colour.steam;
    });
    item.onMouseLeave(function(event, layer) {
      return layer.backgroundColor = "transparent";
    });
  }

  popUpMenuShowAnimation = new Animation(popUpMenu, {
    opacity: 1,
    options: {
      time: .1
    }
  });

  popUpMenuHideAnimation = new Animation(popUpMenu, {
    opacity: 0,
    options: {
      time: .3
    }
  });

  popUpMenu.on(Events.AnimationEnd, function(animation, layer) {
    if (animation === popUpMenuHideAnimation) {
      popUpMenu.visible = false;
      return popUpMenu.spacer.unselect();
    }
  });

  showPopUpMenu = function(event, spacer) {
    var point;
    popUpMenu.spacer = spacer;
    popUpMenu.visible = true;
    point = Utils.eventPointInScreen(event);
    popUpMenu.x = point.x - 28;
    popUpMenu.y = point.y - 28;
    return popUpMenuShowAnimation.start();
  };

  view.onClick(function() {
    if (popUpMenu.visible) {
      return popUpMenuHideAnimation.start();
    }
  });

  dragLayer = new Layer({
    parent: grid,
    shadow1: {
      color: Design.colour.black.alpha(.5),
      x: 0,
      y: 18,
      blur: 24,
      spread: -12
    },
    shadow2: {
      color: Design.colour.black.alpha(.1),
      x: 0,
      y: 2,
      blur: 5,
      spread: 0
    },
    visible: false
  });

  ignoredWhenOverLeft = [];

  ignoredWhenOverRight = [];

  fade = {};

  placeholder = {};

  showInsertion = function(rowIndex, columnIndex) {
    var newTarget, previousTarget;
    previousTarget = dragLayer.target;
    newTarget = GRID_OF_V_SPACERS[rowIndex][columnIndex];
    if (newTarget !== previousTarget) {
      updateTarget(newTarget);
      placeholder.show();
      newTarget.showLine();
      return openInsertionSpace(rowIndex, columnIndex);
    }
  };

  updateTarget = function(newTarget) {
    var previousTarget;
    previousTarget = dragLayer.target;
    if (previousTarget !== null) {
      previousTarget.hideLine();
      if (newTarget === null || previousTarget.row !== newTarget.row) {
        closeSpace(previousTarget.row);
      }
    }
    return dragLayer.target = newTarget;
  };

  ref1 = Photo.set;
  for (m = 0, len1 = ref1.length; m < len1; m++) {
    layer = ref1[m];
    layer.onTouchStart(function(event, layer) {
      dragLayer.frame = layer.frame;
      dragLayer.image = layer.imageURL;
      dragLayer.source = layer;
      dragLayer.layerUnder = layer;
      dragLayer.target = null;
      dragLayer.place = function() {
        return false;
      };
      if (Photo.currentMode !== "select") {
        dragLayer.draggable.enabled = true;
        return dragLayer.draggable.touchStart(event);
      }
    });
    layer.onTouchEnd(function() {
      dragLayer.visible = false;
      return dragLayer.draggable.enabled = false;
    });
  }

  dragLayer.onDragStart(function() {
    var len2, len3, len4, len5, n, o, p, q, ref2, ref3, results, spacer;
    scroll.scrollVertical = false;
    Photo.clearSelection();
    for (n = 0, len2 = H_SPACERS.length; n < len2; n++) {
      spacer = H_SPACERS[n];
      spacer.ignoreEvents = true;
    }
    for (o = 0, len3 = V_SPACERS.length; o < len3; o++) {
      spacer = V_SPACERS[o];
      spacer.ignoreEvents = true;
    }
    ref2 = Photo.set;
    for (p = 0, len4 = ref2.length; p < len4; p++) {
      photo = ref2[p];
      photo.hideControls();
    }
    dragLayer.bringToFront();
    dragLayer.visible = true;
    fade = new Layer({
      parent: dragLayer.source,
      backgroundColor: "white",
      size: dragLayer.source.size,
      opacity: 0.75
    });
    placeholder = new Layer({
      parent: dragLayer.source,
      backgroundColor: Design.colour.steam,
      size: dragLayer.source.size,
      opacity: 0
    });
    placeholder.show = function() {
      return this.animate({
        opacity: 1,
        options: {
          time: .2
        }
      });
    };
    placeholder.hide = function() {
      return this.animate({
        opacity: 0,
        options: {
          time: .4
        }
      });
    };
    ignoredWhenOverLeft = [dragLayer.source];
    ignoredWhenOverRight = [dragLayer.source];
    ref3 = GRID[dragLayer.source.rowIndex];
    results = [];
    for (q = 0, len5 = ref3.length; q < len5; q++) {
      photo = ref3[q];
      if (photo.columnIndex === dragLayer.source.columnIndex + 1) {
        ignoredWhenOverLeft.push(photo);
      }
      if (photo.columnIndex === dragLayer.source.columnIndex - 1) {
        results.push(ignoredWhenOverRight.push(photo));
      } else {
        results.push(void 0);
      }
    }
    return results;
  });

  dragLayer.onDrag(function(event, layer) {
    var currentRow, len2, len3, n, o, point, results, row, scaledHeight, scaledWidth, x, y;
    document.body.style.cursor = "grabbing";
    scaledHeight = MIN_ROW_HEIGHT / 2;
    scaledWidth = scaledHeight * layer.width / layer.height;
    point = Utils.eventPointInScreen(event);
    x = point.x - scaledWidth / 2 - grid.x;
    y = point.y - scaledHeight / 2 - grid.y + scroll.scrollY;
    dragLayer.animate({
      x: x,
      y: y,
      width: scaledWidth,
      height: scaledHeight,
      options: {
        time: .08
      }
    });
    currentRow = [];
    for (n = 0, len2 = GRID.length; n < len2; n++) {
      row = GRID[n];
      if (inLine(row[0], dragLayer)) {
        currentRow = row;
      }
    }
    results = [];
    for (o = 0, len3 = currentRow.length; o < len3; o++) {
      photo = currentRow[o];
      if (overLeftSide(photo, dragLayer)) {
        dragLayer.layerUnder = photo;
        if (ignoredWhenOverLeft.includes(photo)) {
          updateTarget(null);
          placeholder.hide();
          dragLayer.place = function() {
            return false;
          };
        } else {
          showInsertion(photo.rowIndex, photo.columnIndex);
          dragLayer.place = function() {
            dragLayer.source.placeBehind(dragLayer.layerUnder);
            return true;
          };
        }
      }
      if (overRightSide(photo, dragLayer)) {
        dragLayer.layerUnder = photo;
        if (ignoredWhenOverRight.includes(photo)) {
          updateTarget(null);
          placeholder.hide();
          results.push(dragLayer.place = function() {
            return false;
          });
        } else {
          showInsertion(photo.rowIndex, photo.columnIndex + 1);
          results.push(dragLayer.place = function() {
            dragLayer.source.placeBefore(dragLayer.layerUnder);
            return true;
          });
        }
      } else {
        results.push(void 0);
      }
    }
    return results;
  });

  dragLayer.onDragEnd(function() {
    var len2, len3, n, o, spacer;
    document.body.style.cursor = "grab";
    scroll.scrollVertical = true;
    for (n = 0, len2 = H_SPACERS.length; n < len2; n++) {
      spacer = H_SPACERS[n];
      spacer.ignoreEvents = false;
    }
    for (o = 0, len3 = V_SPACERS.length; o < len3; o++) {
      spacer = V_SPACERS[o];
      spacer.ignoreEvents = false;
    }
    if (this.place()) {
      placeholder.opacity = 0;
      fade.opacity = 0;
      this.source.frame = this.frame;
      this.source.layers.image.size = this.size;
    } else {
      this.animate({
        frame: this.source.frame,
        options: {
          time: .25
        }
      });
    }
    return Utils.delay(.25, (function(_this) {
      return function() {
        placeholder.destroy();
        fade.destroy();
        _this.visible = false;
        layoutGrid();
        createSpacers();
        if (Photo.currentMode !== "edit") {
          return Photo.switchMode("edit");
        }
      };
    })(this));
  });

  unbuildSlides = function() {
    var len2, n, page, ref2, results;
    ref2 = slides.content.children;
    results = [];
    for (n = 0, len2 = ref2.length; n < len2; n++) {
      page = ref2[n];
      page.parent = slides;
      results.push(page.visible = false);
    }
    return results;
  };

  buildSlides = function(photos) {
    var image, len2, n, page, ref2, results;
    ref2 = photos.sort(Utils.compareIndexAscending);
    results = [];
    for (n = 0, len2 = ref2.length; n < len2; n++) {
      photo = ref2[n];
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

  ref2 = Photo.set;
  for (n = 0, len2 = ref2.length; n < len2; n++) {
    photo = ref2[n];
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
    var controls, len3, o, results;
    controls = [previousHitArea, nextHitArea];
    results = [];
    for (o = 0, len3 = controls.length; o < len3; o++) {
      layer = controls[o];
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
    var controls, len3, o, results;
    controls = [];
    if (!previousHitArea.ignoreEvents) {
      controls.push(previousHitArea);
    }
    if (!nextHitArea.ignoreEvents) {
      controls.push(nextHitArea);
    }
    results = [];
    for (o = 0, len3 = controls.length; o < len3; o++) {
      layer = controls[o];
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
        inputBox.borderColor = "transparent";
        input._inputElement.disabled = false;
        detailSelectCount.opacity = 0;
        hideSelectBar();
        return hideEditBar();
      case Photo.currentMode !== "select":
        input._inputElement.disabled = true;
        detailSelectCount.opacity = 1;
        return showSelectBar();
      case Photo.currentMode !== "edit":
        inputBox.borderColor = Design.colour.fog;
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

  openHorizSpace = function(spacer) {
    var len3, len4, len5, o, p, parent, q, results, row;
    for (i = o = 0, len3 = GRID.length; o < len3; i = ++o) {
      row = GRID[i];
      for (p = 0, len4 = row.length; p < len4; p++) {
        layer = row[p];
        if (i < spacer.position) {
          layer.animate("up", {
            options: {
              time: 0.2
            }
          });
        } else {
          layer.animate("down", {
            options: {
              time: 0.2
            }
          });
        }
      }
    }
    results = [];
    for (q = 0, len5 = V_SPACER_PARENTS.length; q < len5; q++) {
      parent = V_SPACER_PARENTS[q];
      if (parent.position < spacer.position) {
        results.push(parent.animate("up", {
          options: {
            time: 0.2
          }
        }));
      } else {
        results.push(parent.animate("down", {
          options: {
            time: 0.2
          }
        }));
      }
    }
    return results;
  };

  openVertSpace = function(spacer) {
    var len3, o, ref3, results;
    ref3 = spacer.row;
    results = [];
    for (i = o = 0, len3 = ref3.length; o < len3; i = ++o) {
      layer = ref3[i];
      if (i < spacer.position) {
        layer.animate("left", {
          options: {
            time: 0.2
          }
        });
      } else {
        layer.animate("right", {
          options: {
            time: 0.2
          }
        });
      }
      results.push(layer.animate({
        y: layer.states["default"].y,
        options: {
          time: 0.4
        }
      }));
    }
    return results;
  };

  closeSpace = function(layers) {
    var len3, o, results;
    results = [];
    for (o = 0, len3 = layers.length; o < len3; o++) {
      layer = layers[o];
      layer.animate({
        x: layer.states["default"].x,
        options: {
          time: 0.4
        }
      });
      results.push(layer.animate({
        y: layer.states["default"].y,
        options: {
          time: 0.4
        }
      }));
    }
    return results;
  };

  openInsertionSpace = function(rowIndex, columnIndex) {
    var len3, o, ref3, results;
    ref3 = GRID[rowIndex];
    results = [];
    for (i = o = 0, len3 = ref3.length; o < len3; i = ++o) {
      layer = ref3[i];
      if (i < columnIndex) {
        results.push(layer.animate("left", {
          options: {
            time: 0.2
          }
        }));
      } else {
        results.push(layer.animate("right", {
          options: {
            time: 0.2
          }
        }));
      }
    }
    return results;
  };

  closeInsertionSpace = function(rowIndex, columnIndex) {
    var len3, o, ref3, results;
    ref3 = GRID[rowIndex];
    results = [];
    for (i = o = 0, len3 = ref3.length; o < len3; i = ++o) {
      layer = ref3[i];
      if (i < columnIndex) {
        results.push(layer.animate("left", {
          options: {
            time: 0.2
          }
        }));
      } else {
        results.push(layer.animate("right", {
          options: {
            time: 0.2
          }
        }));
      }
    }
    return results;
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
