require=(function e(t,n,r){function s(o,u){if(!n[o]){if(!t[o]){var a=typeof require=="function"&&require;if(!u&&a)return a(o,!0);if(i)return i(o,!0);var f=new Error("Cannot find module '"+o+"'");throw f.code="MODULE_NOT_FOUND",f}var l=n[o]={exports:{}};t[o][0].call(l.exports,function(e){var n=t[o][1][e];return s(n?n:e)},l,l.exports,e,t,n,r)}return n[o].exports}var i=typeof require=="function"&&require;for(var o=0;o<r.length;o++)s(r[o]);return s})({"Design":[function(require,module,exports){
var Design;

Design = {};

Design.colour = {
  red: new Color("#FF4B44"),
  redDark: new Color("#CC0000"),
  redLight: new Color("#FFA098"),
  teal: new Color("#26CFA2"),
  tealDark: new Color("#21B58E"),
  tealLight: new Color("#70DEBF"),
  difference: new Color("hsla(0,0,50,0.5)"),
  snow: new Color("#FCFDFF"),
  steam: new Color("#F3F4FA"),
  fog: new Color("#E8EBF6"),
  smoke: new Color("#D4D9E8"),
  silver: new Color("#B7BED0"),
  steel: new Color("#848C9E"),
  slate: new Color("#4B4F60"),
  black: new Color("#141228")
};

Design.greys = [Design.colour.snow, Design.colour.steam, Design.colour.fog, Design.colour.smoke, Design.colour.silver, Design.colour.steel, Design.colour.slate, Design.colour.black];

Design.setFontScale = function(scale) {
  if (scale == null) {
    scale = "web";
  }
  if (scale === "web") {
    return Design.font = {
      SX: {
        book: "400 12px/1.6666666666666667 Gotham SSm",
        medium: "500 12px/1.6666666666666667 Gotham SSm"
      },
      S: {
        book: "400 15px/1.6 Gotham SSm",
        medium: "500 15px/1.6 Gotham SSm",
        caps: "700 11px/1.4545454545454546 Gotham SSm"
      },
      M: {
        book: "400 19px/1.6842105263157894 Gotham SSm",
        medium: "500 19px/1.6842105263157894 Gotham SSm",
        caps: "700 12px/1.3333333333333333 Gotham SSm"
      },
      L: {
        book: "400 24px/1.3333333333333333 Gotham SSm",
        medium: "500 24px/1.3333333333333333 Gotham SSm",
        caps: "700 16px/1.5 Gotham SSm"
      },
      LX: {
        book: "400 39px/1.2307692307692308 Gotham SSm",
        medium: "500 39px/1.2307692307692308 Gotham SSm"
      },
      LXX: {
        book: "400 63px/1.14285714 Gotham SSm",
        medium: "500 63px/1.14285714 Gotham SSm"
      }
    };
  } else {
    return Design.font = {
      SX: {
        book: "400 12px/1.3333333333333333 Gotham SSm",
        medium: "500 12px/1.3333333333333333 Gotham SSm"
      },
      S: {
        book: "400 14px/1.71428571 Gotham SSm",
        medium: "500 14px/1.71428571 Gotham SSm",
        caps: "700 11px/1.4545454545454546 Gotham SSm"
      },
      M: {
        book: "400 16px/1.5 Gotham SSm",
        medium: "500 16px/1.5 Gotham SSm",
        caps: "700 12px/1.3333333333333333 Gotham SSm"
      },
      L: {
        book: "400 18px/1.3333333333333333 Gotham SSm",
        medium: "500 18px/1.3333333333333333 Gotham SSm",
        caps: "700 16px/1.5 Gotham SSm"
      },
      LX: {
        book: "400 21px/1.3333333333333333 Gotham SSm",
        medium: "500 21px/1.3333333333333333 Gotham SSm"
      },
      LXX: {
        book: "400 24px/1.3333333333333333 Gotham SSm",
        medium: "500 24px/1.3333333333333333 Gotham SSm"
      }
    };
  }
};

Design.setFontScale();

Design.letterSpacing = {
  SX: 0,
  S: 0,
  M: 0,
  L: 0,
  LX: -0.3,
  LXX: -1.5,
  caps: 1
};

Design.style = {
  outline: {
    outlineStyle: "solid",
    outlineWidth: "3px",
    outlineColor: Design.colour.red,
    outlineOffset: "1px"
  },
  noOutline: {
    outlineStyle: "none"
  }
};

Design.icon = {
  plus: Utils.domLoadDataSync("images/icon-add-s.svg"),
  tick: Utils.domLoadDataSync("images/tick.svg"),
  cross: Utils.domLoadDataSync("images/cross.svg"),
  previous: Utils.domLoadDataSync("images/icon-previous.svg"),
  next: Utils.domLoadDataSync("images/icon-next.svg")
};

exports.Design = Design;


},{}],"Photo":[function(require,module,exports){
var Design,
  bind = function(fn, me){ return function(){ return fn.apply(me, arguments); }; },
  extend = function(child, parent) { for (var key in parent) { if (hasProp.call(parent, key)) child[key] = parent[key]; } function ctor() { this.constructor = child; } ctor.prototype = parent.prototype; child.prototype = new ctor(); child.__super__ = parent.prototype; return child; },
  hasProp = {}.hasOwnProperty;

require("myUtils");

Design = require("Design").Design;

exports.Photo = (function(superClass) {
  extend(Photo, superClass);

  Photo._ZOOM_SCALE = 1.03;

  Photo._SELECTED_OPACITY = 0.25;

  Photo.selectionChangedEvent = new CustomEvent("change:selection");

  Photo.modeChangedEvent = new CustomEvent("change:mode");

  Photo.set = [];

  Photo.selection = [];

  Photo.currentMode = "view";

  function Photo(options) {
    if (options == null) {
      options = {};
    }
    this.resetDefaultFrame = bind(this.resetDefaultFrame, this);
    this.switchDefault = bind(this.switchDefault, this);
    this.animateDefault = bind(this.animateDefault, this);
    this.addToSelection = bind(this.addToSelection, this);
    this.removeFromSelection = bind(this.removeFromSelection, this);
    this.hideControls = bind(this.hideControls, this);
    this._doDisplayAsNotSelected = bind(this._doDisplayAsNotSelected, this);
    this._doDisplayAsSelected = bind(this._doDisplayAsSelected, this);
    this._displayCheckMarkAsNotSelected = bind(this._displayCheckMarkAsNotSelected, this);
    this._displayCheckMarkAsSelected = bind(this._displayCheckMarkAsSelected, this);
    this._displayCheckMarkAsMouseOut = bind(this._displayCheckMarkAsMouseOut, this);
    this._displayCheckMarkAsMouseOver = bind(this._displayCheckMarkAsMouseOver, this);
    this._displayAsEditNotSelected = bind(this._displayAsEditNotSelected, this);
    this._displayAsEditSelected = bind(this._displayAsEditSelected, this);
    this._displayAsRegularNotSelected = bind(this._displayAsRegularNotSelected, this);
    this._displayAsRegularSelected = bind(this._displayAsRegularSelected, this);
    this._displayImageNotZoomed = bind(this._displayImageNotZoomed, this);
    this._displayImageZoomed = bind(this._displayImageZoomed, this);
    this._displayAsNotHighlighted = bind(this._displayAsNotHighlighted, this);
    this._displayAsHighlighted = bind(this._displayAsHighlighted, this);
    this._showZoom = bind(this._showZoom, this);
    this._hideZoom = bind(this._hideZoom, this);
    this._showCheckMark = bind(this._showCheckMark, this);
    this._hideCheckMark = bind(this._hideCheckMark, this);
    this._toggle = bind(this._toggle, this);
    this._doZoomClick = bind(this._doZoomClick, this);
    this._doZoomMouseOut = bind(this._doZoomMouseOut, this);
    this._doZoomMouseOver = bind(this._doZoomMouseOver, this);
    this._doCheckMarkClick = bind(this._doCheckMarkClick, this);
    this._doCheckMarkMouseOut = bind(this._doCheckMarkMouseOut, this);
    this._doCheckMarkMouseOver = bind(this._doCheckMarkMouseOver, this);
    this._doClick = bind(this._doClick, this);
    this._doMouseOut = bind(this._doMouseOut, this);
    this._doMouseOver = bind(this._doMouseOver, this);
    _.defaults(options, {
      backgroundColor: "transparent",
      shadowColor: Design.colour.black.alpha(0),
      shadowX: 0,
      shadowY: 0,
      shadowBlur: 24,
      shadowSpread: 0,
      clip: true
    });
    Photo.__super__.constructor.call(this, options);
    this.imageURL = options.photo;
    this.isSelected = false;
    Photo.set.push(this);
    this.layers = {};
    this.layers.image = new Layer({
      name: "image",
      parent: this,
      size: this.size,
      backgroundColor: "transparent",
      image: options.photo
    });
    this.layers.zoom = new Layer({
      name: "zoom",
      parent: this,
      size: 40,
      x: 0,
      y: Align.bottom,
      backgroundColor: "transparent",
      image: "images/zoom_blur.svg",
      opacity: 0
    });
    this.layers.zoomIcon = new Layer({
      name: "zoomIcon",
      parent: this.layers.zoom,
      x: 8,
      y: 8,
      size: 24,
      backgroundColor: "transparent",
      image: "images/iconZoom.svg"
    });
    this.layers.checkMark = new Layer({
      name: "checkMark",
      parent: this,
      size: 24,
      x: Align.right(-12),
      y: 12,
      backgroundColor: "transparent",
      opacity: 0
    });
    this.layers.checkMarkBlur = new Layer({
      name: "checkMarkBlur",
      parent: this.layers.checkMark,
      size: 54,
      x: -15,
      y: -15,
      backgroundColor: "transparent",
      image: "images/checkMark_blur.svg"
    });
    this.layers.checkMarkBG = new Layer({
      name: "checkMarkBG",
      parent: this.layers.checkMark,
      size: 24,
      borderRadius: 12,
      backgroundColor: Design.colour.difference,
      blending: "difference"
    });
    this.layers.checkMarkIcon = new Layer({
      name: "checkMarkIcon",
      parent: this.layers.checkMark,
      size: 24,
      borderRadius: 12,
      borderWidth: 2,
      borderColor: "transparent",
      color: "white",
      backgroundColor: "transparent",
      html: Design.icon.tick
    });
    this.states = {
      highlighted: {
        shadowColor: Design.colour.black.alpha(.5),
        shadowY: 18,
        shadowSpread: -12
      },
      notHighlighted: {
        shadowColor: Design.colour.black.alpha(0),
        shadowY: 0,
        shadowSpread: 0
      }
    };
    this.layers.image.states = {
      zoomed: {
        scale: Photo._ZOOM_SCALE
      },
      selected: {
        opacity: Photo._SELECTED_OPACITY
      }
    };
    this.layers.checkMark.states = {
      show: {
        opacity: 1
      }
    };
    this.layers.checkMarkBG.states = {
      hide: {
        opacity: 0
      }
    };
    this.layers.checkMarkIcon.states = {
      mouseOut: {
        color: "white",
        borderColor: "transparent",
        backgroundColor: "transparent"
      },
      mouseOver: {
        color: Design.colour.black,
        borderColor: "transparent",
        backgroundColor: "white"
      },
      selected: {
        color: "white",
        borderColor: "transparent",
        backgroundColor: Design.colour.red
      },
      notSelected: {
        color: "transparent",
        borderColor: "white",
        backgroundColor: "transparent"
      }
    };
    this.onMouseEnter(this._doMouseOver);
    this.onMouseLeave(this._doMouseOut);
    this.onClick(this._doClick);
    this.layers.checkMark.onMouseEnter(this._doCheckMarkMouseOver);
    this.layers.checkMark.onMouseLeave(this._doCheckMarkMouseOut);
    this.layers.checkMark.onClick((function(_this) {
      return function(event, layer) {
        event.stopPropagation();
        return _this._doCheckMarkClick();
      };
    })(this));
    this.layers.zoom.onMouseEnter(this._doZoomMouseOver);
    this.layers.zoom.onMouseLeave(this._doZoomMouseOut);
    this.layers.zoom.onClick((function(_this) {
      return function(event, layer) {
        event.stopPropagation();
        return _this._doZoomClick();
      };
    })(this));
  }

  Photo.prototype._doMouseOver = function() {
    switch (false) {
      case Photo.currentMode !== "view":
        document.body.style.cursor = "pointer";
        this._displayAsHighlighted();
        this._showCheckMark();
        return this._displayImageZoomed();
      case Photo.currentMode !== "select":
        document.body.style.cursor = "pointer";
        this._displayAsHighlighted();
        this._showZoom();
        if (!this.isSelected) {
          return this._displayCheckMarkAsMouseOver();
        }
        break;
      case Photo.currentMode !== "edit":
        document.body.style.cursor = "grab";
        this._displayAsHighlighted();
        return this._showCheckMark();
    }
  };

  Photo.prototype._doMouseOut = function() {
    document.body.style.cursor = "auto";
    switch (false) {
      case Photo.currentMode !== "view":
        this._displayAsNotHighlighted();
        this._hideCheckMark();
        return this._displayImageNotZoomed();
      case Photo.currentMode !== "select":
        this._displayAsNotHighlighted();
        this._hideZoom();
        if (!this.isSelected) {
          return this._displayCheckMarkAsNotSelected();
        }
        break;
      case Photo.currentMode !== "edit":
        this._displayAsNotHighlighted();
        return this._hideCheckMark();
    }
  };

  Photo.prototype._doClick = function() {
    switch (false) {
      case Photo.currentMode !== "view":
        return Photo.viewPhoto(this);
      default:
        return this._toggle();
    }
  };

  Photo.prototype._doCheckMarkMouseOver = function() {
    document.body.style.cursor = "pointer";
    switch (false) {
      case Photo.currentMode !== "view":
        return this._displayCheckMarkAsMouseOver();
      case Photo.currentMode !== "edit":
        return this._displayCheckMarkAsSelected();
    }
  };

  Photo.prototype._doCheckMarkMouseOut = function() {
    switch (false) {
      case Photo.currentMode !== "view":
        return this._displayCheckMarkAsMouseOut();
      case Photo.currentMode !== "edit":
        document.body.style.cursor = "grab";
        return this._displayCheckMarkAsMouseOut();
    }
  };

  Photo.prototype._doCheckMarkClick = function() {
    switch (false) {
      case Photo.currentMode !== "view":
        return this._toggle(true);
      case Photo.currentMode !== "select":
        return this._toggle(true);
      case Photo.currentMode !== "edit":
        return Photo.deletePhoto(this);
    }
  };

  Photo.prototype._doZoomMouseOver = function() {
    if (Photo.currentMode === "select") {
      return this._displayImageZoomed();
    }
  };

  Photo.prototype._doZoomMouseOut = function() {
    if (Photo.currentMode === "select") {
      return this._displayImageNotZoomed();
    }
  };

  Photo.prototype._doZoomClick = function() {
    if (Photo.currentMode === "select") {
      return Photo.viewPhoto(this);
    }
  };

  Photo.prototype._toggle = function(checkMarkWasClicked) {
    if (checkMarkWasClicked == null) {
      checkMarkWasClicked = false;
    }
    if (this.isSelected) {
      return this.removeFromSelection(checkMarkWasClicked);
    } else {
      return this.addToSelection();
    }
  };

  Photo.switchMode = function(mode, skip) {
    var i, len, photo, ref;
    if (mode == null) {
      mode = "view";
    }
    if (skip == null) {
      skip = null;
    }
    Photo.currentMode = mode;
    ref = Photo.set;
    for (i = 0, len = ref.length; i < len; i++) {
      photo = ref[i];
      if (photo !== skip) {
        switch (false) {
          case mode !== "view":
            photo._hideCheckMark();
            (function(photo) {
              return Utils.delay(0.5, function() {
                photo.layers.checkMarkIcon.html = Design.icon.tick;
                photo.layers.checkMarkBG.stateSwitch("default");
                return photo.layers.checkMarkIcon.stateSwitch("default");
              });
            })(photo);
            break;
          case mode !== "select":
            photo.layers.checkMarkIcon.html = Design.icon.tick;
            photo.layers.checkMarkBG.stateSwitch("hide");
            photo.layers.checkMarkIcon.stateSwitch("notSelected");
            photo._showCheckMark();
            break;
          case mode !== "edit":
            photo.layers.checkMarkIcon.html = Design.icon.cross;
            photo.layers.checkMarkBG.stateSwitch("default");
            photo.layers.checkMarkIcon.stateSwitch("mouseOut");
            photo._hideCheckMark();
        }
      }
    }
    return window.dispatchEvent(Photo.modeChangedEvent);
  };

  Photo.clearSelection = function() {
    var i, len, photo, ref;
    ref = Photo.selection;
    for (i = 0, len = ref.length; i < len; i++) {
      photo = ref[i];
      photo.isSelected = false;
      if (Photo.currentMode === "select") {
        photo._displayAsRegularNotSelected();
      } else {
        photo._displayAsEditNotSelected();
      }
    }
    return Photo.selection.splice(0, Photo.selection.length);
  };

  Photo.viewPhoto = function() {
    return null;
  };

  Photo.deletePhoto = function() {
    return null;
  };

  Photo.prototype._hideCheckMark = function() {
    return this.layers.checkMark.animate("default", {
      time: 0.5
    });
  };

  Photo.prototype._showCheckMark = function() {
    return this.layers.checkMark.animate("show", {
      time: 0.2
    });
  };

  Photo.prototype._hideZoom = function() {
    return this.layers.zoom.animate({
      opacity: 0,
      options: {
        time: 0.1
      }
    });
  };

  Photo.prototype._showZoom = function() {
    return this.layers.zoom.animate({
      opacity: 1,
      options: {
        time: 0.1
      }
    });
  };

  Photo.prototype._displayAsHighlighted = function() {
    if (Photo.currentMode === "edit" || !this.isSelected) {
      this.animate("highlighted", {
        time: 0.25
      });
      return this.animate({
        y: this.states["default"].y - 1,
        options: {
          time: 0.25
        }
      });
    }
  };

  Photo.prototype._displayAsNotHighlighted = function() {
    this.animate("notHighlighted", {
      time: 0.5
    });
    return this.animate({
      y: this.states["default"].y,
      options: {
        time: 0.5
      }
    });
  };

  Photo.prototype._displayImageZoomed = function() {
    return this.layers.image.animate({
      scale: Photo._ZOOM_SCALE,
      options: {
        time: 0.25
      }
    });
  };

  Photo.prototype._displayImageNotZoomed = function() {
    return this.layers.image.animate({
      scale: 1,
      options: {
        time: 0.5
      }
    });
  };

  Photo.prototype._displayAsRegularSelected = function() {
    this._displayAsNotHighlighted();
    return this.layers.image.animate({
      opacity: Photo._SELECTED_OPACITY,
      scale: 1,
      options: {
        time: 0.5
      }
    });
  };

  Photo.prototype._displayAsRegularNotSelected = function() {
    this._displayAsHighlighted();
    if (Photo.currentMode === "select") {
      return this.layers.image.animate({
        opacity: 1,
        scale: 1,
        options: {
          time: 0.1
        }
      });
    } else {
      return this.layers.image.animate({
        opacity: 1,
        scale: Photo._ZOOM_SCALE,
        options: {
          time: 0.1
        }
      });
    }
  };

  Photo.prototype._displayAsEditSelected = function() {
    return this.style = Design.style.outline;
  };

  Photo.prototype._displayAsEditNotSelected = function() {
    return this.style = Design.style.noOutline;
  };

  Photo.prototype._displayCheckMarkAsMouseOver = function() {
    this.layers.checkMarkBG.animate("hide", {
      time: 0.2
    });
    return this.layers.checkMarkIcon.animate("mouseOver", {
      time: 0.2
    });
  };

  Photo.prototype._displayCheckMarkAsMouseOut = function() {
    this.layers.checkMarkBG.animate("default", {
      time: 0.2
    });
    return this.layers.checkMarkIcon.animate("mouseOut", {
      time: 0.2
    });
  };

  Photo.prototype._displayCheckMarkAsSelected = function() {
    this.layers.checkMarkBG.animate("hide", {
      time: 0.2
    });
    return this.layers.checkMarkIcon.animate("selected", {
      time: 0.2
    });
  };

  Photo.prototype._displayCheckMarkAsNotSelected = function() {
    this.layers.checkMarkBG.animate("hide", {
      time: 0.2
    });
    return this.layers.checkMarkIcon.animate("notSelected", {
      time: 0.2
    });
  };

  Photo.prototype._doDisplayAsSelected = function() {
    if (Photo.currentMode === "edit") {
      return this._displayAsEditSelected();
    } else {
      this._displayAsRegularSelected();
      this._displayCheckMarkAsSelected();
      return this._showZoom();
    }
  };

  Photo.prototype._doDisplayAsNotSelected = function(checkMarkWasClicked) {
    if (checkMarkWasClicked == null) {
      checkMarkWasClicked = false;
    }
    if (Photo.currentMode === "edit") {
      return this._displayAsEditNotSelected();
    } else {
      this._displayAsRegularNotSelected();
      if (checkMarkWasClicked || Photo.currentMode === "select") {
        return this._displayCheckMarkAsMouseOver();
      } else {
        return this._displayCheckMarkAsMouseOut();
      }
    }
  };

  Photo.prototype.hideControls = function() {
    this._hideCheckMark();
    return this._hideZoom();
  };

  Photo.prototype.removeFromSelection = function(checkMarkWasClicked) {
    var index;
    if (checkMarkWasClicked == null) {
      checkMarkWasClicked = false;
    }
    this.isSelected = false;
    index = Photo.selection.indexOf(this);
    Photo.selection.splice(index, 1);
    if (Photo.selection.length === 0 && Photo.currentMode === "select") {
      Photo.switchMode("view", this);
      this._hideZoom();
    }
    this._doDisplayAsNotSelected(checkMarkWasClicked);
    return window.dispatchEvent(Photo.selectionChangedEvent);
  };

  Photo.prototype.addToSelection = function() {
    this.isSelected = true;
    Photo.selection.push(this);
    if (Photo.currentMode === "view") {
      Photo.switchMode("select", this);
    }
    this._doDisplayAsSelected();
    return window.dispatchEvent(Photo.selectionChangedEvent);
  };

  Photo.prototype.animateDefault = function(options) {
    Utils.animateDefaultFrame(this, options);
    Utils.animateDefaultSize(this.layers.image, options);
    this.layers.zoom.stateSwitch("default");
    return this.layers.checkMark.stateSwitch("default");
  };

  Photo.prototype.switchDefault = function() {
    this.stateSwitch("default");
    this.layers.image.stateSwitch("default");
    this.layers.zoom.stateSwitch("default");
    return this.layers.checkMark.stateSwitch("default");
  };

  Photo.prototype.resetDefaultFrame = function(frame) {
    var height, width;
    _.merge(this.states["default"], frame);
    width = this.states["default"].width;
    height = this.states["default"].height;
    this.layers.image.states["default"].width = width;
    this.layers.image.states["default"].height = height;
    Utils.alignDefault.bottom(this.layers.zoom);
    return Utils.alignDefault.right(this.layers.checkMark, -12);
  };

  return Photo;

})(Layer);


},{"Design":"Design","myUtils":"myUtils"}],"input":[function(require,module,exports){
var wrapInput,
  bind = function(fn, me){ return function(){ return fn.apply(me, arguments); }; },
  extend = function(child, parent) { for (var key in parent) { if (hasProp.call(parent, key)) child[key] = parent[key]; } function ctor() { this.constructor = child; } ctor.prototype = parent.prototype; child.prototype = new ctor(); child.__super__ = parent.prototype; return child; },
  hasProp = {}.hasOwnProperty;

Events.EnterKey = "EnterKey";

Events.SpaceKey = "SpaceKey";

Events.BackspaceKey = "BackspaceKey";

Events.CapsLockKey = "CapsLockKey";

Events.ShiftKey = "ShiftKey";

Events.ValueChange = "ValueChange";

Events.InputFocus = "InputFocus";

Events.InputBlur = "InputBlur";

exports.InputLayer = (function(superClass) {
  extend(InputLayer, superClass);

  function InputLayer(options) {
    var base, currentValue, property, textProperties, value;
    if (options == null) {
      options = {};
    }
    this._setTextProperties = bind(this._setTextProperties, this);
    this._setPlaceholder = bind(this._setPlaceholder, this);
    _.defaults(options, {
      backgroundColor: "#FFF",
      width: 375,
      height: 60,
      padding: {
        left: 20
      },
      text: "Type something...",
      fontSize: 40,
      fontWeight: 300
    });
    if (options.multiLine) {
      if ((base = options.padding).top == null) {
        base.top = 20;
      }
    }
    this._inputElement = document.createElement("input");
    this._inputElement.style.position = "absolute";
    InputLayer.__super__.constructor.call(this, options);
    this._background = void 0;
    this._placeholder = void 0;
    this._isDesignLayer = false;
    this.input = new Layer({
      backgroundColor: "transparent",
      name: "input",
      width: this.width,
      height: this.height,
      parent: this
    });
    if (this.multiLine) {
      this._inputElement = document.createElement("textarea");
    }
    this.input._element.appendChild(this._inputElement);
    this._setTextProperties(this);
    this._inputElement.autocomplete = "off";
    this._inputElement.autocorrect = "off";
    this._inputElement.spellcheck = false;
    this._inputElement.className = "input" + this.id;
    textProperties = {
      text: this.text,
      fontFamily: this.fontFamily,
      fontSize: this.fontSize,
      lineHeight: this.lineHeight,
      fontWeight: this.fontWeight,
      color: this.color,
      backgroundColor: this.backgroundColor,
      width: this.width,
      height: this.height,
      padding: this.padding,
      parent: this.parent
    };
    for (property in textProperties) {
      value = textProperties[property];
      this.on("change:" + property, (function(_this) {
        return function(value) {
          _this._elementHTML.children[0].textContent = "";
          if (_this._isDesignLayer) {
            return;
          }
          _this._setTextProperties(_this);
          return _this._setPlaceholderColor(_this._id, _this.color);
        };
      })(this));
    }
    this._setPlaceholder(this.text);
    this._setPlaceholderColor(this._id, this.color);
    this._elementHTML.children[0].textContent = "";
    this._isFocused = false;
    this._inputElement.onfocus = (function(_this) {
      return function(e) {
        if (_this.focusColor == null) {
          _this.focusColor = "#000";
        }
        _this.emit(Events.InputFocus, event);
        return _this._isFocused = true;
      };
    })(this);
    this._inputElement.onblur = (function(_this) {
      return function(e) {
        _this.emit(Events.InputBlur, event);
        return _this._isFocused = false;
      };
    })(this);
    currentValue = void 0;
    this._inputElement.onkeydown = (function(_this) {
      return function(e) {
        currentValue = _this.value;
        if (e.which === 20) {
          _this.emit(Events.CapsLockKey, event);
        }
        if (e.which === 16) {
          return _this.emit(Events.ShiftKey, event);
        }
      };
    })(this);
    this._inputElement.onkeyup = (function(_this) {
      return function(e) {
        if (currentValue !== _this.value) {
          _this.emit("change:value", _this.value);
          _this.emit(Events.ValueChange, _this.value);
        }
        if (e.which === 13) {
          _this.emit(Events.EnterKey, event);
        }
        if (e.which === 8) {
          _this.emit(Events.BackspaceKey, event);
        }
        if (e.which === 32) {
          _this.emit(Events.SpaceKey, event);
        }
        if (e.which === 20) {
          return _this.emit(Events.CapsLockKey, event);
        }
      };
    })(this);
  }

  InputLayer.prototype._setPlaceholder = function(text) {
    return this._inputElement.placeholder = text;
  };

  InputLayer.prototype._setPlaceholderColor = function(id, color) {
    return document.styleSheets[0].addRule(".input" + id + "::-webkit-input-placeholder", "color: " + color);
  };

  InputLayer.prototype._checkDevicePixelRatio = function() {
    var dpr, ratio;
    ratio = Screen.width / Framer.Device.screen.width;
    if (ratio === 0.5) {
      return 2;
    }
    if (Utils.isDesktop()) {
      if (ratio < 0.5 && ratio > 0.25) {
        dpr = 1 - ratio;
      } else if (ratio === 0.25) {
        dpr = 1 - (ratio * 2);
      } else {
        dpr = Utils.devicePixelRatio();
      }
      if (Framer.Device.deviceType === "fullscreen") {
        dpr = 2;
      }
    } else {
      if (ratio < 0.5 && ratio > 0.25) {
        dpr = 1 - ratio;
      } else if (ratio === 0.25) {
        dpr = 1 - (ratio * 2);
      } else if (ratio === 0.5) {
        dpr = 1;
      }
    }
    return dpr;
  };

  InputLayer.prototype._setTextProperties = function(layer) {
    var dpr, ref;
    dpr = this._checkDevicePixelRatio();
    if (!this._isDesignLayer) {
      this._inputElement.style.fontFamily = layer.fontFamily;
      this._inputElement.style.fontSize = (layer.fontSize / dpr) + "px";
      this._inputElement.style.fontWeight = (ref = layer.fontWeight) != null ? ref : "normal";
      this._inputElement.style.paddingTop = (layer.padding.top * 2 / dpr) + "px";
      this._inputElement.style.paddingRight = (layer.padding.bottom * 2 / dpr) + "px";
      this._inputElement.style.paddingBottom = (layer.padding.right * 2 / dpr) + "px";
      this._inputElement.style.paddingLeft = (layer.padding.left * 2 / dpr) + "px";
    }
    this._inputElement.style.width = ((layer.width - layer.padding.left * 2) * 2 / dpr) + "px";
    this._inputElement.style.height = (layer.height * 2 / dpr) + "px";
    this._inputElement.style.outline = "none";
    this._inputElement.style.backgroundColor = "transparent";
    this._inputElement.style.cursor = "auto";
    this._inputElement.style.webkitAppearance = "none";
    this._inputElement.style.resize = "none";
    this._inputElement.style.overflow = "hidden";
    return this._inputElement.style.webkitFontSmoothing = "antialiased";
  };

  InputLayer.prototype.addBackgroundLayer = function(layer) {
    this._background = layer;
    this._background.parent = this;
    this._background.name = "background";
    this._background.x = this._background.y = 0;
    this._background._element.appendChild(this._inputElement);
    return this._background;
  };

  InputLayer.prototype.addPlaceHolderLayer = function(layer) {
    var dpr;
    this._isDesignLayer = true;
    this._inputElement.className = "input" + layer.id;
    this.padding = {
      left: 0,
      top: 0
    };
    this._setPlaceholder(layer.text);
    this._setTextProperties(layer);
    this._setPlaceholderColor(layer.id, layer.color);
    this.on("change:color", (function(_this) {
      return function() {
        return _this._setPlaceholderColor(layer.id, _this.color);
      };
    })(this));
    layer.visible = false;
    this._elementHTML.children[0].textContent = "";
    dpr = this._checkDevicePixelRatio();
    this._inputElement.style.fontSize = (layer.fontSize * 2 / dpr) + "px";
    this._inputElement.style.paddingTop = (layer.y * 2 / dpr) + "px";
    this._inputElement.style.paddingLeft = (layer.x * 2 / dpr) + "px";
    this._inputElement.style.width = ((this._background.width - layer.x * 2) * 2 / dpr) + "px";
    if (this.multiLine) {
      this._inputElement.style.height = (this._background.height * 2 / dpr) + "px";
    }
    this.on("change:padding", (function(_this) {
      return function() {
        _this._inputElement.style.paddingTop = (_this.padding.top * 2 / dpr) + "px";
        return _this._inputElement.style.paddingLeft = (_this.padding.left * 2 / dpr) + "px";
      };
    })(this));
    return this._placeholder;
  };

  InputLayer.prototype.focus = function() {
    return this._inputElement.focus();
  };

  InputLayer.define("value", {
    get: function() {
      return this._inputElement.value;
    },
    set: function(value) {
      return this._inputElement.value = value;
    }
  });

  InputLayer.define("focusColor", {
    get: function() {
      return this._inputElement.style.color;
    },
    set: function(value) {
      return this._inputElement.style.color = value;
    }
  });

  InputLayer.define("multiLine", InputLayer.simpleProperty("multiLine", false));

  InputLayer.wrap = function(background, placeholder, options) {
    return wrapInput(new this(options), background, placeholder, options);
  };

  InputLayer.prototype.onEnterKey = function(cb) {
    return this.on(Events.EnterKey, cb);
  };

  InputLayer.prototype.onSpaceKey = function(cb) {
    return this.on(Events.SpaceKey, cb);
  };

  InputLayer.prototype.onBackspaceKey = function(cb) {
    return this.on(Events.BackspaceKey, cb);
  };

  InputLayer.prototype.onCapsLockKey = function(cb) {
    return this.on(Events.CapsLockKey, cb);
  };

  InputLayer.prototype.onShiftKey = function(cb) {
    return this.on(Events.ShiftKey, cb);
  };

  InputLayer.prototype.onValueChange = function(cb) {
    return this.on(Events.ValueChange, cb);
  };

  InputLayer.prototype.onInputFocus = function(cb) {
    return this.on(Events.InputFocus, cb);
  };

  InputLayer.prototype.onInputBlur = function(cb) {
    return this.on(Events.InputBlur, cb);
  };

  return InputLayer;

})(TextLayer);

wrapInput = function(instance, background, placeholder) {
  var input, ref;
  if (!(background instanceof Layer)) {
    throw new Error("InputLayer expects a background layer.");
  }
  if (!(placeholder instanceof TextLayer)) {
    throw new Error("InputLayer expects a text layer.");
  }
  input = instance;
  if (input.__framerInstanceInfo == null) {
    input.__framerInstanceInfo = {};
  }
  if ((ref = input.__framerInstanceInfo) != null) {
    ref.name = instance.constructor.name;
  }
  input.frame = background.frame;
  input.parent = background.parent;
  input.index = background.index;
  input.addBackgroundLayer(background);
  input.addPlaceHolderLayer(placeholder);
  return input;
};


},{}],"myModule":[function(require,module,exports){
exports.myVar = "myVariable";

exports.myFunction = function() {
  return print("myFunction is running");
};

exports.myArray = [1, 2, 3];


},{}],"myUtils":[function(require,module,exports){
Utils.doWhile = function(condition, doFunction) {
  if (condition() === true) {
    doFunction();
    return Utils.doWhile(condition, doFunction);
  }
};

Utils.compareIndexAscending = function(a, b) {
  return a.index - b.index;
};

Utils.eventPointInScreen = function(event) {
  var point;
  point = {
    x: event.x,
    y: event.y
  };
  return Canvas.convertPointToScreen(point);
};

Utils.column = {
  numberOfColumns: 12,
  totalWidth: 1440,
  gutterWidth: 32,
  gutterOnOutside: true,
  setParameters: function(options) {
    return _.merge(this, options);
  },
  margin: function() {
    if (this.gutterOnOutside) {
      return this.gutterWidth / 2;
    } else {
      return 0;
    }
  },
  widthPlusGutter: function() {
    if (this.gutterOnOutside) {
      return this.totalWidth / this.numberOfColumns;
    } else {
      return (this.totalWidth + this.gutterWidth) / this.numberOfColumns;
    }
  },
  x: function(columnPosition) {
    var margin, offset;
    if (columnPosition == null) {
      columnPosition = 1;
    }
    margin = this.margin();
    if (this.totalWidth < Screen.width) {
      offset = (Screen.width - this.totalWidth) / 2 + margin;
    } else {
      offset = margin;
    }
    return (columnPosition - 1) * this.widthPlusGutter() + offset;
  },
  maxX: function(columnPosition) {
    if (columnPosition == null) {
      columnPosition = 1;
    }
    return this.x(columnPosition) + this.widthPlusGutter() - this.gutterWidth;
  },
  span: function(numberOfColumns) {
    return this.widthPlusGutter() * numberOfColumns - this.gutterWidth;
  }
};

Utils.alignDefault = {
  right: function(layer, offset) {
    if (offset == null) {
      offset = 0;
    }
    return layer.states["default"].x = layer.parent.states["default"].width - layer.states["default"].width + offset;
  },
  bottom: function(layer, offset) {
    if (offset == null) {
      offset = 0;
    }
    return layer.states["default"].y = layer.parent.states["default"].height - layer.states["default"].height + offset;
  }
};

Utils.animateDefaultFrame = function(layer, options) {
  layer.animate({
    x: layer.states["default"].x,
    options: options
  });
  layer.animate({
    y: layer.states["default"].y,
    options: options
  });
  return layer.animate({
    width: layer.states["default"].width,
    height: layer.states["default"].height,
    options: options
  });
};

Utils.animateDefaultSize = function(layer, options) {
  return layer.animate({
    width: layer.states["default"].width,
    height: layer.states["default"].height,
    options: options
  });
};

Utils.animateDefaultPoint = function(layer, options) {
  return layer.animate({
    x: layer.states["default"].x,
    y: layer.states["default"].y,
    options: options
  });
};


},{}]},{},[])
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZnJhbWVyLm1vZHVsZXMuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uLy4uL1VzZXJzL2dpbGVzL0RvY3VtZW50cy9Qb3J0Zm9saW8vV2Vic2l0ZS9Qcm90b3R5cGVzL0lyaXN0YSBBbGJ1bSBHcmlkLmZyYW1lci9tb2R1bGVzL215VXRpbHMuY29mZmVlIiwiLi4vLi4vLi4vLi4vLi4vVXNlcnMvZ2lsZXMvRG9jdW1lbnRzL1BvcnRmb2xpby9XZWJzaXRlL1Byb3RvdHlwZXMvSXJpc3RhIEFsYnVtIEdyaWQuZnJhbWVyL21vZHVsZXMvbXlNb2R1bGUuY29mZmVlIiwiLi4vLi4vLi4vLi4vLi4vVXNlcnMvZ2lsZXMvRG9jdW1lbnRzL1BvcnRmb2xpby9XZWJzaXRlL1Byb3RvdHlwZXMvSXJpc3RhIEFsYnVtIEdyaWQuZnJhbWVyL21vZHVsZXMvaW5wdXQuY29mZmVlIiwiLi4vLi4vLi4vLi4vLi4vVXNlcnMvZ2lsZXMvRG9jdW1lbnRzL1BvcnRmb2xpby9XZWJzaXRlL1Byb3RvdHlwZXMvSXJpc3RhIEFsYnVtIEdyaWQuZnJhbWVyL21vZHVsZXMvUGhvdG8uY29mZmVlIiwiLi4vLi4vLi4vLi4vLi4vVXNlcnMvZ2lsZXMvRG9jdW1lbnRzL1BvcnRmb2xpby9XZWJzaXRlL1Byb3RvdHlwZXMvSXJpc3RhIEFsYnVtIEdyaWQuZnJhbWVyL21vZHVsZXMvRGVzaWduLmNvZmZlZSIsIm5vZGVfbW9kdWxlcy9icm93c2VyLXBhY2svX3ByZWx1ZGUuanMiXSwic291cmNlc0NvbnRlbnQiOlsiIyBkb1doaWxlIHdpbGwgcmVjdXJzaXZlbHkgY2FsbCBpdHNlbGYgdW50aWwgdGhlIGNvbmRpdGlvbiBpcyBmYWxzZVxuVXRpbHMuZG9XaGlsZSA9IChjb25kaXRpb24sIGRvRnVuY3Rpb24pIC0+XG5cdGlmIGNvbmRpdGlvbigpIGlzIHRydWVcblx0XHRkb0Z1bmN0aW9uKClcblx0XHRVdGlscy5kb1doaWxlKGNvbmRpdGlvbiwgZG9GdW5jdGlvbilcblxuIyBTb3J0IGFycmF5IGJ5IGxvd2VzdC1pbmRleC1maXJzdCB3aXRoIGFycmF5LnNvcnQoY29tcGFyZUluZGV4QXNjZW5kaW5nKVxuVXRpbHMuY29tcGFyZUluZGV4QXNjZW5kaW5nID0gKGEsYikgLT5cblx0cmV0dXJuIGEuaW5kZXggLSBiLmluZGV4XG5cbiMgQ29udmVydCBldmVudCB4IGFuZCB5IHRvIHBvaW50IGluIHNjcmVlblxuVXRpbHMuZXZlbnRQb2ludEluU2NyZWVuID0gKGV2ZW50KSAtPlxuXHRwb2ludCA9XG5cdFx0eDogZXZlbnQueFxuXHRcdHk6IGV2ZW50Lnlcblx0cmV0dXJuIENhbnZhcy5jb252ZXJ0UG9pbnRUb1NjcmVlbihwb2ludClcblxuIyBDYWxjdWxhdGUgY29sdW1uIHZhbHVlc1xuVXRpbHMuY29sdW1uID1cblx0bnVtYmVyT2ZDb2x1bW5zOiAxMlxuXHR0b3RhbFdpZHRoOiAxNDQwXG5cdGd1dHRlcldpZHRoOiAzMlxuXHRndXR0ZXJPbk91dHNpZGU6IHRydWVcblxuXHRzZXRQYXJhbWV0ZXJzOiAob3B0aW9ucykgLT5cblx0XHRfLm1lcmdlIHRoaXMsIG9wdGlvbnNcblxuXHRtYXJnaW46IC0+XG5cdFx0aWYgQGd1dHRlck9uT3V0c2lkZVxuXHRcdFx0cmV0dXJuIEBndXR0ZXJXaWR0aCAvIDJcblx0XHRlbHNlXG5cdFx0XHRyZXR1cm4gMFxuXG5cdHdpZHRoUGx1c0d1dHRlcjogLT5cblx0XHRpZiBAZ3V0dGVyT25PdXRzaWRlXG5cdFx0XHRyZXR1cm4gQHRvdGFsV2lkdGggLyBAbnVtYmVyT2ZDb2x1bW5zXG5cdFx0ZWxzZVxuXHRcdFx0cmV0dXJuIChAdG90YWxXaWR0aCArIEBndXR0ZXJXaWR0aCkgLyBAbnVtYmVyT2ZDb2x1bW5zXG5cblx0eDogKGNvbHVtblBvc2l0aW9uID0gMSkgLT5cblx0XHRtYXJnaW4gPSBAbWFyZ2luKClcblxuXHRcdGlmIEB0b3RhbFdpZHRoIDwgU2NyZWVuLndpZHRoXG5cdFx0XHRvZmZzZXQgPSAoU2NyZWVuLndpZHRoIC0gQHRvdGFsV2lkdGgpIC8gMiArIG1hcmdpblxuXHRcdGVsc2Vcblx0XHRcdG9mZnNldCA9IG1hcmdpblxuXG5cdFx0cmV0dXJuIChjb2x1bW5Qb3NpdGlvbiAtIDEpICogQHdpZHRoUGx1c0d1dHRlcigpICsgb2Zmc2V0XG5cblx0bWF4WDogKGNvbHVtblBvc2l0aW9uID0gMSkgLT5cblx0XHRyZXR1cm4gQHgoY29sdW1uUG9zaXRpb24pICsgQHdpZHRoUGx1c0d1dHRlcigpIC0gQGd1dHRlcldpZHRoXG5cblx0c3BhbjogKG51bWJlck9mQ29sdW1ucykgLT5cblx0XHRyZXR1cm4gQHdpZHRoUGx1c0d1dHRlcigpICogbnVtYmVyT2ZDb2x1bW5zIC0gQGd1dHRlcldpZHRoXG5cbiMgU2V0IGRlZmF1bHQgc3RhdGUgb2YgbGF5ZXIgdG8gYWxpZ24gd2l0aCBkZWZhbHQgc3RhdGUgb2YgcGFyZW50XG5VdGlscy5hbGlnbkRlZmF1bHQgPVxuXHRyaWdodDogKGxheWVyLCBvZmZzZXQgPSAwKSAtPlxuXHRcdGxheWVyLnN0YXRlcy5kZWZhdWx0LnggPSBsYXllci5wYXJlbnQuc3RhdGVzLmRlZmF1bHQud2lkdGggLSBsYXllci5zdGF0ZXMuZGVmYXVsdC53aWR0aCArIG9mZnNldFxuXHRib3R0b206IChsYXllciwgb2Zmc2V0ID0gMCkgLT5cblx0XHRsYXllci5zdGF0ZXMuZGVmYXVsdC55ID0gbGF5ZXIucGFyZW50LnN0YXRlcy5kZWZhdWx0LmhlaWdodCAtIGxheWVyLnN0YXRlcy5kZWZhdWx0LmhlaWdodCArIG9mZnNldFxuXG5VdGlscy5hbmltYXRlRGVmYXVsdEZyYW1lID0gKGxheWVyLCBvcHRpb25zKSAtPlxuXHRsYXllci5hbmltYXRlXG5cdFx0eDogbGF5ZXIuc3RhdGVzLmRlZmF1bHQueFxuXHRcdG9wdGlvbnM6IG9wdGlvbnNcblx0bGF5ZXIuYW5pbWF0ZVxuXHRcdHk6IGxheWVyLnN0YXRlcy5kZWZhdWx0Lnlcblx0XHRvcHRpb25zOiBvcHRpb25zXG5cdGxheWVyLmFuaW1hdGVcblx0XHR3aWR0aDogbGF5ZXIuc3RhdGVzLmRlZmF1bHQud2lkdGhcblx0XHRoZWlnaHQ6IGxheWVyLnN0YXRlcy5kZWZhdWx0LmhlaWdodFxuXHRcdG9wdGlvbnM6IG9wdGlvbnNcblxuVXRpbHMuYW5pbWF0ZURlZmF1bHRTaXplID0gKGxheWVyLCBvcHRpb25zKSAtPlxuXHRsYXllci5hbmltYXRlXG5cdFx0d2lkdGg6IGxheWVyLnN0YXRlcy5kZWZhdWx0LndpZHRoXG5cdFx0aGVpZ2h0OiBsYXllci5zdGF0ZXMuZGVmYXVsdC5oZWlnaHRcblx0XHRvcHRpb25zOiBvcHRpb25zXG5cblV0aWxzLmFuaW1hdGVEZWZhdWx0UG9pbnQgPSAobGF5ZXIsIG9wdGlvbnMpIC0+XG5cdGxheWVyLmFuaW1hdGVcblx0XHR4OiBsYXllci5zdGF0ZXMuZGVmYXVsdC54XG5cdFx0eTogbGF5ZXIuc3RhdGVzLmRlZmF1bHQueVxuXHRcdG9wdGlvbnM6IG9wdGlvbnNcbiIsIiMgQWRkIHRoZSBmb2xsb3dpbmcgbGluZSB0byB5b3VyIHByb2plY3QgaW4gRnJhbWVyIFN0dWRpby4gXG4jIG15TW9kdWxlID0gcmVxdWlyZSBcIm15TW9kdWxlXCJcbiMgUmVmZXJlbmNlIHRoZSBjb250ZW50cyBieSBuYW1lLCBsaWtlIG15TW9kdWxlLm15RnVuY3Rpb24oKSBvciBteU1vZHVsZS5teVZhclxuXG5leHBvcnRzLm15VmFyID0gXCJteVZhcmlhYmxlXCJcblxuZXhwb3J0cy5teUZ1bmN0aW9uID0gLT5cblx0cHJpbnQgXCJteUZ1bmN0aW9uIGlzIHJ1bm5pbmdcIlxuXG5leHBvcnRzLm15QXJyYXkgPSBbMSwgMiwgM10iLCJFdmVudHMuRW50ZXJLZXkgPSBcIkVudGVyS2V5XCJcbkV2ZW50cy5TcGFjZUtleSA9IFwiU3BhY2VLZXlcIlxuRXZlbnRzLkJhY2tzcGFjZUtleSA9IFwiQmFja3NwYWNlS2V5XCJcbkV2ZW50cy5DYXBzTG9ja0tleSA9IFwiQ2Fwc0xvY2tLZXlcIlxuRXZlbnRzLlNoaWZ0S2V5ID0gXCJTaGlmdEtleVwiXG5FdmVudHMuVmFsdWVDaGFuZ2UgPSBcIlZhbHVlQ2hhbmdlXCJcbkV2ZW50cy5JbnB1dEZvY3VzID0gXCJJbnB1dEZvY3VzXCJcbkV2ZW50cy5JbnB1dEJsdXIgPSBcIklucHV0Qmx1clwiXG5cbmNsYXNzIGV4cG9ydHMuSW5wdXRMYXllciBleHRlbmRzIFRleHRMYXllclxuXG5cdGNvbnN0cnVjdG9yOiAob3B0aW9ucz17fSkgLT5cblxuXHRcdF8uZGVmYXVsdHMgb3B0aW9ucyxcblx0XHRcdGJhY2tncm91bmRDb2xvcjogXCIjRkZGXCJcblx0XHRcdHdpZHRoOiAzNzVcblx0XHRcdGhlaWdodDogNjBcblx0XHRcdHBhZGRpbmc6XG5cdFx0XHRcdGxlZnQ6IDIwXG5cdFx0XHR0ZXh0OiBcIlR5cGUgc29tZXRoaW5nLi4uXCJcblx0XHRcdGZvbnRTaXplOiA0MFxuXHRcdFx0Zm9udFdlaWdodDogMzAwXG5cblx0XHRpZiBvcHRpb25zLm11bHRpTGluZVxuXHRcdFx0b3B0aW9ucy5wYWRkaW5nLnRvcCA/PSAyMFxuXG5cdFx0QF9pbnB1dEVsZW1lbnQgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwiaW5wdXRcIilcblx0XHRAX2lucHV0RWxlbWVudC5zdHlsZS5wb3NpdGlvbiA9IFwiYWJzb2x1dGVcIlxuXG5cdFx0c3VwZXIgb3B0aW9uc1xuXG5cdFx0IyBHbG9iYWxzXG5cdFx0QF9iYWNrZ3JvdW5kID0gdW5kZWZpbmVkXG5cdFx0QF9wbGFjZWhvbGRlciA9IHVuZGVmaW5lZFxuXHRcdEBfaXNEZXNpZ25MYXllciA9IGZhbHNlXG5cblx0XHQjIExheWVyIGNvbnRhaW5pbmcgaW5wdXQgZWxlbWVudFxuXHRcdEBpbnB1dCA9IG5ldyBMYXllclxuXHRcdFx0YmFja2dyb3VuZENvbG9yOiBcInRyYW5zcGFyZW50XCJcblx0XHRcdG5hbWU6IFwiaW5wdXRcIlxuXHRcdFx0d2lkdGg6IEB3aWR0aFxuXHRcdFx0aGVpZ2h0OiBAaGVpZ2h0XG5cdFx0XHRwYXJlbnQ6IEBcblxuXHRcdCMgVGV4dCBhcmVhXG5cdFx0aWYgQG11bHRpTGluZVxuXHRcdFx0QF9pbnB1dEVsZW1lbnQgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwidGV4dGFyZWFcIilcblxuXHRcdCMgQXBwZW5kIGVsZW1lbnRcblx0XHRAaW5wdXQuX2VsZW1lbnQuYXBwZW5kQ2hpbGQoQF9pbnB1dEVsZW1lbnQpXG5cblx0XHQjIE1hdGNoIFRleHRMYXllciBkZWZhdWx0cyBhbmQgdHlwZSBwcm9wZXJ0aWVzXG5cdFx0QF9zZXRUZXh0UHJvcGVydGllcyhAKVxuXG5cdFx0IyBTZXQgYXR0cmlidXRlc1xuXHRcdEBfaW5wdXRFbGVtZW50LmF1dG9jb21wbGV0ZSA9IFwib2ZmXCJcblx0XHRAX2lucHV0RWxlbWVudC5hdXRvY29ycmVjdCA9IFwib2ZmXCJcblx0XHRAX2lucHV0RWxlbWVudC5zcGVsbGNoZWNrID0gZmFsc2VcblxuXHRcdCMgVGhlIGlkIHNlcnZlcyB0byBkaWZmZXJlbnRpYXRlIG11bHRpcGxlIGlucHV0IGVsZW1lbnRzIGZyb20gb25lIGFub3RoZXIuXG5cdFx0IyBUbyBhbGxvdyBzdHlsaW5nIHRoZSBwbGFjZWhvbGRlciBjb2xvcnMgb2Ygc2VwZXJhdGUgZWxlbWVudHMuXG5cdFx0QF9pbnB1dEVsZW1lbnQuY2xhc3NOYW1lID0gXCJpbnB1dFwiICsgQGlkXG5cblx0XHQjIEFsbCBpbmhlcml0ZWQgcHJvcGVydGllc1xuXHRcdHRleHRQcm9wZXJ0aWVzID1cblx0XHRcdHtAdGV4dCwgQGZvbnRGYW1pbHksIEBmb250U2l6ZSwgQGxpbmVIZWlnaHQsIEBmb250V2VpZ2h0LCBAY29sb3IsIEBiYWNrZ3JvdW5kQ29sb3IsIEB3aWR0aCwgQGhlaWdodCwgQHBhZGRpbmcsIEBwYXJlbnR9XG5cblx0XHRmb3IgcHJvcGVydHksIHZhbHVlIG9mIHRleHRQcm9wZXJ0aWVzXG5cblx0XHRcdEBvbiBcImNoYW5nZToje3Byb3BlcnR5fVwiLCAodmFsdWUpID0+XG5cdFx0XHRcdCMgUmVzZXQgdGV4dExheWVyIGNvbnRlbnRzXG5cdFx0XHRcdEBfZWxlbWVudEhUTUwuY2hpbGRyZW5bMF0udGV4dENvbnRlbnQgPSBcIlwiXG5cblx0XHRcdFx0cmV0dXJuIGlmIEBfaXNEZXNpZ25MYXllclxuXHRcdFx0XHRAX3NldFRleHRQcm9wZXJ0aWVzKEApXG5cdFx0XHRcdEBfc2V0UGxhY2Vob2xkZXJDb2xvcihAX2lkLCBAY29sb3IpXG5cblxuXHRcdCMgU2V0IGRlZmF1bHQgcGxhY2Vob2xkZXJcblx0XHRAX3NldFBsYWNlaG9sZGVyKEB0ZXh0KVxuXHRcdEBfc2V0UGxhY2Vob2xkZXJDb2xvcihAX2lkLCBAY29sb3IpXG5cblx0XHQjIFJlc2V0IHRleHRMYXllciBjb250ZW50c1xuXHRcdEBfZWxlbWVudEhUTUwuY2hpbGRyZW5bMF0udGV4dENvbnRlbnQgPSBcIlwiXG5cblx0XHQjIENoZWNrIGlmIGluIGZvY3VzXG5cdFx0QF9pc0ZvY3VzZWQgPSBmYWxzZVxuXG5cdFx0IyBEZWZhdWx0IGZvY3VzIGludGVyYWN0aW9uXG5cdFx0QF9pbnB1dEVsZW1lbnQub25mb2N1cyA9IChlKSA9PlxuXG5cdFx0XHRAZm9jdXNDb2xvciA/PSBcIiMwMDBcIlxuXG5cdFx0XHQjIEVtaXQgZm9jdXMgZXZlbnRcblx0XHRcdEBlbWl0KEV2ZW50cy5JbnB1dEZvY3VzLCBldmVudClcblxuXHRcdFx0QF9pc0ZvY3VzZWQgPSB0cnVlXG5cblx0XHQjIEVtaXQgYmx1ciBldmVudFxuXHRcdEBfaW5wdXRFbGVtZW50Lm9uYmx1ciA9IChlKSA9PlxuXHRcdFx0QGVtaXQoRXZlbnRzLklucHV0Qmx1ciwgZXZlbnQpXG5cblx0XHRcdEBfaXNGb2N1c2VkID0gZmFsc2VcblxuXHRcdCMgVG8gZmlsdGVyIGlmIHZhbHVlIGNoYW5nZWQgbGF0ZXJcblx0XHRjdXJyZW50VmFsdWUgPSB1bmRlZmluZWRcblxuXHRcdCMgU3RvcmUgY3VycmVudCB2YWx1ZVxuXHRcdEBfaW5wdXRFbGVtZW50Lm9ua2V5ZG93biA9IChlKSA9PlxuXHRcdFx0Y3VycmVudFZhbHVlID0gQHZhbHVlXG5cblx0XHRcdCMgSWYgY2FwcyBsb2NrIGtleSBpcyBwcmVzc2VkIGRvd25cblx0XHRcdGlmIGUud2hpY2ggaXMgMjBcblx0XHRcdFx0QGVtaXQoRXZlbnRzLkNhcHNMb2NrS2V5LCBldmVudClcblxuXHRcdFx0IyBJZiBzaGlmdCBrZXkgaXMgcHJlc3NlZFxuXHRcdFx0aWYgZS53aGljaCBpcyAxNlxuXHRcdFx0XHRAZW1pdChFdmVudHMuU2hpZnRLZXksIGV2ZW50KVxuXG5cdFx0QF9pbnB1dEVsZW1lbnQub25rZXl1cCA9IChlKSA9PlxuXG5cdFx0XHRpZiBjdXJyZW50VmFsdWUgaXNudCBAdmFsdWVcblx0XHRcdFx0QGVtaXQoXCJjaGFuZ2U6dmFsdWVcIiwgQHZhbHVlKVxuXHRcdFx0XHRAZW1pdChFdmVudHMuVmFsdWVDaGFuZ2UsIEB2YWx1ZSlcblxuXHRcdFx0IyBJZiBlbnRlciBrZXkgaXMgcHJlc3NlZFxuXHRcdFx0aWYgZS53aGljaCBpcyAxM1xuXHRcdFx0XHRAZW1pdChFdmVudHMuRW50ZXJLZXksIGV2ZW50KVxuXG5cdFx0XHQjIElmIGJhY2tzcGFjZSBrZXkgaXMgcHJlc3NlZFxuXHRcdFx0aWYgZS53aGljaCBpcyA4XG5cdFx0XHRcdEBlbWl0KEV2ZW50cy5CYWNrc3BhY2VLZXksIGV2ZW50KVxuXG5cdFx0XHQjIElmIHNwYWNlIGtleSBpcyBwcmVzc2VkXG5cdFx0XHRpZiBlLndoaWNoIGlzIDMyXG5cdFx0XHRcdEBlbWl0KEV2ZW50cy5TcGFjZUtleSwgZXZlbnQpXG5cblx0XHRcdCMgSWYgY2FwcyBsb2NrIGtleSBpcyBwcmVzc2VkIHVwXG5cdFx0XHRpZiBlLndoaWNoIGlzIDIwXG5cdFx0XHRcdEBlbWl0KEV2ZW50cy5DYXBzTG9ja0tleSwgZXZlbnQpXG5cblx0X3NldFBsYWNlaG9sZGVyOiAodGV4dCkgPT5cblx0XHRAX2lucHV0RWxlbWVudC5wbGFjZWhvbGRlciA9IHRleHRcblxuXHRfc2V0UGxhY2Vob2xkZXJDb2xvcjogKGlkLCBjb2xvcikgLT5cblx0XHRkb2N1bWVudC5zdHlsZVNoZWV0c1swXS5hZGRSdWxlKFwiLmlucHV0I3tpZH06Oi13ZWJraXQtaW5wdXQtcGxhY2Vob2xkZXJcIiwgXCJjb2xvcjogI3tjb2xvcn1cIilcblxuXHRfY2hlY2tEZXZpY2VQaXhlbFJhdGlvOiAtPlxuXHRcdHJhdGlvID0gKFNjcmVlbi53aWR0aCAvIEZyYW1lci5EZXZpY2Uuc2NyZWVuLndpZHRoKVxuXHRcdGlmIFV0aWxzLmlzRGVza3RvcCgpXG5cdFx0XHQjIEAzeFxuXHRcdFx0aWYgcmF0aW8gPCAwLjUgYW5kIHJhdGlvID4gMC4yNVxuXHRcdFx0XHRkcHIgPSAxIC0gcmF0aW9cblx0XHRcdCMgQDR4XG5cdFx0XHRlbHNlIGlmIHJhdGlvIGlzIDAuMjVcblx0XHRcdFx0ZHByID0gMSAtIChyYXRpbyAqIDIpXG5cdFx0XHQjIEAxeCwgQDJ4XG5cdFx0XHRlbHNlXG5cdFx0XHRcdGRwciA9IFV0aWxzLmRldmljZVBpeGVsUmF0aW8oKVxuXHRcdFx0aWYgRnJhbWVyLkRldmljZS5kZXZpY2VUeXBlIGlzIFwiZnVsbHNjcmVlblwiXG5cdFx0XHRcdGRwciA9IDJcblx0XHRlbHNlXG5cdFx0XHQjIEAzeFxuXHRcdFx0aWYgcmF0aW8gPCAwLjUgYW5kIHJhdGlvID4gMC4yNVxuXHRcdFx0XHRkcHIgPSAxIC0gcmF0aW9cblx0XHRcdCMgQDR4XG5cdFx0XHRlbHNlIGlmIHJhdGlvIGlzIDAuMjVcblx0XHRcdFx0ZHByID0gMSAtIChyYXRpbyAqIDIpXG5cdFx0XHQjIEAxeCwgQDJ4XG5cdFx0XHRlbHNlIGlmIHJhdGlvIGlzIDAuNVxuXHRcdFx0XHRkcHIgPSAxXG5cblx0XHRyZXR1cm4gZHByXG5cblx0X3NldFRleHRQcm9wZXJ0aWVzOiAobGF5ZXIpID0+XG5cblx0XHRkcHIgPSBAX2NoZWNrRGV2aWNlUGl4ZWxSYXRpbygpXG5cblx0XHRpZiBub3QgQF9pc0Rlc2lnbkxheWVyXG5cdFx0XHRAX2lucHV0RWxlbWVudC5zdHlsZS5mb250RmFtaWx5ID0gbGF5ZXIuZm9udEZhbWlseVxuXHRcdFx0QF9pbnB1dEVsZW1lbnQuc3R5bGUuZm9udFNpemUgPSBcIiN7bGF5ZXIuZm9udFNpemUgLyBkcHJ9cHhcIlxuXHRcdFx0QF9pbnB1dEVsZW1lbnQuc3R5bGUuZm9udFdlaWdodCA9IGxheWVyLmZvbnRXZWlnaHQgPyBcIm5vcm1hbFwiXG5cdFx0XHRAX2lucHV0RWxlbWVudC5zdHlsZS5wYWRkaW5nVG9wID0gXCIje2xheWVyLnBhZGRpbmcudG9wICogMiAvIGRwcn1weFwiXG5cdFx0XHRAX2lucHV0RWxlbWVudC5zdHlsZS5wYWRkaW5nUmlnaHQgPSBcIiN7bGF5ZXIucGFkZGluZy5ib3R0b20gKiAyIC8gZHByfXB4XCJcblx0XHRcdEBfaW5wdXRFbGVtZW50LnN0eWxlLnBhZGRpbmdCb3R0b20gPSBcIiN7bGF5ZXIucGFkZGluZy5yaWdodCAqIDIgLyBkcHJ9cHhcIlxuXHRcdFx0QF9pbnB1dEVsZW1lbnQuc3R5bGUucGFkZGluZ0xlZnQgPSBcIiN7bGF5ZXIucGFkZGluZy5sZWZ0ICogMiAvIGRwcn1weFwiXG5cblx0XHRAX2lucHV0RWxlbWVudC5zdHlsZS53aWR0aCA9IFwiI3soKGxheWVyLndpZHRoIC0gbGF5ZXIucGFkZGluZy5sZWZ0ICogMikgKiAyIC8gZHByKX1weFwiXG5cdFx0QF9pbnB1dEVsZW1lbnQuc3R5bGUuaGVpZ2h0ID0gXCIje2xheWVyLmhlaWdodCAqIDIgLyBkcHJ9cHhcIlxuXHRcdEBfaW5wdXRFbGVtZW50LnN0eWxlLm91dGxpbmUgPSBcIm5vbmVcIlxuXHRcdEBfaW5wdXRFbGVtZW50LnN0eWxlLmJhY2tncm91bmRDb2xvciA9IFwidHJhbnNwYXJlbnRcIlxuXHRcdEBfaW5wdXRFbGVtZW50LnN0eWxlLmN1cnNvciA9IFwiYXV0b1wiXG5cdFx0QF9pbnB1dEVsZW1lbnQuc3R5bGUud2Via2l0QXBwZWFyYW5jZSA9IFwibm9uZVwiXG5cdFx0QF9pbnB1dEVsZW1lbnQuc3R5bGUucmVzaXplID0gXCJub25lXCJcblx0XHRAX2lucHV0RWxlbWVudC5zdHlsZS5vdmVyZmxvdyA9IFwiaGlkZGVuXCJcblx0XHRAX2lucHV0RWxlbWVudC5zdHlsZS53ZWJraXRGb250U21vb3RoaW5nID0gXCJhbnRpYWxpYXNlZFwiXG5cblx0YWRkQmFja2dyb3VuZExheWVyOiAobGF5ZXIpIC0+XG5cdFx0QF9iYWNrZ3JvdW5kID0gbGF5ZXJcblx0XHRAX2JhY2tncm91bmQucGFyZW50ID0gQFxuXHRcdEBfYmFja2dyb3VuZC5uYW1lID0gXCJiYWNrZ3JvdW5kXCJcblx0XHRAX2JhY2tncm91bmQueCA9IEBfYmFja2dyb3VuZC55ID0gMFxuXHRcdEBfYmFja2dyb3VuZC5fZWxlbWVudC5hcHBlbmRDaGlsZChAX2lucHV0RWxlbWVudClcblxuXHRcdHJldHVybiBAX2JhY2tncm91bmRcblxuXHRhZGRQbGFjZUhvbGRlckxheWVyOiAobGF5ZXIpIC0+XG5cblx0XHRAX2lzRGVzaWduTGF5ZXIgPSB0cnVlXG5cdFx0QF9pbnB1dEVsZW1lbnQuY2xhc3NOYW1lID0gXCJpbnB1dFwiICsgbGF5ZXIuaWRcblx0XHRAcGFkZGluZyA9IGxlZnQ6IDAsIHRvcDogMFxuXG5cdFx0QF9zZXRQbGFjZWhvbGRlcihsYXllci50ZXh0KVxuXHRcdEBfc2V0VGV4dFByb3BlcnRpZXMobGF5ZXIpXG5cdFx0QF9zZXRQbGFjZWhvbGRlckNvbG9yKGxheWVyLmlkLCBsYXllci5jb2xvcilcblxuXHRcdEBvbiBcImNoYW5nZTpjb2xvclwiLCA9PlxuXHRcdFx0QF9zZXRQbGFjZWhvbGRlckNvbG9yKGxheWVyLmlkLCBAY29sb3IpXG5cblx0XHQjIFJlbW92ZSBvcmlnaW5hbCBsYXllclxuXHRcdGxheWVyLnZpc2libGUgPSBmYWxzZVxuXHRcdEBfZWxlbWVudEhUTUwuY2hpbGRyZW5bMF0udGV4dENvbnRlbnQgPSBcIlwiXG5cblx0XHQjIENvbnZlcnQgcG9zaXRpb24gdG8gcGFkZGluZ1xuXHRcdGRwciA9IEBfY2hlY2tEZXZpY2VQaXhlbFJhdGlvKClcblx0XHRAX2lucHV0RWxlbWVudC5zdHlsZS5mb250U2l6ZSA9IFwiI3tsYXllci5mb250U2l6ZSAqIDIgLyBkcHJ9cHhcIlxuXHRcdEBfaW5wdXRFbGVtZW50LnN0eWxlLnBhZGRpbmdUb3AgPSBcIiN7bGF5ZXIueSAqIDIgLyBkcHJ9cHhcIlxuXHRcdEBfaW5wdXRFbGVtZW50LnN0eWxlLnBhZGRpbmdMZWZ0ID0gXCIje2xheWVyLnggKiAyIC8gZHByfXB4XCJcblx0XHRAX2lucHV0RWxlbWVudC5zdHlsZS53aWR0aCA9IFwiI3soQF9iYWNrZ3JvdW5kLndpZHRoIC0gbGF5ZXIueCAqIDIpICogMiAvIGRwcn1weFwiXG5cblx0XHRpZiBAbXVsdGlMaW5lXG5cdFx0XHRAX2lucHV0RWxlbWVudC5zdHlsZS5oZWlnaHQgPSBcIiN7QF9iYWNrZ3JvdW5kLmhlaWdodCAqIDIgLyBkcHJ9cHhcIlxuXG5cdFx0QG9uIFwiY2hhbmdlOnBhZGRpbmdcIiwgPT5cblx0XHRcdEBfaW5wdXRFbGVtZW50LnN0eWxlLnBhZGRpbmdUb3AgPSBcIiN7QHBhZGRpbmcudG9wICogMiAvIGRwcn1weFwiXG5cdFx0XHRAX2lucHV0RWxlbWVudC5zdHlsZS5wYWRkaW5nTGVmdCA9IFwiI3tAcGFkZGluZy5sZWZ0ICogMiAvIGRwcn1weFwiXG5cblx0XHRyZXR1cm4gQF9wbGFjZWhvbGRlclxuXG5cdGZvY3VzOiAtPlxuXHRcdEBfaW5wdXRFbGVtZW50LmZvY3VzKClcblxuXHRAZGVmaW5lIFwidmFsdWVcIixcblx0XHRnZXQ6IC0+IEBfaW5wdXRFbGVtZW50LnZhbHVlXG5cdFx0c2V0OiAodmFsdWUpIC0+XG5cdFx0XHRAX2lucHV0RWxlbWVudC52YWx1ZSA9IHZhbHVlXG5cblx0QGRlZmluZSBcImZvY3VzQ29sb3JcIixcblx0XHRnZXQ6IC0+XG5cdFx0XHRAX2lucHV0RWxlbWVudC5zdHlsZS5jb2xvclxuXHRcdHNldDogKHZhbHVlKSAtPlxuXHRcdFx0QF9pbnB1dEVsZW1lbnQuc3R5bGUuY29sb3IgPSB2YWx1ZVxuXG5cdEBkZWZpbmUgXCJtdWx0aUxpbmVcIiwgQHNpbXBsZVByb3BlcnR5KFwibXVsdGlMaW5lXCIsIGZhbHNlKVxuXG5cdCMgTmV3IENvbnN0cnVjdG9yXG5cdEB3cmFwID0gKGJhY2tncm91bmQsIHBsYWNlaG9sZGVyLCBvcHRpb25zKSAtPlxuXHRcdHJldHVybiB3cmFwSW5wdXQobmV3IEAob3B0aW9ucyksIGJhY2tncm91bmQsIHBsYWNlaG9sZGVyLCBvcHRpb25zKVxuXG5cdG9uRW50ZXJLZXk6IChjYikgLT4gQG9uKEV2ZW50cy5FbnRlcktleSwgY2IpXG5cdG9uU3BhY2VLZXk6IChjYikgLT4gQG9uKEV2ZW50cy5TcGFjZUtleSwgY2IpXG5cdG9uQmFja3NwYWNlS2V5OiAoY2IpIC0+IEBvbihFdmVudHMuQmFja3NwYWNlS2V5LCBjYilcblx0b25DYXBzTG9ja0tleTogKGNiKSAtPiBAb24oRXZlbnRzLkNhcHNMb2NrS2V5LCBjYilcblx0b25TaGlmdEtleTogKGNiKSAtPiBAb24oRXZlbnRzLlNoaWZ0S2V5LCBjYilcblx0b25WYWx1ZUNoYW5nZTogKGNiKSAtPiBAb24oRXZlbnRzLlZhbHVlQ2hhbmdlLCBjYilcblx0b25JbnB1dEZvY3VzOiAoY2IpIC0+IEBvbihFdmVudHMuSW5wdXRGb2N1cywgY2IpXG5cdG9uSW5wdXRCbHVyOiAoY2IpIC0+IEBvbihFdmVudHMuSW5wdXRCbHVyLCBjYilcblxud3JhcElucHV0ID0gKGluc3RhbmNlLCBiYWNrZ3JvdW5kLCBwbGFjZWhvbGRlcikgLT5cblx0aWYgbm90IChiYWNrZ3JvdW5kIGluc3RhbmNlb2YgTGF5ZXIpXG5cdFx0dGhyb3cgbmV3IEVycm9yKFwiSW5wdXRMYXllciBleHBlY3RzIGEgYmFja2dyb3VuZCBsYXllci5cIilcblxuXHRpZiBub3QgKHBsYWNlaG9sZGVyIGluc3RhbmNlb2YgVGV4dExheWVyKVxuXHRcdHRocm93IG5ldyBFcnJvcihcIklucHV0TGF5ZXIgZXhwZWN0cyBhIHRleHQgbGF5ZXIuXCIpXG5cblx0aW5wdXQgPSBpbnN0YW5jZVxuXG5cdGlucHV0Ll9fZnJhbWVySW5zdGFuY2VJbmZvID89IHt9XG5cdGlucHV0Ll9fZnJhbWVySW5zdGFuY2VJbmZvPy5uYW1lID0gaW5zdGFuY2UuY29uc3RydWN0b3IubmFtZVxuXG5cdGlucHV0LmZyYW1lID0gYmFja2dyb3VuZC5mcmFtZVxuXHRpbnB1dC5wYXJlbnQgPSBiYWNrZ3JvdW5kLnBhcmVudFxuXHRpbnB1dC5pbmRleCA9IGJhY2tncm91bmQuaW5kZXhcblxuXHRpbnB1dC5hZGRCYWNrZ3JvdW5kTGF5ZXIoYmFja2dyb3VuZClcblx0aW5wdXQuYWRkUGxhY2VIb2xkZXJMYXllcihwbGFjZWhvbGRlcilcblxuXHRyZXR1cm4gaW5wdXQiLCJyZXF1aXJlIFwibXlVdGlsc1wiXG57RGVzaWdufSA9IHJlcXVpcmUgXCJEZXNpZ25cIlxuXG5jbGFzcyBleHBvcnRzLlBob3RvIGV4dGVuZHMgTGF5ZXJcbiNcdFNldHRpbmdzXG5cdEBfWk9PTV9TQ0FMRSA9IDEuMDNcblx0QF9TRUxFQ1RFRF9PUEFDSVRZID0gMC4yNVxuXG4jXHRDbGFzcyB2YXJpYWJsZXNcblx0QHNlbGVjdGlvbkNoYW5nZWRFdmVudCA9IG5ldyBDdXN0b21FdmVudChcImNoYW5nZTpzZWxlY3Rpb25cIilcblx0QG1vZGVDaGFuZ2VkRXZlbnQgPSBuZXcgQ3VzdG9tRXZlbnQoXCJjaGFuZ2U6bW9kZVwiKVxuXHRAc2V0ID0gW11cblx0QHNlbGVjdGlvbiA9IFtdXG5cdEBjdXJyZW50TW9kZSA9IFwidmlld1wiXG5cblx0Y29uc3RydWN0b3I6IChvcHRpb25zID0ge30pIC0+XG5cblx0XHQjIFNldCBkZWZhdWx0IHByb3BlcnRpZXNcblx0XHRfLmRlZmF1bHRzIG9wdGlvbnMsXG5cdFx0XHRiYWNrZ3JvdW5kQ29sb3I6IFwidHJhbnNwYXJlbnRcIlxuXHRcdFx0c2hhZG93Q29sb3I6IERlc2lnbi5jb2xvdXIuYmxhY2suYWxwaGEoMClcblx0XHRcdHNoYWRvd1g6IDBcblx0XHRcdHNoYWRvd1k6IDBcblx0XHRcdHNoYWRvd0JsdXI6IDI0XG5cdFx0XHRzaGFkb3dTcHJlYWQ6IDBcblx0XHRcdGNsaXA6IHRydWVcblxuXHRcdCMgR2V0IGRlZmF1bHQgbGF5ZXIgZnVuY3Rpb25hbGl0eVxuXHRcdHN1cGVyKG9wdGlvbnMpXG5cblx0XHQjIFNldCBjdXN0b20gcHJvcGVydGllc1xuXHRcdEBpbWFnZVVSTCA9IG9wdGlvbnMucGhvdG9cblx0XHRAaXNTZWxlY3RlZCA9IGZhbHNlXG5cblx0XHQjIEFkZCBuZXcgcGhvdG8gdG8gc2V0XG5cdFx0UGhvdG8uc2V0LnB1c2ggdGhpc1xuXG4jIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuIyBDcmVhdGUgY2hpbGQgbGF5ZXJzXG5cdFx0QGxheWVycyA9IHt9XG5cblx0XHRAbGF5ZXJzLmltYWdlID0gbmV3IExheWVyXG5cdFx0XHRuYW1lOiBcImltYWdlXCJcblx0XHRcdHBhcmVudDogdGhpc1xuXHRcdFx0c2l6ZTogdGhpcy5zaXplXG5cdFx0XHRiYWNrZ3JvdW5kQ29sb3I6IFwidHJhbnNwYXJlbnRcIlxuXHRcdFx0aW1hZ2U6IG9wdGlvbnMucGhvdG9cblxuXHRcdEBsYXllcnMuem9vbSA9IG5ldyBMYXllclxuXHRcdFx0bmFtZTogXCJ6b29tXCJcblx0XHRcdHBhcmVudDogdGhpc1xuXHRcdFx0c2l6ZTogNDBcblx0XHRcdHg6IDBcblx0XHRcdHk6IEFsaWduLmJvdHRvbVxuXHRcdFx0YmFja2dyb3VuZENvbG9yOiBcInRyYW5zcGFyZW50XCJcblx0XHRcdGltYWdlOiBcImltYWdlcy96b29tX2JsdXIuc3ZnXCJcblx0XHRcdG9wYWNpdHk6IDBcblxuXHRcdEBsYXllcnMuem9vbUljb24gPSBuZXcgTGF5ZXJcblx0XHRcdG5hbWU6IFwiem9vbUljb25cIlxuXHRcdFx0cGFyZW50OiBAbGF5ZXJzLnpvb21cblx0XHRcdHg6IDhcblx0XHRcdHk6IDhcblx0XHRcdHNpemU6IDI0XG5cdFx0XHRiYWNrZ3JvdW5kQ29sb3I6IFwidHJhbnNwYXJlbnRcIlxuXHRcdFx0aW1hZ2U6IFwiaW1hZ2VzL2ljb25ab29tLnN2Z1wiXG5cblx0XHRAbGF5ZXJzLmNoZWNrTWFyayA9IG5ldyBMYXllclxuXHRcdFx0bmFtZTogXCJjaGVja01hcmtcIlxuXHRcdFx0cGFyZW50OiB0aGlzXG5cdFx0XHRzaXplOiAyNFxuXHRcdFx0eDogQWxpZ24ucmlnaHQoLTEyKVxuXHRcdFx0eTogMTJcblx0XHRcdGJhY2tncm91bmRDb2xvcjogXCJ0cmFuc3BhcmVudFwiXG5cdFx0XHRvcGFjaXR5OiAwXG5cblx0XHRAbGF5ZXJzLmNoZWNrTWFya0JsdXIgPSBuZXcgTGF5ZXJcblx0XHRcdG5hbWU6IFwiY2hlY2tNYXJrQmx1clwiXG5cdFx0XHRwYXJlbnQ6IEBsYXllcnMuY2hlY2tNYXJrXG5cdFx0XHRzaXplOiA1NFxuXHRcdFx0eDogLTE1XG5cdFx0XHR5OiAtMTVcblx0XHRcdGJhY2tncm91bmRDb2xvcjogXCJ0cmFuc3BhcmVudFwiXG5cdFx0XHRpbWFnZTogXCJpbWFnZXMvY2hlY2tNYXJrX2JsdXIuc3ZnXCJcblxuXHRcdEBsYXllcnMuY2hlY2tNYXJrQkcgPSBuZXcgTGF5ZXJcblx0XHRcdG5hbWU6IFwiY2hlY2tNYXJrQkdcIlxuXHRcdFx0cGFyZW50OiBAbGF5ZXJzLmNoZWNrTWFya1xuXHRcdFx0c2l6ZTogMjRcblx0XHRcdGJvcmRlclJhZGl1czogMTJcblx0XHRcdGJhY2tncm91bmRDb2xvcjogRGVzaWduLmNvbG91ci5kaWZmZXJlbmNlXG5cdFx0XHRibGVuZGluZzogXCJkaWZmZXJlbmNlXCJcblxuXHRcdEBsYXllcnMuY2hlY2tNYXJrSWNvbiA9IG5ldyBMYXllclxuXHRcdFx0bmFtZTogXCJjaGVja01hcmtJY29uXCJcblx0XHRcdHBhcmVudDogQGxheWVycy5jaGVja01hcmtcblx0XHRcdHNpemU6IDI0XG5cdFx0XHRib3JkZXJSYWRpdXM6IDEyXG5cdFx0XHRib3JkZXJXaWR0aDogMlxuXHRcdFx0Ym9yZGVyQ29sb3I6IFwidHJhbnNwYXJlbnRcIlxuXHRcdFx0Y29sb3I6IFwid2hpdGVcIlxuXHRcdFx0YmFja2dyb3VuZENvbG9yOiBcInRyYW5zcGFyZW50XCJcblx0XHRcdGh0bWw6IERlc2lnbi5pY29uLnRpY2tcblxuIyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cbiMgU3RhdGVzXG5cblx0XHR0aGlzLnN0YXRlcyA9XG5cdFx0XHRoaWdobGlnaHRlZDpcblx0XHRcdFx0c2hhZG93Q29sb3I6IERlc2lnbi5jb2xvdXIuYmxhY2suYWxwaGEoLjUpXG5cdFx0XHRcdHNoYWRvd1k6IDE4XG5cdFx0XHRcdHNoYWRvd1NwcmVhZDogLTEyXG5cdFx0XHRub3RIaWdobGlnaHRlZDpcblx0XHRcdFx0c2hhZG93Q29sb3I6IERlc2lnbi5jb2xvdXIuYmxhY2suYWxwaGEoMClcblx0XHRcdFx0c2hhZG93WTogMFxuXHRcdFx0XHRzaGFkb3dTcHJlYWQ6IDBcblxuXHRcdEBsYXllcnMuaW1hZ2Uuc3RhdGVzID1cblx0XHRcdHpvb21lZDpcblx0XHRcdFx0c2NhbGU6IFBob3RvLl9aT09NX1NDQUxFXG5cdFx0XHRzZWxlY3RlZDpcblx0XHRcdFx0b3BhY2l0eTogUGhvdG8uX1NFTEVDVEVEX09QQUNJVFlcblxuXHRcdEBsYXllcnMuY2hlY2tNYXJrLnN0YXRlcyA9XG5cdFx0XHRzaG93OlxuXHRcdFx0XHRvcGFjaXR5OiAxXG5cblx0XHRAbGF5ZXJzLmNoZWNrTWFya0JHLnN0YXRlcyA9XG5cdFx0XHRoaWRlOlxuXHRcdFx0XHRvcGFjaXR5OiAwXG5cblx0XHRAbGF5ZXJzLmNoZWNrTWFya0ljb24uc3RhdGVzID1cblx0XHRcdG1vdXNlT3V0OlxuXHRcdFx0XHRjb2xvcjogXCJ3aGl0ZVwiXG5cdFx0XHRcdGJvcmRlckNvbG9yOiBcInRyYW5zcGFyZW50XCJcblx0XHRcdFx0YmFja2dyb3VuZENvbG9yOiBcInRyYW5zcGFyZW50XCJcblx0XHRcdG1vdXNlT3Zlcjpcblx0XHRcdFx0Y29sb3I6IERlc2lnbi5jb2xvdXIuYmxhY2tcblx0XHRcdFx0Ym9yZGVyQ29sb3I6IFwidHJhbnNwYXJlbnRcIlxuXHRcdFx0XHRiYWNrZ3JvdW5kQ29sb3I6IFwid2hpdGVcIlxuXHRcdFx0c2VsZWN0ZWQ6XG5cdFx0XHRcdGNvbG9yOiBcIndoaXRlXCJcblx0XHRcdFx0Ym9yZGVyQ29sb3I6IFwidHJhbnNwYXJlbnRcIlxuXHRcdFx0XHRiYWNrZ3JvdW5kQ29sb3I6IERlc2lnbi5jb2xvdXIucmVkXG5cdFx0XHRub3RTZWxlY3RlZDpcblx0XHRcdFx0Y29sb3I6IFwidHJhbnNwYXJlbnRcIlxuXHRcdFx0XHRib3JkZXJDb2xvcjogXCJ3aGl0ZVwiXG5cdFx0XHRcdGJhY2tncm91bmRDb2xvcjogXCJ0cmFuc3BhcmVudFwiXG5cbiMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjXG4jIEludGVyYWN0aW9uXG5cblx0XHR0aGlzLm9uTW91c2VFbnRlciBAX2RvTW91c2VPdmVyXG5cblx0XHR0aGlzLm9uTW91c2VMZWF2ZSBAX2RvTW91c2VPdXRcblxuXHRcdHRoaXMub25DbGljayBAX2RvQ2xpY2tcblxuXHRcdEBsYXllcnMuY2hlY2tNYXJrLm9uTW91c2VFbnRlciBAX2RvQ2hlY2tNYXJrTW91c2VPdmVyXG5cblx0XHRAbGF5ZXJzLmNoZWNrTWFyay5vbk1vdXNlTGVhdmUgQF9kb0NoZWNrTWFya01vdXNlT3V0XG5cblx0XHRAbGF5ZXJzLmNoZWNrTWFyay5vbkNsaWNrIChldmVudCwgbGF5ZXIpID0+XG5cdFx0XHRldmVudC5zdG9wUHJvcGFnYXRpb24oKVxuXHRcdFx0QF9kb0NoZWNrTWFya0NsaWNrKClcblxuXHRcdEBsYXllcnMuem9vbS5vbk1vdXNlRW50ZXIgQF9kb1pvb21Nb3VzZU92ZXJcblxuXHRcdEBsYXllcnMuem9vbS5vbk1vdXNlTGVhdmUgQF9kb1pvb21Nb3VzZU91dFxuXG5cdFx0QGxheWVycy56b29tLm9uQ2xpY2sgKGV2ZW50LCBsYXllcikgPT5cblx0XHRcdGV2ZW50LnN0b3BQcm9wYWdhdGlvbigpXG5cdFx0XHRAX2RvWm9vbUNsaWNrKClcblxuIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyNcblxuXHRfZG9Nb3VzZU92ZXI6ID0+XG5cdFx0c3dpdGNoXG5cdFx0XHR3aGVuIFBob3RvLmN1cnJlbnRNb2RlIGlzIFwidmlld1wiXG5cdFx0XHRcdGRvY3VtZW50LmJvZHkuc3R5bGUuY3Vyc29yID0gXCJwb2ludGVyXCJcblx0XHRcdFx0QF9kaXNwbGF5QXNIaWdobGlnaHRlZCgpXG5cdFx0XHRcdEBfc2hvd0NoZWNrTWFyaygpXG5cdFx0XHRcdEBfZGlzcGxheUltYWdlWm9vbWVkKClcblx0XHRcdHdoZW4gUGhvdG8uY3VycmVudE1vZGUgaXMgXCJzZWxlY3RcIlxuXHRcdFx0XHRkb2N1bWVudC5ib2R5LnN0eWxlLmN1cnNvciA9IFwicG9pbnRlclwiXG5cdFx0XHRcdEBfZGlzcGxheUFzSGlnaGxpZ2h0ZWQoKVxuXHRcdFx0XHRAX3Nob3dab29tKClcblx0XHRcdFx0dW5sZXNzIEBpc1NlbGVjdGVkXG5cdFx0XHRcdFx0QF9kaXNwbGF5Q2hlY2tNYXJrQXNNb3VzZU92ZXIoKVxuXHRcdFx0d2hlbiBQaG90by5jdXJyZW50TW9kZSBpcyBcImVkaXRcIlxuXHRcdFx0XHRkb2N1bWVudC5ib2R5LnN0eWxlLmN1cnNvciA9IFwiZ3JhYlwiXG5cdFx0XHRcdEBfZGlzcGxheUFzSGlnaGxpZ2h0ZWQoKVxuXHRcdFx0XHRAX3Nob3dDaGVja01hcmsoKVxuXG5cdF9kb01vdXNlT3V0OiA9PlxuXHRcdGRvY3VtZW50LmJvZHkuc3R5bGUuY3Vyc29yID0gXCJhdXRvXCJcblx0XHRzd2l0Y2hcblx0XHRcdHdoZW4gUGhvdG8uY3VycmVudE1vZGUgaXMgXCJ2aWV3XCJcblx0XHRcdFx0QF9kaXNwbGF5QXNOb3RIaWdobGlnaHRlZCgpXG5cdFx0XHRcdEBfaGlkZUNoZWNrTWFyaygpXG5cdFx0XHRcdEBfZGlzcGxheUltYWdlTm90Wm9vbWVkKClcblx0XHRcdHdoZW4gUGhvdG8uY3VycmVudE1vZGUgaXMgXCJzZWxlY3RcIlxuXHRcdFx0XHRAX2Rpc3BsYXlBc05vdEhpZ2hsaWdodGVkKClcblx0XHRcdFx0QF9oaWRlWm9vbSgpXG5cdFx0XHRcdHVubGVzcyBAaXNTZWxlY3RlZFxuXHRcdFx0XHRcdEBfZGlzcGxheUNoZWNrTWFya0FzTm90U2VsZWN0ZWQoKVxuXHRcdFx0d2hlbiBQaG90by5jdXJyZW50TW9kZSBpcyBcImVkaXRcIlxuXHRcdFx0XHRAX2Rpc3BsYXlBc05vdEhpZ2hsaWdodGVkKClcblx0XHRcdFx0QF9oaWRlQ2hlY2tNYXJrKClcblxuXHRfZG9DbGljazogPT5cblx0XHRzd2l0Y2hcblx0XHRcdHdoZW4gUGhvdG8uY3VycmVudE1vZGUgaXMgXCJ2aWV3XCJcblx0XHRcdFx0UGhvdG8udmlld1Bob3RvKHRoaXMpXG5cdFx0XHRlbHNlXG5cdFx0XHRcdEBfdG9nZ2xlKClcblxuIyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cblxuXHRfZG9DaGVja01hcmtNb3VzZU92ZXI6ID0+XG5cdFx0ZG9jdW1lbnQuYm9keS5zdHlsZS5jdXJzb3IgPSBcInBvaW50ZXJcIlxuXHRcdHN3aXRjaFxuXHRcdFx0d2hlbiBQaG90by5jdXJyZW50TW9kZSBpcyBcInZpZXdcIlxuXHRcdFx0XHRAX2Rpc3BsYXlDaGVja01hcmtBc01vdXNlT3ZlcigpXG5cdFx0XHR3aGVuIFBob3RvLmN1cnJlbnRNb2RlIGlzIFwiZWRpdFwiXG5cdFx0XHRcdEBfZGlzcGxheUNoZWNrTWFya0FzU2VsZWN0ZWQoKVxuXG5cdF9kb0NoZWNrTWFya01vdXNlT3V0OiA9PlxuXHRcdHN3aXRjaFxuXHRcdFx0d2hlbiBQaG90by5jdXJyZW50TW9kZSBpcyBcInZpZXdcIlxuXHRcdFx0XHRAX2Rpc3BsYXlDaGVja01hcmtBc01vdXNlT3V0KClcblx0XHRcdHdoZW4gUGhvdG8uY3VycmVudE1vZGUgaXMgXCJlZGl0XCJcblx0XHRcdFx0ZG9jdW1lbnQuYm9keS5zdHlsZS5jdXJzb3IgPSBcImdyYWJcIlxuXHRcdFx0XHRAX2Rpc3BsYXlDaGVja01hcmtBc01vdXNlT3V0KClcblxuXHRfZG9DaGVja01hcmtDbGljazogPT5cblx0XHRzd2l0Y2hcblx0XHRcdHdoZW4gUGhvdG8uY3VycmVudE1vZGUgaXMgXCJ2aWV3XCJcblx0XHRcdFx0QF90b2dnbGUodHJ1ZSlcblx0XHRcdHdoZW4gUGhvdG8uY3VycmVudE1vZGUgaXMgXCJzZWxlY3RcIlxuXHRcdFx0XHRAX3RvZ2dsZSh0cnVlKVxuXHRcdFx0d2hlbiBQaG90by5jdXJyZW50TW9kZSBpcyBcImVkaXRcIlxuXHRcdFx0XHRQaG90by5kZWxldGVQaG90byh0aGlzKVxuXG4jIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuXG5cdF9kb1pvb21Nb3VzZU92ZXI6ID0+XG5cdFx0aWYgUGhvdG8uY3VycmVudE1vZGUgaXMgXCJzZWxlY3RcIlxuXHRcdFx0QF9kaXNwbGF5SW1hZ2Vab29tZWQoKVxuXG5cdF9kb1pvb21Nb3VzZU91dDogPT5cblx0XHRpZiBQaG90by5jdXJyZW50TW9kZSBpcyBcInNlbGVjdFwiXG5cdFx0XHRAX2Rpc3BsYXlJbWFnZU5vdFpvb21lZCgpXG5cblx0X2RvWm9vbUNsaWNrOiA9PlxuXHRcdGlmIFBob3RvLmN1cnJlbnRNb2RlIGlzIFwic2VsZWN0XCJcblx0XHRcdFBob3RvLnZpZXdQaG90byh0aGlzKVxuXG4jIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuXG5cdF90b2dnbGU6IChjaGVja01hcmtXYXNDbGlja2VkID0gZmFsc2UpID0+XG5cdFx0aWYgQGlzU2VsZWN0ZWRcblx0XHRcdEByZW1vdmVGcm9tU2VsZWN0aW9uKGNoZWNrTWFya1dhc0NsaWNrZWQpXG5cdFx0ZWxzZVxuXHRcdFx0QGFkZFRvU2VsZWN0aW9uKClcblxuIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyNcbiMgQ2xhc3MgbWV0aG9EZXNpZ25cblxuXHRAc3dpdGNoTW9kZTogKG1vZGUgPSBcInZpZXdcIiwgc2tpcCA9IG51bGwpID0+XG5cdFx0QGN1cnJlbnRNb2RlID0gbW9kZVxuXHRcdGZvciBwaG90byBpbiBAc2V0XG5cdFx0XHRpZiBwaG90byBpc250IHNraXBcblx0XHRcdFx0c3dpdGNoXG5cdFx0XHRcdFx0d2hlbiBtb2RlIGlzIFwidmlld1wiXG5cdFx0XHRcdFx0XHRwaG90by5faGlkZUNoZWNrTWFyaygpXG5cdFx0XHRcdFx0XHRkbyAocGhvdG8pIC0+XG5cdFx0XHRcdFx0XHRcdFV0aWxzLmRlbGF5IDAuNSwgLT5cblx0XHRcdFx0XHRcdFx0XHRwaG90by5sYXllcnMuY2hlY2tNYXJrSWNvbi5odG1sID0gRGVzaWduLmljb24udGlja1xuXHRcdFx0XHRcdFx0XHRcdHBob3RvLmxheWVycy5jaGVja01hcmtCRy5zdGF0ZVN3aXRjaChcImRlZmF1bHRcIilcblx0XHRcdFx0XHRcdFx0XHRwaG90by5sYXllcnMuY2hlY2tNYXJrSWNvbi5zdGF0ZVN3aXRjaChcImRlZmF1bHRcIilcblx0XHRcdFx0XHR3aGVuIG1vZGUgaXMgXCJzZWxlY3RcIlxuXHRcdFx0XHRcdFx0cGhvdG8ubGF5ZXJzLmNoZWNrTWFya0ljb24uaHRtbCA9IERlc2lnbi5pY29uLnRpY2tcblx0XHRcdFx0XHRcdHBob3RvLmxheWVycy5jaGVja01hcmtCRy5zdGF0ZVN3aXRjaChcImhpZGVcIilcblx0XHRcdFx0XHRcdHBob3RvLmxheWVycy5jaGVja01hcmtJY29uLnN0YXRlU3dpdGNoKFwibm90U2VsZWN0ZWRcIilcblx0XHRcdFx0XHRcdHBob3RvLl9zaG93Q2hlY2tNYXJrKClcblx0XHRcdFx0XHR3aGVuIG1vZGUgaXMgXCJlZGl0XCJcblx0XHRcdFx0XHRcdHBob3RvLmxheWVycy5jaGVja01hcmtJY29uLmh0bWwgPSBEZXNpZ24uaWNvbi5jcm9zc1xuXHRcdFx0XHRcdFx0cGhvdG8ubGF5ZXJzLmNoZWNrTWFya0JHLnN0YXRlU3dpdGNoKFwiZGVmYXVsdFwiKVxuXHRcdFx0XHRcdFx0cGhvdG8ubGF5ZXJzLmNoZWNrTWFya0ljb24uc3RhdGVTd2l0Y2goXCJtb3VzZU91dFwiKVxuXHRcdFx0XHRcdFx0cGhvdG8uX2hpZGVDaGVja01hcmsoKVxuXHRcdHdpbmRvdy5kaXNwYXRjaEV2ZW50KFBob3RvLm1vZGVDaGFuZ2VkRXZlbnQpXG5cblx0QGNsZWFyU2VsZWN0aW9uOiA9PlxuXHRcdGZvciBwaG90byBpbiBAc2VsZWN0aW9uXG5cdFx0XHRwaG90by5pc1NlbGVjdGVkID0gZmFsc2Vcblx0XHRcdGlmIEBjdXJyZW50TW9kZSBpcyBcInNlbGVjdFwiXG5cdFx0XHRcdHBob3RvLl9kaXNwbGF5QXNSZWd1bGFyTm90U2VsZWN0ZWQoKVxuXHRcdFx0ZWxzZVxuXHRcdFx0XHRwaG90by5fZGlzcGxheUFzRWRpdE5vdFNlbGVjdGVkKClcblx0XHRAc2VsZWN0aW9uLnNwbGljZSgwLCBAc2VsZWN0aW9uLmxlbmd0aClcblxuXHRAdmlld1Bob3RvOiAtPiBudWxsXG5cdEBkZWxldGVQaG90bzogLT4gbnVsbFxuXG4jIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjI1xuIyBNYW5pcHVsYXRpb25cblxuXHRfaGlkZUNoZWNrTWFyazogPT5cblx0XHRAbGF5ZXJzLmNoZWNrTWFyay5hbmltYXRlIFwiZGVmYXVsdFwiLCB0aW1lOiAwLjVcblxuXHRfc2hvd0NoZWNrTWFyazogPT5cblx0XHRAbGF5ZXJzLmNoZWNrTWFyay5hbmltYXRlIFwic2hvd1wiLCB0aW1lOiAwLjJcblxuXHRfaGlkZVpvb206ID0+XG5cdFx0QGxheWVycy56b29tLmFuaW1hdGVcblx0XHRcdG9wYWNpdHk6IDBcblx0XHRcdG9wdGlvbnM6XG5cdFx0XHRcdHRpbWU6IDAuMVxuXG5cdF9zaG93Wm9vbTogPT5cblx0XHRAbGF5ZXJzLnpvb20uYW5pbWF0ZVxuXHRcdFx0b3BhY2l0eTogMVxuXHRcdFx0b3B0aW9uczpcblx0XHRcdFx0dGltZTogMC4xXG5cbiMgLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5cblx0X2Rpc3BsYXlBc0hpZ2hsaWdodGVkOiA9PlxuXHRcdGlmIFBob3RvLmN1cnJlbnRNb2RlIGlzIFwiZWRpdFwiIG9yIG5vdCB0aGlzLmlzU2VsZWN0ZWRcblx0XHRcdHRoaXMuYW5pbWF0ZSBcImhpZ2hsaWdodGVkXCIsIHRpbWU6IDAuMjVcblx0XHRcdHRoaXMuYW5pbWF0ZVxuXHRcdFx0XHR5OiB0aGlzLnN0YXRlcy5kZWZhdWx0LnkgLSAxXG5cdFx0XHRcdG9wdGlvbnM6XG5cdFx0XHRcdFx0dGltZTogMC4yNVxuXG5cdF9kaXNwbGF5QXNOb3RIaWdobGlnaHRlZDogPT5cblx0XHR0aGlzLmFuaW1hdGUgXCJub3RIaWdobGlnaHRlZFwiLCB0aW1lOiAwLjVcblx0XHR0aGlzLmFuaW1hdGVcblx0XHRcdHk6IHRoaXMuc3RhdGVzLmRlZmF1bHQueVxuXHRcdFx0b3B0aW9uczpcblx0XHRcdFx0dGltZTogMC41XG5cbiMgLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5cblx0X2Rpc3BsYXlJbWFnZVpvb21lZDogPT5cblx0XHRAbGF5ZXJzLmltYWdlLmFuaW1hdGVcblx0XHRcdHNjYWxlOiBQaG90by5fWk9PTV9TQ0FMRVxuXHRcdFx0b3B0aW9uczpcblx0XHRcdFx0dGltZTogMC4yNVxuXG5cdF9kaXNwbGF5SW1hZ2VOb3Rab29tZWQ6ID0+XG5cdFx0QGxheWVycy5pbWFnZS5hbmltYXRlXG5cdFx0XHRzY2FsZTogMVxuXHRcdFx0b3B0aW9uczpcblx0XHRcdFx0dGltZTogMC41XG5cbiMgLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5cblx0X2Rpc3BsYXlBc1JlZ3VsYXJTZWxlY3RlZDogPT5cblx0XHRAX2Rpc3BsYXlBc05vdEhpZ2hsaWdodGVkKClcblx0XHRAbGF5ZXJzLmltYWdlLmFuaW1hdGVcblx0XHRcdG9wYWNpdHk6IFBob3RvLl9TRUxFQ1RFRF9PUEFDSVRZXG5cdFx0XHRzY2FsZTogMVxuXHRcdFx0b3B0aW9uczpcblx0XHRcdFx0dGltZTogMC41XG5cblx0X2Rpc3BsYXlBc1JlZ3VsYXJOb3RTZWxlY3RlZDogPT5cblx0XHRAX2Rpc3BsYXlBc0hpZ2hsaWdodGVkKClcblx0XHRpZiBQaG90by5jdXJyZW50TW9kZSBpcyBcInNlbGVjdFwiXG5cdFx0XHRAbGF5ZXJzLmltYWdlLmFuaW1hdGVcblx0XHRcdFx0b3BhY2l0eTogMVxuXHRcdFx0XHRzY2FsZTogMVxuXHRcdFx0XHRvcHRpb25zOlxuXHRcdFx0XHRcdHRpbWU6IDAuMVxuXHRcdGVsc2Vcblx0XHRcdEBsYXllcnMuaW1hZ2UuYW5pbWF0ZVxuXHRcdFx0XHRvcGFjaXR5OiAxXG5cdFx0XHRcdHNjYWxlOiBQaG90by5fWk9PTV9TQ0FMRVxuXHRcdFx0XHRvcHRpb25zOlxuXHRcdFx0XHRcdHRpbWU6IDAuMVxuXG5cdF9kaXNwbGF5QXNFZGl0U2VsZWN0ZWQ6ID0+XG5cdFx0dGhpcy5zdHlsZSA9IERlc2lnbi5zdHlsZS5vdXRsaW5lXG5cblx0X2Rpc3BsYXlBc0VkaXROb3RTZWxlY3RlZDogPT5cblx0XHR0aGlzLnN0eWxlID0gRGVzaWduLnN0eWxlLm5vT3V0bGluZVxuXG4jIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuXG5cdF9kaXNwbGF5Q2hlY2tNYXJrQXNNb3VzZU92ZXI6ID0+XG5cdFx0QGxheWVycy5jaGVja01hcmtCRy5hbmltYXRlIFwiaGlkZVwiLCB0aW1lOiAwLjJcblx0XHRAbGF5ZXJzLmNoZWNrTWFya0ljb24uYW5pbWF0ZSBcIm1vdXNlT3ZlclwiLCB0aW1lOiAwLjJcblxuXHRfZGlzcGxheUNoZWNrTWFya0FzTW91c2VPdXQ6ID0+XG5cdFx0QGxheWVycy5jaGVja01hcmtCRy5hbmltYXRlIFwiZGVmYXVsdFwiLCB0aW1lOiAwLjJcblx0XHRAbGF5ZXJzLmNoZWNrTWFya0ljb24uYW5pbWF0ZSBcIm1vdXNlT3V0XCIsIHRpbWU6IDAuMlxuXG5cdF9kaXNwbGF5Q2hlY2tNYXJrQXNTZWxlY3RlZDogPT5cblx0XHRAbGF5ZXJzLmNoZWNrTWFya0JHLmFuaW1hdGUgXCJoaWRlXCIsIHRpbWU6IDAuMlxuXHRcdEBsYXllcnMuY2hlY2tNYXJrSWNvbi5hbmltYXRlIFwic2VsZWN0ZWRcIiwgdGltZTogMC4yXG5cblx0X2Rpc3BsYXlDaGVja01hcmtBc05vdFNlbGVjdGVkOiA9PlxuXHRcdEBsYXllcnMuY2hlY2tNYXJrQkcuYW5pbWF0ZSBcImhpZGVcIiwgdGltZTogMC4yXG5cdFx0QGxheWVycy5jaGVja01hcmtJY29uLmFuaW1hdGUgXCJub3RTZWxlY3RlZFwiLCB0aW1lOiAwLjJcblxuIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyNcbiMgTG9naWNcblxuXHRfZG9EaXNwbGF5QXNTZWxlY3RlZDogPT5cblx0XHRpZiBQaG90by5jdXJyZW50TW9kZSBpcyBcImVkaXRcIlxuXHRcdFx0QF9kaXNwbGF5QXNFZGl0U2VsZWN0ZWQoKVxuXHRcdGVsc2Vcblx0XHRcdEBfZGlzcGxheUFzUmVndWxhclNlbGVjdGVkKClcblx0XHRcdEBfZGlzcGxheUNoZWNrTWFya0FzU2VsZWN0ZWQoKVxuXHRcdFx0QF9zaG93Wm9vbSgpXG5cblx0X2RvRGlzcGxheUFzTm90U2VsZWN0ZWQ6IChjaGVja01hcmtXYXNDbGlja2VkID0gZmFsc2UpID0+XG5cdFx0aWYgUGhvdG8uY3VycmVudE1vZGUgaXMgXCJlZGl0XCJcblx0XHRcdEBfZGlzcGxheUFzRWRpdE5vdFNlbGVjdGVkKClcblx0XHRlbHNlXG5cdFx0XHRAX2Rpc3BsYXlBc1JlZ3VsYXJOb3RTZWxlY3RlZCgpXG5cdFx0XHRpZiBjaGVja01hcmtXYXNDbGlja2VkIG9yIFBob3RvLmN1cnJlbnRNb2RlIGlzIFwic2VsZWN0XCJcblx0XHRcdFx0QF9kaXNwbGF5Q2hlY2tNYXJrQXNNb3VzZU92ZXIoKVxuXHRcdFx0ZWxzZVxuXHRcdFx0XHRAX2Rpc3BsYXlDaGVja01hcmtBc01vdXNlT3V0KClcblxuIyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cbiMgUHVibGljIGluc3RhbmNlIG1ldGhvRGVzaWduXG5cblx0aGlkZUNvbnRyb2xzOiA9PlxuXHRcdEBfaGlkZUNoZWNrTWFyaygpXG5cdFx0QF9oaWRlWm9vbSgpXG5cblx0cmVtb3ZlRnJvbVNlbGVjdGlvbjogKGNoZWNrTWFya1dhc0NsaWNrZWQgPSBmYWxzZSkgPT5cblx0XHRAaXNTZWxlY3RlZCA9IGZhbHNlXG5cblx0XHRpbmRleCA9IFBob3RvLnNlbGVjdGlvbi5pbmRleE9mKHRoaXMpXG5cdFx0UGhvdG8uc2VsZWN0aW9uLnNwbGljZShpbmRleCwgMSlcblxuXHRcdGlmIFBob3RvLnNlbGVjdGlvbi5sZW5ndGggaXMgMCBhbmQgUGhvdG8uY3VycmVudE1vZGUgaXMgXCJzZWxlY3RcIlxuXHRcdFx0UGhvdG8uc3dpdGNoTW9kZShcInZpZXdcIiwgdGhpcylcblx0XHRcdEBfaGlkZVpvb20oKVxuXG5cdFx0QF9kb0Rpc3BsYXlBc05vdFNlbGVjdGVkKGNoZWNrTWFya1dhc0NsaWNrZWQpXG5cblx0XHR3aW5kb3cuZGlzcGF0Y2hFdmVudChQaG90by5zZWxlY3Rpb25DaGFuZ2VkRXZlbnQpXG5cblx0YWRkVG9TZWxlY3Rpb246ID0+XG5cdFx0QGlzU2VsZWN0ZWQgPSB0cnVlXG5cblx0XHRQaG90by5zZWxlY3Rpb24ucHVzaCB0aGlzXG5cblx0XHRpZiBQaG90by5jdXJyZW50TW9kZSBpcyBcInZpZXdcIlxuXHRcdFx0UGhvdG8uc3dpdGNoTW9kZShcInNlbGVjdFwiLCB0aGlzKVxuXG5cdFx0QF9kb0Rpc3BsYXlBc1NlbGVjdGVkKClcblxuXHRcdHdpbmRvdy5kaXNwYXRjaEV2ZW50KFBob3RvLnNlbGVjdGlvbkNoYW5nZWRFdmVudClcblxuXHRhbmltYXRlRGVmYXVsdDogKG9wdGlvbnMpID0+XG5cdFx0VXRpbHMuYW5pbWF0ZURlZmF1bHRGcmFtZSh0aGlzLCBvcHRpb25zKVxuXHRcdFV0aWxzLmFuaW1hdGVEZWZhdWx0U2l6ZShAbGF5ZXJzLmltYWdlLCBvcHRpb25zKVxuXHRcdEBsYXllcnMuem9vbS5zdGF0ZVN3aXRjaChcImRlZmF1bHRcIilcblx0XHRAbGF5ZXJzLmNoZWNrTWFyay5zdGF0ZVN3aXRjaChcImRlZmF1bHRcIilcblxuXHRzd2l0Y2hEZWZhdWx0OiA9PlxuXHRcdHRoaXMuc3RhdGVTd2l0Y2goXCJkZWZhdWx0XCIpXG5cdFx0QGxheWVycy5pbWFnZS5zdGF0ZVN3aXRjaChcImRlZmF1bHRcIilcblx0XHRAbGF5ZXJzLnpvb20uc3RhdGVTd2l0Y2goXCJkZWZhdWx0XCIpXG5cdFx0QGxheWVycy5jaGVja01hcmsuc3RhdGVTd2l0Y2goXCJkZWZhdWx0XCIpXG5cblx0cmVzZXREZWZhdWx0RnJhbWU6IChmcmFtZSkgPT5cblx0XHRfLm1lcmdlIHRoaXMuc3RhdGVzLmRlZmF1bHQsIGZyYW1lXG5cblx0XHR3aWR0aCA9IEBzdGF0ZXMuZGVmYXVsdC53aWR0aFxuXHRcdGhlaWdodCA9IEBzdGF0ZXMuZGVmYXVsdC5oZWlnaHRcblxuXHRcdEBsYXllcnMuaW1hZ2Uuc3RhdGVzLmRlZmF1bHQud2lkdGggPSB3aWR0aFxuXHRcdEBsYXllcnMuaW1hZ2Uuc3RhdGVzLmRlZmF1bHQuaGVpZ2h0ID0gaGVpZ2h0XG5cdFx0VXRpbHMuYWxpZ25EZWZhdWx0LmJvdHRvbShAbGF5ZXJzLnpvb20pXG5cdFx0VXRpbHMuYWxpZ25EZWZhdWx0LnJpZ2h0KEBsYXllcnMuY2hlY2tNYXJrLCAtMTIpXG4iLCJEZXNpZ24gPSB7fVxuXG4jIENvbG91cnNcbiMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjXG5cbkRlc2lnbi5jb2xvdXIgPVxuXHRyZWQ6IG5ldyBDb2xvcihcIiNGRjRCNDRcIilcblx0cmVkRGFyazogbmV3IENvbG9yKFwiI0NDMDAwMFwiKVxuXHRyZWRMaWdodDogbmV3IENvbG9yKFwiI0ZGQTA5OFwiKVxuXHR0ZWFsOiBuZXcgQ29sb3IoXCIjMjZDRkEyXCIpXG5cdHRlYWxEYXJrOiBuZXcgQ29sb3IoXCIjMjFCNThFXCIpXG5cdHRlYWxMaWdodDogbmV3IENvbG9yKFwiIzcwREVCRlwiKVxuXHRkaWZmZXJlbmNlOiBuZXcgQ29sb3IoXCJoc2xhKDAsMCw1MCwwLjUpXCIpXG5cdHNub3c6IG5ldyBDb2xvcihcIiNGQ0ZERkZcIikgIyBncmV5c1swXVxuXHRzdGVhbTogbmV3IENvbG9yKFwiI0YzRjRGQVwiKSAjIGdyZXlzWzFdXG5cdGZvZzogbmV3IENvbG9yKFwiI0U4RUJGNlwiKSAjIGdyZXlzWzJdXG5cdHNtb2tlOiBuZXcgQ29sb3IoXCIjRDREOUU4XCIpICMgZ3JleXNbM11cblx0c2lsdmVyOiBuZXcgQ29sb3IoXCIjQjdCRUQwXCIpICMgZ3JleXNbNF1cblx0c3RlZWw6IG5ldyBDb2xvcihcIiM4NDhDOUVcIikgIyBncmV5c1s1XVxuXHRzbGF0ZTogbmV3IENvbG9yKFwiIzRCNEY2MFwiKSAjIGdyZXlzWzZdXG5cdGJsYWNrOiBuZXcgQ29sb3IoXCIjMTQxMjI4XCIpICMgZ3JleXNbN11cblxuRGVzaWduLmdyZXlzID0gW0Rlc2lnbi5jb2xvdXIuc25vdywgRGVzaWduLmNvbG91ci5zdGVhbSwgRGVzaWduLmNvbG91ci5mb2csIERlc2lnbi5jb2xvdXIuc21va2UsIERlc2lnbi5jb2xvdXIuc2lsdmVyLCBEZXNpZ24uY29sb3VyLnN0ZWVsLCBEZXNpZ24uY29sb3VyLnNsYXRlLCBEZXNpZ24uY29sb3VyLmJsYWNrXVxuXG4jIEZvbnQgc3R5bGVzXG4jIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjI1xuXG5EZXNpZ24uc2V0Rm9udFNjYWxlID0gKHNjYWxlID0gXCJ3ZWJcIikgLT5cblx0aWYgc2NhbGUgaXMgXCJ3ZWJcIlxuXHRcdERlc2lnbi5mb250ID1cblx0XHRcdFNYOlxuXHRcdFx0XHRib29rOiBcIjQwMCAxMnB4LzEuNjY2NjY2NjY2NjY2NjY2NyBHb3RoYW0gU1NtXCJcblx0XHRcdFx0bWVkaXVtOiBcIjUwMCAxMnB4LzEuNjY2NjY2NjY2NjY2NjY2NyBHb3RoYW0gU1NtXCJcblx0XHRcdFM6XG5cdFx0XHRcdGJvb2s6IFwiNDAwIDE1cHgvMS42IEdvdGhhbSBTU21cIlxuXHRcdFx0XHRtZWRpdW06IFwiNTAwIDE1cHgvMS42IEdvdGhhbSBTU21cIlxuXHRcdFx0XHRjYXBzOiBcIjcwMCAxMXB4LzEuNDU0NTQ1NDU0NTQ1NDU0NiBHb3RoYW0gU1NtXCJcblx0XHRcdE06XG5cdFx0XHRcdGJvb2s6IFwiNDAwIDE5cHgvMS42ODQyMTA1MjYzMTU3ODk0IEdvdGhhbSBTU21cIlxuXHRcdFx0XHRtZWRpdW06IFwiNTAwIDE5cHgvMS42ODQyMTA1MjYzMTU3ODk0IEdvdGhhbSBTU21cIlxuXHRcdFx0XHRjYXBzOiBcIjcwMCAxMnB4LzEuMzMzMzMzMzMzMzMzMzMzMyBHb3RoYW0gU1NtXCJcblx0XHRcdEw6XG5cdFx0XHRcdGJvb2s6IFwiNDAwIDI0cHgvMS4zMzMzMzMzMzMzMzMzMzMzIEdvdGhhbSBTU21cIlxuXHRcdFx0XHRtZWRpdW06IFwiNTAwIDI0cHgvMS4zMzMzMzMzMzMzMzMzMzMzIEdvdGhhbSBTU21cIlxuXHRcdFx0XHRjYXBzOiBcIjcwMCAxNnB4LzEuNSBHb3RoYW0gU1NtXCJcblx0XHRcdExYOlxuXHRcdFx0XHRib29rOiBcIjQwMCAzOXB4LzEuMjMwNzY5MjMwNzY5MjMwOCBHb3RoYW0gU1NtXCJcblx0XHRcdFx0bWVkaXVtOiBcIjUwMCAzOXB4LzEuMjMwNzY5MjMwNzY5MjMwOCBHb3RoYW0gU1NtXCJcblx0XHRcdExYWDpcblx0XHRcdFx0Ym9vazogXCI0MDAgNjNweC8xLjE0Mjg1NzE0IEdvdGhhbSBTU21cIlxuXHRcdFx0XHRtZWRpdW06IFwiNTAwIDYzcHgvMS4xNDI4NTcxNCBHb3RoYW0gU1NtXCJcblx0ZWxzZVxuXHRcdERlc2lnbi5mb250ID1cblx0XHRcdFNYOlxuXHRcdFx0XHRib29rOiBcIjQwMCAxMnB4LzEuMzMzMzMzMzMzMzMzMzMzMyBHb3RoYW0gU1NtXCJcblx0XHRcdFx0bWVkaXVtOiBcIjUwMCAxMnB4LzEuMzMzMzMzMzMzMzMzMzMzMyBHb3RoYW0gU1NtXCJcblx0XHRcdFM6XG5cdFx0XHRcdGJvb2s6IFwiNDAwIDE0cHgvMS43MTQyODU3MSBHb3RoYW0gU1NtXCJcblx0XHRcdFx0bWVkaXVtOiBcIjUwMCAxNHB4LzEuNzE0Mjg1NzEgR290aGFtIFNTbVwiXG5cdFx0XHRcdGNhcHM6IFwiNzAwIDExcHgvMS40NTQ1NDU0NTQ1NDU0NTQ2IEdvdGhhbSBTU21cIlxuXHRcdFx0TTpcblx0XHRcdFx0Ym9vazogXCI0MDAgMTZweC8xLjUgR290aGFtIFNTbVwiXG5cdFx0XHRcdG1lZGl1bTogXCI1MDAgMTZweC8xLjUgR290aGFtIFNTbVwiXG5cdFx0XHRcdGNhcHM6IFwiNzAwIDEycHgvMS4zMzMzMzMzMzMzMzMzMzMzIEdvdGhhbSBTU21cIlxuXHRcdFx0TDpcblx0XHRcdFx0Ym9vazogXCI0MDAgMThweC8xLjMzMzMzMzMzMzMzMzMzMzMgR290aGFtIFNTbVwiXG5cdFx0XHRcdG1lZGl1bTogXCI1MDAgMThweC8xLjMzMzMzMzMzMzMzMzMzMzMgR290aGFtIFNTbVwiXG5cdFx0XHRcdGNhcHM6IFwiNzAwIDE2cHgvMS41IEdvdGhhbSBTU21cIlxuXHRcdFx0TFg6XG5cdFx0XHRcdGJvb2s6IFwiNDAwIDIxcHgvMS4zMzMzMzMzMzMzMzMzMzMzIEdvdGhhbSBTU21cIlxuXHRcdFx0XHRtZWRpdW06IFwiNTAwIDIxcHgvMS4zMzMzMzMzMzMzMzMzMzMzIEdvdGhhbSBTU21cIlxuXHRcdFx0TFhYOlxuXHRcdFx0XHRib29rOiBcIjQwMCAyNHB4LzEuMzMzMzMzMzMzMzMzMzMzMyBHb3RoYW0gU1NtXCJcblx0XHRcdFx0bWVkaXVtOiBcIjUwMCAyNHB4LzEuMzMzMzMzMzMzMzMzMzMzMyBHb3RoYW0gU1NtXCJcblxuRGVzaWduLnNldEZvbnRTY2FsZSgpXG5cbkRlc2lnbi5sZXR0ZXJTcGFjaW5nID1cblx0U1g6IDBcblx0UzogMFxuXHRNOiAwXG5cdEw6IDBcblx0TFg6IC0wLjNcblx0TFhYOiAtMS41XG5cdGNhcHM6IDFcblxuIyBDU1Mgc3R5bGVzXG4jIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjI1xuXG5EZXNpZ24uc3R5bGUgPVxuXHRvdXRsaW5lOlxuXHRcdG91dGxpbmVTdHlsZTogXCJzb2xpZFwiXG5cdFx0b3V0bGluZVdpZHRoOiBcIjNweFwiXG5cdFx0b3V0bGluZUNvbG9yOiBEZXNpZ24uY29sb3VyLnJlZFxuXHRcdG91dGxpbmVPZmZzZXQ6IFwiMXB4XCJcblx0bm9PdXRsaW5lOlxuXHRcdG91dGxpbmVTdHlsZTogXCJub25lXCJcblxuIyBTVkcgYXNzZXRzXG4jIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjI1xuXG5EZXNpZ24uaWNvbiA9XG5cdHBsdXM6IFV0aWxzLmRvbUxvYWREYXRhU3luYyBcImltYWdlcy9pY29uLWFkZC1zLnN2Z1wiXG5cdHRpY2s6IFV0aWxzLmRvbUxvYWREYXRhU3luYyBcImltYWdlcy90aWNrLnN2Z1wiXG5cdGNyb3NzOiBVdGlscy5kb21Mb2FkRGF0YVN5bmMgXCJpbWFnZXMvY3Jvc3Muc3ZnXCJcblx0cHJldmlvdXM6IFV0aWxzLmRvbUxvYWREYXRhU3luYyBcImltYWdlcy9pY29uLXByZXZpb3VzLnN2Z1wiXG5cdG5leHQ6IFV0aWxzLmRvbUxvYWREYXRhU3luYyBcImltYWdlcy9pY29uLW5leHQuc3ZnXCJcblxuZXhwb3J0cy5EZXNpZ24gPSBEZXNpZ25cbiIsIihmdW5jdGlvbiBlKHQsbixyKXtmdW5jdGlvbiBzKG8sdSl7aWYoIW5bb10pe2lmKCF0W29dKXt2YXIgYT10eXBlb2YgcmVxdWlyZT09XCJmdW5jdGlvblwiJiZyZXF1aXJlO2lmKCF1JiZhKXJldHVybiBhKG8sITApO2lmKGkpcmV0dXJuIGkobywhMCk7dmFyIGY9bmV3IEVycm9yKFwiQ2Fubm90IGZpbmQgbW9kdWxlICdcIitvK1wiJ1wiKTt0aHJvdyBmLmNvZGU9XCJNT0RVTEVfTk9UX0ZPVU5EXCIsZn12YXIgbD1uW29dPXtleHBvcnRzOnt9fTt0W29dWzBdLmNhbGwobC5leHBvcnRzLGZ1bmN0aW9uKGUpe3ZhciBuPXRbb11bMV1bZV07cmV0dXJuIHMobj9uOmUpfSxsLGwuZXhwb3J0cyxlLHQsbixyKX1yZXR1cm4gbltvXS5leHBvcnRzfXZhciBpPXR5cGVvZiByZXF1aXJlPT1cImZ1bmN0aW9uXCImJnJlcXVpcmU7Zm9yKHZhciBvPTA7bzxyLmxlbmd0aDtvKyspcyhyW29dKTtyZXR1cm4gc30pIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBS0FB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
