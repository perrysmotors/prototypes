require=(function e(t,n,r){function s(o,u){if(!n[o]){if(!t[o]){var a=typeof require=="function"&&require;if(!u&&a)return a(o,!0);if(i)return i(o,!0);var f=new Error("Cannot find module '"+o+"'");throw f.code="MODULE_NOT_FOUND",f}var l=n[o]={exports:{}};t[o][0].call(l.exports,function(e){var n=t[o][1][e];return s(n?n:e)},l,l.exports,e,t,n,r)}return n[o].exports}var i=typeof require=="function"&&require;for(var o=0;o<r.length;o++)s(r[o]);return s})({"Design":[function(require,module,exports){
var Design;

Design = {};

Design.colour = {
  red: new Color("#EE0000"),
  redDark: new Color("#CC0000"),
  redLight: new Color("#FFA098"),
  teal: new Color("#26CFA2"),
  tealDark: new Color("#21B58E"),
  tealLight: new Color("#70DEBF"),
  difference: new Color("hsla(0,0,50,0.5)"),
  dimming: new Color("hsla(0,0,0,0.5)"),
  snow: new Color("#FAFAFA"),
  steam: new Color("#F0F0F0"),
  fog: new Color("#E5E5E5"),
  smoke: new Color("#CCCCCC"),
  silver: new Color("#B2B2B2"),
  steel: new Color("#7F7F7F"),
  slate: new Color("#595959"),
  black: new Color("#0A0A0A")
};

Design.greys = [Design.colour.snow, Design.colour.steam, Design.colour.fog, Design.colour.smoke, Design.colour.silver, Design.colour.steel, Design.colour.slate, Design.colour.black];

Design.setFontScale = function(scale) {
  if (scale == null) {
    scale = "web";
  }
  if (scale === "web") {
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
      x: Align.right(-8),
      y: 8,
      backgroundColor: "transparent",
      opacity: 0
    });
    this.layers.checkMarkBlur = new Layer({
      name: "checkMarkBlur",
      parent: this.layers.checkMark,
      size: 54,
      x: -11,
      y: -11,
      backgroundColor: "transparent"
    });
    this.layers.checkMarkBG = new Layer({
      name: "checkMarkBG",
      parent: this.layers.checkMark,
      size: 24,
      borderRadius: 12,
      backgroundColor: Design.colour.dimming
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

  Photo.prototype._displayAsHighlighted = function() {};

  Photo.prototype._displayAsNotHighlighted = function() {};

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
    return Utils.alignDefault.right(this.layers.checkMark, -8);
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZnJhbWVyLm1vZHVsZXMuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uLy4uL1VzZXJzL2dpbGVzL0RvY3VtZW50cy9Qb3J0Zm9saW8vV2Vic2l0ZS9Qcm90b3R5cGVzL0lyaXN0YSBUaW1lbGluZS5mcmFtZXIvbW9kdWxlcy9teVV0aWxzLmNvZmZlZSIsIi4uLy4uLy4uLy4uLy4uL1VzZXJzL2dpbGVzL0RvY3VtZW50cy9Qb3J0Zm9saW8vV2Vic2l0ZS9Qcm90b3R5cGVzL0lyaXN0YSBUaW1lbGluZS5mcmFtZXIvbW9kdWxlcy9teU1vZHVsZS5jb2ZmZWUiLCIuLi8uLi8uLi8uLi8uLi9Vc2Vycy9naWxlcy9Eb2N1bWVudHMvUG9ydGZvbGlvL1dlYnNpdGUvUHJvdG90eXBlcy9JcmlzdGEgVGltZWxpbmUuZnJhbWVyL21vZHVsZXMvaW5wdXQuY29mZmVlIiwiLi4vLi4vLi4vLi4vLi4vVXNlcnMvZ2lsZXMvRG9jdW1lbnRzL1BvcnRmb2xpby9XZWJzaXRlL1Byb3RvdHlwZXMvSXJpc3RhIFRpbWVsaW5lLmZyYW1lci9tb2R1bGVzL1Bob3RvLmNvZmZlZSIsIi4uLy4uLy4uLy4uLy4uL1VzZXJzL2dpbGVzL0RvY3VtZW50cy9Qb3J0Zm9saW8vV2Vic2l0ZS9Qcm90b3R5cGVzL0lyaXN0YSBUaW1lbGluZS5mcmFtZXIvbW9kdWxlcy9EZXNpZ24uY29mZmVlIiwibm9kZV9tb2R1bGVzL2Jyb3dzZXItcGFjay9fcHJlbHVkZS5qcyJdLCJzb3VyY2VzQ29udGVudCI6WyIjIGRvV2hpbGUgd2lsbCByZWN1cnNpdmVseSBjYWxsIGl0c2VsZiB1bnRpbCB0aGUgY29uZGl0aW9uIGlzIGZhbHNlXG5VdGlscy5kb1doaWxlID0gKGNvbmRpdGlvbiwgZG9GdW5jdGlvbikgLT5cblx0aWYgY29uZGl0aW9uKCkgaXMgdHJ1ZVxuXHRcdGRvRnVuY3Rpb24oKVxuXHRcdFV0aWxzLmRvV2hpbGUoY29uZGl0aW9uLCBkb0Z1bmN0aW9uKVxuXG4jIFNvcnQgYXJyYXkgYnkgbG93ZXN0LWluZGV4LWZpcnN0IHdpdGggYXJyYXkuc29ydChjb21wYXJlSW5kZXhBc2NlbmRpbmcpXG5VdGlscy5jb21wYXJlSW5kZXhBc2NlbmRpbmcgPSAoYSxiKSAtPlxuXHRyZXR1cm4gYS5pbmRleCAtIGIuaW5kZXhcblxuIyBDb252ZXJ0IGV2ZW50IHggYW5kIHkgdG8gcG9pbnQgaW4gc2NyZWVuXG5VdGlscy5ldmVudFBvaW50SW5TY3JlZW4gPSAoZXZlbnQpIC0+XG5cdHBvaW50ID1cblx0XHR4OiBldmVudC54XG5cdFx0eTogZXZlbnQueVxuXHRyZXR1cm4gQ2FudmFzLmNvbnZlcnRQb2ludFRvU2NyZWVuKHBvaW50KVxuXG4jIENhbGN1bGF0ZSBjb2x1bW4gdmFsdWVzXG5VdGlscy5jb2x1bW4gPVxuXHRudW1iZXJPZkNvbHVtbnM6IDEyXG5cdHRvdGFsV2lkdGg6IDE0NDBcblx0Z3V0dGVyV2lkdGg6IDMyXG5cdGd1dHRlck9uT3V0c2lkZTogdHJ1ZVxuXG5cdHNldFBhcmFtZXRlcnM6IChvcHRpb25zKSAtPlxuXHRcdF8ubWVyZ2UgdGhpcywgb3B0aW9uc1xuXG5cdG1hcmdpbjogLT5cblx0XHRpZiBAZ3V0dGVyT25PdXRzaWRlXG5cdFx0XHRyZXR1cm4gQGd1dHRlcldpZHRoIC8gMlxuXHRcdGVsc2Vcblx0XHRcdHJldHVybiAwXG5cblx0d2lkdGhQbHVzR3V0dGVyOiAtPlxuXHRcdGlmIEBndXR0ZXJPbk91dHNpZGVcblx0XHRcdHJldHVybiBAdG90YWxXaWR0aCAvIEBudW1iZXJPZkNvbHVtbnNcblx0XHRlbHNlXG5cdFx0XHRyZXR1cm4gKEB0b3RhbFdpZHRoICsgQGd1dHRlcldpZHRoKSAvIEBudW1iZXJPZkNvbHVtbnNcblxuXHR4OiAoY29sdW1uUG9zaXRpb24gPSAxKSAtPlxuXHRcdG1hcmdpbiA9IEBtYXJnaW4oKVxuXG5cdFx0aWYgQHRvdGFsV2lkdGggPCBTY3JlZW4ud2lkdGhcblx0XHRcdG9mZnNldCA9IChTY3JlZW4ud2lkdGggLSBAdG90YWxXaWR0aCkgLyAyICsgbWFyZ2luXG5cdFx0ZWxzZVxuXHRcdFx0b2Zmc2V0ID0gbWFyZ2luXG5cblx0XHRyZXR1cm4gKGNvbHVtblBvc2l0aW9uIC0gMSkgKiBAd2lkdGhQbHVzR3V0dGVyKCkgKyBvZmZzZXRcblxuXHRtYXhYOiAoY29sdW1uUG9zaXRpb24gPSAxKSAtPlxuXHRcdHJldHVybiBAeChjb2x1bW5Qb3NpdGlvbikgKyBAd2lkdGhQbHVzR3V0dGVyKCkgLSBAZ3V0dGVyV2lkdGhcblxuXHRzcGFuOiAobnVtYmVyT2ZDb2x1bW5zKSAtPlxuXHRcdHJldHVybiBAd2lkdGhQbHVzR3V0dGVyKCkgKiBudW1iZXJPZkNvbHVtbnMgLSBAZ3V0dGVyV2lkdGhcblxuIyBTZXQgZGVmYXVsdCBzdGF0ZSBvZiBsYXllciB0byBhbGlnbiB3aXRoIGRlZmFsdCBzdGF0ZSBvZiBwYXJlbnRcblV0aWxzLmFsaWduRGVmYXVsdCA9XG5cdHJpZ2h0OiAobGF5ZXIsIG9mZnNldCA9IDApIC0+XG5cdFx0bGF5ZXIuc3RhdGVzLmRlZmF1bHQueCA9IGxheWVyLnBhcmVudC5zdGF0ZXMuZGVmYXVsdC53aWR0aCAtIGxheWVyLnN0YXRlcy5kZWZhdWx0LndpZHRoICsgb2Zmc2V0XG5cdGJvdHRvbTogKGxheWVyLCBvZmZzZXQgPSAwKSAtPlxuXHRcdGxheWVyLnN0YXRlcy5kZWZhdWx0LnkgPSBsYXllci5wYXJlbnQuc3RhdGVzLmRlZmF1bHQuaGVpZ2h0IC0gbGF5ZXIuc3RhdGVzLmRlZmF1bHQuaGVpZ2h0ICsgb2Zmc2V0XG5cblV0aWxzLmFuaW1hdGVEZWZhdWx0RnJhbWUgPSAobGF5ZXIsIG9wdGlvbnMpIC0+XG5cdGxheWVyLmFuaW1hdGVcblx0XHR4OiBsYXllci5zdGF0ZXMuZGVmYXVsdC54XG5cdFx0b3B0aW9uczogb3B0aW9uc1xuXHRsYXllci5hbmltYXRlXG5cdFx0eTogbGF5ZXIuc3RhdGVzLmRlZmF1bHQueVxuXHRcdG9wdGlvbnM6IG9wdGlvbnNcblx0bGF5ZXIuYW5pbWF0ZVxuXHRcdHdpZHRoOiBsYXllci5zdGF0ZXMuZGVmYXVsdC53aWR0aFxuXHRcdGhlaWdodDogbGF5ZXIuc3RhdGVzLmRlZmF1bHQuaGVpZ2h0XG5cdFx0b3B0aW9uczogb3B0aW9uc1xuXG5VdGlscy5hbmltYXRlRGVmYXVsdFNpemUgPSAobGF5ZXIsIG9wdGlvbnMpIC0+XG5cdGxheWVyLmFuaW1hdGVcblx0XHR3aWR0aDogbGF5ZXIuc3RhdGVzLmRlZmF1bHQud2lkdGhcblx0XHRoZWlnaHQ6IGxheWVyLnN0YXRlcy5kZWZhdWx0LmhlaWdodFxuXHRcdG9wdGlvbnM6IG9wdGlvbnNcblxuVXRpbHMuYW5pbWF0ZURlZmF1bHRQb2ludCA9IChsYXllciwgb3B0aW9ucykgLT5cblx0bGF5ZXIuYW5pbWF0ZVxuXHRcdHg6IGxheWVyLnN0YXRlcy5kZWZhdWx0Lnhcblx0XHR5OiBsYXllci5zdGF0ZXMuZGVmYXVsdC55XG5cdFx0b3B0aW9uczogb3B0aW9uc1xuIiwiIyBBZGQgdGhlIGZvbGxvd2luZyBsaW5lIHRvIHlvdXIgcHJvamVjdCBpbiBGcmFtZXIgU3R1ZGlvLiBcbiMgbXlNb2R1bGUgPSByZXF1aXJlIFwibXlNb2R1bGVcIlxuIyBSZWZlcmVuY2UgdGhlIGNvbnRlbnRzIGJ5IG5hbWUsIGxpa2UgbXlNb2R1bGUubXlGdW5jdGlvbigpIG9yIG15TW9kdWxlLm15VmFyXG5cbmV4cG9ydHMubXlWYXIgPSBcIm15VmFyaWFibGVcIlxuXG5leHBvcnRzLm15RnVuY3Rpb24gPSAtPlxuXHRwcmludCBcIm15RnVuY3Rpb24gaXMgcnVubmluZ1wiXG5cbmV4cG9ydHMubXlBcnJheSA9IFsxLCAyLCAzXSIsIkV2ZW50cy5FbnRlcktleSA9IFwiRW50ZXJLZXlcIlxuRXZlbnRzLlNwYWNlS2V5ID0gXCJTcGFjZUtleVwiXG5FdmVudHMuQmFja3NwYWNlS2V5ID0gXCJCYWNrc3BhY2VLZXlcIlxuRXZlbnRzLkNhcHNMb2NrS2V5ID0gXCJDYXBzTG9ja0tleVwiXG5FdmVudHMuU2hpZnRLZXkgPSBcIlNoaWZ0S2V5XCJcbkV2ZW50cy5WYWx1ZUNoYW5nZSA9IFwiVmFsdWVDaGFuZ2VcIlxuRXZlbnRzLklucHV0Rm9jdXMgPSBcIklucHV0Rm9jdXNcIlxuRXZlbnRzLklucHV0Qmx1ciA9IFwiSW5wdXRCbHVyXCJcblxuY2xhc3MgZXhwb3J0cy5JbnB1dExheWVyIGV4dGVuZHMgVGV4dExheWVyXG5cblx0Y29uc3RydWN0b3I6IChvcHRpb25zPXt9KSAtPlxuXG5cdFx0Xy5kZWZhdWx0cyBvcHRpb25zLFxuXHRcdFx0YmFja2dyb3VuZENvbG9yOiBcIiNGRkZcIlxuXHRcdFx0d2lkdGg6IDM3NVxuXHRcdFx0aGVpZ2h0OiA2MFxuXHRcdFx0cGFkZGluZzpcblx0XHRcdFx0bGVmdDogMjBcblx0XHRcdHRleHQ6IFwiVHlwZSBzb21ldGhpbmcuLi5cIlxuXHRcdFx0Zm9udFNpemU6IDQwXG5cdFx0XHRmb250V2VpZ2h0OiAzMDBcblxuXHRcdGlmIG9wdGlvbnMubXVsdGlMaW5lXG5cdFx0XHRvcHRpb25zLnBhZGRpbmcudG9wID89IDIwXG5cblx0XHRAX2lucHV0RWxlbWVudCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJpbnB1dFwiKVxuXHRcdEBfaW5wdXRFbGVtZW50LnN0eWxlLnBvc2l0aW9uID0gXCJhYnNvbHV0ZVwiXG5cblx0XHRzdXBlciBvcHRpb25zXG5cblx0XHQjIEdsb2JhbHNcblx0XHRAX2JhY2tncm91bmQgPSB1bmRlZmluZWRcblx0XHRAX3BsYWNlaG9sZGVyID0gdW5kZWZpbmVkXG5cdFx0QF9pc0Rlc2lnbkxheWVyID0gZmFsc2VcblxuXHRcdCMgTGF5ZXIgY29udGFpbmluZyBpbnB1dCBlbGVtZW50XG5cdFx0QGlucHV0ID0gbmV3IExheWVyXG5cdFx0XHRiYWNrZ3JvdW5kQ29sb3I6IFwidHJhbnNwYXJlbnRcIlxuXHRcdFx0bmFtZTogXCJpbnB1dFwiXG5cdFx0XHR3aWR0aDogQHdpZHRoXG5cdFx0XHRoZWlnaHQ6IEBoZWlnaHRcblx0XHRcdHBhcmVudDogQFxuXG5cdFx0IyBUZXh0IGFyZWFcblx0XHRpZiBAbXVsdGlMaW5lXG5cdFx0XHRAX2lucHV0RWxlbWVudCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJ0ZXh0YXJlYVwiKVxuXG5cdFx0IyBBcHBlbmQgZWxlbWVudFxuXHRcdEBpbnB1dC5fZWxlbWVudC5hcHBlbmRDaGlsZChAX2lucHV0RWxlbWVudClcblxuXHRcdCMgTWF0Y2ggVGV4dExheWVyIGRlZmF1bHRzIGFuZCB0eXBlIHByb3BlcnRpZXNcblx0XHRAX3NldFRleHRQcm9wZXJ0aWVzKEApXG5cblx0XHQjIFNldCBhdHRyaWJ1dGVzXG5cdFx0QF9pbnB1dEVsZW1lbnQuYXV0b2NvbXBsZXRlID0gXCJvZmZcIlxuXHRcdEBfaW5wdXRFbGVtZW50LmF1dG9jb3JyZWN0ID0gXCJvZmZcIlxuXHRcdEBfaW5wdXRFbGVtZW50LnNwZWxsY2hlY2sgPSBmYWxzZVxuXG5cdFx0IyBUaGUgaWQgc2VydmVzIHRvIGRpZmZlcmVudGlhdGUgbXVsdGlwbGUgaW5wdXQgZWxlbWVudHMgZnJvbSBvbmUgYW5vdGhlci5cblx0XHQjIFRvIGFsbG93IHN0eWxpbmcgdGhlIHBsYWNlaG9sZGVyIGNvbG9ycyBvZiBzZXBlcmF0ZSBlbGVtZW50cy5cblx0XHRAX2lucHV0RWxlbWVudC5jbGFzc05hbWUgPSBcImlucHV0XCIgKyBAaWRcblxuXHRcdCMgQWxsIGluaGVyaXRlZCBwcm9wZXJ0aWVzXG5cdFx0dGV4dFByb3BlcnRpZXMgPVxuXHRcdFx0e0B0ZXh0LCBAZm9udEZhbWlseSwgQGZvbnRTaXplLCBAbGluZUhlaWdodCwgQGZvbnRXZWlnaHQsIEBjb2xvciwgQGJhY2tncm91bmRDb2xvciwgQHdpZHRoLCBAaGVpZ2h0LCBAcGFkZGluZywgQHBhcmVudH1cblxuXHRcdGZvciBwcm9wZXJ0eSwgdmFsdWUgb2YgdGV4dFByb3BlcnRpZXNcblxuXHRcdFx0QG9uIFwiY2hhbmdlOiN7cHJvcGVydHl9XCIsICh2YWx1ZSkgPT5cblx0XHRcdFx0IyBSZXNldCB0ZXh0TGF5ZXIgY29udGVudHNcblx0XHRcdFx0QF9lbGVtZW50SFRNTC5jaGlsZHJlblswXS50ZXh0Q29udGVudCA9IFwiXCJcblxuXHRcdFx0XHRyZXR1cm4gaWYgQF9pc0Rlc2lnbkxheWVyXG5cdFx0XHRcdEBfc2V0VGV4dFByb3BlcnRpZXMoQClcblx0XHRcdFx0QF9zZXRQbGFjZWhvbGRlckNvbG9yKEBfaWQsIEBjb2xvcilcblxuXG5cdFx0IyBTZXQgZGVmYXVsdCBwbGFjZWhvbGRlclxuXHRcdEBfc2V0UGxhY2Vob2xkZXIoQHRleHQpXG5cdFx0QF9zZXRQbGFjZWhvbGRlckNvbG9yKEBfaWQsIEBjb2xvcilcblxuXHRcdCMgUmVzZXQgdGV4dExheWVyIGNvbnRlbnRzXG5cdFx0QF9lbGVtZW50SFRNTC5jaGlsZHJlblswXS50ZXh0Q29udGVudCA9IFwiXCJcblxuXHRcdCMgQ2hlY2sgaWYgaW4gZm9jdXNcblx0XHRAX2lzRm9jdXNlZCA9IGZhbHNlXG5cblx0XHQjIERlZmF1bHQgZm9jdXMgaW50ZXJhY3Rpb25cblx0XHRAX2lucHV0RWxlbWVudC5vbmZvY3VzID0gKGUpID0+XG5cblx0XHRcdEBmb2N1c0NvbG9yID89IFwiIzAwMFwiXG5cblx0XHRcdCMgRW1pdCBmb2N1cyBldmVudFxuXHRcdFx0QGVtaXQoRXZlbnRzLklucHV0Rm9jdXMsIGV2ZW50KVxuXG5cdFx0XHRAX2lzRm9jdXNlZCA9IHRydWVcblxuXHRcdCMgRW1pdCBibHVyIGV2ZW50XG5cdFx0QF9pbnB1dEVsZW1lbnQub25ibHVyID0gKGUpID0+XG5cdFx0XHRAZW1pdChFdmVudHMuSW5wdXRCbHVyLCBldmVudClcblxuXHRcdFx0QF9pc0ZvY3VzZWQgPSBmYWxzZVxuXG5cdFx0IyBUbyBmaWx0ZXIgaWYgdmFsdWUgY2hhbmdlZCBsYXRlclxuXHRcdGN1cnJlbnRWYWx1ZSA9IHVuZGVmaW5lZFxuXG5cdFx0IyBTdG9yZSBjdXJyZW50IHZhbHVlXG5cdFx0QF9pbnB1dEVsZW1lbnQub25rZXlkb3duID0gKGUpID0+XG5cdFx0XHRjdXJyZW50VmFsdWUgPSBAdmFsdWVcblxuXHRcdFx0IyBJZiBjYXBzIGxvY2sga2V5IGlzIHByZXNzZWQgZG93blxuXHRcdFx0aWYgZS53aGljaCBpcyAyMFxuXHRcdFx0XHRAZW1pdChFdmVudHMuQ2Fwc0xvY2tLZXksIGV2ZW50KVxuXG5cdFx0XHQjIElmIHNoaWZ0IGtleSBpcyBwcmVzc2VkXG5cdFx0XHRpZiBlLndoaWNoIGlzIDE2XG5cdFx0XHRcdEBlbWl0KEV2ZW50cy5TaGlmdEtleSwgZXZlbnQpXG5cblx0XHRAX2lucHV0RWxlbWVudC5vbmtleXVwID0gKGUpID0+XG5cblx0XHRcdGlmIGN1cnJlbnRWYWx1ZSBpc250IEB2YWx1ZVxuXHRcdFx0XHRAZW1pdChcImNoYW5nZTp2YWx1ZVwiLCBAdmFsdWUpXG5cdFx0XHRcdEBlbWl0KEV2ZW50cy5WYWx1ZUNoYW5nZSwgQHZhbHVlKVxuXG5cdFx0XHQjIElmIGVudGVyIGtleSBpcyBwcmVzc2VkXG5cdFx0XHRpZiBlLndoaWNoIGlzIDEzXG5cdFx0XHRcdEBlbWl0KEV2ZW50cy5FbnRlcktleSwgZXZlbnQpXG5cblx0XHRcdCMgSWYgYmFja3NwYWNlIGtleSBpcyBwcmVzc2VkXG5cdFx0XHRpZiBlLndoaWNoIGlzIDhcblx0XHRcdFx0QGVtaXQoRXZlbnRzLkJhY2tzcGFjZUtleSwgZXZlbnQpXG5cblx0XHRcdCMgSWYgc3BhY2Uga2V5IGlzIHByZXNzZWRcblx0XHRcdGlmIGUud2hpY2ggaXMgMzJcblx0XHRcdFx0QGVtaXQoRXZlbnRzLlNwYWNlS2V5LCBldmVudClcblxuXHRcdFx0IyBJZiBjYXBzIGxvY2sga2V5IGlzIHByZXNzZWQgdXBcblx0XHRcdGlmIGUud2hpY2ggaXMgMjBcblx0XHRcdFx0QGVtaXQoRXZlbnRzLkNhcHNMb2NrS2V5LCBldmVudClcblxuXHRfc2V0UGxhY2Vob2xkZXI6ICh0ZXh0KSA9PlxuXHRcdEBfaW5wdXRFbGVtZW50LnBsYWNlaG9sZGVyID0gdGV4dFxuXG5cdF9zZXRQbGFjZWhvbGRlckNvbG9yOiAoaWQsIGNvbG9yKSAtPlxuXHRcdGRvY3VtZW50LnN0eWxlU2hlZXRzWzBdLmFkZFJ1bGUoXCIuaW5wdXQje2lkfTo6LXdlYmtpdC1pbnB1dC1wbGFjZWhvbGRlclwiLCBcImNvbG9yOiAje2NvbG9yfVwiKVxuXG5cdF9jaGVja0RldmljZVBpeGVsUmF0aW86IC0+XG5cdFx0cmF0aW8gPSAoU2NyZWVuLndpZHRoIC8gRnJhbWVyLkRldmljZS5zY3JlZW4ud2lkdGgpXG5cdFx0aWYgVXRpbHMuaXNEZXNrdG9wKClcblx0XHRcdCMgQDN4XG5cdFx0XHRpZiByYXRpbyA8IDAuNSBhbmQgcmF0aW8gPiAwLjI1XG5cdFx0XHRcdGRwciA9IDEgLSByYXRpb1xuXHRcdFx0IyBANHhcblx0XHRcdGVsc2UgaWYgcmF0aW8gaXMgMC4yNVxuXHRcdFx0XHRkcHIgPSAxIC0gKHJhdGlvICogMilcblx0XHRcdCMgQDF4LCBAMnhcblx0XHRcdGVsc2Vcblx0XHRcdFx0ZHByID0gVXRpbHMuZGV2aWNlUGl4ZWxSYXRpbygpXG5cdFx0XHRpZiBGcmFtZXIuRGV2aWNlLmRldmljZVR5cGUgaXMgXCJmdWxsc2NyZWVuXCJcblx0XHRcdFx0ZHByID0gMlxuXHRcdGVsc2Vcblx0XHRcdCMgQDN4XG5cdFx0XHRpZiByYXRpbyA8IDAuNSBhbmQgcmF0aW8gPiAwLjI1XG5cdFx0XHRcdGRwciA9IDEgLSByYXRpb1xuXHRcdFx0IyBANHhcblx0XHRcdGVsc2UgaWYgcmF0aW8gaXMgMC4yNVxuXHRcdFx0XHRkcHIgPSAxIC0gKHJhdGlvICogMilcblx0XHRcdCMgQDF4LCBAMnhcblx0XHRcdGVsc2UgaWYgcmF0aW8gaXMgMC41XG5cdFx0XHRcdGRwciA9IDFcblxuXHRcdHJldHVybiBkcHJcblxuXHRfc2V0VGV4dFByb3BlcnRpZXM6IChsYXllcikgPT5cblxuXHRcdGRwciA9IEBfY2hlY2tEZXZpY2VQaXhlbFJhdGlvKClcblxuXHRcdGlmIG5vdCBAX2lzRGVzaWduTGF5ZXJcblx0XHRcdEBfaW5wdXRFbGVtZW50LnN0eWxlLmZvbnRGYW1pbHkgPSBsYXllci5mb250RmFtaWx5XG5cdFx0XHRAX2lucHV0RWxlbWVudC5zdHlsZS5mb250U2l6ZSA9IFwiI3tsYXllci5mb250U2l6ZSAvIGRwcn1weFwiXG5cdFx0XHRAX2lucHV0RWxlbWVudC5zdHlsZS5mb250V2VpZ2h0ID0gbGF5ZXIuZm9udFdlaWdodCA/IFwibm9ybWFsXCJcblx0XHRcdEBfaW5wdXRFbGVtZW50LnN0eWxlLnBhZGRpbmdUb3AgPSBcIiN7bGF5ZXIucGFkZGluZy50b3AgKiAyIC8gZHByfXB4XCJcblx0XHRcdEBfaW5wdXRFbGVtZW50LnN0eWxlLnBhZGRpbmdSaWdodCA9IFwiI3tsYXllci5wYWRkaW5nLmJvdHRvbSAqIDIgLyBkcHJ9cHhcIlxuXHRcdFx0QF9pbnB1dEVsZW1lbnQuc3R5bGUucGFkZGluZ0JvdHRvbSA9IFwiI3tsYXllci5wYWRkaW5nLnJpZ2h0ICogMiAvIGRwcn1weFwiXG5cdFx0XHRAX2lucHV0RWxlbWVudC5zdHlsZS5wYWRkaW5nTGVmdCA9IFwiI3tsYXllci5wYWRkaW5nLmxlZnQgKiAyIC8gZHByfXB4XCJcblxuXHRcdEBfaW5wdXRFbGVtZW50LnN0eWxlLndpZHRoID0gXCIjeygobGF5ZXIud2lkdGggLSBsYXllci5wYWRkaW5nLmxlZnQgKiAyKSAqIDIgLyBkcHIpfXB4XCJcblx0XHRAX2lucHV0RWxlbWVudC5zdHlsZS5oZWlnaHQgPSBcIiN7bGF5ZXIuaGVpZ2h0ICogMiAvIGRwcn1weFwiXG5cdFx0QF9pbnB1dEVsZW1lbnQuc3R5bGUub3V0bGluZSA9IFwibm9uZVwiXG5cdFx0QF9pbnB1dEVsZW1lbnQuc3R5bGUuYmFja2dyb3VuZENvbG9yID0gXCJ0cmFuc3BhcmVudFwiXG5cdFx0QF9pbnB1dEVsZW1lbnQuc3R5bGUuY3Vyc29yID0gXCJhdXRvXCJcblx0XHRAX2lucHV0RWxlbWVudC5zdHlsZS53ZWJraXRBcHBlYXJhbmNlID0gXCJub25lXCJcblx0XHRAX2lucHV0RWxlbWVudC5zdHlsZS5yZXNpemUgPSBcIm5vbmVcIlxuXHRcdEBfaW5wdXRFbGVtZW50LnN0eWxlLm92ZXJmbG93ID0gXCJoaWRkZW5cIlxuXHRcdEBfaW5wdXRFbGVtZW50LnN0eWxlLndlYmtpdEZvbnRTbW9vdGhpbmcgPSBcImFudGlhbGlhc2VkXCJcblxuXHRhZGRCYWNrZ3JvdW5kTGF5ZXI6IChsYXllcikgLT5cblx0XHRAX2JhY2tncm91bmQgPSBsYXllclxuXHRcdEBfYmFja2dyb3VuZC5wYXJlbnQgPSBAXG5cdFx0QF9iYWNrZ3JvdW5kLm5hbWUgPSBcImJhY2tncm91bmRcIlxuXHRcdEBfYmFja2dyb3VuZC54ID0gQF9iYWNrZ3JvdW5kLnkgPSAwXG5cdFx0QF9iYWNrZ3JvdW5kLl9lbGVtZW50LmFwcGVuZENoaWxkKEBfaW5wdXRFbGVtZW50KVxuXG5cdFx0cmV0dXJuIEBfYmFja2dyb3VuZFxuXG5cdGFkZFBsYWNlSG9sZGVyTGF5ZXI6IChsYXllcikgLT5cblxuXHRcdEBfaXNEZXNpZ25MYXllciA9IHRydWVcblx0XHRAX2lucHV0RWxlbWVudC5jbGFzc05hbWUgPSBcImlucHV0XCIgKyBsYXllci5pZFxuXHRcdEBwYWRkaW5nID0gbGVmdDogMCwgdG9wOiAwXG5cblx0XHRAX3NldFBsYWNlaG9sZGVyKGxheWVyLnRleHQpXG5cdFx0QF9zZXRUZXh0UHJvcGVydGllcyhsYXllcilcblx0XHRAX3NldFBsYWNlaG9sZGVyQ29sb3IobGF5ZXIuaWQsIGxheWVyLmNvbG9yKVxuXG5cdFx0QG9uIFwiY2hhbmdlOmNvbG9yXCIsID0+XG5cdFx0XHRAX3NldFBsYWNlaG9sZGVyQ29sb3IobGF5ZXIuaWQsIEBjb2xvcilcblxuXHRcdCMgUmVtb3ZlIG9yaWdpbmFsIGxheWVyXG5cdFx0bGF5ZXIudmlzaWJsZSA9IGZhbHNlXG5cdFx0QF9lbGVtZW50SFRNTC5jaGlsZHJlblswXS50ZXh0Q29udGVudCA9IFwiXCJcblxuXHRcdCMgQ29udmVydCBwb3NpdGlvbiB0byBwYWRkaW5nXG5cdFx0ZHByID0gQF9jaGVja0RldmljZVBpeGVsUmF0aW8oKVxuXHRcdEBfaW5wdXRFbGVtZW50LnN0eWxlLmZvbnRTaXplID0gXCIje2xheWVyLmZvbnRTaXplICogMiAvIGRwcn1weFwiXG5cdFx0QF9pbnB1dEVsZW1lbnQuc3R5bGUucGFkZGluZ1RvcCA9IFwiI3tsYXllci55ICogMiAvIGRwcn1weFwiXG5cdFx0QF9pbnB1dEVsZW1lbnQuc3R5bGUucGFkZGluZ0xlZnQgPSBcIiN7bGF5ZXIueCAqIDIgLyBkcHJ9cHhcIlxuXHRcdEBfaW5wdXRFbGVtZW50LnN0eWxlLndpZHRoID0gXCIjeyhAX2JhY2tncm91bmQud2lkdGggLSBsYXllci54ICogMikgKiAyIC8gZHByfXB4XCJcblxuXHRcdGlmIEBtdWx0aUxpbmVcblx0XHRcdEBfaW5wdXRFbGVtZW50LnN0eWxlLmhlaWdodCA9IFwiI3tAX2JhY2tncm91bmQuaGVpZ2h0ICogMiAvIGRwcn1weFwiXG5cblx0XHRAb24gXCJjaGFuZ2U6cGFkZGluZ1wiLCA9PlxuXHRcdFx0QF9pbnB1dEVsZW1lbnQuc3R5bGUucGFkZGluZ1RvcCA9IFwiI3tAcGFkZGluZy50b3AgKiAyIC8gZHByfXB4XCJcblx0XHRcdEBfaW5wdXRFbGVtZW50LnN0eWxlLnBhZGRpbmdMZWZ0ID0gXCIje0BwYWRkaW5nLmxlZnQgKiAyIC8gZHByfXB4XCJcblxuXHRcdHJldHVybiBAX3BsYWNlaG9sZGVyXG5cblx0Zm9jdXM6IC0+XG5cdFx0QF9pbnB1dEVsZW1lbnQuZm9jdXMoKVxuXG5cdEBkZWZpbmUgXCJ2YWx1ZVwiLFxuXHRcdGdldDogLT4gQF9pbnB1dEVsZW1lbnQudmFsdWVcblx0XHRzZXQ6ICh2YWx1ZSkgLT5cblx0XHRcdEBfaW5wdXRFbGVtZW50LnZhbHVlID0gdmFsdWVcblxuXHRAZGVmaW5lIFwiZm9jdXNDb2xvclwiLFxuXHRcdGdldDogLT5cblx0XHRcdEBfaW5wdXRFbGVtZW50LnN0eWxlLmNvbG9yXG5cdFx0c2V0OiAodmFsdWUpIC0+XG5cdFx0XHRAX2lucHV0RWxlbWVudC5zdHlsZS5jb2xvciA9IHZhbHVlXG5cblx0QGRlZmluZSBcIm11bHRpTGluZVwiLCBAc2ltcGxlUHJvcGVydHkoXCJtdWx0aUxpbmVcIiwgZmFsc2UpXG5cblx0IyBOZXcgQ29uc3RydWN0b3Jcblx0QHdyYXAgPSAoYmFja2dyb3VuZCwgcGxhY2Vob2xkZXIsIG9wdGlvbnMpIC0+XG5cdFx0cmV0dXJuIHdyYXBJbnB1dChuZXcgQChvcHRpb25zKSwgYmFja2dyb3VuZCwgcGxhY2Vob2xkZXIsIG9wdGlvbnMpXG5cblx0b25FbnRlcktleTogKGNiKSAtPiBAb24oRXZlbnRzLkVudGVyS2V5LCBjYilcblx0b25TcGFjZUtleTogKGNiKSAtPiBAb24oRXZlbnRzLlNwYWNlS2V5LCBjYilcblx0b25CYWNrc3BhY2VLZXk6IChjYikgLT4gQG9uKEV2ZW50cy5CYWNrc3BhY2VLZXksIGNiKVxuXHRvbkNhcHNMb2NrS2V5OiAoY2IpIC0+IEBvbihFdmVudHMuQ2Fwc0xvY2tLZXksIGNiKVxuXHRvblNoaWZ0S2V5OiAoY2IpIC0+IEBvbihFdmVudHMuU2hpZnRLZXksIGNiKVxuXHRvblZhbHVlQ2hhbmdlOiAoY2IpIC0+IEBvbihFdmVudHMuVmFsdWVDaGFuZ2UsIGNiKVxuXHRvbklucHV0Rm9jdXM6IChjYikgLT4gQG9uKEV2ZW50cy5JbnB1dEZvY3VzLCBjYilcblx0b25JbnB1dEJsdXI6IChjYikgLT4gQG9uKEV2ZW50cy5JbnB1dEJsdXIsIGNiKVxuXG53cmFwSW5wdXQgPSAoaW5zdGFuY2UsIGJhY2tncm91bmQsIHBsYWNlaG9sZGVyKSAtPlxuXHRpZiBub3QgKGJhY2tncm91bmQgaW5zdGFuY2VvZiBMYXllcilcblx0XHR0aHJvdyBuZXcgRXJyb3IoXCJJbnB1dExheWVyIGV4cGVjdHMgYSBiYWNrZ3JvdW5kIGxheWVyLlwiKVxuXG5cdGlmIG5vdCAocGxhY2Vob2xkZXIgaW5zdGFuY2VvZiBUZXh0TGF5ZXIpXG5cdFx0dGhyb3cgbmV3IEVycm9yKFwiSW5wdXRMYXllciBleHBlY3RzIGEgdGV4dCBsYXllci5cIilcblxuXHRpbnB1dCA9IGluc3RhbmNlXG5cblx0aW5wdXQuX19mcmFtZXJJbnN0YW5jZUluZm8gPz0ge31cblx0aW5wdXQuX19mcmFtZXJJbnN0YW5jZUluZm8/Lm5hbWUgPSBpbnN0YW5jZS5jb25zdHJ1Y3Rvci5uYW1lXG5cblx0aW5wdXQuZnJhbWUgPSBiYWNrZ3JvdW5kLmZyYW1lXG5cdGlucHV0LnBhcmVudCA9IGJhY2tncm91bmQucGFyZW50XG5cdGlucHV0LmluZGV4ID0gYmFja2dyb3VuZC5pbmRleFxuXG5cdGlucHV0LmFkZEJhY2tncm91bmRMYXllcihiYWNrZ3JvdW5kKVxuXHRpbnB1dC5hZGRQbGFjZUhvbGRlckxheWVyKHBsYWNlaG9sZGVyKVxuXG5cdHJldHVybiBpbnB1dCIsInJlcXVpcmUgXCJteVV0aWxzXCJcbntEZXNpZ259ID0gcmVxdWlyZSBcIkRlc2lnblwiXG5cbmNsYXNzIGV4cG9ydHMuUGhvdG8gZXh0ZW5kcyBMYXllclxuI1x0U2V0dGluZ3Ncblx0QF9aT09NX1NDQUxFID0gMS4wM1xuXHRAX1NFTEVDVEVEX09QQUNJVFkgPSAwLjI1XG5cbiNcdENsYXNzIHZhcmlhYmxlc1xuXHRAc2VsZWN0aW9uQ2hhbmdlZEV2ZW50ID0gbmV3IEN1c3RvbUV2ZW50KFwiY2hhbmdlOnNlbGVjdGlvblwiKVxuXHRAbW9kZUNoYW5nZWRFdmVudCA9IG5ldyBDdXN0b21FdmVudChcImNoYW5nZTptb2RlXCIpXG5cdEBzZXQgPSBbXVxuXHRAc2VsZWN0aW9uID0gW11cblx0QGN1cnJlbnRNb2RlID0gXCJ2aWV3XCJcblxuXHRjb25zdHJ1Y3RvcjogKG9wdGlvbnMgPSB7fSkgLT5cblxuXHRcdCMgU2V0IGRlZmF1bHQgcHJvcGVydGllc1xuXHRcdF8uZGVmYXVsdHMgb3B0aW9ucyxcblx0XHRcdGJhY2tncm91bmRDb2xvcjogXCJ0cmFuc3BhcmVudFwiXG5cdFx0XHRzaGFkb3dDb2xvcjogRGVzaWduLmNvbG91ci5ibGFjay5hbHBoYSgwKVxuXHRcdFx0c2hhZG93WDogMFxuXHRcdFx0c2hhZG93WTogMFxuXHRcdFx0c2hhZG93Qmx1cjogMjRcblx0XHRcdHNoYWRvd1NwcmVhZDogMFxuXHRcdFx0Y2xpcDogdHJ1ZVxuXG5cdFx0IyBHZXQgZGVmYXVsdCBsYXllciBmdW5jdGlvbmFsaXR5XG5cdFx0c3VwZXIob3B0aW9ucylcblxuXHRcdCMgU2V0IGN1c3RvbSBwcm9wZXJ0aWVzXG5cdFx0QGltYWdlVVJMID0gb3B0aW9ucy5waG90b1xuXHRcdEBpc1NlbGVjdGVkID0gZmFsc2VcblxuXHRcdCMgQWRkIG5ldyBwaG90byB0byBzZXRcblx0XHRQaG90by5zZXQucHVzaCB0aGlzXG5cbiMgLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG4jIENyZWF0ZSBjaGlsZCBsYXllcnNcblx0XHRAbGF5ZXJzID0ge31cblxuXHRcdEBsYXllcnMuaW1hZ2UgPSBuZXcgTGF5ZXJcblx0XHRcdG5hbWU6IFwiaW1hZ2VcIlxuXHRcdFx0cGFyZW50OiB0aGlzXG5cdFx0XHRzaXplOiB0aGlzLnNpemVcblx0XHRcdGJhY2tncm91bmRDb2xvcjogXCJ0cmFuc3BhcmVudFwiXG5cdFx0XHRpbWFnZTogb3B0aW9ucy5waG90b1xuXG5cdFx0QGxheWVycy56b29tID0gbmV3IExheWVyXG5cdFx0XHRuYW1lOiBcInpvb21cIlxuXHRcdFx0cGFyZW50OiB0aGlzXG5cdFx0XHRzaXplOiA0MFxuXHRcdFx0eDogMFxuXHRcdFx0eTogQWxpZ24uYm90dG9tXG5cdFx0XHRiYWNrZ3JvdW5kQ29sb3I6IFwidHJhbnNwYXJlbnRcIlxuXHRcdFx0aW1hZ2U6IFwiaW1hZ2VzL3pvb21fYmx1ci5zdmdcIlxuXHRcdFx0b3BhY2l0eTogMFxuXG5cdFx0QGxheWVycy56b29tSWNvbiA9IG5ldyBMYXllclxuXHRcdFx0bmFtZTogXCJ6b29tSWNvblwiXG5cdFx0XHRwYXJlbnQ6IEBsYXllcnMuem9vbVxuXHRcdFx0eDogOFxuXHRcdFx0eTogOFxuXHRcdFx0c2l6ZTogMjRcblx0XHRcdGJhY2tncm91bmRDb2xvcjogXCJ0cmFuc3BhcmVudFwiXG5cdFx0XHRpbWFnZTogXCJpbWFnZXMvaWNvblpvb20uc3ZnXCJcblxuXHRcdEBsYXllcnMuY2hlY2tNYXJrID0gbmV3IExheWVyXG5cdFx0XHRuYW1lOiBcImNoZWNrTWFya1wiXG5cdFx0XHRwYXJlbnQ6IHRoaXNcblx0XHRcdHNpemU6IDI0XG5cdFx0XHR4OiBBbGlnbi5yaWdodCgtOClcblx0XHRcdHk6IDhcblx0XHRcdGJhY2tncm91bmRDb2xvcjogXCJ0cmFuc3BhcmVudFwiXG5cdFx0XHRvcGFjaXR5OiAwXG5cblx0XHRAbGF5ZXJzLmNoZWNrTWFya0JsdXIgPSBuZXcgTGF5ZXJcblx0XHRcdG5hbWU6IFwiY2hlY2tNYXJrQmx1clwiXG5cdFx0XHRwYXJlbnQ6IEBsYXllcnMuY2hlY2tNYXJrXG5cdFx0XHRzaXplOiA1NFxuXHRcdFx0eDogLTExXG5cdFx0XHR5OiAtMTFcblx0XHRcdGJhY2tncm91bmRDb2xvcjogXCJ0cmFuc3BhcmVudFwiXG5cdFx0XHQjIGltYWdlOiBcImltYWdlcy9jaGVja01hcmtfYmx1ci5zdmdcIlxuXG5cdFx0QGxheWVycy5jaGVja01hcmtCRyA9IG5ldyBMYXllclxuXHRcdFx0bmFtZTogXCJjaGVja01hcmtCR1wiXG5cdFx0XHRwYXJlbnQ6IEBsYXllcnMuY2hlY2tNYXJrXG5cdFx0XHRzaXplOiAyNFxuXHRcdFx0Ym9yZGVyUmFkaXVzOiAxMlxuXHRcdFx0YmFja2dyb3VuZENvbG9yOiBEZXNpZ24uY29sb3VyLmRpbW1pbmdcblx0XHRcdCMgYmFja2dyb3VuZENvbG9yOiBEZXNpZ24uY29sb3VyLmRpZmZlcmVuY2Vcblx0XHRcdCMgYmxlbmRpbmc6IFwiZGlmZmVyZW5jZVwiXG5cblx0XHRAbGF5ZXJzLmNoZWNrTWFya0ljb24gPSBuZXcgTGF5ZXJcblx0XHRcdG5hbWU6IFwiY2hlY2tNYXJrSWNvblwiXG5cdFx0XHRwYXJlbnQ6IEBsYXllcnMuY2hlY2tNYXJrXG5cdFx0XHRzaXplOiAyNFxuXHRcdFx0Ym9yZGVyUmFkaXVzOiAxMlxuXHRcdFx0Ym9yZGVyV2lkdGg6IDJcblx0XHRcdGJvcmRlckNvbG9yOiBcInRyYW5zcGFyZW50XCJcblx0XHRcdGNvbG9yOiBcIndoaXRlXCJcblx0XHRcdGJhY2tncm91bmRDb2xvcjogXCJ0cmFuc3BhcmVudFwiXG5cdFx0XHRodG1sOiBEZXNpZ24uaWNvbi50aWNrXG5cbiMgLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG4jIFN0YXRlc1xuXG5cdFx0dGhpcy5zdGF0ZXMgPVxuXHRcdFx0aGlnaGxpZ2h0ZWQ6XG5cdFx0XHRcdHNoYWRvd0NvbG9yOiBEZXNpZ24uY29sb3VyLmJsYWNrLmFscGhhKC41KVxuXHRcdFx0XHRzaGFkb3dZOiAxOFxuXHRcdFx0XHRzaGFkb3dTcHJlYWQ6IC0xMlxuXHRcdFx0bm90SGlnaGxpZ2h0ZWQ6XG5cdFx0XHRcdHNoYWRvd0NvbG9yOiBEZXNpZ24uY29sb3VyLmJsYWNrLmFscGhhKDApXG5cdFx0XHRcdHNoYWRvd1k6IDBcblx0XHRcdFx0c2hhZG93U3ByZWFkOiAwXG5cblx0XHRAbGF5ZXJzLmltYWdlLnN0YXRlcyA9XG5cdFx0XHR6b29tZWQ6XG5cdFx0XHRcdHNjYWxlOiBQaG90by5fWk9PTV9TQ0FMRVxuXHRcdFx0c2VsZWN0ZWQ6XG5cdFx0XHRcdG9wYWNpdHk6IFBob3RvLl9TRUxFQ1RFRF9PUEFDSVRZXG5cblx0XHRAbGF5ZXJzLmNoZWNrTWFyay5zdGF0ZXMgPVxuXHRcdFx0c2hvdzpcblx0XHRcdFx0b3BhY2l0eTogMVxuXG5cdFx0QGxheWVycy5jaGVja01hcmtCRy5zdGF0ZXMgPVxuXHRcdFx0aGlkZTpcblx0XHRcdFx0b3BhY2l0eTogMFxuXG5cdFx0QGxheWVycy5jaGVja01hcmtJY29uLnN0YXRlcyA9XG5cdFx0XHRtb3VzZU91dDpcblx0XHRcdFx0Y29sb3I6IFwid2hpdGVcIlxuXHRcdFx0XHRib3JkZXJDb2xvcjogXCJ0cmFuc3BhcmVudFwiXG5cdFx0XHRcdGJhY2tncm91bmRDb2xvcjogXCJ0cmFuc3BhcmVudFwiXG5cdFx0XHRtb3VzZU92ZXI6XG5cdFx0XHRcdGNvbG9yOiBEZXNpZ24uY29sb3VyLmJsYWNrXG5cdFx0XHRcdGJvcmRlckNvbG9yOiBcInRyYW5zcGFyZW50XCJcblx0XHRcdFx0YmFja2dyb3VuZENvbG9yOiBcIndoaXRlXCJcblx0XHRcdHNlbGVjdGVkOlxuXHRcdFx0XHRjb2xvcjogXCJ3aGl0ZVwiXG5cdFx0XHRcdGJvcmRlckNvbG9yOiBcInRyYW5zcGFyZW50XCJcblx0XHRcdFx0YmFja2dyb3VuZENvbG9yOiBEZXNpZ24uY29sb3VyLnJlZFxuXHRcdFx0bm90U2VsZWN0ZWQ6XG5cdFx0XHRcdGNvbG9yOiBcInRyYW5zcGFyZW50XCJcblx0XHRcdFx0IyBib3JkZXJDb2xvcjogXCJ3aGl0ZVwiXG5cdFx0XHRcdGJhY2tncm91bmRDb2xvcjogXCJ0cmFuc3BhcmVudFwiXG5cbiMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjXG4jIEludGVyYWN0aW9uXG5cblx0XHR0aGlzLm9uTW91c2VFbnRlciBAX2RvTW91c2VPdmVyXG5cblx0XHR0aGlzLm9uTW91c2VMZWF2ZSBAX2RvTW91c2VPdXRcblxuXHRcdHRoaXMub25DbGljayBAX2RvQ2xpY2tcblxuXHRcdEBsYXllcnMuY2hlY2tNYXJrLm9uTW91c2VFbnRlciBAX2RvQ2hlY2tNYXJrTW91c2VPdmVyXG5cblx0XHRAbGF5ZXJzLmNoZWNrTWFyay5vbk1vdXNlTGVhdmUgQF9kb0NoZWNrTWFya01vdXNlT3V0XG5cblx0XHRAbGF5ZXJzLmNoZWNrTWFyay5vbkNsaWNrIChldmVudCwgbGF5ZXIpID0+XG5cdFx0XHRldmVudC5zdG9wUHJvcGFnYXRpb24oKVxuXHRcdFx0QF9kb0NoZWNrTWFya0NsaWNrKClcblxuXHRcdEBsYXllcnMuem9vbS5vbk1vdXNlRW50ZXIgQF9kb1pvb21Nb3VzZU92ZXJcblxuXHRcdEBsYXllcnMuem9vbS5vbk1vdXNlTGVhdmUgQF9kb1pvb21Nb3VzZU91dFxuXG5cdFx0QGxheWVycy56b29tLm9uQ2xpY2sgKGV2ZW50LCBsYXllcikgPT5cblx0XHRcdGV2ZW50LnN0b3BQcm9wYWdhdGlvbigpXG5cdFx0XHRAX2RvWm9vbUNsaWNrKClcblxuIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyNcblxuXHRfZG9Nb3VzZU92ZXI6ID0+XG5cdFx0c3dpdGNoXG5cdFx0XHR3aGVuIFBob3RvLmN1cnJlbnRNb2RlIGlzIFwidmlld1wiXG5cdFx0XHRcdGRvY3VtZW50LmJvZHkuc3R5bGUuY3Vyc29yID0gXCJwb2ludGVyXCJcblx0XHRcdFx0QF9kaXNwbGF5QXNIaWdobGlnaHRlZCgpXG5cdFx0XHRcdEBfc2hvd0NoZWNrTWFyaygpXG5cdFx0XHRcdEBfZGlzcGxheUltYWdlWm9vbWVkKClcblx0XHRcdHdoZW4gUGhvdG8uY3VycmVudE1vZGUgaXMgXCJzZWxlY3RcIlxuXHRcdFx0XHRkb2N1bWVudC5ib2R5LnN0eWxlLmN1cnNvciA9IFwicG9pbnRlclwiXG5cdFx0XHRcdEBfZGlzcGxheUFzSGlnaGxpZ2h0ZWQoKVxuXHRcdFx0XHRAX3Nob3dab29tKClcblx0XHRcdFx0dW5sZXNzIEBpc1NlbGVjdGVkXG5cdFx0XHRcdFx0QF9kaXNwbGF5Q2hlY2tNYXJrQXNNb3VzZU92ZXIoKVxuXHRcdFx0d2hlbiBQaG90by5jdXJyZW50TW9kZSBpcyBcImVkaXRcIlxuXHRcdFx0XHRkb2N1bWVudC5ib2R5LnN0eWxlLmN1cnNvciA9IFwiZ3JhYlwiXG5cdFx0XHRcdEBfZGlzcGxheUFzSGlnaGxpZ2h0ZWQoKVxuXHRcdFx0XHRAX3Nob3dDaGVja01hcmsoKVxuXG5cdF9kb01vdXNlT3V0OiA9PlxuXHRcdGRvY3VtZW50LmJvZHkuc3R5bGUuY3Vyc29yID0gXCJhdXRvXCJcblx0XHRzd2l0Y2hcblx0XHRcdHdoZW4gUGhvdG8uY3VycmVudE1vZGUgaXMgXCJ2aWV3XCJcblx0XHRcdFx0QF9kaXNwbGF5QXNOb3RIaWdobGlnaHRlZCgpXG5cdFx0XHRcdEBfaGlkZUNoZWNrTWFyaygpXG5cdFx0XHRcdEBfZGlzcGxheUltYWdlTm90Wm9vbWVkKClcblx0XHRcdHdoZW4gUGhvdG8uY3VycmVudE1vZGUgaXMgXCJzZWxlY3RcIlxuXHRcdFx0XHRAX2Rpc3BsYXlBc05vdEhpZ2hsaWdodGVkKClcblx0XHRcdFx0QF9oaWRlWm9vbSgpXG5cdFx0XHRcdHVubGVzcyBAaXNTZWxlY3RlZFxuXHRcdFx0XHRcdEBfZGlzcGxheUNoZWNrTWFya0FzTm90U2VsZWN0ZWQoKVxuXHRcdFx0d2hlbiBQaG90by5jdXJyZW50TW9kZSBpcyBcImVkaXRcIlxuXHRcdFx0XHRAX2Rpc3BsYXlBc05vdEhpZ2hsaWdodGVkKClcblx0XHRcdFx0QF9oaWRlQ2hlY2tNYXJrKClcblxuXHRfZG9DbGljazogPT5cblx0XHRzd2l0Y2hcblx0XHRcdHdoZW4gUGhvdG8uY3VycmVudE1vZGUgaXMgXCJ2aWV3XCJcblx0XHRcdFx0UGhvdG8udmlld1Bob3RvKHRoaXMpXG5cdFx0XHRlbHNlXG5cdFx0XHRcdEBfdG9nZ2xlKClcblxuIyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cblxuXHRfZG9DaGVja01hcmtNb3VzZU92ZXI6ID0+XG5cdFx0ZG9jdW1lbnQuYm9keS5zdHlsZS5jdXJzb3IgPSBcInBvaW50ZXJcIlxuXHRcdHN3aXRjaFxuXHRcdFx0d2hlbiBQaG90by5jdXJyZW50TW9kZSBpcyBcInZpZXdcIlxuXHRcdFx0XHRAX2Rpc3BsYXlDaGVja01hcmtBc01vdXNlT3ZlcigpXG5cdFx0XHR3aGVuIFBob3RvLmN1cnJlbnRNb2RlIGlzIFwiZWRpdFwiXG5cdFx0XHRcdEBfZGlzcGxheUNoZWNrTWFya0FzU2VsZWN0ZWQoKVxuXG5cdF9kb0NoZWNrTWFya01vdXNlT3V0OiA9PlxuXHRcdHN3aXRjaFxuXHRcdFx0d2hlbiBQaG90by5jdXJyZW50TW9kZSBpcyBcInZpZXdcIlxuXHRcdFx0XHRAX2Rpc3BsYXlDaGVja01hcmtBc01vdXNlT3V0KClcblx0XHRcdHdoZW4gUGhvdG8uY3VycmVudE1vZGUgaXMgXCJlZGl0XCJcblx0XHRcdFx0ZG9jdW1lbnQuYm9keS5zdHlsZS5jdXJzb3IgPSBcImdyYWJcIlxuXHRcdFx0XHRAX2Rpc3BsYXlDaGVja01hcmtBc01vdXNlT3V0KClcblxuXHRfZG9DaGVja01hcmtDbGljazogPT5cblx0XHRzd2l0Y2hcblx0XHRcdHdoZW4gUGhvdG8uY3VycmVudE1vZGUgaXMgXCJ2aWV3XCJcblx0XHRcdFx0QF90b2dnbGUodHJ1ZSlcblx0XHRcdHdoZW4gUGhvdG8uY3VycmVudE1vZGUgaXMgXCJzZWxlY3RcIlxuXHRcdFx0XHRAX3RvZ2dsZSh0cnVlKVxuXHRcdFx0d2hlbiBQaG90by5jdXJyZW50TW9kZSBpcyBcImVkaXRcIlxuXHRcdFx0XHRQaG90by5kZWxldGVQaG90byh0aGlzKVxuXG4jIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuXG5cdF9kb1pvb21Nb3VzZU92ZXI6ID0+XG5cdFx0aWYgUGhvdG8uY3VycmVudE1vZGUgaXMgXCJzZWxlY3RcIlxuXHRcdFx0QF9kaXNwbGF5SW1hZ2Vab29tZWQoKVxuXG5cdF9kb1pvb21Nb3VzZU91dDogPT5cblx0XHRpZiBQaG90by5jdXJyZW50TW9kZSBpcyBcInNlbGVjdFwiXG5cdFx0XHRAX2Rpc3BsYXlJbWFnZU5vdFpvb21lZCgpXG5cblx0X2RvWm9vbUNsaWNrOiA9PlxuXHRcdGlmIFBob3RvLmN1cnJlbnRNb2RlIGlzIFwic2VsZWN0XCJcblx0XHRcdFBob3RvLnZpZXdQaG90byh0aGlzKVxuXG4jIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuXG5cdF90b2dnbGU6IChjaGVja01hcmtXYXNDbGlja2VkID0gZmFsc2UpID0+XG5cdFx0aWYgQGlzU2VsZWN0ZWRcblx0XHRcdEByZW1vdmVGcm9tU2VsZWN0aW9uKGNoZWNrTWFya1dhc0NsaWNrZWQpXG5cdFx0ZWxzZVxuXHRcdFx0QGFkZFRvU2VsZWN0aW9uKClcblxuIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyNcbiMgQ2xhc3MgbWV0aG9EZXNpZ25cblxuXHRAc3dpdGNoTW9kZTogKG1vZGUgPSBcInZpZXdcIiwgc2tpcCA9IG51bGwpID0+XG5cdFx0QGN1cnJlbnRNb2RlID0gbW9kZVxuXHRcdGZvciBwaG90byBpbiBAc2V0XG5cdFx0XHRpZiBwaG90byBpc250IHNraXBcblx0XHRcdFx0c3dpdGNoXG5cdFx0XHRcdFx0d2hlbiBtb2RlIGlzIFwidmlld1wiXG5cdFx0XHRcdFx0XHRwaG90by5faGlkZUNoZWNrTWFyaygpXG5cdFx0XHRcdFx0XHRkbyAocGhvdG8pIC0+XG5cdFx0XHRcdFx0XHRcdFV0aWxzLmRlbGF5IDAuNSwgLT5cblx0XHRcdFx0XHRcdFx0XHRwaG90by5sYXllcnMuY2hlY2tNYXJrSWNvbi5odG1sID0gRGVzaWduLmljb24udGlja1xuXHRcdFx0XHRcdFx0XHRcdHBob3RvLmxheWVycy5jaGVja01hcmtCRy5zdGF0ZVN3aXRjaChcImRlZmF1bHRcIilcblx0XHRcdFx0XHRcdFx0XHRwaG90by5sYXllcnMuY2hlY2tNYXJrSWNvbi5zdGF0ZVN3aXRjaChcImRlZmF1bHRcIilcblx0XHRcdFx0XHR3aGVuIG1vZGUgaXMgXCJzZWxlY3RcIlxuXHRcdFx0XHRcdFx0cGhvdG8ubGF5ZXJzLmNoZWNrTWFya0ljb24uaHRtbCA9IERlc2lnbi5pY29uLnRpY2tcblx0XHRcdFx0XHRcdHBob3RvLmxheWVycy5jaGVja01hcmtCRy5zdGF0ZVN3aXRjaChcImhpZGVcIilcblx0XHRcdFx0XHRcdHBob3RvLmxheWVycy5jaGVja01hcmtJY29uLnN0YXRlU3dpdGNoKFwibm90U2VsZWN0ZWRcIilcblx0XHRcdFx0XHRcdHBob3RvLl9zaG93Q2hlY2tNYXJrKClcblx0XHRcdFx0XHR3aGVuIG1vZGUgaXMgXCJlZGl0XCJcblx0XHRcdFx0XHRcdHBob3RvLmxheWVycy5jaGVja01hcmtJY29uLmh0bWwgPSBEZXNpZ24uaWNvbi5jcm9zc1xuXHRcdFx0XHRcdFx0cGhvdG8ubGF5ZXJzLmNoZWNrTWFya0JHLnN0YXRlU3dpdGNoKFwiZGVmYXVsdFwiKVxuXHRcdFx0XHRcdFx0cGhvdG8ubGF5ZXJzLmNoZWNrTWFya0ljb24uc3RhdGVTd2l0Y2goXCJtb3VzZU91dFwiKVxuXHRcdFx0XHRcdFx0cGhvdG8uX2hpZGVDaGVja01hcmsoKVxuXHRcdHdpbmRvdy5kaXNwYXRjaEV2ZW50KFBob3RvLm1vZGVDaGFuZ2VkRXZlbnQpXG5cblx0QGNsZWFyU2VsZWN0aW9uOiA9PlxuXHRcdGZvciBwaG90byBpbiBAc2VsZWN0aW9uXG5cdFx0XHRwaG90by5pc1NlbGVjdGVkID0gZmFsc2Vcblx0XHRcdGlmIEBjdXJyZW50TW9kZSBpcyBcInNlbGVjdFwiXG5cdFx0XHRcdHBob3RvLl9kaXNwbGF5QXNSZWd1bGFyTm90U2VsZWN0ZWQoKVxuXHRcdFx0ZWxzZVxuXHRcdFx0XHRwaG90by5fZGlzcGxheUFzRWRpdE5vdFNlbGVjdGVkKClcblx0XHRAc2VsZWN0aW9uLnNwbGljZSgwLCBAc2VsZWN0aW9uLmxlbmd0aClcblxuXHRAdmlld1Bob3RvOiAtPiBudWxsXG5cdEBkZWxldGVQaG90bzogLT4gbnVsbFxuXG4jIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjI1xuIyBNYW5pcHVsYXRpb25cblxuXHRfaGlkZUNoZWNrTWFyazogPT5cblx0XHRAbGF5ZXJzLmNoZWNrTWFyay5hbmltYXRlIFwiZGVmYXVsdFwiLCB0aW1lOiAwLjVcblxuXHRfc2hvd0NoZWNrTWFyazogPT5cblx0XHRAbGF5ZXJzLmNoZWNrTWFyay5hbmltYXRlIFwic2hvd1wiLCB0aW1lOiAwLjJcblxuXHRfaGlkZVpvb206ID0+XG5cdFx0QGxheWVycy56b29tLmFuaW1hdGVcblx0XHRcdG9wYWNpdHk6IDBcblx0XHRcdG9wdGlvbnM6XG5cdFx0XHRcdHRpbWU6IDAuMVxuXG5cdF9zaG93Wm9vbTogPT5cblx0XHRAbGF5ZXJzLnpvb20uYW5pbWF0ZVxuXHRcdFx0b3BhY2l0eTogMVxuXHRcdFx0b3B0aW9uczpcblx0XHRcdFx0dGltZTogMC4xXG5cbiMgLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5cblx0X2Rpc3BsYXlBc0hpZ2hsaWdodGVkOiA9PiByZXR1cm5cblx0XHQjIGlmIFBob3RvLmN1cnJlbnRNb2RlIGlzIFwiZWRpdFwiIG9yIG5vdCB0aGlzLmlzU2VsZWN0ZWRcblx0XHRcdCMgdGhpcy5hbmltYXRlIFwiaGlnaGxpZ2h0ZWRcIiwgdGltZTogMC4yNVxuXHRcdFx0IyB0aGlzLmFuaW1hdGVcblx0XHRcdCMgXHR5OiB0aGlzLnN0YXRlcy5kZWZhdWx0LnkgLSAxXG5cdFx0XHQjIFx0b3B0aW9uczpcblx0XHRcdCMgXHRcdHRpbWU6IDAuMjVcblxuXHRfZGlzcGxheUFzTm90SGlnaGxpZ2h0ZWQ6ID0+IHJldHVyblxuXHRcdCMgdGhpcy5hbmltYXRlIFwibm90SGlnaGxpZ2h0ZWRcIiwgdGltZTogMC41XG5cdFx0IyB0aGlzLmFuaW1hdGVcblx0XHQjIFx0eTogdGhpcy5zdGF0ZXMuZGVmYXVsdC55XG5cdFx0IyBcdG9wdGlvbnM6XG5cdFx0IyBcdFx0dGltZTogMC41XG5cbiMgLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5cblx0X2Rpc3BsYXlJbWFnZVpvb21lZDogPT5cblx0XHRAbGF5ZXJzLmltYWdlLmFuaW1hdGVcblx0XHRcdHNjYWxlOiBQaG90by5fWk9PTV9TQ0FMRVxuXHRcdFx0b3B0aW9uczpcblx0XHRcdFx0dGltZTogMC4yNVxuXG5cdF9kaXNwbGF5SW1hZ2VOb3Rab29tZWQ6ID0+XG5cdFx0QGxheWVycy5pbWFnZS5hbmltYXRlXG5cdFx0XHRzY2FsZTogMVxuXHRcdFx0b3B0aW9uczpcblx0XHRcdFx0dGltZTogMC41XG5cbiMgLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5cblx0X2Rpc3BsYXlBc1JlZ3VsYXJTZWxlY3RlZDogPT5cblx0XHRAX2Rpc3BsYXlBc05vdEhpZ2hsaWdodGVkKClcblx0XHRAbGF5ZXJzLmltYWdlLmFuaW1hdGVcblx0XHRcdG9wYWNpdHk6IFBob3RvLl9TRUxFQ1RFRF9PUEFDSVRZXG5cdFx0XHRzY2FsZTogMVxuXHRcdFx0b3B0aW9uczpcblx0XHRcdFx0dGltZTogMC41XG5cblx0X2Rpc3BsYXlBc1JlZ3VsYXJOb3RTZWxlY3RlZDogPT5cblx0XHRAX2Rpc3BsYXlBc0hpZ2hsaWdodGVkKClcblx0XHRpZiBQaG90by5jdXJyZW50TW9kZSBpcyBcInNlbGVjdFwiXG5cdFx0XHRAbGF5ZXJzLmltYWdlLmFuaW1hdGVcblx0XHRcdFx0b3BhY2l0eTogMVxuXHRcdFx0XHRzY2FsZTogMVxuXHRcdFx0XHRvcHRpb25zOlxuXHRcdFx0XHRcdHRpbWU6IDAuMVxuXHRcdGVsc2Vcblx0XHRcdEBsYXllcnMuaW1hZ2UuYW5pbWF0ZVxuXHRcdFx0XHRvcGFjaXR5OiAxXG5cdFx0XHRcdHNjYWxlOiBQaG90by5fWk9PTV9TQ0FMRVxuXHRcdFx0XHRvcHRpb25zOlxuXHRcdFx0XHRcdHRpbWU6IDAuMVxuXG5cdF9kaXNwbGF5QXNFZGl0U2VsZWN0ZWQ6ID0+XG5cdFx0dGhpcy5zdHlsZSA9IERlc2lnbi5zdHlsZS5vdXRsaW5lXG5cblx0X2Rpc3BsYXlBc0VkaXROb3RTZWxlY3RlZDogPT5cblx0XHR0aGlzLnN0eWxlID0gRGVzaWduLnN0eWxlLm5vT3V0bGluZVxuXG4jIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuXG5cdF9kaXNwbGF5Q2hlY2tNYXJrQXNNb3VzZU92ZXI6ID0+XG5cdFx0QGxheWVycy5jaGVja01hcmtCRy5hbmltYXRlIFwiaGlkZVwiLCB0aW1lOiAwLjJcblx0XHRAbGF5ZXJzLmNoZWNrTWFya0ljb24uYW5pbWF0ZSBcIm1vdXNlT3ZlclwiLCB0aW1lOiAwLjJcblxuXHRfZGlzcGxheUNoZWNrTWFya0FzTW91c2VPdXQ6ID0+XG5cdFx0QGxheWVycy5jaGVja01hcmtCRy5hbmltYXRlIFwiZGVmYXVsdFwiLCB0aW1lOiAwLjJcblx0XHRAbGF5ZXJzLmNoZWNrTWFya0ljb24uYW5pbWF0ZSBcIm1vdXNlT3V0XCIsIHRpbWU6IDAuMlxuXG5cdF9kaXNwbGF5Q2hlY2tNYXJrQXNTZWxlY3RlZDogPT5cblx0XHRAbGF5ZXJzLmNoZWNrTWFya0JHLmFuaW1hdGUgXCJoaWRlXCIsIHRpbWU6IDAuMlxuXHRcdEBsYXllcnMuY2hlY2tNYXJrSWNvbi5hbmltYXRlIFwic2VsZWN0ZWRcIiwgdGltZTogMC4yXG5cblx0X2Rpc3BsYXlDaGVja01hcmtBc05vdFNlbGVjdGVkOiA9PlxuXHRcdEBsYXllcnMuY2hlY2tNYXJrQkcuYW5pbWF0ZSBcImhpZGVcIiwgdGltZTogMC4yXG5cdFx0QGxheWVycy5jaGVja01hcmtJY29uLmFuaW1hdGUgXCJub3RTZWxlY3RlZFwiLCB0aW1lOiAwLjJcblxuIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyNcbiMgTG9naWNcblxuXHRfZG9EaXNwbGF5QXNTZWxlY3RlZDogPT5cblx0XHRpZiBQaG90by5jdXJyZW50TW9kZSBpcyBcImVkaXRcIlxuXHRcdFx0QF9kaXNwbGF5QXNFZGl0U2VsZWN0ZWQoKVxuXHRcdGVsc2Vcblx0XHRcdEBfZGlzcGxheUFzUmVndWxhclNlbGVjdGVkKClcblx0XHRcdEBfZGlzcGxheUNoZWNrTWFya0FzU2VsZWN0ZWQoKVxuXHRcdFx0QF9zaG93Wm9vbSgpXG5cblx0X2RvRGlzcGxheUFzTm90U2VsZWN0ZWQ6IChjaGVja01hcmtXYXNDbGlja2VkID0gZmFsc2UpID0+XG5cdFx0aWYgUGhvdG8uY3VycmVudE1vZGUgaXMgXCJlZGl0XCJcblx0XHRcdEBfZGlzcGxheUFzRWRpdE5vdFNlbGVjdGVkKClcblx0XHRlbHNlXG5cdFx0XHRAX2Rpc3BsYXlBc1JlZ3VsYXJOb3RTZWxlY3RlZCgpXG5cdFx0XHRpZiBjaGVja01hcmtXYXNDbGlja2VkIG9yIFBob3RvLmN1cnJlbnRNb2RlIGlzIFwic2VsZWN0XCJcblx0XHRcdFx0QF9kaXNwbGF5Q2hlY2tNYXJrQXNNb3VzZU92ZXIoKVxuXHRcdFx0ZWxzZVxuXHRcdFx0XHRAX2Rpc3BsYXlDaGVja01hcmtBc01vdXNlT3V0KClcblxuIyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cbiMgUHVibGljIGluc3RhbmNlIG1ldGhvRGVzaWduXG5cblx0aGlkZUNvbnRyb2xzOiA9PlxuXHRcdEBfaGlkZUNoZWNrTWFyaygpXG5cdFx0QF9oaWRlWm9vbSgpXG5cblx0cmVtb3ZlRnJvbVNlbGVjdGlvbjogKGNoZWNrTWFya1dhc0NsaWNrZWQgPSBmYWxzZSkgPT5cblx0XHRAaXNTZWxlY3RlZCA9IGZhbHNlXG5cblx0XHRpbmRleCA9IFBob3RvLnNlbGVjdGlvbi5pbmRleE9mKHRoaXMpXG5cdFx0UGhvdG8uc2VsZWN0aW9uLnNwbGljZShpbmRleCwgMSlcblxuXHRcdGlmIFBob3RvLnNlbGVjdGlvbi5sZW5ndGggaXMgMCBhbmQgUGhvdG8uY3VycmVudE1vZGUgaXMgXCJzZWxlY3RcIlxuXHRcdFx0UGhvdG8uc3dpdGNoTW9kZShcInZpZXdcIiwgdGhpcylcblx0XHRcdEBfaGlkZVpvb20oKVxuXG5cdFx0QF9kb0Rpc3BsYXlBc05vdFNlbGVjdGVkKGNoZWNrTWFya1dhc0NsaWNrZWQpXG5cblx0XHR3aW5kb3cuZGlzcGF0Y2hFdmVudChQaG90by5zZWxlY3Rpb25DaGFuZ2VkRXZlbnQpXG5cblx0YWRkVG9TZWxlY3Rpb246ID0+XG5cdFx0QGlzU2VsZWN0ZWQgPSB0cnVlXG5cblx0XHRQaG90by5zZWxlY3Rpb24ucHVzaCB0aGlzXG5cblx0XHRpZiBQaG90by5jdXJyZW50TW9kZSBpcyBcInZpZXdcIlxuXHRcdFx0UGhvdG8uc3dpdGNoTW9kZShcInNlbGVjdFwiLCB0aGlzKVxuXG5cdFx0QF9kb0Rpc3BsYXlBc1NlbGVjdGVkKClcblxuXHRcdHdpbmRvdy5kaXNwYXRjaEV2ZW50KFBob3RvLnNlbGVjdGlvbkNoYW5nZWRFdmVudClcblxuXHRhbmltYXRlRGVmYXVsdDogKG9wdGlvbnMpID0+XG5cdFx0VXRpbHMuYW5pbWF0ZURlZmF1bHRGcmFtZSh0aGlzLCBvcHRpb25zKVxuXHRcdFV0aWxzLmFuaW1hdGVEZWZhdWx0U2l6ZShAbGF5ZXJzLmltYWdlLCBvcHRpb25zKVxuXHRcdEBsYXllcnMuem9vbS5zdGF0ZVN3aXRjaChcImRlZmF1bHRcIilcblx0XHRAbGF5ZXJzLmNoZWNrTWFyay5zdGF0ZVN3aXRjaChcImRlZmF1bHRcIilcblxuXHRzd2l0Y2hEZWZhdWx0OiA9PlxuXHRcdHRoaXMuc3RhdGVTd2l0Y2goXCJkZWZhdWx0XCIpXG5cdFx0QGxheWVycy5pbWFnZS5zdGF0ZVN3aXRjaChcImRlZmF1bHRcIilcblx0XHRAbGF5ZXJzLnpvb20uc3RhdGVTd2l0Y2goXCJkZWZhdWx0XCIpXG5cdFx0QGxheWVycy5jaGVja01hcmsuc3RhdGVTd2l0Y2goXCJkZWZhdWx0XCIpXG5cblx0cmVzZXREZWZhdWx0RnJhbWU6IChmcmFtZSkgPT5cblx0XHRfLm1lcmdlIHRoaXMuc3RhdGVzLmRlZmF1bHQsIGZyYW1lXG5cblx0XHR3aWR0aCA9IEBzdGF0ZXMuZGVmYXVsdC53aWR0aFxuXHRcdGhlaWdodCA9IEBzdGF0ZXMuZGVmYXVsdC5oZWlnaHRcblxuXHRcdEBsYXllcnMuaW1hZ2Uuc3RhdGVzLmRlZmF1bHQud2lkdGggPSB3aWR0aFxuXHRcdEBsYXllcnMuaW1hZ2Uuc3RhdGVzLmRlZmF1bHQuaGVpZ2h0ID0gaGVpZ2h0XG5cdFx0VXRpbHMuYWxpZ25EZWZhdWx0LmJvdHRvbShAbGF5ZXJzLnpvb20pXG5cdFx0VXRpbHMuYWxpZ25EZWZhdWx0LnJpZ2h0KEBsYXllcnMuY2hlY2tNYXJrLCAtOClcbiIsIkRlc2lnbiA9IHt9XG5cbiMgQ29sb3Vyc1xuIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyNcblxuRGVzaWduLmNvbG91ciA9XG5cdHJlZDogbmV3IENvbG9yKFwiI0VFMDAwMFwiKVxuXHRyZWREYXJrOiBuZXcgQ29sb3IoXCIjQ0MwMDAwXCIpXG5cdHJlZExpZ2h0OiBuZXcgQ29sb3IoXCIjRkZBMDk4XCIpXG5cdHRlYWw6IG5ldyBDb2xvcihcIiMyNkNGQTJcIilcblx0dGVhbERhcms6IG5ldyBDb2xvcihcIiMyMUI1OEVcIilcblx0dGVhbExpZ2h0OiBuZXcgQ29sb3IoXCIjNzBERUJGXCIpXG5cdGRpZmZlcmVuY2U6IG5ldyBDb2xvcihcImhzbGEoMCwwLDUwLDAuNSlcIilcblx0ZGltbWluZzogbmV3IENvbG9yKFwiaHNsYSgwLDAsMCwwLjUpXCIpXG5cdHNub3c6IG5ldyBDb2xvcihcIiNGQUZBRkFcIikgIyBncmV5c1swXVxuXHRzdGVhbTogbmV3IENvbG9yKFwiI0YwRjBGMFwiKSAjIGdyZXlzWzFdXG5cdGZvZzogbmV3IENvbG9yKFwiI0U1RTVFNVwiKSAjIGdyZXlzWzJdXG5cdHNtb2tlOiBuZXcgQ29sb3IoXCIjQ0NDQ0NDXCIpICMgZ3JleXNbM11cblx0c2lsdmVyOiBuZXcgQ29sb3IoXCIjQjJCMkIyXCIpICMgZ3JleXNbNF1cblx0c3RlZWw6IG5ldyBDb2xvcihcIiM3RjdGN0ZcIikgIyBncmV5c1s1XVxuXHRzbGF0ZTogbmV3IENvbG9yKFwiIzU5NTk1OVwiKSAjIGdyZXlzWzZdXG5cdGJsYWNrOiBuZXcgQ29sb3IoXCIjMEEwQTBBXCIpICMgZ3JleXNbN11cblxuRGVzaWduLmdyZXlzID0gW0Rlc2lnbi5jb2xvdXIuc25vdywgRGVzaWduLmNvbG91ci5zdGVhbSwgRGVzaWduLmNvbG91ci5mb2csIERlc2lnbi5jb2xvdXIuc21va2UsIERlc2lnbi5jb2xvdXIuc2lsdmVyLCBEZXNpZ24uY29sb3VyLnN0ZWVsLCBEZXNpZ24uY29sb3VyLnNsYXRlLCBEZXNpZ24uY29sb3VyLmJsYWNrXVxuXG4jIEZvbnQgc3R5bGVzXG4jIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjI1xuXG5EZXNpZ24uc2V0Rm9udFNjYWxlID0gKHNjYWxlID0gXCJ3ZWJcIikgLT5cblx0aWYgc2NhbGUgaXMgXCJ3ZWJcIlxuXHRcdERlc2lnbi5mb250ID1cblx0XHRcdFNYOlxuXHRcdFx0XHRib29rOiBcIjQwMCAxMnB4LzEuMzMzMzMzMzMzMzMzMzMzMyBHb3RoYW0gU1NtXCJcblx0XHRcdFx0bWVkaXVtOiBcIjUwMCAxMnB4LzEuMzMzMzMzMzMzMzMzMzMzMyBHb3RoYW0gU1NtXCJcblx0XHRcdFM6XG5cdFx0XHRcdGJvb2s6IFwiNDAwIDE0cHgvMS43MTQyODU3MSBHb3RoYW0gU1NtXCJcblx0XHRcdFx0bWVkaXVtOiBcIjUwMCAxNHB4LzEuNzE0Mjg1NzEgR290aGFtIFNTbVwiXG5cdFx0XHRcdGNhcHM6IFwiNzAwIDExcHgvMS40NTQ1NDU0NTQ1NDU0NTQ2IEdvdGhhbSBTU21cIlxuXHRcdFx0TTpcblx0XHRcdFx0Ym9vazogXCI0MDAgMTZweC8xLjUgR290aGFtIFNTbVwiXG5cdFx0XHRcdG1lZGl1bTogXCI1MDAgMTZweC8xLjUgR290aGFtIFNTbVwiXG5cdFx0XHRcdGNhcHM6IFwiNzAwIDEycHgvMS4zMzMzMzMzMzMzMzMzMzMzIEdvdGhhbSBTU21cIlxuXHRcdFx0TDpcblx0XHRcdFx0Ym9vazogXCI0MDAgMThweC8xLjMzMzMzMzMzMzMzMzMzMzMgR290aGFtIFNTbVwiXG5cdFx0XHRcdG1lZGl1bTogXCI1MDAgMThweC8xLjMzMzMzMzMzMzMzMzMzMzMgR290aGFtIFNTbVwiXG5cdFx0XHRcdGNhcHM6IFwiNzAwIDE2cHgvMS41IEdvdGhhbSBTU21cIlxuXHRcdFx0TFg6XG5cdFx0XHRcdGJvb2s6IFwiNDAwIDIxcHgvMS4zMzMzMzMzMzMzMzMzMzMzIEdvdGhhbSBTU21cIlxuXHRcdFx0XHRtZWRpdW06IFwiNTAwIDIxcHgvMS4zMzMzMzMzMzMzMzMzMzMzIEdvdGhhbSBTU21cIlxuXHRcdFx0TFhYOlxuXHRcdFx0XHRib29rOiBcIjQwMCAyNHB4LzEuMzMzMzMzMzMzMzMzMzMzMyBHb3RoYW0gU1NtXCJcblx0XHRcdFx0bWVkaXVtOiBcIjUwMCAyNHB4LzEuMzMzMzMzMzMzMzMzMzMzMyBHb3RoYW0gU1NtXCJcblx0ZWxzZVxuXHRcdERlc2lnbi5mb250ID1cblx0XHRcdFNYOlxuXHRcdFx0XHRib29rOiBcIjQwMCAxMnB4LzEuMzMzMzMzMzMzMzMzMzMzMyBHb3RoYW0gU1NtXCJcblx0XHRcdFx0bWVkaXVtOiBcIjUwMCAxMnB4LzEuMzMzMzMzMzMzMzMzMzMzMyBHb3RoYW0gU1NtXCJcblx0XHRcdFM6XG5cdFx0XHRcdGJvb2s6IFwiNDAwIDE0cHgvMS43MTQyODU3MSBHb3RoYW0gU1NtXCJcblx0XHRcdFx0bWVkaXVtOiBcIjUwMCAxNHB4LzEuNzE0Mjg1NzEgR290aGFtIFNTbVwiXG5cdFx0XHRcdGNhcHM6IFwiNzAwIDExcHgvMS40NTQ1NDU0NTQ1NDU0NTQ2IEdvdGhhbSBTU21cIlxuXHRcdFx0TTpcblx0XHRcdFx0Ym9vazogXCI0MDAgMTZweC8xLjUgR290aGFtIFNTbVwiXG5cdFx0XHRcdG1lZGl1bTogXCI1MDAgMTZweC8xLjUgR290aGFtIFNTbVwiXG5cdFx0XHRcdGNhcHM6IFwiNzAwIDEycHgvMS4zMzMzMzMzMzMzMzMzMzMzIEdvdGhhbSBTU21cIlxuXHRcdFx0TDpcblx0XHRcdFx0Ym9vazogXCI0MDAgMThweC8xLjMzMzMzMzMzMzMzMzMzMzMgR290aGFtIFNTbVwiXG5cdFx0XHRcdG1lZGl1bTogXCI1MDAgMThweC8xLjMzMzMzMzMzMzMzMzMzMzMgR290aGFtIFNTbVwiXG5cdFx0XHRcdGNhcHM6IFwiNzAwIDE2cHgvMS41IEdvdGhhbSBTU21cIlxuXHRcdFx0TFg6XG5cdFx0XHRcdGJvb2s6IFwiNDAwIDIxcHgvMS4zMzMzMzMzMzMzMzMzMzMzIEdvdGhhbSBTU21cIlxuXHRcdFx0XHRtZWRpdW06IFwiNTAwIDIxcHgvMS4zMzMzMzMzMzMzMzMzMzMzIEdvdGhhbSBTU21cIlxuXHRcdFx0TFhYOlxuXHRcdFx0XHRib29rOiBcIjQwMCAyNHB4LzEuMzMzMzMzMzMzMzMzMzMzMyBHb3RoYW0gU1NtXCJcblx0XHRcdFx0bWVkaXVtOiBcIjUwMCAyNHB4LzEuMzMzMzMzMzMzMzMzMzMzMyBHb3RoYW0gU1NtXCJcblxuRGVzaWduLnNldEZvbnRTY2FsZSgpXG5cbkRlc2lnbi5sZXR0ZXJTcGFjaW5nID1cblx0U1g6IDBcblx0UzogMFxuXHRNOiAwXG5cdEw6IDBcblx0TFg6IC0wLjNcblx0TFhYOiAtMS41XG5cdGNhcHM6IDFcblxuIyBDU1Mgc3R5bGVzXG4jIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjI1xuXG5EZXNpZ24uc3R5bGUgPVxuXHRvdXRsaW5lOlxuXHRcdG91dGxpbmVTdHlsZTogXCJzb2xpZFwiXG5cdFx0b3V0bGluZVdpZHRoOiBcIjNweFwiXG5cdFx0b3V0bGluZUNvbG9yOiBEZXNpZ24uY29sb3VyLnJlZFxuXHRcdG91dGxpbmVPZmZzZXQ6IFwiMXB4XCJcblx0bm9PdXRsaW5lOlxuXHRcdG91dGxpbmVTdHlsZTogXCJub25lXCJcblxuIyBTVkcgYXNzZXRzXG4jIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjI1xuXG5EZXNpZ24uaWNvbiA9XG5cdHBsdXM6IFV0aWxzLmRvbUxvYWREYXRhU3luYyBcImltYWdlcy9pY29uLWFkZC1zLnN2Z1wiXG5cdHRpY2s6IFV0aWxzLmRvbUxvYWREYXRhU3luYyBcImltYWdlcy90aWNrLnN2Z1wiXG5cdGNyb3NzOiBVdGlscy5kb21Mb2FkRGF0YVN5bmMgXCJpbWFnZXMvY3Jvc3Muc3ZnXCJcblx0cHJldmlvdXM6IFV0aWxzLmRvbUxvYWREYXRhU3luYyBcImltYWdlcy9pY29uLXByZXZpb3VzLnN2Z1wiXG5cdG5leHQ6IFV0aWxzLmRvbUxvYWREYXRhU3luYyBcImltYWdlcy9pY29uLW5leHQuc3ZnXCJcblxuZXhwb3J0cy5EZXNpZ24gPSBEZXNpZ25cbiIsIihmdW5jdGlvbiBlKHQsbixyKXtmdW5jdGlvbiBzKG8sdSl7aWYoIW5bb10pe2lmKCF0W29dKXt2YXIgYT10eXBlb2YgcmVxdWlyZT09XCJmdW5jdGlvblwiJiZyZXF1aXJlO2lmKCF1JiZhKXJldHVybiBhKG8sITApO2lmKGkpcmV0dXJuIGkobywhMCk7dmFyIGY9bmV3IEVycm9yKFwiQ2Fubm90IGZpbmQgbW9kdWxlICdcIitvK1wiJ1wiKTt0aHJvdyBmLmNvZGU9XCJNT0RVTEVfTk9UX0ZPVU5EXCIsZn12YXIgbD1uW29dPXtleHBvcnRzOnt9fTt0W29dWzBdLmNhbGwobC5leHBvcnRzLGZ1bmN0aW9uKGUpe3ZhciBuPXRbb11bMV1bZV07cmV0dXJuIHMobj9uOmUpfSxsLGwuZXhwb3J0cyxlLHQsbixyKX1yZXR1cm4gbltvXS5leHBvcnRzfXZhciBpPXR5cGVvZiByZXF1aXJlPT1cImZ1bmN0aW9uXCImJnJlcXVpcmU7Zm9yKHZhciBvPTA7bzxyLmxlbmd0aDtvKyspcyhyW29dKTtyZXR1cm4gc30pIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBS0FBO0FEQUEsSUFBQTs7QUFBQSxNQUFBLEdBQVM7O0FBS1QsTUFBTSxDQUFDLE1BQVAsR0FDQztFQUFBLEdBQUEsRUFBUyxJQUFBLEtBQUEsQ0FBTSxTQUFOLENBQVQ7RUFDQSxPQUFBLEVBQWEsSUFBQSxLQUFBLENBQU0sU0FBTixDQURiO0VBRUEsUUFBQSxFQUFjLElBQUEsS0FBQSxDQUFNLFNBQU4sQ0FGZDtFQUdBLElBQUEsRUFBVSxJQUFBLEtBQUEsQ0FBTSxTQUFOLENBSFY7RUFJQSxRQUFBLEVBQWMsSUFBQSxLQUFBLENBQU0sU0FBTixDQUpkO0VBS0EsU0FBQSxFQUFlLElBQUEsS0FBQSxDQUFNLFNBQU4sQ0FMZjtFQU1BLFVBQUEsRUFBZ0IsSUFBQSxLQUFBLENBQU0sa0JBQU4sQ0FOaEI7RUFPQSxPQUFBLEVBQWEsSUFBQSxLQUFBLENBQU0saUJBQU4sQ0FQYjtFQVFBLElBQUEsRUFBVSxJQUFBLEtBQUEsQ0FBTSxTQUFOLENBUlY7RUFTQSxLQUFBLEVBQVcsSUFBQSxLQUFBLENBQU0sU0FBTixDQVRYO0VBVUEsR0FBQSxFQUFTLElBQUEsS0FBQSxDQUFNLFNBQU4sQ0FWVDtFQVdBLEtBQUEsRUFBVyxJQUFBLEtBQUEsQ0FBTSxTQUFOLENBWFg7RUFZQSxNQUFBLEVBQVksSUFBQSxLQUFBLENBQU0sU0FBTixDQVpaO0VBYUEsS0FBQSxFQUFXLElBQUEsS0FBQSxDQUFNLFNBQU4sQ0FiWDtFQWNBLEtBQUEsRUFBVyxJQUFBLEtBQUEsQ0FBTSxTQUFOLENBZFg7RUFlQSxLQUFBLEVBQVcsSUFBQSxLQUFBLENBQU0sU0FBTixDQWZYOzs7QUFpQkQsTUFBTSxDQUFDLEtBQVAsR0FBZSxDQUFDLE1BQU0sQ0FBQyxNQUFNLENBQUMsSUFBZixFQUFxQixNQUFNLENBQUMsTUFBTSxDQUFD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
