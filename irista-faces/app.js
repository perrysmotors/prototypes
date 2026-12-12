// Compiled from app.coffee (CoffeeScript 1.10.0)
(function() {
  var AutoTag, AutoTagControl, InputField, M_book, M_medium, ManualTag, ManualTagControl, NameInput, Row, SX_book, SX_medium, S_book, S_medium, TextRow, Thumbnail, TypeAhead, animateLayersToState, autoTagControlList, autoTags, btnAddFace, btnAddTag, btnBack, btnCloseInfoPanel, btnEditDate, btnEditTags, btnEditTagsDone, cameraTags, colourRed, colourTeal, colourTealDark, containerCameraTags, containerTags, control, dateHoverArea, dateOnHover, editTagsPanel, editTagsPanelHeader, faceMari, faceRachel, faceStella, faces, greyBlack, greyFog, greySilver, greySlate, greySmoke, greySnow, greySteam, greySteel, groupLabelAutoTags, groupLabelManualTags, hideEditTagsPanel, i, iconPencil, icons, image, imageBG, infoPanel, infoPanelHeader, inputAddTag, inputUnderline, inputUnderlineOnFocus, inputs, item, j, k, l, labelAddNewTag, labelCamera, labelFileInfo, labelTags, layer, len, len1, len2, len3, len4, len5, len6, len7, m, manualTagControlList, manualTagTypeAhead, manualTags, n, nameInputMari, nameInputRachel, nameInputStella, nav, o, p, parts, peopleData, peopleDataTable, photoAspectRatio, photoHeight, photoScale, photoViewAspectRatio, photoViewHeight, photoViewWidth, photoWidth, q, row, rows, separator, showEditTagsPanel, shuffle, sidePanelContainer, tag, tagData, tagsHoverArea, tagsOnHover, thumbMari, thumbRachel, thumbStella, thumbnails, titleEditTagsPanel, titleInfoPanel, typeAheadAddTag, updateAutoTagControls, updateManualTagControls, valueDate, valueFileInfo, valuePhotoTitle,
    extend = function(child, parent) { for (var key in parent) { if (hasProp.call(parent, key)) child[key] = parent[key]; } function ctor() { this.constructor = child; } ctor.prototype = parent.prototype; child.prototype = new ctor(); child.__super__ = parent.prototype; return child; },
    hasProp = {}.hasOwnProperty;

  document.body.style.cursor = "auto";

  Framer.Extras.Hints.disable();

  Utils.insertCSS('@import url(css/project.css)');

  InputField = require('InputField').InputField;

  shuffle = function(source) {
    var index, j, randomIndex, ref, ref1;
    if (!(source.length >= 2)) {
      return source;
    }
    for (index = j = ref = source.length - 1; ref <= 1 ? j <= 1 : j >= 1; index = ref <= 1 ? ++j : --j) {
      randomIndex = Math.floor(Math.random() * (index + 1));
      ref1 = [source[randomIndex], source[index]], source[index] = ref1[0], source[randomIndex] = ref1[1];
    }
    return source;
  };

  animateLayersToState = function(target, state) {
    var j, layer, len, results;
    results = [];
    for (j = 0, len = target.length; j < len; j++) {
      layer = target[j];
      results.push(layer.animate(state));
    }
    return results;
  };

  photoAspectRatio = 1365 / 1024;

  photoViewWidth = Screen.width - 354;

  photoViewHeight = Screen.height;

  photoViewAspectRatio = photoViewWidth / photoViewHeight;

  if (photoViewAspectRatio > photoAspectRatio) {
    photoHeight = photoViewHeight;
    photoWidth = photoHeight * photoAspectRatio;
  } else {
    photoWidth = photoViewWidth;
    photoHeight = photoWidth / photoAspectRatio;
  }

  photoScale = photoWidth / 1365;

  peopleDataTable = 'Rachel,thumbRachel@2x.png\nSarah,thumbSarah@2x.png\nStella,thumbStella@2x.png\nStevie,thumbStevie@2x.png\nSue,thumbSue@2x.png\nSummer,thumbSummer@2x.png';

  peopleData = [];

  rows = peopleDataTable.split('\n');

  for (j = 0, len = rows.length; j < len; j++) {
    row = rows[j];
    parts = row.split(",");
    peopleData.push({
      name: parts[0],
      photo: parts[1]
    });
  }

  tagData = ["angle", "ant", "apple", "arch", "arm", "army", "baby", "bag", "ball", "band", "basin", "basket", "bath", "bed", "bee", "bell", "berry", "bird", "blade", "board", "boat", "bone", "book", "boot", "bottle", "box", "boy", "brain", "brake", "branch", "brick", "bridge", "brush", "bucket", "bulb", "button", "cake", "camera", "card", "cart", "carriage", "cat", "chain", "cheese", "chest", "chin", "church", "circle", "clock", "cloud", "coat", "collar", "comb", "cord", "cow", "cup", "curtain", "cushion", "dog", "door", "drain", "drawer", "dress", "drop", "ear", "egg", "engine", "eye", "face", "farm", "feather", "finger", "fish", "flag", "floor", "fly", "foot", "fork", "fowl", "frame", "garden", "girl", "glove", "goat", "gun", "hair", "hammer", "hand", "hat", "head", "heart", "hook", "horn", "horse", "hospital", "house", "island", "jewel", "kettle", "key", "knee", "knife", "knot", "leaf", "leg", "library", "line", "lip", "lock", "map", "match", "monkey", "moon", "mouth", "muscle", "nail", "neck", "needle", "nerve", "net", "nose", "nut", "office", "orange", "oven", "parcel", "pen", "pencil", "picture", "pig", "pin", "pipe", "plane", "plate", "plow", "pocket", "pot", "potato", "prison", "pump", "rail", "rat", "receipt", "ring", "rod", "roof", "root", "sail", "school", "scissors", "screw", "seed", "sheep", "shelf", "ship", "shirt", "shoe", "skin", "skirt", "snake", "sock", "spade", "sponge", "spoon", "spring", "square", "stamp", "star", "station", "stem", "stick", "stocking", "stomach", "store", "street", "sun", "table", "tail", "thread", "throat", "thumb", "ticket", "toe", "tongue", "tooth", "town", "train", "tray", "tree", "trousers", "umbrella", "wall", "watch", "wheel", "whip", "whistle", "window", "wing", "wire", "worm"];

  manualTags = ["Party", "Birthday"];

  autoTags = ["Cake", "Depth of field"];

  cameraTags = ["iPhone 6S", "Selfie"];

  manualTags.sort();

  autoTags.sort();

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

  iconPencil = Utils.domLoadDataSync("images/iconPencil.svg");

  NameInput = (function(superClass) {
    var updateInputs;

    extend(NameInput, superClass);

    function NameInput(options1) {
      var base, faceCircle, inputLine, inputText, self, typeAheadWrapper;
      this.options = options1 != null ? options1 : {};
      this.value = (base = this.options).person != null ? base.person : base.person = "";
      NameInput.__super__.constructor.call(this, this.options);
      this.height = this.width;
      this.backgroundColor = "transparent";
      self = this;
      faceCircle = new Layer({
        parent: this,
        x: this.width / 4,
        y: this.width / 4,
        size: this.width / 2,
        backgroundColor: "rgba(20,18,40,0.2)",
        borderColor: "rgba(255,255,255,1)",
        borderWidth: 2,
        borderRadius: this.width,
        opacity: 0
      });
      inputText = new InputField({
        parent: this,
        name: "inputField",
        type: "search",
        width: this.width - 28,
        height: 24,
        x: 14,
        y: this.width / 2 - 12,
        color: "white",
        backgroundColor: "transparent",
        indent: 0,
        fontSize: 15,
        fontWeight: 500,
        fontFamily: "Gotham SSm",
        placeHolder: "Who is this?",
        placeHolderColor: "white",
        autoCapitalize: false,
        autoComplete: false,
        autoCorrect: false,
        maxLength: 16,
        value: this.value,
        lineHeight: 24,
        opacity: 0
      });
      inputLine = new Layer({
        parent: this,
        x: 24,
        y: this.width / 2 + 12,
        width: 0,
        height: 1,
        backgroundColor: "rgba(255,255,255,1)"
      });
      typeAheadWrapper = new Layer({
        parent: this,
        width: 192,
        height: 64,
        x: 24,
        y: this.width / 2 + 20,
        borderRadius: 4,
        opacity: 0,
        backgroundColor: greySnow,
        clip: true
      });
      faceCircle.states["default"].animationOptions = {
        time: .4,
        curve: Bezier.ease
      };
      faceCircle.states.show = {
        opacity: 1,
        x: 0,
        y: 0,
        size: this.width,
        animationOptions: {
          time: .2,
          curve: Bezier.ease
        }
      };
      inputText.states["default"].animationOptions = {
        time: .4,
        curve: Bezier.ease
      };
      inputText.states.show = {
        opacity: 1,
        animationOptions: {
          time: .4,
          curve: Bezier.ease
        }
      };
      inputLine.states["default"].animationOptions = {
        time: .2,
        curve: Bezier.ease
      };
      inputLine.states.show = {
        width: this.width - 48,
        animationOptions: {
          time: .2,
          curve: Bezier.ease
        }
      };
      this.isOver = false;
      this.isSelected = false;
      this.justSubmitted = false;
      this.select = function() {
        return this.isSelected = true;
      };
      this.deselect = function() {
        return this.isSelected = false;
      };
      this.show = function() {
        if (this.value === "") {
          inputText.clear();
        } else {
          inputText.value = this.value;
        }
        faceCircle.animate("show");
        inputText.animate("show");
        return Utils.delay(0.2, function() {
          if (self.isOver) {
            return inputLine.animate("show");
          }
        });
      };
      this.hide = function() {
        faceCircle.animate("default");
        inputText.animate("default");
        return inputLine.animate("default");
      };
      this.focusAndSelect = function() {
        inputText.input.focus();
        return Utils.delay(0, function() {
          return inputText.input.select();
        });
      };
      this.showTypeAhead = function() {
        return typeAheadWrapper.animate({
          opacity: 1,
          options: {
            time: .2,
            curve: Bezier.ease
          }
        });
      };
      this.hideTypeAhead = function() {
        typeAheadWrapper.animate({
          opacity: 0,
          options: {
            time: .4,
            curve: Bezier.ease
          }
        });
        return Utils.delay(0.4, function() {
          var k, len1, ref, results, sublayer;
          ref = typeAheadWrapper.subLayers;
          results = [];
          for (k = 0, len1 = ref.length; k < len1; k++) {
            sublayer = ref[k];
            results.push(sublayer.destroy());
          }
          return results;
        });
      };
      this.onMouseOver(function(event, layer) {
        return this.doMouseOver();
      });
      this.onMouseOut(function(event, layer) {
        return this.doMouseOut();
      });
      this.onClick(function(event, layer) {
        return this.doClick();
      });
      inputText.input.addEventListener("search", function() {
        self.justSubmitted = true;
        return self.doSubmit();
      });
      inputText.on("keyup", function() {
        return self.handleKeyEntry();
      });
      this.toggle = function() {
        var input, k, len1, results;
        if (this.isSelected) {
          this.deselect();
        } else {
          this.select();
        }
        results = [];
        for (k = 0, len1 = inputs.length; k < len1; k++) {
          input = inputs[k];
          if (input !== this && input.isSelected) {
            results.push(input.deselect());
          } else {
            results.push(void 0);
          }
        }
        return results;
      };
      this.doMouseOver = function() {
        this.isOver = true;
        if (!this.isSelected) {
          this.show();
          return this.thumbnail.showOn();
        }
      };
      this.doMouseOut = function() {
        this.isOver = false;
        if (!this.isSelected) {
          this.hide();
          return this.thumbnail.showOff();
        }
      };
      this.doClick = function() {
        if (!this.isSelected) {
          this.toggle();
          return updateInputs();
        }
      };
      this.doSubmit = function() {
        this.hideTypeAhead();
        return this.focusAndSelect();
      };
      this.doRowClick = function(selectedName) {
        inputText.value = this.value = selectedName;
        return this.hideTypeAhead();
      };
      this.handleKeyEntry = function() {
        var index, item, k, l, len1, len2, len3, m, matched, matchedStrings, ref, ref1, reg, result, sublayer, val;
        if (self.justSubmitted) {
          return self.justSubmitted = false;
        } else {
          self.value = inputText.value;
          matchedStrings = [];
          matched = false;
          ref = typeAheadWrapper.subLayers;
          for (k = 0, len1 = ref.length; k < len1; k++) {
            sublayer = ref[k];
            sublayer.destroy();
          }
          val = self.value.toLowerCase();
          reg = new RegExp('^' + val, 'i');
          for (l = 0, len2 = peopleData.length; l < len2; l++) {
            item = peopleData[l];
            if (item.name.match(reg)) {
              matched = true;
              matchedStrings.push(item);
            }
          }
          matchedStrings.sort(function(a, b) {
            return b.count - a.count;
          });
          if (val !== "") {
            if (matched === true) {
              ref1 = matchedStrings.slice(0, 6);
              for (index = m = 0, len3 = ref1.length; m < len3; index = ++m) {
                result = ref1[index];
                row = new Row({
                  parent: typeAheadWrapper,
                  nameTag: result.name,
                  thumbnail: result.photo,
                  typeLength: val.length,
                  y: index * 64
                });
              }
              typeAheadWrapper.height = index * 64;
              self.showTypeAhead();
            }
            if (matched === false) {
              return self.hideTypeAhead();
            }
          } else {
            return self.hideTypeAhead();
          }
        }
      };
    }

    updateInputs = function() {
      var input, k, len1, results;
      results = [];
      for (k = 0, len1 = inputs.length; k < len1; k++) {
        input = inputs[k];
        input.hideTypeAhead();
        if (input.isSelected) {
          input.show();
          input.focusAndSelect();
          results.push(input.thumbnail.showOn());
        } else {
          input.hide();
          results.push(input.thumbnail.showOff());
        }
      }
      return results;
    };

    return NameInput;

  })(Layer);

  Thumbnail = (function(superClass) {
    extend(Thumbnail, superClass);

    function Thumbnail(options) {
      Thumbnail.__super__.constructor.call(this, options);
      this.width = 48;
      this.height = 48;
      this.isOver = false;
      this.showOn = function() {
        return this.animate({
          scale: 56 / 48,
          options: {
            time: .2,
            curve: Bezier.ease
          }
        });
      };
      this.showOff = function() {
        return this.animate({
          scale: 1,
          options: {
            time: .4,
            curve: Bezier.ease
          }
        });
      };
      this.onMouseOver(function(event, layer) {
        return this.doMouseOver();
      });
      this.onMouseOut(function(event, layer) {
        return this.doMouseOut();
      });
      this.onClick(function(event, layer) {
        return this.doClick();
      });
      this.doMouseOver = function() {
        this.isOver = true;
        if (!this.input.isSelected) {
          this.showOn();
          return this.input.doMouseOver();
        }
      };
      this.doMouseOut = function() {
        this.isOver = false;
        if (!this.input.isSelected) {
          this.showOff();
          return this.input.doMouseOut();
        }
      };
      this.doClick = function() {
        return this.input.doClick();
      };
    }

    return Thumbnail;

  })(Layer);

  Row = (function(superClass) {
    extend(Row, superClass);

    function Row(options1) {
      var highlight, name, thumbnail;
      this.options = options1 != null ? options1 : {};
      Row.__super__.constructor.call(this, this.options);
      this.width = this.parent.width;
      this.height = 64;
      this.backgroundColor = greySnow;
      this.nameTag = this.options.nameTag;
      this.thumbnail = this.options.thumbnail;
      this.typeLength = this.options.typeLength;
      highlight = new Layer({
        parent: this,
        height: 64,
        width: this.parent.width,
        backgroundColor: greySteam,
        opacity: 0
      });
      thumbnail = new Layer({
        parent: this,
        width: 48,
        height: 48,
        borderRadius: 24,
        x: 12,
        y: 8,
        image: "images/" + this.options.thumbnail
      });
      name = new Layer({
        parent: this,
        width: this.parent.width - 84,
        height: 24,
        x: 72,
        y: 18,
        html: '<span style="color: ' + greySteel + '">' + this.nameTag.slice(0, this.typeLength) + '</span>' + this.nameTag.slice(this.typeLength),
        backgroundColor: "transparent"
      });
      name.style = {
        "font-size": "15px",
        "font-family": "Gotham SSm",
        "font-weight": "400",
        "color": greySlate
      };
      this.onMouseOver(function() {
        return highlight.animate({
          opacity: 1,
          options: {
            time: 0.25
          }
        });
      });
      this.onMouseOut(function() {
        return highlight.animate({
          opacity: 0,
          options: {
            time: 0.25
          }
        });
      });
      this.onClick(function() {
        return this.parent.parent.doRowClick(this.nameTag);
      });
    }

    return Row;

  })(Layer);

  TextRow = (function(superClass) {
    extend(TextRow, superClass);

    function TextRow(options) {
      var highlight, suggestedText;
      if (options == null) {
        options = {};
      }
      options.width = options.parent.width;
      options.height = 40;
      options.backgroundColor = greySnow;
      TextRow.__super__.constructor.call(this, options);
      this.suggestion = options.suggestion;
      this.typeLength = options.typeLength;
      highlight = new Layer({
        parent: this,
        height: 40,
        width: this.parent.width,
        backgroundColor: greySteam,
        opacity: 0
      });
      suggestedText = new Layer({
        parent: this,
        width: this.parent.width - 24,
        height: 24,
        x: 12,
        y: 6,
        html: '<span style="color: ' + greySteel + '">' + this.suggestion.slice(0, this.typeLength) + '</span>' + this.suggestion.slice(this.typeLength),
        backgroundColor: "transparent"
      });
      suggestedText.style = {
        "font-size": "15px",
        "font-family": "Gotham SSm",
        "font-weight": "400",
        "color": greySlate
      };
      this.onMouseOver(function() {
        return highlight.animate({
          opacity: 1,
          options: {
            time: 0.25
          }
        });
      });
      this.onMouseOut(function() {
        return highlight.animate({
          opacity: 0,
          options: {
            time: 0.25
          }
        });
      });
      this.onClick(function() {
        return this.parent.doRowClick(this.suggestion);
      });
    }

    return TextRow;

  })(Layer);

  TypeAhead = (function(superClass) {
    extend(TypeAhead, superClass);

    function TypeAhead(options) {
      var pointInScreen, self;
      if (options == null) {
        options = {};
      }
      self = this;
      pointInScreen = options.inputField.convertPointToScreen();
      options.x = pointInScreen.x - 354;
      options.y = pointInScreen.y + 48;
      if (options.width == null) {
        options.width = 192;
      }
      options.height = 40;
      options.opacity = 0;
      options.backgroundColor = greySnow;
      options.clip = true;
      options.borderRadius = 4;
      options.borderColor = greySteam;
      options.borderWidth = 1;
      options.shadowColor = "rgba(0,0,0,0.24)";
      options.shadowX = 0;
      options.shadowY = 14;
      options.shadowBlur = 14;
      options.shadowSpread = 0;
      TypeAhead.__super__.constructor.call(this, options);
      this.inputField = options.inputField;
      this.justSubmitted = false;
      this.showTypeAhead = function() {
        return this.animate({
          opacity: 1,
          options: {
            time: .2,
            curve: Bezier.ease
          }
        });
      };
      this.hideTypeAhead = function() {
        this.animate({
          opacity: 0,
          options: {
            time: .4,
            curve: Bezier.ease
          }
        });
        return Utils.delay(0.4, function() {
          var k, len1, ref, results, sublayer;
          ref = self.subLayers;
          results = [];
          for (k = 0, len1 = ref.length; k < len1; k++) {
            sublayer = ref[k];
            results.push(sublayer.destroy());
          }
          return results;
        });
      };
      this.inputField.on("keyup", function() {
        return self.handleKeyEntry(self.inputField.value);
      });
      this.inputField.input.addEventListener("search", function() {
        self.justSubmitted = true;
        return self.doSubmit();
      });
      this.doRowClick = function(selectedValue) {
        this.inputField.value = selectedValue;
        return this.hideTypeAhead();
      };
      this.doSubmit = function() {
        this.hideTypeAhead();
        return this.focusAndSelect();
      };
      this.focusAndSelect = function() {
        this.inputField.input.focus();
        return Utils.delay(0, function() {
          return self.inputField.input.select();
        });
      };
      this.handleKeyEntry = function(inputValue) {
        var index, item, k, l, len1, len2, len3, m, matched, matchedStrings, ref, ref1, reg, result, sublayer, val;
        if (self.justSubmitted) {
          return self.justSubmitted = false;
        } else {
          matchedStrings = [];
          matched = false;
          ref = this.subLayers;
          for (k = 0, len1 = ref.length; k < len1; k++) {
            sublayer = ref[k];
            sublayer.destroy();
          }
          val = inputValue.toLowerCase();
          reg = new RegExp('^' + val, 'i');
          for (l = 0, len2 = tagData.length; l < len2; l++) {
            item = tagData[l];
            if (item.match(reg)) {
              matched = true;
              matchedStrings.push(item);
            }
          }
          matchedStrings.sort(function(a, b) {
            return b.count - a.count;
          });
          if (val !== "") {
            if (matched === true) {
              ref1 = matchedStrings.slice(0, 6);
              for (index = m = 0, len3 = ref1.length; m < len3; index = ++m) {
                result = ref1[index];
                row = new TextRow({
                  parent: this,
                  suggestion: result,
                  typeLength: val.length,
                  y: index * 40
                });
              }
              this.height = index * 40;
              this.showTypeAhead();
            }
            if (matched === false) {
              return this.hideTypeAhead();
            }
          } else {
            return this.hideTypeAhead();
          }
        }
      };
    }

    return TypeAhead;

  })(Layer);

  ManualTag = (function(superClass) {
    extend(ManualTag, superClass);

    function ManualTag(options) {
      var self;
      if (options == null) {
        options = {};
      }
      self = this;
      if (options.font == null) {
        options.font = SX_medium;
      }
      if (options.color == null) {
        options.color = "white";
      }
      if (options.backgroundColor == null) {
        options.backgroundColor = colourTeal;
      }
      options.height = 24;
      options.textAlign = "center";
      options.borderRadius = 2;
      options.padding = {
        top: 2,
        left: 8,
        right: 8
      };
      options.style = {
        position: "relative",
        margin: "2px 2px"
      };
      ManualTag.__super__.constructor.call(this, options);
      this.states.hover = {
        backgroundColor: colourTealDark
      };
      this.onMouseOver(function(event, layer) {
        return self.animate("hover");
      });
      this.onMouseOut(function(event, layer) {
        return self.animate("default");
      });
    }

    return ManualTag;

  })(TextLayer);

  AutoTag = (function(superClass) {
    extend(AutoTag, superClass);

    function AutoTag(options) {
      if (options == null) {
        options = {};
      }
      options.font = SX_book;
      options.color = greySteel;
      options.backgroundColor = greySteam;
      AutoTag.__super__.constructor.call(this, options);
      this.states.hover = {
        color: greySlate,
        backgroundColor: greyFog
      };
    }

    return AutoTag;

  })(ManualTag);

  AutoTagControl = (function(superClass) {
    extend(AutoTagControl, superClass);

    function AutoTagControl(options) {
      var btnRemove, self;
      if (options == null) {
        options = {};
      }
      self = this;
      options.font = S_book;
      options.color = greySlate;
      options.backgroundColor = "transparent";
      options.height = 40;
      options.width = 306;
      options.textAlign = "left";
      options.borderColor = greySmoke;
      options.borderWidth = 1;
      options.borderRadius = 4;
      options.textTransform = "capitalize";
      options.padding = {
        top: 8,
        left: 12
      };
      AutoTagControl.__super__.constructor.call(this, options);
      btnRemove = new Layer({
        parent: this,
        x: this.width - 32,
        width: 32,
        height: 40,
        image: "images/btnRemove.svg"
      });
      btnRemove.onClick(function(event, layer) {
        return updateAutoTagControls(self);
      });
    }

    return AutoTagControl;

  })(TextLayer);

  ManualTagControl = (function(superClass) {
    extend(ManualTagControl, superClass);

    function ManualTagControl(options) {
      var btnRemove, self;
      if (options == null) {
        options = {};
      }
      self = this;
      options.name = "inputManualTag";
      options.type = "search";
      options.width = 306;
      options.height = 40;
      options.color = greySlate;
      options.backgroundColor = "white";
      options.borderColor = greySmoke;
      options.borderWidth = 1;
      options.borderRadius = 4;
      options.indent = 0;
      options.fontSize = 15;
      options.fontWeight = 400;
      options.fontFamily = "Gotham SSm";
      options.placeHolder = "Enter your tag";
      options.placeHolderColor = greySteel;
      options.autoCapitalize = false;
      options.autoComplete = false;
      options.autoCorrect = false;
      options.maxLength = 32;
      options.lineHeight = 24;
      ManualTagControl.__super__.constructor.call(this, options);
      btnRemove = new Layer({
        parent: this,
        x: this.width - 32,
        width: 32,
        height: 40,
        image: "images/btnRemove.svg"
      });
      btnRemove.onClick(function(event, layer) {
        return updateManualTagControls(self);
      });
    }

    return ManualTagControl;

  })(InputField);

  Canvas.backgroundColor = greySnow;

  Screen.backgroundColor = "rgba(20,23,28,1)";

  image = new Layer({
    x: (photoViewWidth - photoWidth) / 2,
    y: (photoViewHeight - photoHeight) / 2,
    width: photoWidth,
    height: photoHeight,
    image: "images/party.png"
  });

  imageBG = new Layer({
    parent: image,
    backgroundColor: "transparent",
    size: image.size
  });

  faces = new Layer({
    x: 0,
    y: 0,
    backgroundColor: "transparent",
    width: 1365,
    height: 1024,
    opacity: 0
  });

  faceStella = new Layer({
    parent: faces,
    x: 406,
    y: 425,
    backgroundColor: "rgba(20,18,40,0.2)",
    borderColor: "rgba(255,255,255,1)",
    borderWidth: 2,
    borderRadius: 100
  });

  faceRachel = new Layer({
    parent: faces,
    x: 562,
    y: 197,
    width: 200,
    height: 200,
    backgroundColor: "rgba(20,18,40,0.2)",
    borderColor: "rgba(255,255,255,1)",
    borderWidth: 2,
    borderRadius: 100
  });

  faceMari = new Layer({
    parent: faces,
    x: 776,
    y: 246,
    backgroundColor: "rgba(20,18,40,0.2)",
    borderColor: "rgba(255,255,255,1)",
    borderWidth: 2,
    borderRadius: 100
  });

  faces.originX = 0;

  faces.originY = 0;

  faces.scale = photoScale;

  faces.x = image.x;

  faces.y = image.y;

  nameInputStella = new NameInput({
    parent: image,
    width: 240 * photoScale,
    person: "Stella",
    x: (faceStella.x - 20) * photoScale,
    y: (faceStella.y - 20) * photoScale
  });

  nameInputRachel = new NameInput({
    parent: image,
    width: 240 * photoScale,
    person: "Rachel",
    x: (faceRachel.x - 20) * photoScale,
    y: (faceRachel.y - 20) * photoScale
  });

  nameInputMari = new NameInput({
    parent: image,
    width: 240 * photoScale,
    x: (faceMari.x - 20) * photoScale,
    y: (faceMari.y - 20) * photoScale
  });

  nav = new Layer({
    x: 0,
    y: 0,
    width: photoViewWidth,
    height: 56
  });

  nav.style.background = "-webkit-linear-gradient(top, rgba(20,18,40,0.2) 0%, rgba(20,18,40,0) 100%)";

  icons = new Layer({
    parent: nav,
    x: Align.right(24),
    y: 12,
    width: 244,
    height: 32,
    image: "images/icons.svg"
  });

  btnBack = new Layer({
    parent: nav,
    x: 24,
    y: 12,
    width: 32,
    height: 32,
    image: "images/btnBack.svg"
  });

  sidePanelContainer = new Layer({
    x: Align.right,
    y: 0,
    backgroundColor: "rgba(252,253,255,1)",
    width: 354,
    height: Screen.height,
    clip: true
  });

  infoPanel = new Layer({
    parent: sidePanelContainer,
    backgroundColor: "rgba(252,253,255,1)",
    width: 354,
    height: Screen.height
  });

  infoPanelHeader = new Layer({
    parent: infoPanel,
    width: infoPanel.width,
    height: 56,
    backgroundColor: "white",
    shadowColor: greySmoke,
    shadowX: 0,
    shadowY: 1,
    shadowBlur: 0,
    shadowSpread: 0
  });

  titleInfoPanel = new TextLayer({
    parent: infoPanel,
    x: Align.center,
    y: 16,
    text: "Information",
    font: M_medium,
    textAlign: "center",
    color: greySlate
  });

  btnCloseInfoPanel = new Layer({
    parent: infoPanel,
    x: 298,
    y: 12,
    width: 32,
    height: 32,
    image: "images/closeIcon.svg"
  });

  valuePhotoTitle = new TextLayer({
    parent: infoPanel,
    x: 24,
    y: 96,
    text: "Stella's birthday",
    fontSize: 15,
    fontFamily: "Gotham SSm",
    fontWeight: 400,
    lineHeight: 1.6,
    textAlign: "left",
    color: "rgba(75,79,96,1)"
  });

  inputUnderline = new Layer({
    parent: infoPanel,
    x: 24,
    y: valuePhotoTitle.maxY + 4,
    width: 306,
    height: 1,
    backgroundColor: "rgba(183,190,208,1)"
  });

  inputUnderlineOnFocus = new Layer({
    parent: infoPanel,
    x: 24,
    y: valuePhotoTitle.maxY + 3.5,
    width: 0,
    height: 2,
    backgroundColor: colourTeal
  });

  dateHoverArea = new Layer({
    parent: infoPanel,
    x: 0,
    y: valuePhotoTitle.maxY + 16,
    width: 354,
    height: 36,
    backgroundColor: "rgba(243,244,250,1)",
    opacity: 0
  });

  dateOnHover = new Layer({
    parent: infoPanel,
    x: 306,
    y: valuePhotoTitle.maxY + 18,
    width: 32,
    height: 32,
    backgroundColor: greySteam,
    borderRadius: 16,
    opacity: 0
  });

  valueDate = new TextLayer({
    parent: infoPanel,
    x: 24,
    y: valuePhotoTitle.maxY + 24,
    text: "26 December 2016, 11:47",
    fontSize: 12,
    fontFamily: "Gotham SSm",
    fontWeight: 400,
    lineHeight: 1.6666666666666667,
    textAlign: "left",
    color: "rgba(132,140,158,1)"
  });

  btnEditDate = new Layer({
    parent: infoPanel,
    x: 310,
    y: valuePhotoTitle.maxY + 22,
    size: 24,
    html: iconPencil,
    color: greySilver,
    backgroundColor: "transparent"
  });

  btnEditDate.states.hover = {
    color: greySlate,
    animationOptions: {
      time: .2,
      curve: Bezier.ease
    }
  };

  tagsHoverArea = new Layer({
    parent: infoPanel,
    x: 0,
    y: 327,
    width: 354,
    height: 36,
    backgroundColor: "rgba(243,244,250,1)",
    opacity: 0
  });

  tagsOnHover = new Layer({
    parent: infoPanel,
    x: 306,
    y: 329,
    width: 32,
    height: 32,
    backgroundColor: greySteam,
    borderRadius: 16,
    opacity: 0
  });

  labelTags = new TextLayer({
    parent: infoPanel,
    x: 24,
    y: 336,
    text: "Tags",
    fontSize: 12,
    fontFamily: "Gotham SSm",
    fontWeight: 400,
    lineHeight: 1.6666666666666667,
    textAlign: "left",
    color: "rgba(132,140,158,1)"
  });

  btnEditTags = new Layer({
    parent: infoPanel,
    x: 310,
    y: 333,
    size: 24,
    html: iconPencil,
    color: greySilver,
    backgroundColor: "transparent"
  });

  btnEditTags.states.hover = {
    color: greySlate,
    animationOptions: {
      time: .2,
      curve: Bezier.ease
    }
  };

  containerTags = new Layer({
    parent: infoPanel,
    backgroundColor: "transparent",
    x: 22,
    y: labelTags.maxY + 10,
    width: 310,
    style: {
      display: "flex",
      flexWrap: "wrap",
      alignContent: "flex-start",
      height: "auto"
    }
  });

  for (k = 0, len1 = manualTags.length; k < len1; k++) {
    item = manualTags[k];
    tag = new ManualTag({
      parent: containerTags,
      text: item
    });
  }

  for (l = 0, len2 = autoTags.length; l < len2; l++) {
    item = autoTags[l];
    tag = new AutoTag({
      parent: containerTags,
      text: item
    });
  }

  containerTags.height = containerTags._element.offsetHeight;

  labelCamera = new TextLayer({
    parent: infoPanel,
    x: 24,
    y: containerTags.maxY + 46,
    text: "Camera and lens",
    fontSize: 12,
    fontFamily: "Gotham SSm",
    fontWeight: 400,
    lineHeight: 1.6666666666666667,
    textAlign: "left",
    color: "rgba(132,140,158,1)"
  });

  containerCameraTags = new Layer({
    parent: infoPanel,
    backgroundColor: "transparent",
    x: 22,
    y: labelCamera.maxY + 10,
    width: 310,
    style: {
      display: "flex",
      flexWrap: "wrap",
      alignContent: "flex-start",
      height: "auto"
    }
  });

  for (m = 0, len3 = cameraTags.length; m < len3; m++) {
    item = cameraTags[m];
    tag = new AutoTag({
      parent: containerCameraTags,
      text: item
    });
  }

  containerCameraTags.height = containerCameraTags._element.offsetHeight;

  labelFileInfo = new TextLayer({
    parent: infoPanel,
    x: 24,
    y: containerCameraTags.maxY + 46,
    text: "File: IMG_1318.jpg",
    fontSize: 12,
    fontFamily: "Gotham SSm",
    fontWeight: 400,
    lineHeight: 1.6666666666666667,
    textAlign: "left",
    color: "rgba(132,140,158,1)"
  });

  valueFileInfo = new TextLayer({
    parent: infoPanel,
    x: 24,
    y: labelFileInfo.maxY + 6,
    text: "JPEG  |  5.81 MB  |  4032 × 3024",
    fontSize: 15,
    fontFamily: "Gotham SSm",
    fontWeight: 400,
    lineHeight: 1.6,
    textAlign: "left",
    color: "rgba(75,79,96,1)"
  });

  btnAddTag = new TextLayer({
    parent: infoPanel,
    x: 24,
    y: 336,
    height: 32,
    text: "Tag photo",
    fontSize: 11,
    fontFamily: "Gotham SSm",
    fontWeight: 700,
    letterSpacing: 1.0,
    textAlign: "center",
    textTransform: "uppercase",
    color: greySteel,
    borderRadius: 4,
    borderColor: greySmoke,
    borderWidth: 1.5,
    padding: {
      top: 10,
      left: 16,
      right: 16
    },
    visible: false
  });

  btnAddTag.states.hover = {
    backgroundColor: greySmoke
  };

  thumbStella = new Thumbnail({
    parent: infoPanel,
    x: 24,
    y: 232,
    image: "images/thumbStella@2x.png"
  });

  thumbRachel = new Thumbnail({
    parent: infoPanel,
    x: 80,
    y: 232,
    image: "images/thumbRachel@2x.png"
  });

  thumbMari = new Thumbnail({
    parent: infoPanel,
    x: 136,
    y: 232,
    image: "images/thumbMari@2x.png"
  });

  btnAddFace = new Layer({
    parent: infoPanel,
    x: 192,
    y: 232,
    width: 48,
    height: 48,
    image: "images/btnAddFace.svg"
  });

  inputs = [nameInputStella, nameInputRachel, nameInputMari];

  thumbnails = [thumbStella, thumbRachel, thumbMari];

  for (i = n = 0, len4 = inputs.length; n < len4; i = ++n) {
    layer = inputs[i];
    layer.thumbnail = thumbnails[i];
  }

  for (i = o = 0, len5 = thumbnails.length; o < len5; i = ++o) {
    layer = thumbnails[i];
    layer.input = inputs[i];
  }

  editTagsPanel = new Layer({
    parent: sidePanelContainer,
    x: 354,
    y: 0,
    backgroundColor: "rgba(252,253,255,1)",
    width: 354,
    height: Screen.height
  });

  editTagsPanelHeader = new Layer({
    parent: editTagsPanel,
    width: editTagsPanel.width,
    height: 56,
    backgroundColor: "white",
    shadowColor: greySmoke,
    shadowX: 0,
    shadowY: 1,
    shadowBlur: 0,
    shadowSpread: 0
  });

  titleEditTagsPanel = new TextLayer({
    parent: editTagsPanel,
    x: Align.center,
    y: 16,
    text: "Edit tags",
    font: M_medium,
    textAlign: "center",
    color: greySlate
  });

  btnEditTagsDone = new Layer({
    parent: editTagsPanel,
    x: 16,
    y: 12,
    size: 32,
    image: "images/icon-arrow-left.svg"
  });

  labelAddNewTag = new TextLayer({
    parent: editTagsPanel,
    x: 24,
    y: 88,
    text: "Add a new tag",
    font: S_medium,
    textAlign: "left",
    color: greySlate
  });

  inputAddTag = new InputField({
    parent: editTagsPanel,
    name: "inputAddTag",
    type: "search",
    width: 306,
    height: 40,
    x: 24,
    y: labelAddNewTag.y + 32,
    color: greySlate,
    backgroundColor: "white",
    borderColor: greySmoke,
    borderWidth: 1,
    borderRadius: 4,
    indent: 0,
    fontSize: 15,
    fontWeight: 400,
    fontFamily: "Gotham SSm",
    placeHolder: "Enter your tag",
    placeHolderColor: greySteel,
    autoCapitalize: false,
    autoComplete: false,
    autoCorrect: false,
    maxLength: 32,
    lineHeight: 24
  });

  separator = new Layer({
    parent: editTagsPanel,
    x: 24,
    y: inputAddTag.maxY + 24,
    width: 306,
    height: 1,
    backgroundColor: greyFog
  });

  groupLabelManualTags = new TextLayer({
    parent: editTagsPanel,
    x: 24,
    y: separator.y + 32,
    text: "Your tags",
    font: SX_book,
    textAlign: "left",
    color: greySteel
  });

  manualTagControlList = new Layer({
    parent: editTagsPanel,
    backgroundColor: "transparent",
    x: 24,
    y: groupLabelManualTags.y + 28
  });

  groupLabelAutoTags = new TextLayer({
    parent: editTagsPanel,
    x: 24,
    y: 396,
    text: "Automatic tags",
    font: SX_book,
    textAlign: "left",
    color: greySteel
  });

  autoTagControlList = new Layer({
    parent: editTagsPanel,
    backgroundColor: "transparent",
    x: 24,
    y: groupLabelAutoTags.y + 28
  });

  for (i = p = 0, len6 = manualTags.length; p < len6; i = ++p) {
    item = manualTags[i];
    control = new ManualTagControl({
      parent: manualTagControlList,
      y: 48 * i,
      value: item
    });
    manualTagTypeAhead = new TypeAhead({
      inputField: control
    });
  }

  for (i = q = 0, len7 = autoTags.length; q < len7; i = ++q) {
    item = autoTags[i];
    control = new AutoTagControl({
      parent: autoTagControlList,
      y: 48 * i,
      text: item
    });
  }

  typeAheadAddTag = new TypeAhead({
    inputField: inputAddTag
  });

  imageBG.onClick(function(event, layer) {
    var input, len8, r, results;
    results = [];
    for (r = 0, len8 = inputs.length; r < len8; r++) {
      input = inputs[r];
      input.deselect();
      input.hide();
      results.push(input.thumbnail.showOff());
    }
    return results;
  });

  btnAddTag.onMouseOver(function(event, layer) {
    return btnAddTag.animate("hover");
  });

  btnAddTag.onMouseOut(function(event, layer) {
    return btnAddTag.animate("default");
  });

  tagsHoverArea.onMouseOver(function(event, layer) {
    btnEditTags.animate("hover");
    labelTags.animate({
      color: greySlate,
      options: {
        time: .2,
        curve: Bezier.ease
      }
    });
    return tagsOnHover.animate({
      opacity: 1.00,
      options: {
        time: .2,
        curve: Bezier.ease
      }
    });
  });

  tagsHoverArea.onMouseOut(function(event, layer) {
    btnEditTags.animate("default");
    labelTags.animate({
      color: greySteel,
      options: {
        time: .4,
        curve: Bezier.ease
      }
    });
    return tagsOnHover.animate({
      opacity: 0,
      options: {
        time: .4,
        curve: Bezier.ease
      }
    });
  });

  tagsHoverArea.onClick(function(event, layer) {
    return showEditTagsPanel();
  });

  btnEditTagsDone.onClick(function(event, layer) {
    return hideEditTagsPanel();
  });

  valuePhotoTitle.onMouseOver(function(event, layer) {
    return inputUnderlineOnFocus.animate({
      width: 306,
      options: {
        time: .2,
        curve: Bezier.ease
      }
    });
  });

  valuePhotoTitle.onMouseOut(function(event, layer) {
    return inputUnderlineOnFocus.animate({
      width: 0,
      options: {
        time: .4,
        curve: Bezier.ease
      }
    });
  });

  dateHoverArea.onMouseOver(function(event, layer) {
    btnEditDate.animate("hover");
    valueDate.animate({
      color: greySlate,
      options: {
        time: .2,
        curve: Bezier.ease
      }
    });
    return dateOnHover.animate({
      opacity: 1.00,
      options: {
        time: .2,
        curve: Bezier.ease
      }
    });
  });

  dateHoverArea.onMouseOut(function(event, layer) {
    btnEditDate.animate("default");
    valueDate.animate({
      color: greySteel,
      options: {
        time: .4,
        curve: Bezier.ease
      }
    });
    return dateOnHover.animate({
      opacity: 0,
      options: {
        time: .4,
        curve: Bezier.ease
      }
    });
  });

  showEditTagsPanel = function() {
    infoPanel.animate({
      x: -354,
      options: {
        time: .25,
        curve: Bezier.easeInOut
      }
    });
    return editTagsPanel.animate({
      x: 0,
      options: {
        time: .25,
        curve: Bezier.easeInOut
      }
    });
  };

  hideEditTagsPanel = function() {
    infoPanel.animate({
      x: 0,
      options: {
        time: .25,
        curve: Bezier.easeInOut
      }
    });
    return editTagsPanel.animate({
      x: 354,
      options: {
        time: .25,
        curve: Bezier.easeInOut
      }
    });
  };

  updateManualTagControls = function(layer) {
    var len8, r, ref, results;
    layer.destroy();
    ref = manualTagControlList.children;
    results = [];
    for (i = r = 0, len8 = ref.length; r < len8; i = ++r) {
      control = ref[i];
      results.push(control.animate({
        y: 48 * i
      }));
    }
    return results;
  };

  updateAutoTagControls = function(layer) {
    var len8, r, ref, results;
    layer.destroy();
    ref = autoTagControlList.children;
    results = [];
    for (i = r = 0, len8 = ref.length; r < len8; i = ++r) {
      control = ref[i];
      results.push(control.animate({
        y: 48 * i
      }));
    }
    return results;
  };

}).call(this);
