// Compiled from app.coffee (CoffeeScript 1.10.0)
(function() {
  var InputField, M_book, M_caps, M_medium, Photo, SX_book, SX_medium, S_book, S_caps, S_medium, addToSelection, btnCloseDetailView, btnCloseSelectView, colourRed, colourTeal, colourTealDark, dateLabel, dateValue, dayInMilliseconds, days, detailIconsRight, detailIconsRightSelect, detailView, detailViewBar, detailViewCheckMark, detailViewCheckMarkBlur, detailViewCheckMarkCircle, detailViewPage, doCloseDetailView, doCloseSelectView, doNewRow, doSelectionStatusMouseOut, doSelectionStatusMouseOver, doSelectionStatusToggle, doShowDetailView, doShowNext, doShowPrevious, endRowMarginBottom, formatDate, fullSizePhoto, getAspectRatio, getCurrentTile, getMaxOfArray, getMinOfArray, getRandomIntInclusive, greyBlack, greyFog, greySilver, greySlate, greySmoke, greySnow, greySteam, greySteel, group, groupMarginRight, groups, hasSelectView, hideDetailView, hideNav, hideSelectionBar, hideSelectionStatus, highlightNext, highlightPrevious, highlightSelectionStatus, i, iconNext, iconPrevious, iconTick, isMultiRow, item, items, j, k, l, len, len1, len2, logo, m, marginRight, n, nav, navIconsRight, nextHitArea, nextIcon, numberOfGroups, photo, photoWidth, previousHitArea, previousIcon, ref, ref1, ref2, removeFromSelection, rowHeight, rowMarginBottom, scroll, scrollContentWidth, selection, selectionBar, selectionIconsRight, selectionStatus, selectionStatusText, separator, showDetailView, showNav, showSelectionBar, showSelectionStatus, showSelectionStatusAsNotSelected, showSelectionStatusAsSelected, size, tabs, tile, tiles, unHighlightNext, unHighlightPrevious, unHighlightSelectionStatus, valueSelectionCount, width, xPos, yPos,
    extend = function(child, parent) { for (var key in parent) { if (hasProp.call(parent, key)) child[key] = parent[key]; } function ctor() { this.constructor = child; } ctor.prototype = parent.prototype; child.prototype = new ctor(); child.__super__ = parent.prototype; return child; },
    hasProp = {}.hasOwnProperty;

  document.body.style.cursor = "auto";

  Framer.Extras.Hints.disable();

  Utils.insertCSS('@import url(css/project.css)');

  InputField = require('InputField').InputField;

  getMaxOfArray = function(numArray) {
    return Math.max.apply(null, numArray);
  };

  getMinOfArray = function(numArray) {
    return Math.min.apply(null, numArray);
  };

  getAspectRatio = function() {
    var aspectRatio, randomValue;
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
    if (Math.random() < .7) {
      return aspectRatio;
    } else {
      return 1 / aspectRatio;
    }
  };

  getRandomIntInclusive = function(min, max) {
    min = Math.ceil(min);
    max = Math.floor(max);
    return Math.floor(Math.random() * (max - min + 1)) + min;
  };

  formatDate = function(date) {
    var day, monthIndex, monthNames, year;
    monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    day = date.getDate();
    monthIndex = date.getMonth();
    year = date.getFullYear();
    return day + ' ' + monthNames[monthIndex] + ' ' + year;
  };

  colourRed = new Color("#FF4B44");

  colourTeal = new Color("#26CFA2");

  colourTealDark = new Color("#21B58E");

  greyBlack = new Color("#141228");

  greySlate = new Color("#4B4F60");

  greySteel = new Color("#848C9E");

  greySilver = new Color("#B7BED0");

  greySmoke = new Color("#D4D9E8");

  greyFog = new Color("#E8EBF6");

  greySteam = new Color("#F3F4FA");

  greySnow = new Color("#FCFDFF");

  SX_book = "400 12px/1.6666666666666667 Gotham SSm";

  S_book = "400 15px/1.6 Gotham SSm";

  M_book = "400 18px/1.3333333333333333 Gotham SSm";

  SX_medium = "500 12px/1.6666666666666667 Gotham SSm";

  S_medium = "500 15px/1.6 Gotham SSm";

  M_medium = "500 18px/1.3333333333333333 Gotham SSm";

  S_caps = "700 11px/1.4545454545454546 Gotham SSm";

  M_caps = "700 12px/1.3333333333333333 Gotham SSm";

  iconTick = Utils.domLoadDataSync("images/tick.svg");

  iconPrevious = Utils.domLoadDataSync("images/iconPrevious.svg");

  iconNext = Utils.domLoadDataSync("images/iconNext.svg");

  Photo = (function(superClass) {
    extend(Photo, superClass);

    function Photo(options) {
      var checkMark, checkMarkBlur, checkMarkCircle, clip, photo, scale, self, zoom, zoomIcon, zoomX, zoomY;
      if (options == null) {
        options = {};
      }
      self = this;
      scale = 160 / 216;
      options.backgroundColor = greySteam;
      Photo.__super__.constructor.call(this, options);
      this.imageURL = options.photo;
      this.isSelected = false;
      this.hasCheckmarkHighlighted = false;
      zoomX = this.width * (1 - scale) / 2;
      zoomY = this.height * (1 - scale) / 2;
      clip = new Layer({
        parent: this,
        size: this.size,
        backgroundColor: "transparent",
        shadowColor: "rgba(0,0,0,0)",
        shadowX: 0,
        shadowY: 0,
        shadowBlur: 20,
        shadowSpread: 0,
        clip: true
      });
      photo = new Layer({
        parent: clip,
        size: this.size,
        backgroundColor: "transparent",
        image: options.photo
      });
      zoom = new Layer({
        parent: this,
        size: 40,
        x: 0,
        y: Align.bottom,
        backgroundColor: "transparent",
        image: "images/zoom_blur.svg",
        opacity: 0
      });
      zoomIcon = new Layer({
        parent: zoom,
        x: 8,
        y: 8,
        size: 24,
        backgroundColor: "transparent",
        image: "images/iconZoom.svg",
        opacity: 0.5
      });
      checkMarkBlur = new Layer({
        parent: this,
        size: 54,
        x: Align.right(-2),
        y: 2,
        backgroundColor: "transparent",
        image: "images/checkmark_blur.svg",
        opacity: 0
      });
      checkMarkCircle = new Layer({
        parent: this,
        size: 24,
        x: Align.right(-16),
        y: 16,
        borderRadius: 12,
        backgroundColor: "white",
        opacity: 0
      });
      checkMark = new Layer({
        parent: this,
        size: 24,
        x: Align.right(-16),
        y: 16,
        backgroundColor: "transparent",
        color: greyBlack,
        html: iconTick,
        opacity: 0
      });
      clip.states = {
        highlighted: {
          shadowColor: "rgba(0,0,0,0.3)",
          shadowY: 12
        }
      };
      photo.states = {
        highlighted: {
          scale: 1.1
        },
        notHighlighted: {
          scale: 1
        },
        selected: {
          scale: scale
        }
      };
      zoom.states = {
        hide: {
          opacity: 0
        },
        show: {
          opacity: 1
        },
        selected: {
          x: zoomX,
          y: Align.bottom(-zoomY)
        },
        notSelected: {
          x: 0,
          y: Align.bottom
        }
      };
      zoomIcon.states = {
        mouseOver: {
          opacity: 1
        }
      };
      checkMarkBlur.states = {
        show: {
          opacity: 1
        }
      };
      checkMarkCircle.states = {
        show: {
          backgroundColor: "white",
          opacity: .5
        },
        mouseOver: {
          backgroundColor: "white",
          opacity: 1
        },
        selected: {
          backgroundColor: colourRed,
          opacity: 1
        }
      };
      checkMark.states = {
        show: {
          color: greyBlack,
          opacity: 1
        },
        selected: {
          color: "white",
          opacity: 1
        }
      };
      checkMarkCircle.onMouseOver(function(event, layer) {
        event.stopPropagation();
        return self.doCheckMarkMouseOver();
      });
      checkMarkCircle.onMouseOut(function(event, layer) {
        event.stopPropagation();
        return self.doCheckMarkMouseOut();
      });
      checkMarkCircle.onClick(function(event, layer) {
        event.stopPropagation();
        return self.doCheckMarkClick();
      });
      zoom.onMouseOver(function(event, layer) {
        event.stopPropagation();
        return self.doZoomMouseOver();
      });
      zoom.onMouseOut(function(event, layer) {
        event.stopPropagation();
        return self.doZoomMouseOut();
      });
      zoom.onClick(function(event, layer) {
        event.stopPropagation();
        return self.doZoomClick();
      });
      this.onMouseOver(function(event, layer) {
        return this.doMouseOver();
      });
      this.onMouseOut(function(event, layer) {
        return this.doMouseOut();
      });
      this.onClick(function(event, layer) {
        return this.doClick();
      });
      this.hideZoom = function() {
        return zoom.animate("default", {
          time: 0.1,
          curve: Bezier.ease
        });
      };
      this.showZoom = function() {
        return zoom.animate("show", {
          time: 0.1,
          curve: Bezier.ease
        });
      };
      this.showZoomAsMouseOver = function() {
        return zoomIcon.animate("mouseOver", {
          time: 0.2,
          curve: Bezier.ease
        });
      };
      this.showZoomAsMouseOut = function() {
        return zoomIcon.animate("default", {
          time: 0.2,
          curve: Bezier.ease
        });
      };
      this.showZoomAsSelected = function() {
        return zoom.animate("selected", {
          time: 0.1,
          curve: Bezier.ease
        });
      };
      this.showZoomAsNotSelected = function() {
        return zoom.animate("notSelected", {
          time: 0.1,
          curve: Bezier.ease
        });
      };
      this.hideCheckMark = function() {
        checkMarkBlur.animate("default", {
          time: 0.5,
          curve: Bezier.ease
        });
        checkMarkCircle.animate("default", {
          time: 0.5,
          curve: Bezier.ease
        });
        return checkMark.animate("default", {
          time: 0.5,
          curve: Bezier.ease
        });
      };
      this.showCheckMark = function() {
        checkMarkBlur.animate("show", {
          time: 0.5,
          curve: Bezier.ease
        });
        checkMarkCircle.animate("show", {
          time: 0.5,
          curve: Bezier.ease
        });
        return checkMark.animate("show", {
          time: 0.2,
          curve: Bezier.ease
        });
      };
      this.showCheckMarkAsMouseOver = function() {
        checkMarkBlur.animate("show", {
          time: 0.2,
          curve: Bezier.ease
        });
        checkMarkCircle.animate("mouseOver", {
          time: 0.2,
          curve: Bezier.ease
        });
        return checkMark.animate("show", {
          time: 0.2,
          curve: Bezier.ease
        });
      };
      this.showCheckMarkAsSelected = function() {
        checkMarkBlur.animate("default", {
          time: 0.2,
          curve: Bezier.ease
        });
        checkMarkCircle.animate("selected", {
          time: 0.2,
          curve: Bezier.ease
        });
        return checkMark.animate("selected", {
          time: 0.2,
          curve: Bezier.ease
        });
      };
      this.showAsDefault = function() {
        return photo.animate("default", {
          time: 0.1,
          curve: Bezier.ease
        });
      };
      this.showAsHighlighted = function() {
        clip.animate("highlighted", {
          time: 0.5,
          curve: Bezier.ease
        });
        return photo.animate("highlighted", {
          time: 0.25,
          curve: Bezier.ease
        });
      };
      this.showAsNotHighlighted = function() {
        clip.animate("default", {
          time: 1,
          curve: Bezier.ease
        });
        return photo.animate("notHighlighted", {
          time: 1,
          curve: Bezier.ease
        });
      };
      this.showAsSelected = function() {
        return photo.animate("selected", {
          time: 0.1,
          curve: Bezier.ease
        });
      };
      this.doCheckMarkMouseOver = function() {
        if (!this.isSelected) {
          this.hasCheckmarkHighlighted = true;
          return this.showCheckMarkAsMouseOver();
        }
      };
      this.doCheckMarkMouseOut = function() {
        if (!this.isSelected) {
          this.hasCheckmarkHighlighted = false;
          return this.showCheckMark();
        }
      };
      this.doCheckMarkClick = function() {
        var hasSelectView;
        hasSelectView = true;
        return this.toggle();
      };
      this.doZoomMouseOver = function() {
        if (hasSelectView) {
          this.hasZoomHighlighted = true;
          return this.showZoomAsMouseOver();
        }
      };
      this.doZoomMouseOut = function() {
        if (hasSelectView) {
          this.hasZoomHighlighted = false;
          return this.showZoomAsMouseOut();
        }
      };
      this.doZoomClick = function() {
        return doShowDetailView(this.page);
      };
      this.doMouseOver = function() {
        if (!this.isSelected) {
          this.showAsHighlighted();
          return this.showCheckMark();
        }
      };
      this.doMouseOut = function() {
        if (!this.isSelected) {
          this.showAsNotHighlighted();
          return Utils.delay(0, function() {
            if (self.hasCheckmarkHighlighted) {
              return self.showCheckMarkAsMouseOver();
            } else if (!hasSelectView) {
              return self.hideCheckMark();
            }
          });
        }
      };
      this.doClick = function() {
        if (hasSelectView) {
          return this.toggle();
        } else {
          return doShowDetailView(this.page);
        }
      };
      this.toggle = function() {
        if (this.isSelected) {
          this.isSelected = false;
          this.showAsDefault();
          this.showCheckMark();
          this.showZoomAsNotSelected();
          return removeFromSelection(this);
        } else {
          this.isSelected = true;
          this.showAsSelected();
          this.showCheckMarkAsSelected();
          this.showZoom();
          this.showZoomAsSelected();
          return addToSelection(this);
        }
      };
    }

    return Photo;

  })(Layer);

  dayInMilliseconds = 86400000;

  numberOfGroups = 10;

  scrollContentWidth = Screen.width - 48;

  rowHeight = 9 * 24;

  marginRight = 32;

  groupMarginRight = 48;

  rowMarginBottom = 32;

  endRowMarginBottom = 88;

  if (rowHeight * 8 / 3 > scrollContentWidth) {
    rowHeight = scrollContentWidth * 3 / 8;
  }

  selection = [];

  hasSelectView = false;

  groups = [];

  for (i = j = 0, ref = numberOfGroups; 0 <= ref ? j < ref : j > ref; i = 0 <= ref ? ++j : --j) {
    if (Math.random() < .5) {
      size = getRandomIntInclusive(1, 10);
    } else {
      size = 1;
    }
    items = [];
    width = 0;
    for (item = k = 0, ref1 = size; 0 <= ref1 ? k < ref1 : k > ref1; item = 0 <= ref1 ? ++k : --k) {
      photoWidth = Math.floor(rowHeight * getAspectRatio());
      width = width + photoWidth + marginRight;
      items.push(photoWidth);
    }
    width = width - marginRight;
    group = {};
    group.size = size;
    group.width = width;
    group.items = items;
    groups.push(group);
  }

  Canvas.backgroundColor = greySnow;

  Screen.backgroundColor = greySnow;

  scroll = new ScrollComponent({
    x: 0,
    height: Screen.height,
    width: Screen.width,
    scrollHorizontal: false,
    mouseWheelEnabled: true
  });

  scroll.contentInset = {
    top: 80,
    right: 24,
    bottom: 24,
    left: 24
  };

  tiles = [];

  xPos = 0;

  yPos = 56;

  dateValue = new Date("September 31, 2016 11:13:00");

  isMultiRow = false;

  doNewRow = function(marginBottom) {
    xPos = 0;
    return yPos = yPos + rowHeight + marginBottom;
  };

  for (l = 0, len = groups.length; l < len; l++) {
    group = groups[l];
    days = getRandomIntInclusive(1, 7);
    dateValue = new Date(dateValue.valueOf() - dayInMilliseconds * days);
    if (isMultiRow) {
      doNewRow(endRowMarginBottom);
      isMultiRow = false;
    }
    if (xPos !== 0) {
      if (xPos + marginRight + 1 + group.width > scrollContentWidth) {
        doNewRow(endRowMarginBottom);
      }
    }
    dateLabel = new TextLayer({
      parent: scroll.content,
      x: xPos,
      y: yPos - 32,
      text: formatDate(dateValue),
      font: S_book,
      textAlign: "left",
      color: greySlate
    });
    if (xPos !== 0) {
      separator = new Layer({
        parent: scroll.content,
        x: xPos - groupMarginRight - 1,
        y: yPos - 26,
        width: 1,
        height: rowHeight + 26,
        backgroundColor: greyFog
      });
    }
    ref2 = group.items;
    for (m = 0, len1 = ref2.length; m < len1; m++) {
      photoWidth = ref2[m];
      if (xPos + photoWidth > scrollContentWidth) {
        doNewRow(rowMarginBottom);
        isMultiRow = true;
      }
      photo = Utils.randomImage({
        width: photoWidth,
        height: rowHeight
      });
      tile = new Photo({
        parent: scroll.content,
        x: xPos,
        y: yPos,
        photo: photo,
        height: rowHeight,
        width: photoWidth
      });
      tiles.push(tile);
      xPos = xPos + photoWidth + marginRight;
    }
    xPos = xPos + groupMarginRight * 2 - marginRight + 1;
  }

  nav = new Layer({
    x: 0,
    y: 0,
    width: Screen.width,
    height: 56,
    backgroundColor: "white",
    shadowSpread: 1,
    shadowColor: greySmoke
  });

  logo = new Layer({
    parent: nav,
    x: 24,
    y: 16,
    width: 48,
    height: 24,
    image: "images/logo_irista_black.svg"
  });

  tabs = new Layer({
    parent: nav,
    x: Align.center,
    y: 23,
    width: 356,
    height: 34,
    image: "images/navTabs@2x.png"
  });

  navIconsRight = new Layer({
    parent: nav,
    x: Align.right(-24),
    y: 12,
    width: 128,
    height: 32,
    image: "images/navIconsRight.svg"
  });

  nav.states.hide = {
    y: -57
  };

  selectionBar = new Layer({
    x: 0,
    y: -57,
    width: Screen.width,
    height: 57,
    backgroundColor: greySlate
  });

  selectionIconsRight = new Layer({
    parent: selectionBar,
    x: Align.right(-24),
    y: 12,
    width: 200,
    height: 32,
    image: "images/iconsRight.svg"
  });

  btnCloseSelectView = new Layer({
    parent: selectionBar,
    x: 24,
    y: 12,
    width: 32,
    height: 32,
    image: "images/iconCloseWhite.svg"
  });

  valueSelectionCount = new TextLayer({
    parent: selectionBar,
    x: Align.center,
    y: 16,
    text: "0 selected",
    font: M_medium,
    textAlign: "center",
    color: "white"
  });

  selectionBar.states.show = {
    y: 0
  };

  detailView = new Layer({
    x: 0,
    y: Screen.height,
    width: Screen.width,
    height: Screen.height,
    backgroundColor: greyBlack
  });

  detailView.states.show = {
    y: 0
  };

  detailViewPage = new PageComponent({
    parent: detailView,
    x: 0,
    y: 0,
    width: Screen.width,
    height: Screen.height,
    backgroundColor: greyBlack,
    scrollVertical: false
  });

  previousHitArea = new Layer({
    parent: detailView,
    height: Screen.height,
    width: 200,
    x: 0,
    y: 0,
    backgroundColor: "transparent"
  });

  nextHitArea = new Layer({
    parent: detailView,
    height: Screen.height,
    width: 200,
    x: Align.right,
    y: 0,
    backgroundColor: "transparent"
  });

  previousIcon = new Layer({
    parent: previousHitArea,
    size: 48,
    x: 24,
    y: Align.center,
    borderRadius: 24,
    html: iconPrevious,
    backgroundColor: "rgba(255,255,255,0.1)"
  });

  nextIcon = new Layer({
    parent: nextHitArea,
    size: 48,
    x: Align.right(-24),
    y: Align.center,
    borderRadius: 24,
    html: iconNext,
    backgroundColor: "rgba(255,255,255,0.1)"
  });

  previousIcon.states.highlighted = {
    backgroundColor: "white",
    color: greyBlack
  };

  nextIcon.states.highlighted = {
    backgroundColor: "white",
    color: greyBlack
  };

  detailViewBar = new Layer({
    x: 0,
    y: -56,
    width: Screen.width,
    height: 56
  });

  detailViewBar.style.background = "-webkit-linear-gradient(top, rgba(20,18,40,0.2) 0%, rgba(20,18,40,0) 100%)";

  detailIconsRight = new Layer({
    parent: detailViewBar,
    x: Align.right(-24),
    y: 12,
    width: 244,
    height: 32,
    image: "images/iconsDetailViewDefault.svg"
  });

  detailIconsRightSelect = new Layer({
    parent: detailViewBar,
    x: Align.right(-24),
    y: 12,
    width: 92,
    height: 32,
    image: "images/iconsDetailViewSelect.svg"
  });

  btnCloseDetailView = new Layer({
    parent: detailViewBar,
    x: 24,
    y: 12,
    width: 32,
    height: 32,
    image: "images/btnBack.svg"
  });

  detailViewBar.states.show = {
    y: 0
  };

  selectionStatus = new Layer({
    parent: detailViewBar,
    height: 32,
    width: 124,
    x: Align.right(-140),
    y: 12,
    backgroundColor: "transparent",
    opacity: 0
  });

  detailViewCheckMarkBlur = new Layer({
    parent: selectionStatus,
    size: 72,
    x: Align.right(20),
    y: -20,
    backgroundColor: "transparent",
    image: "images/checkmark_blur.svg",
    opacity: 1
  });

  detailViewCheckMarkCircle = new Layer({
    parent: selectionStatus,
    size: 32,
    x: Align.right,
    y: 0,
    borderRadius: 16,
    backgroundColor: "white",
    opacity: .5
  });

  detailViewCheckMark = new Layer({
    parent: selectionStatus,
    size: 32,
    x: Align.right,
    y: 0,
    backgroundColor: "transparent",
    color: greyBlack,
    html: iconTick,
    opacity: 1
  });

  selectionStatusText = new TextLayer({
    parent: selectionStatus,
    x: Align.right(-44),
    y: Align.center,
    width: 80,
    text: "Select",
    font: M_caps,
    letterSpacing: 1.0,
    textAlign: "right",
    textTransform: "uppercase",
    color: "white",
    shadowColor: "rgba(0,0,0,0.25)",
    shadowX: 0,
    shadowY: 0,
    shadowBlur: 8,
    opacity: 1
  });

  selectionStatus.states.show = {
    opacity: 1
  };

  detailViewCheckMarkBlur.states = {
    hide: {
      opacity: 0
    }
  };

  detailViewCheckMarkCircle.states = {
    highlighted: {
      opacity: 1
    },
    selected: {
      backgroundColor: colourRed,
      opacity: 1
    }
  };

  detailViewCheckMark.states = {
    selected: {
      color: "white"
    }
  };

  for (i = n = 0, len2 = tiles.length; n < len2; i = ++n) {
    tile = tiles[i];
    tile.page = i;
    fullSizePhoto = new Layer({
      width: Screen.width,
      height: Screen.height,
      image: tile.imageURL
    });
    detailViewPage.addPage(fullSizePhoto);
  }

  getCurrentTile = function() {
    var pageIndex;
    pageIndex = detailViewPage.horizontalPageIndex(detailViewPage.currentPage);
    return tiles[pageIndex];
  };

  btnCloseSelectView.onClick(function(event, layer) {
    return doCloseSelectView();
  });

  btnCloseDetailView.onClick(function(event, layer) {
    return doCloseDetailView();
  });

  selectionStatus.onMouseOver(function(event, layer) {
    return doSelectionStatusMouseOver();
  });

  selectionStatus.onMouseOut(function(event, layer) {
    return doSelectionStatusMouseOut();
  });

  selectionStatus.onClick(function(event, layer) {
    return doSelectionStatusToggle();
  });

  previousHitArea.onMouseOver(function(event, layer) {
    return highlightPrevious();
  });

  previousHitArea.onMouseOut(function(event, layer) {
    return unHighlightPrevious();
  });

  previousHitArea.onClick(function(event, layer) {
    return doShowPrevious();
  });

  nextHitArea.onMouseOver(function(event, layer) {
    return highlightNext();
  });

  nextHitArea.onMouseOut(function(event, layer) {
    return unHighlightNext();
  });

  nextHitArea.onClick(function(event, layer) {
    return doShowNext();
  });

  showDetailView = function() {
    detailViewBar.animate("show", {
      time: 0.2,
      delay: 0.4,
      curve: Bezier.ease
    });
    return detailView.animate("show", {
      time: 0.4,
      curve: Bezier.ease
    });
  };

  hideDetailView = function() {
    detailViewBar.animate("default", {
      time: 0.1,
      curve: Bezier.ease
    });
    return detailView.animate("default", {
      time: 0.4,
      curve: Bezier.ease
    });
  };

  showNav = function() {
    return nav.animate("default", {
      time: 0.4,
      curve: Bezier.ease
    });
  };

  hideNav = function() {
    return nav.animate("hide", {
      time: 0.1,
      curve: Bezier.ease
    });
  };

  showSelectionBar = function() {
    return selectionBar.animate("show", {
      time: 0.1,
      curve: Bezier.ease
    });
  };

  hideSelectionBar = function() {
    return selectionBar.animate("default", {
      time: 0.2,
      curve: Bezier.ease
    });
  };

  highlightSelectionStatus = function() {
    return detailViewCheckMarkCircle.animate("highlighted", {
      time: 0.2,
      curve: Bezier.ease
    });
  };

  unHighlightSelectionStatus = function() {
    return detailViewCheckMarkCircle.animate("default", {
      time: 0.4,
      curve: Bezier.ease
    });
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

  showSelectionStatusAsSelected = function() {
    detailViewCheckMarkBlur.animate("hide", {
      time: 0.1,
      curve: Bezier.ease
    });
    detailViewCheckMarkCircle.animate("selected", {
      time: 0.1,
      curve: Bezier.ease
    });
    detailViewCheckMark.animate("selected", {
      time: 0.1,
      curve: Bezier.ease
    });
    return selectionStatusText.text = "Selected";
  };

  showSelectionStatusAsNotSelected = function() {
    detailViewCheckMarkBlur.animate("default", {
      time: 0.1,
      curve: Bezier.ease
    });
    detailViewCheckMarkCircle.animate("default", {
      time: 0.1,
      curve: Bezier.ease
    });
    detailViewCheckMark.animate("default", {
      time: 0.1,
      curve: Bezier.ease
    });
    return selectionStatusText.text = "Select";
  };

  showSelectionStatus = function() {
    return selectionStatus.animate("show", {
      time: 0.5,
      curve: Bezier.ease
    });
  };

  hideSelectionStatus = function() {
    return selectionStatus.animate("default", {
      time: 0.5,
      curve: Bezier.ease
    });
  };

  doSelectionStatusMouseOver = function() {
    if (!getCurrentTile().isSelected) {
      return highlightSelectionStatus();
    }
  };

  doSelectionStatusMouseOut = function() {
    if (!getCurrentTile().isSelected) {
      return unHighlightSelectionStatus();
    }
  };

  doSelectionStatusToggle = function() {
    var currentTile;
    currentTile = getCurrentTile();
    if (currentTile.isSelected) {
      currentTile.isSelected = false;
      currentTile.showAsDefault();
      currentTile.showCheckMark();
      currentTile.showZoomAsNotSelected();
      removeFromSelection(currentTile);
      return showSelectionStatusAsNotSelected();
    } else {
      currentTile.isSelected = true;
      currentTile.showAsSelected();
      currentTile.showCheckMarkAsSelected();
      currentTile.showZoom();
      currentTile.showZoomAsSelected();
      addToSelection(currentTile);
      return showSelectionStatusAsSelected();
    }
  };

  doShowDetailView = function(pageIndex) {
    var currentPage;
    currentPage = detailViewPage.content.children[pageIndex];
    detailViewPage.snapToPage(currentPage, false);
    if (hasSelectView) {
      hideSelectionBar();
      showSelectionStatus();
      detailIconsRightSelect.opacity = 1;
      detailIconsRight.opacity = 0;
    } else {
      hideNav();
      hideSelectionStatus();
      detailIconsRight.opacity = 1;
      detailIconsRightSelect.opacity = 0;
    }
    if (getCurrentTile().isSelected) {
      showSelectionStatusAsSelected();
    } else {
      showSelectionStatusAsNotSelected();
    }
    return showDetailView();
  };

  doShowPrevious = function() {
    detailViewPage.snapToNextPage("left");
    if (getCurrentTile().isSelected) {
      return showSelectionStatusAsSelected();
    } else {
      return showSelectionStatusAsNotSelected();
    }
  };

  doShowNext = function() {
    detailViewPage.snapToNextPage();
    if (getCurrentTile().isSelected) {
      return showSelectionStatusAsSelected();
    } else {
      return showSelectionStatusAsNotSelected();
    }
  };

  doCloseDetailView = function() {
    if (hasSelectView) {
      showSelectionBar();
    } else {
      showNav();
    }
    return hideDetailView();
  };

  doCloseSelectView = function() {
    var len3, o, results;
    selection.splice(0, selection.length);
    hasSelectView = false;
    hideSelectionBar();
    showNav();
    results = [];
    for (o = 0, len3 = tiles.length; o < len3; o++) {
      tile = tiles[o];
      tile.isSelected = false;
      tile.hideCheckMark();
      tile.hideZoom();
      results.push(tile.showAsDefault());
    }
    return results;
  };

  removeFromSelection = function(photo) {
    var index, len3, o, results;
    index = selection.indexOf(photo);
    selection.splice(index, 1);
    if (selection.length === 0) {
      hasSelectView = false;
      hideSelectionBar();
      showNav();
      results = [];
      for (o = 0, len3 = tiles.length; o < len3; o++) {
        tile = tiles[o];
        tile.hideCheckMark();
        results.push(tile.hideZoom());
      }
      return results;
    } else {
      return valueSelectionCount.text = selection.length + " selected";
    }
  };

  addToSelection = function(photo) {
    var len3, o, results;
    selection.push(photo);
    valueSelectionCount.text = selection.length + " selected";
    if (selection.length > 0) {
      hasSelectView = true;
      hideNav();
      showSelectionBar();
      results = [];
      for (o = 0, len3 = tiles.length; o < len3; o++) {
        tile = tiles[o];
        if (!tile.isSelected) {
          tile.showCheckMark();
          results.push(tile.showZoom());
        } else {
          results.push(void 0);
        }
      }
      return results;
    }
  };

}).call(this);
