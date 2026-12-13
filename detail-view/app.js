// Compiled from app.coffee (CoffeeScript 1.10.0)
(function() {
  var ALBUM_NAMES, COUNT, Design, IMAGE_IS_OFF_SCREEN, IN_VIEW_MODE, SCROLLERS, TOTAL_PHOTOS, album, albumTitle, albums, blur, currentBackground, defaultY, enterViewMode, exitViewMode, fitImage, gradient, hideInfo, i, j, k, l, len, name, nextBackground, overlay, page, pageBackground, photo, photoSize, randomAspectRatio, ref, scroll, setScaleAdjustedConstraints, setTime, showInfo;

  require("myUtils");

  Design = require("Design").Design;

  Framer.Extras.Hints.disable();

  Utils.insertCSS('@import url(css/project.css)');

  TOTAL_PHOTOS = 10;

  IMAGE_IS_OFF_SCREEN = false;

  ALBUM_NAMES = ["Landscapes", "After Dark", "Summer"];

  COUNT = 0;

  IN_VIEW_MODE = false;

  SCROLLERS = [];

  setTime = function() {
    var date, hour, minute;
    date = new Date;
    minute = date.getMinutes();
    hour = date.getHours();
    if (hour < 10) {
      hour = '0' + hour;
    }
    if (minute < 10) {
      minute = '0' + minute;
    }
    statusBarTime.text = hour + ":" + minute;
    return Utils.delay(30, function() {
      return setTime();
    });
  };

  randomAspectRatio = function() {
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
    if (Math.random() > .7) {
      aspectRatio = 1 / aspectRatio;
    }
    return aspectRatio;
  };

  fitImage = function(aspectRatio, frameWidth, frameHeight) {
    var height, width;
    if (frameWidth == null) {
      frameWidth = 375;
    }
    if (frameHeight == null) {
      frameHeight = Screen.height - 83 - 88;
    }
    if (aspectRatio > frameWidth / frameHeight) {
      width = frameWidth;
      height = width / aspectRatio;
    } else {
      height = frameHeight;
      width = height * aspectRatio;
    }
    return {
      width: width,
      height: height
    };
  };

  setScaleAdjustedConstraints = function(layer, viewingWindow, scale) {
    var constrainedArea;
    if (scale === void 0) {
      scale = layer.scale;
    }
    constrainedArea = {};
    layer.scaledWidth = layer.width * scale;
    layer.scaledHeight = layer.height * scale;
    if (layer.scaledWidth < viewingWindow.width) {
      constrainedArea.x = viewingWindow.x + (viewingWindow.width - layer.scaledWidth) / 2;
      constrainedArea.width = layer.scaledWidth;
    } else {
      constrainedArea.x = viewingWindow.x + viewingWindow.width - layer.scaledWidth;
      constrainedArea.width = 2 * layer.scaledWidth - viewingWindow.width;
    }
    if (layer.scaledHeight < viewingWindow.height) {
      constrainedArea.y = viewingWindow.y + (viewingWindow.height - layer.scaledHeight) / 2;
      constrainedArea.height = layer.scaledHeight;
    } else {
      constrainedArea.y = viewingWindow.y + viewingWindow.height - layer.scaledHeight;
      constrainedArea.height = 2 * layer.scaledHeight - viewingWindow.height;
    }
    return layer.draggable.constraints = {
      x: constrainedArea.x + layer.width * layer.originX * (scale - 1),
      y: constrainedArea.y + layer.height * layer.originY * (scale - 1),
      width: constrainedArea.width - layer.width * (scale - 1),
      height: constrainedArea.height - layer.height * (scale - 1)
    };
  };

  Screen.backgroundColor = Design.colour.black;

  setTime();

  thumbnail.shadow1.spread = -12;

  thumbnail.states = {
    show: {
      y: 50,
      opacity: 1,
      scale: 1
    },
    hide: {
      y: 58,
      opacity: 0,
      scale: .75
    }
  };

  thumbnail.stateSwitch("hide");

  thumbnail.ignoreEvents = true;

  page = new PageComponent({
    parent: iPhone,
    width: Screen.width,
    height: Screen.height,
    backgroundColor: Design.colour.black,
    scrollVertical: false,
    directionLock: true
  });

  page.sendToBack();

  page.content.backgroundColor = "transparent";

  for (i = k = 0, ref = TOTAL_PHOTOS; 0 <= ref ? k < ref : k > ref; i = 0 <= ref ? ++k : --k) {
    scroll = new ScrollComponent({
      parent: page.content,
      x: (Screen.width + 32) * i,
      width: Screen.width,
      height: Screen.height,
      scrollHorizontal: false,
      backgroundColor: "transparent",
      clip: false,
      directionLock: true
    });
    SCROLLERS.push(scroll);
    scroll.content.backgroundColor = "transparent";
    scroll.infoIsVisible = false;
    scroll.info = infoPanel.copy();
    scroll.info.x = 0;
    scroll.info.y = Screen.height;
    scroll.info.parent = scroll.content;
    albums = new ScrollComponent({
      parent: scroll.info,
      width: Screen.width,
      height: 160,
      y: 1209,
      backgroundColor: "transparent",
      clip: false,
      directionLock: true,
      scrollVertical: false,
      propagateEvents: false
    });
    albums.contentInset = {
      left: 16,
      right: 16
    };
    gradient = new Gradient({
      start: new Color("black").alpha(.2),
      end: new Color("black").alpha(0)
    });
    for (j = l = 0, len = ALBUM_NAMES.length; l < len; j = ++l) {
      name = ALBUM_NAMES[j];
      album = new Layer({
        parent: albums.content,
        size: 160,
        x: 176 * j,
        image: Utils.randomImage(),
        borderRadius: 8,
        shadowY: 1,
        shadowBlur: 5,
        shadowColor: Design.colour.black.alpha(.2)
      });
      overlay = new Layer({
        parent: album,
        borderRadius: 8,
        size: 160,
        gradient: gradient
      });
      albumTitle = new TextLayer({
        parent: album,
        width: 144,
        x: 8,
        y: Align.bottom(-8),
        text: name,
        font: Design.font.M.bold,
        textAlign: "left",
        color: "white"
      });
    }
    photoSize = fitImage(randomAspectRatio());
    defaultY = 88 + (Screen.height - 83 - 88 - photoSize.height) / 2;
    if (photoSize.height < Screen.height / 2) {
      scroll.initialScrollUp = (Screen.height - photoSize.height) / 2;
    } else {
      scroll.initialScrollUp = photoSize.height / 2;
    }
    photo = new Layer({
      parent: scroll.content,
      width: photoSize.width,
      height: photoSize.height,
      x: Align.center,
      y: defaultY,
      image: Utils.randomImage(),
      shadow1: {
        y: 18,
        blur: 24,
        spread: -12,
        color: Design.colour.black.alpha(.3)
      },
      shadow2: {
        y: 18,
        blur: 32,
        color: Design.colour.black.alpha(.15)
      },
      shadow3: {
        blur: 18,
        color: Design.colour.black.alpha(.1)
      }
    });
    photo.defaultPosition = {
      x: photo.x,
      y: photo.y
    };
    photo.pinchable.enabled = true;
    photo.pinchable.rotate = false;
    photo.pinchable.minScale = .5;
    photo.draggable.propagateEvents = false;
    photo.draggable.enabled = false;
    photo.onTap(function() {
      var opacity;
      if (this.draggable.enabled) {
        if (bars.opacity > 0) {
          opacity = 0;
        } else {
          opacity = 1;
        }
        return bars.animate({
          opacity: opacity,
          options: {
            curve: Bezier.ease,
            time: .4
          }
        });
      } else {
        if (IN_VIEW_MODE) {
          return exitViewMode();
        } else {
          return enterViewMode();
        }
      }
    });
    photo.onDragStart(function() {
      return bars.animate({
        opacity: 0,
        options: {
          curve: Bezier.ease,
          time: .4
        }
      });
    });
    photo.onDrag(function() {
      return this.draggable.propagateEvents = this.draggable.isBeyondConstraints;
    });
    photo.onPinchStart(function() {
      if (!IN_VIEW_MODE) {
        return enterViewMode();
      }
    });
    photo.onPinchEnd(function() {
      var maxScale, viewingWindow;
      if (this.width === Screen.width) {
        maxScale = 2 * Screen.height / this.height;
      } else {
        maxScale = 2 * Screen.width / this.width;
      }
      if (this.scale <= 1) {
        this.draggable.enabled = false;
        return this.animate({
          x: this.defaultPosition.x,
          y: this.defaultPosition.y - this.parent.y,
          scale: 1,
          options: {
            curve: Bezier.ease,
            time: .2
          }
        });
      } else {
        this.draggable.enabled = true;
        viewingWindow = {
          x: 0,
          y: -this.parent.y,
          width: Screen.width,
          height: Screen.height
        };
        if (this.scale > maxScale) {
          setScaleAdjustedConstraints(this, viewingWindow, maxScale);
          return this.animate({
            scale: maxScale,
            options: {
              curve: Bezier.ease,
              time: .2
            }
          });
        } else {
          return setScaleAdjustedConstraints(this, viewingWindow);
        }
      }
    });
    scroll.photo = photo;
    scroll.info.states = {
      onScreen: {
        y: photo.maxY + 24
      },
      offScreen: {
        y: Screen.height
      }
    };
    scroll.on(Events.ScrollEnd, function(event) {
      var scrolled, y;
      scrolled = this.parent;
      y = scrolled.content.y;
      if (!scrolled.infoIsVisible && (y <= 0)) {
        return showInfo(scrolled);
      } else if (y >= -scrolled.initialScrollUp) {
        return hideInfo(scrolled, y);
      }
    });
    scroll.onMove(function() {
      if (-this.y > this.parent.photo.maxY - 88) {
        if (!IMAGE_IS_OFF_SCREEN) {
          IMAGE_IS_OFF_SCREEN = true;
          return thumbnail.emit("imageOffScreen");
        }
      } else {
        if (IMAGE_IS_OFF_SCREEN) {
          IMAGE_IS_OFF_SCREEN = false;
          return thumbnail.emit("imageOnScreen");
        }
      }
    });
  }

  pageBackground = new Layer({
    parent: page,
    backgroundColor: Design.colour.grey90,
    width: Screen.width,
    height: Screen.height
  });

  pageBackground.sendToBack();

  blur = new Layer({
    parent: pageBackground,
    backgroundColor: "transparent",
    width: Screen.width,
    height: Screen.height,
    blur: 50,
    opacity: .3
  });

  currentBackground = new Layer({
    backgroundColor: "transparent",
    parent: blur,
    width: Screen.width,
    height: Screen.height,
    image: page.currentPage.photo.image
  });

  nextBackground = new Layer({
    backgroundColor: "transparent",
    parent: blur,
    width: Screen.width,
    height: Screen.height,
    opacity: 0
  });

  thumbnail.image = page.currentPage.photo.image;

  navButton.onTap(function() {
    scroll = page.currentPage;
    if (!scroll.infoIsVisible) {
      return showInfo(scroll);
    } else {
      return hideInfo(scroll, scroll.content.y);
    }
  });

  page.on("change:currentPage", function() {
    var pageChangeAnimation;
    scroll = page.currentPage;
    navButton.text = "Info";
    thumbnail.ignoreEvents = true;
    thumbnail.animate("hide", {
      curve: Bezier.ease,
      time: .2
    });
    Utils.delay(0.2, function() {
      return thumbnail.image = page.currentPage.photo.image;
    });
    nextBackground.image = scroll.photo.image;
    nextBackground.animate({
      opacity: 1,
      options: {
        curve: Bezier.ease,
        time: 1
      }
    });
    pageChangeAnimation = page.content.animations()[0];
    return pageChangeAnimation.on(Events.AnimationEnd, function(event, layer) {
      scroll = page.previousPage;
      scroll.contentInset = {
        top: 0,
        bottom: 83
      };
      scroll.info.stateSwitch("offScreen");
      scroll.infoIsVisible = false;
      scroll.photo.animate({
        x: scroll.photo.defaultPosition.x,
        y: scroll.photo.defaultPosition.y,
        options: {
          time: 0
        }
      });
      scroll.photo.originX = scroll.photo.originY = .5;
      scroll.photo.scale = 1;
      scroll.photo.draggable.propagateEvents = false;
      scroll.photo.draggable.enabled = false;
      if (IN_VIEW_MODE) {
        return scroll.info.opacity = 1;
      }
    });
  });

  nextBackground.onAnimationEnd(function() {
    currentBackground.image = nextBackground.image;
    return nextBackground.opacity = 0;
  });

  thumbnail.onTap(function() {
    scroll = page.currentPage;
    return scroll.scrollToPoint({
      x: 0,
      y: 0
    }, true, {
      curve: Bezier.ease,
      time: .4
    });
  });

  thumbnail.on("imageOffScreen", function() {
    thumbnail.ignoreEvents = false;
    return thumbnail.animate("show", {
      curve: Bezier.easeInOut,
      time: 0.15
    });
  });

  thumbnail.on("imageOnScreen", function() {
    thumbnail.ignoreEvents = true;
    return thumbnail.animate("hide", {
      curve: Bezier.ease,
      time: .2
    });
  });

  showInfo = function(scroll) {
    scroll.infoIsVisible = true;
    navButton.text = "Hide";
    scroll.scrollToPoint({
      x: 0,
      y: scroll.initialScrollUp
    }, true, {
      curve: Bezier.ease,
      time: .4
    });
    scroll.info.animate("onScreen", {
      curve: Bezier.ease,
      time: .4
    });
    return Utils.delay(.4, function() {
      return scroll.contentInset = {
        top: -scroll.initialScrollUp,
        bottom: 83
      };
    });
  };

  hideInfo = function(scroll, y) {
    scroll.infoIsVisible = false;
    navButton.text = "Info";
    scroll.contentInset = {
      top: 0,
      bottom: 83
    };
    scroll.info.y = scroll.info.y + y;
    scroll.photo.y = scroll.photo.y + y;
    scroll.info.animate("offScreen", {
      curve: Bezier.ease,
      time: .4
    });
    return scroll.photo.animate({
      y: scroll.photo.defaultPosition.y,
      options: {
        curve: Bezier.ease,
        time: .4
      }
    });
  };

  enterViewMode = function() {
    var len1, m, scroller;
    IN_VIEW_MODE = true;
    for (m = 0, len1 = SCROLLERS.length; m < len1; m++) {
      scroller = SCROLLERS[m];
      scroller.scrollVertical = false;
    }
    scroll = page.currentPage;
    scroll.photo.animate({
      y: scroll.photo.y - scroll.content.y,
      options: {
        curve: Bezier.ease,
        time: .4
      }
    });
    scroll.info.animate({
      opacity: 0,
      options: {
        curve: Bezier.ease,
        time: .4
      }
    });
    pageBackground.animate({
      opacity: 0,
      options: {
        curve: Bezier.ease,
        time: .4
      }
    });
    return bars.animate({
      opacity: 0,
      options: {
        curve: Bezier.ease,
        time: .4
      }
    });
  };

  exitViewMode = function() {
    var len1, m, scroller;
    IN_VIEW_MODE = false;
    for (m = 0, len1 = SCROLLERS.length; m < len1; m++) {
      scroller = SCROLLERS[m];
      scroller.scrollVertical = true;
    }
    scroll = page.currentPage;
    scroll.photo.animate({
      y: scroll.photo.defaultPosition.y,
      options: {
        curve: Bezier.ease,
        time: .4
      }
    });
    scroll.info.animate({
      opacity: 1,
      options: {
        curve: Bezier.ease,
        time: .4
      }
    });
    pageBackground.animate({
      opacity: 1,
      options: {
        curve: Bezier.ease,
        time: .4
      }
    });
    return bars.animate({
      opacity: 1,
      options: {
        curve: Bezier.ease,
        time: .4
      }
    });
  };

}).call(this);
