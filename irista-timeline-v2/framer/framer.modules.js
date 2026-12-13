require=(function e(t,n,r){function s(o,u){if(!n[o]){if(!t[o]){var a=typeof require=="function"&&require;if(!u&&a)return a(o,!0);if(i)return i(o,!0);var f=new Error("Cannot find module '"+o+"'");throw f.code="MODULE_NOT_FOUND",f}var l=n[o]={exports:{}};t[o][0].call(l.exports,function(e){var n=t[o][1][e];return s(n?n:e)},l,l.exports,e,t,n,r)}return n[o].exports}var i=typeof require=="function"&&require;for(var o=0;o<r.length;o++)s(r[o]);return s})({"InputField":[function(require,module,exports){
var bind = function(fn, me){ return function(){ return fn.apply(me, arguments); }; },
  extend = function(child, parent) { for (var key in parent) { if (hasProp.call(parent, key)) child[key] = parent[key]; } function ctor() { this.constructor = child; } ctor.prototype = parent.prototype; child.prototype = new ctor(); child.__super__ = parent.prototype; return child; },
  hasProp = {}.hasOwnProperty;

exports.InputField = (function(superClass) {
  var INPUT_HIDE_PSUEDO_UI, INPUT_SELECTOR_NUMBER, INPUT_SELECTOR_SEARCH, PATTERN_NUMBER;

  extend(InputField, superClass);

  PATTERN_NUMBER = "[0-9]*";

  INPUT_HIDE_PSUEDO_UI = "{ -webkit-appearance: none; display: none; }";

  INPUT_SELECTOR_NUMBER = "input[type=number]::-webkit-inner-spin-button, input[type=number]::-webkit-outer-spin-button";

  INPUT_SELECTOR_SEARCH = "input[type=search]::-webkit-search-cancel-button";

  Events.Input = "InputField.OnInput";

  Events.Focus = "InputField.OnFocus";

  Events.Blur = "InputField.OnBlur";

  Events.Valid = "InputField.OnValid";

  Events.Invalid = "InputField.OnInvalid";

  Events.Match = "InputField.OnMatch";

  Events.FileData = "InputField.OnFileData";

  InputField.define("value", {
    get: function() {
      return this.input.value;
    },
    set: function(v) {
      if (!v) {
        return;
      }
      if (this.input) {
        return this.changeInputValue(v);
      }
    }
  });

  function InputField(options) {
    var base, base1, base10, base11, base2, base3, base4, base5, base6, base7, base8, base9, inputStyle, key, ref, val;
    this.options = options != null ? options : {};
    this.fileSelectHandler = bind(this.fileSelectHandler, this);
    this.isNumber = false;
    this.isSearch = false;
    this.isFile = false;
    this.isEmpty = true;
    this.isValid = null;
    this.isFileMulti = false;
    this.isFilePhoto = false;
    this.isFileVideo = false;
    this.originalTextColor = null;
    if ((this.options.pattern != null) || (this.options.match != null)) {
      this.shouldCheckValidity = true;
    }
    if (this.options.lineHeight != null) {
      this.options.lineHeight = this.options.lineHeight + "px";
    }
    if ((base = this.options).name == null) {
      base.name = this.options.type + "Input";
    }
    if ((base1 = this.options).color == null) {
      base1.color = "#000";
    }
    if ((base2 = this.options).backgroundColor == null) {
      base2.backgroundColor = "";
    }
    if ((base3 = this.options).borderRadius == null) {
      base3.borderRadius = 0;
    }
    if ((base4 = this.options).type == null) {
      base4.type = "text";
    }
    if ((base5 = this.options).fontSize == null) {
      base5.fontSize = 32;
    }
    if ((base6 = this.options).fontWeight == null) {
      base6.fontWeight = 300;
    }
    if ((base7 = this.options).fontFamily == null) {
      base7.fontFamily = "-apple-system, Helvetica Neue";
    }
    if ((base8 = this.options).lineHeight == null) {
      base8.lineHeight = 1.25;
    }
    if ((base9 = this.options).indent == null) {
      base9.indent = 0;
    }
    if ((base10 = this.options).placeHolderFocus == null) {
      base10.placeHolderFocus = null;
    }
    if ((base11 = this.options).placeHolderColor == null) {
      base11.placeHolderColor = null;
    }
    if (_.startsWith(this.options.type, ["file"])) {
      this.options.fontSize = "inherit";
      this.options.fontWeight = 400;
      this.options.lineHeight = 1;
    }
    InputField.__super__.constructor.call(this, this.options);
    switch (this.options.type) {
      case "search":
        this.isSearch = true;
        break;
      case "number":
        this.isNumber = true;
        break;
      case "numbers-only":
      case "number-only":
        this.isNumber = true;
        this.options.type = this.options.pattern != null ? "number" : "text";
        this.options.pattern = this.options.pattern != null ? this.options.pattern : PATTERN_NUMBER;
        break;
      case "file":
      case "file-multiple":
      case "file-image":
      case "file-video":
        this.isFile = true;
        if (this.options.type === "file-image") {
          this.isFilePhoto = true;
        }
        if (this.options.type === "file-video") {
          this.isFileVideo = true;
        }
        if (this.options.type === "file-multiple") {
          this.isFileMulti = true;
        }
        this.options.type = "file";
    }
    this.html += (function() {
      switch (false) {
        case !this.isNumber:
          return "<style type='text/css'>" + INPUT_SELECTOR_NUMBER + INPUT_HIDE_PSUEDO_UI + "</style>";
        case !this.isSearch:
          return "<style type='text/css'>" + INPUT_SELECTOR_SEARCH + INPUT_HIDE_PSUEDO_UI + "</style>";
        default:
          return "";
      }
    }).call(this);
    if (this.options.placeHolderColor != null) {
      this.html += "<style type='text/css'>input.input_" + this.id + "::-webkit-input-placeholder { color: " + this.options.placeHolderColor + "; } ::-moz-placeholder { color: " + this.options.placeHolderColor + "; } :-ms-input-placeholder { color: " + this.options.placeHolderColor + "; } ::-ms-input-placeholder { color: " + this.options.placeHolderColor + "; } :placeholder-shown { color: " + this.options.placeHolderColor + "; }</style>";
    }
    this.input = document.createElement("input");
    this.input.className = "input_" + this.id;
    this.input.type = this.options.type;
    if (this.options.value != null) {
      this.input.value = this.options.value;
    }
    if (this.options.placeHolder != null) {
      this.input.placeholder = this.options.placeHolder;
    }
    if (this.options.pattern != null) {
      this.input.pattern = this.options.pattern;
    }
    if (this.options.maxLength != null) {
      this.input.setAttribute("maxLength", this.options.maxLength);
    }
    this.input.setAttribute("autocapitalize", (this.options.autoCapitalize === true ? "on" : "off"));
    this.input.setAttribute("autocomplete", (this.options.autoComplete === true ? "on" : "off"));
    this.input.setAttribute("autocorrect", (this.options.autoCorrect === true ? "on" : "off"));
    if (this.isFileMulti) {
      this.input.setAttribute("multiple", "multiple");
    }
    if (this.isFileVideo) {
      this.input.setAttribute("accept", "video/*");
    }
    if (this.isFilePhoto) {
      this.input.setAttribute("accept", "image/*");
    }
    this._element.appendChild(this.input);
    this.isEmpty = !(((ref = this.options.value) != null ? ref.length : void 0) > 0);
    this.originalTextColor = this.options.color;
    inputStyle = {
      font: this.options.fontWeight + " " + this.options.fontSize + "px/" + this.options.lineHeight + " " + this.options.fontFamily,
      outline: "none",
      textIndent: this.options.indent + "px",
      backgroundColor: "transparent",
      height: "100%",
      width: "100%",
      margin: "0",
      padding: "0",
      verticalAlign: "top",
      "-webkit-appearance": "none",
      opacity: this.isFile ? 0 : 1,
      pointerEvents: this.isFile ? "all" : "auto"
    };
    for (key in inputStyle) {
      val = inputStyle[key];
      this.input.style[key] = val;
    }
    if (this.options.color != null) {
      this.input.style.color = this.options.color;
    }
    this.input.onfocus = (function(_this) {
      return function() {
        document.body.scrollTop = 0;
        if (_this.options.placeHolderFocus != null) {
          _this.input.placeholder = _this.options.placeHolderFocus;
        }
        document.body.scrollTop = 0;
        return _this.emit(Events.Focus, _this.input.value, _this);
      };
    })(this);
    this.input.onblur = (function(_this) {
      return function() {
        document.body.scrollTop = 0;
        if (!(_this.input.placeholder === _this.options.placeHolder || (_this.options.placeHolder == null))) {
          _this.input.placeholder = _this.options.placeHolder;
        }
        return _this.emit(Events.Blur, _this.input.value, _this);
      };
    })(this);
    this.input.oninput = (function(_this) {
      return function() {
        var ref1;
        _this.isEmpty = !(((ref1 = _this.input.value) != null ? ref1.length : void 0) > 0);
        _this.emit(Events.Input, _this.input.value, _this);
        return _this.checkValidity();
      };
    })(this);
    if (this.isFile) {
      this.input.addEventListener("change", this.fileSelectHandler, false);
    }
    this.on(Events.TouchEnd, function() {
      return this.input.focus();
    });
    this.on("change:color", function() {
      return this.changeInputTextColor();
    });
    this.wrapFileInputToParent();
  }

  InputField.prototype.fileSelectHandler = function(event) {
    var file, reader;
    if (!event) {
      return;
    }
    file = event.target.files[0];
    if (file.type.indexOf("image") === 0) {
      reader = new FileReader();
      reader.onload = (function(_this) {
        return function(readEvent) {
          _this.emit(Events.FileData, readEvent.target.result, _this);
          console.log(readEvent);
          return console.log(file);
        };
      })(this);
      return reader.readAsDataURL(file);
    }
  };

  InputField.prototype.checkValidity = function() {
    var ref, validity;
    if (!this.shouldCheckValidity) {
      return;
    }
    if (this.options.pattern != null) {
      validity = this.input.checkValidity();
      this.isEmpty = !(((ref = this.input.value) != null ? ref.length : void 0) > 0);
      if (this.isValid !== validity || this.isEmpty) {
        if (this.isEmpty || !validity) {
          this.isValid = false;
          this.emit(Events.Invalid, this.input.value, this);
        } else {
          this.isValid = true;
          this.emit(Events.Valid, this.input.value, this);
        }
      }
    }
    if (this.checkMatch()) {
      this.isValid = true;
      return this.emit(Events.Match, this.input.value, this);
    }
  };

  InputField.prototype.checkMatch = function() {
    var i, len, match, ref;
    if (this.options.match == null) {
      return false;
    }
    if (Array.isArray(this.options.match)) {
      ref = this.options.match;
      for (i = 0, len = ref.length; i < len; i++) {
        match = ref[i];
        if (this.input.value.indexOf(match) > -1) {
          return true;
        }
      }
    } else {
      if (this.input.value.indexOf(this.options.match) > -1) {
        return true;
      }
    }
    return false;
  };

  InputField.prototype.clear = function() {
    this.input.value = "";
    this.isValid = null;
    return this.isEmpty = true;
  };

  InputField.prototype.changeInputTextColor = function() {
    return this.input.style.color = this.color.toHexString();
  };

  InputField.prototype.changeInputValue = function(v) {
    this.input.value = v;
    return this.input.oninput();
  };

  InputField.prototype.wrapFileInputToParent = function() {
    if (!this.isFile) {
      return;
    }
    if (this.parent) {
      this.width = this.parent.frame.width;
      return this.height = this.parent.frame.height;
    } else {
      this.input.style.opacity = 1;
      this.input.style.lineHeight = this.height + "px";
      this.input.style.color = "#fff";
      this.input.style.textIndent = "1em";
      return this.backgroundColor = "#fff";
    }
  };

  return InputField;

})(Layer);


},{}]},{},[])
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZnJhbWVyLm1vZHVsZXMuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uLy4uL1VzZXJzL2dpbGVzL0dvb2dsZSBEcml2ZS9HaWxlcyBQZXJyeSBVWCBMdGQvV2Vic2l0ZS9JcmlzdGEvaXJpc3RhLXRpbWVsaW5lLmZyYW1lci9tb2R1bGVzL0lucHV0RmllbGQuY29mZmVlIiwibm9kZV9tb2R1bGVzL2Jyb3dzZXItcGFjay9fcHJlbHVkZS5qcyJdLCJzb3VyY2VzQ29udGVudCI6WyIjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjI1xuIyBDcmVhdGVkIDA3IEphbiAyMDE2IGJ5IEpvcmRhbiBSb2JlcnQgRG9ic29uIC8gQGpvcmRhbmRvYnNvbiAvIEpvcmRhbkRvYnNvbi5jb21cbiMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjXG4jXG4jIFZhbGlkICYgVGVzdGVkIElucHV0RmllbGQgVHlwZXM6XG4jIFx0XCJ0ZXh0XCIsIFwiZW1haWxcIiwgXCJudW1iZXJcIiwgXCJudW1iZXItb25seVwiLCBcInVybFwiLCBcInRlbFwiLCBcInBhc3N3b3JkXCIsIFwic2VhcmNoXCJcbiMgXHRcInRpbWVcIiwgXCJtb250aFwiLCBcImRhdGVcIiwgXCJkYXRldGltZS1sb2NhbFwiLCBcImZpbGVcIiwgXCJmaWxlLW11bHRpcGxlXCIsIFwiZmlsZS1pbWFnZVwiLCBcImZpbGUtdmlkZW9cIlxuI1xuIyBUaGUgdGltZSAmIGRhdGUgdHlwZXMgUkVRVUlSRSB0aGUgdmFsdWUgcHJvcGVydHkgaXMgaW4gYSBjb3JyZWN0IGZvcm1hdCAmIElHTk9SRSB0aGUgcGxhY2Vob2xkZXIgcHJvcGVydHkuXG4jXG4jIEhlcmUncyBhIGZldyBleGFtcGxlcyB0byB1c2UgZm9yIHRoZSB2YWx1ZTogcHJvcGVydHkgd2hlbiB5b3UgY3JlYXRlIHRoZW06XG4jXG4jIFx0KiB0aW1lOiBcIjEyOjM4XCJcbiMgXHQqIG1vbnRoOiBcIjIwMTYtMDFcIlxuIyBcdCogZGF0ZTogXCIyMDE2LTAxLTA0XCJcbiMgXHQqIGRhdGV0aW1lLWxvY2FsOiBcIjIwMTYtMDEtMDRUMTI6NDQ6MzEuMTkyXCJcbiNcbiMgTk9URVMgL1xuIyBcdFNvbWUgdHlwZXMgd29yayBiZXR0ZXIgdGhhbiBvdGhlcnMgb24gbW9iaWxlIG9yIGRpc3BsYXkgZGlmZmVyZW50bHkgdGhhbiBkZXNrdG9wLlxuIyBcdEFsbCBwcm9wZXJ0aWVzIHdpbGwgd29yayB3aXRoIGlucHV0IHR5cGUgXCJ0ZXh0XCIgYnV0IG1heSBub3Qgd29yayB3aXRoIG90aGVyIHR5cGVzLlxuIyBcdFNvbWUgZXZlbnRzIHdvbid0IGZpcmUgaWYgeW91IGVudGVyIGluY29ycmVjdCBjb250ZW50IGZvciB0aGUgZmllbGQgdHlwZTogaS5lLiBcImhlbGxvXCIgZm9yIGlucHV0IHR5cGUgXCJudW1iZXJcIi5cbiMgXHRGaW5kIG1vcmUgcGF0dGVybnMgZm9yIFZhbGlkIGFuZCBJbnZhbGlkIGV2ZW50cyBhdCBodHRwOi8vaHRtbDVwYXR0ZXJuLmNvbVxuI1xuIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyNcblxuXG5jbGFzcyBleHBvcnRzLklucHV0RmllbGQgZXh0ZW5kcyBMYXllclxuXG5cdFBBVFRFUk5fTlVNQkVSID0gXCJbMC05XSpcIlxuXG5cdElOUFVUX0hJREVfUFNVRURPX1VJICA9IFwieyAtd2Via2l0LWFwcGVhcmFuY2U6IG5vbmU7IGRpc3BsYXk6IG5vbmU7IH1cIlxuXHRJTlBVVF9TRUxFQ1RPUl9OVU1CRVIgPSBcImlucHV0W3R5cGU9bnVtYmVyXTo6LXdlYmtpdC1pbm5lci1zcGluLWJ1dHRvbiwgaW5wdXRbdHlwZT1udW1iZXJdOjotd2Via2l0LW91dGVyLXNwaW4tYnV0dG9uXCJcblx0SU5QVVRfU0VMRUNUT1JfU0VBUkNIID0gXCJpbnB1dFt0eXBlPXNlYXJjaF06Oi13ZWJraXQtc2VhcmNoLWNhbmNlbC1idXR0b25cIlxuXG5cdEV2ZW50cy5JbnB1dCAgICA9IFwiSW5wdXRGaWVsZC5PbklucHV0XCJcblx0RXZlbnRzLkZvY3VzICAgID0gXCJJbnB1dEZpZWxkLk9uRm9jdXNcIlxuXHRFdmVudHMuQmx1ciAgICAgPSBcIklucHV0RmllbGQuT25CbHVyXCJcblx0RXZlbnRzLlZhbGlkICAgID0gXCJJbnB1dEZpZWxkLk9uVmFsaWRcIlxuXHRFdmVudHMuSW52YWxpZCAgPSBcIklucHV0RmllbGQuT25JbnZhbGlkXCJcblx0RXZlbnRzLk1hdGNoICAgID0gXCJJbnB1dEZpZWxkLk9uTWF0Y2hcIlxuXHRFdmVudHMuRmlsZURhdGEgPSBcIklucHV0RmllbGQuT25GaWxlRGF0YVwiXG5cblx0QGRlZmluZSBcInZhbHVlXCIsXG5cdFx0Z2V0OiAtPlxuXHRcdFx0QGlucHV0LnZhbHVlXG5cblx0XHRzZXQ6ICh2KSAtPlxuXHRcdFx0cmV0dXJuIHVubGVzcyB2XG5cdFx0XHRpZiBAaW5wdXRcblx0XHRcdFx0QGNoYW5nZUlucHV0VmFsdWUgdlxuXG5cblx0Y29uc3RydWN0b3I6IChAb3B0aW9ucz17fSkgLT5cblxuXHRcdEBpc051bWJlciA9IGZhbHNlXG5cdFx0QGlzU2VhcmNoID0gZmFsc2Vcblx0XHRAaXNGaWxlICAgPSBmYWxzZVxuXG5cdFx0QGlzRW1wdHkgID0gdHJ1ZVxuXHRcdEBpc1ZhbGlkICA9IG51bGxcblxuXHRcdEBpc0ZpbGVNdWx0aSA9IGZhbHNlXG5cdFx0QGlzRmlsZVBob3RvID0gZmFsc2Vcblx0XHRAaXNGaWxlVmlkZW8gPSBmYWxzZVxuXG5cdFx0QG9yaWdpbmFsVGV4dENvbG9yID0gbnVsbFxuXG5cdFx0IyBNYWtlIHN1cmUgd2Ugc2V0IHRoZSBDaGVja2luZyBGbGFnXG5cdFx0QHNob3VsZENoZWNrVmFsaWRpdHkgPSB0cnVlIGlmIEBvcHRpb25zLnBhdHRlcm4/IG9yIEBvcHRpb25zLm1hdGNoP1xuXG5cdFx0IyBNYWtlIHN1cmUgdGhpcyBpcyBpbiBweFxuXHRcdEBvcHRpb25zLmxpbmVIZWlnaHQgPSBcIiN7QG9wdGlvbnMubGluZUhlaWdodH1weFwiIGlmIEBvcHRpb25zLmxpbmVIZWlnaHQ/XG5cblx0XHQjIEZyYW1lciBMYXllciBQcm9wc1xuXHRcdEBvcHRpb25zLm5hbWUgICAgICAgICAgICAgPz0gXCIje0BvcHRpb25zLnR5cGV9SW5wdXRcIlxuXHRcdEBvcHRpb25zLmNvbG9yICAgICAgICAgICAgPz0gXCIjMDAwXCJcblx0XHRAb3B0aW9ucy5iYWNrZ3JvdW5kQ29sb3IgID89IFwiXCJcblx0XHRAb3B0aW9ucy5ib3JkZXJSYWRpdXMgICAgID89IDBcblxuXHRcdCMgQ3VzdG9tIExheWVyIFByb3BzXG5cdFx0QG9wdGlvbnMudHlwZSAgICAgICAgICAgICA/PSBcInRleHRcIlxuXHRcdEBvcHRpb25zLmZvbnRTaXplICAgICAgICAgPz0gMzJcblx0XHRAb3B0aW9ucy5mb250V2VpZ2h0ICAgICAgID89IDMwMFxuXHRcdEBvcHRpb25zLmZvbnRGYW1pbHkgICAgICAgPz0gXCItYXBwbGUtc3lzdGVtLCBIZWx2ZXRpY2EgTmV1ZVwiXG5cdFx0QG9wdGlvbnMubGluZUhlaWdodCAgICAgICA/PSAxLjI1XG5cdFx0QG9wdGlvbnMuaW5kZW50ICAgICAgICAgICA/PSAwXG5cdFx0QG9wdGlvbnMucGxhY2VIb2xkZXJGb2N1cyA/PSBudWxsXG5cdFx0QG9wdGlvbnMucGxhY2VIb2xkZXJDb2xvciA/PSBudWxsXG5cblxuXHRcdCMgU3RhcnRlZCB3b3JrIG9uIGZpbGVcblx0XHRpZiBfLnN0YXJ0c1dpdGgoQG9wdGlvbnMudHlwZSwgW1wiZmlsZVwiXSlcblx0XHRcdEBvcHRpb25zLmZvbnRTaXplID0gXCJpbmhlcml0XCJcblx0XHRcdEBvcHRpb25zLmZvbnRXZWlnaHQgPSA0MDBcblx0XHRcdEBvcHRpb25zLmxpbmVIZWlnaHQgPSAxXG5cblx0XHRzdXBlciBAb3B0aW9uc1xuXG5cdFx0IyBBZGp1c3QgYSBmZXcgdGhpbmdzIGZvciB2YXJpb3VzIHR5cGVzXG5cblx0XHRzd2l0Y2ggQG9wdGlvbnMudHlwZVxuXHRcdFx0d2hlbiBcInNlYXJjaFwiIHRoZW4gQGlzU2VhcmNoID0gdHJ1ZVxuXHRcdFx0d2hlbiBcIm51bWJlclwiIHRoZW4gQGlzTnVtYmVyID0gdHJ1ZVxuXHRcdFx0d2hlbiBcIm51bWJlcnMtb25seVwiLCBcIm51bWJlci1vbmx5XCJcblx0XHRcdFx0QGlzTnVtYmVyID0gdHJ1ZVxuXHRcdFx0XHRAb3B0aW9ucy50eXBlICAgID0gaWYgQG9wdGlvbnMucGF0dGVybj8gdGhlbiBcIm51bWJlclwiICAgICAgICAgZWxzZSBcInRleHRcIlxuXHRcdFx0XHRAb3B0aW9ucy5wYXR0ZXJuID0gaWYgQG9wdGlvbnMucGF0dGVybj8gdGhlbiBAb3B0aW9ucy5wYXR0ZXJuIGVsc2UgUEFUVEVSTl9OVU1CRVJcblx0XHRcdHdoZW4gXCJmaWxlXCIsIFwiZmlsZS1tdWx0aXBsZVwiLCBcImZpbGUtaW1hZ2VcIiwgXCJmaWxlLXZpZGVvXCJcblx0XHRcdFx0QGlzRmlsZSA9IHRydWVcblx0XHRcdFx0QGlzRmlsZVBob3RvID0gdHJ1ZSBpZiBAb3B0aW9ucy50eXBlIGlzIFwiZmlsZS1pbWFnZVwiXG5cdFx0XHRcdEBpc0ZpbGVWaWRlbyA9IHRydWUgaWYgQG9wdGlvbnMudHlwZSBpcyBcImZpbGUtdmlkZW9cIlxuXHRcdFx0XHRAaXNGaWxlTXVsdGkgPSB0cnVlIGlmIEBvcHRpb25zLnR5cGUgaXMgXCJmaWxlLW11bHRpcGxlXCJcblx0XHRcdFx0QG9wdGlvbnMudHlwZSA9IFwiZmlsZVwiXG5cblxuXHRcdEBodG1sICs9IHN3aXRjaFxuXHRcdFx0d2hlbiBAaXNOdW1iZXIgdGhlbiBcIjxzdHlsZSB0eXBlPSd0ZXh0L2Nzcyc+I3tJTlBVVF9TRUxFQ1RPUl9OVU1CRVJ9I3tJTlBVVF9ISURFX1BTVUVET19VSX08L3N0eWxlPlwiXG5cdFx0XHR3aGVuIEBpc1NlYXJjaCB0aGVuIFwiPHN0eWxlIHR5cGU9J3RleHQvY3NzJz4je0lOUFVUX1NFTEVDVE9SX1NFQVJDSH0je0lOUFVUX0hJREVfUFNVRURPX1VJfTwvc3R5bGU+XCJcblx0XHRcdGVsc2UgXCJcIlxuXG5cdFx0aWYgQG9wdGlvbnMucGxhY2VIb2xkZXJDb2xvcj9cblx0XHRcdEBodG1sICs9IFwiPHN0eWxlIHR5cGU9J3RleHQvY3NzJz5pbnB1dC5pbnB1dF8je0BpZH06Oi13ZWJraXQtaW5wdXQtcGxhY2Vob2xkZXIgeyBjb2xvcjogI3tAb3B0aW9ucy5wbGFjZUhvbGRlckNvbG9yfTsgfSA6Oi1tb3otcGxhY2Vob2xkZXIgeyBjb2xvcjogI3tAb3B0aW9ucy5wbGFjZUhvbGRlckNvbG9yfTsgfSA6LW1zLWlucHV0LXBsYWNlaG9sZGVyIHsgY29sb3I6ICN7QG9wdGlvbnMucGxhY2VIb2xkZXJDb2xvcn07IH0gOjotbXMtaW5wdXQtcGxhY2Vob2xkZXIgeyBjb2xvcjogI3tAb3B0aW9ucy5wbGFjZUhvbGRlckNvbG9yfTsgfSA6cGxhY2Vob2xkZXItc2hvd24geyBjb2xvcjogI3tAb3B0aW9ucy5wbGFjZUhvbGRlckNvbG9yfTsgfTwvc3R5bGU+XCJcblxuXHRcdCMgQ3JlYXRlIFRoZSBJbnB1dFxuXG5cdFx0QGlucHV0ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCBcImlucHV0XCJcblx0XHRAaW5wdXQuY2xhc3NOYW1lID0gXCJpbnB1dF9cIiArIEBpZFxuXHRcdCMgVGV4dCBUeXBlIEFkanVzdG1lbnRzXG5cdFx0QGlucHV0LnR5cGUgICAgICAgID0gQG9wdGlvbnMudHlwZVxuXHRcdEBpbnB1dC52YWx1ZSAgICAgICA9IEBvcHRpb25zLnZhbHVlICAgICAgICAgICAgICAgICAgaWYgQG9wdGlvbnMudmFsdWU/XG5cdFx0QGlucHV0LnBsYWNlaG9sZGVyID0gQG9wdGlvbnMucGxhY2VIb2xkZXIgICAgICAgICAgICBpZiBAb3B0aW9ucy5wbGFjZUhvbGRlcj9cblx0XHRAaW5wdXQucGF0dGVybiAgICAgPSBAb3B0aW9ucy5wYXR0ZXJuICAgICAgICAgICAgICAgIGlmIEBvcHRpb25zLnBhdHRlcm4/XG5cdFx0QGlucHV0LnNldEF0dHJpYnV0ZShcIm1heExlbmd0aFwiLCBAb3B0aW9ucy5tYXhMZW5ndGgpIGlmIEBvcHRpb25zLm1heExlbmd0aD9cblx0XHRAaW5wdXQuc2V0QXR0cmlidXRlKFwiYXV0b2NhcGl0YWxpemVcIiwgKGlmIEBvcHRpb25zLmF1dG9DYXBpdGFsaXplIGlzIHRydWUgdGhlbiBcIm9uXCIgZWxzZSBcIm9mZlwiKSlcblx0XHRAaW5wdXQuc2V0QXR0cmlidXRlKFwiYXV0b2NvbXBsZXRlXCIsICAgKGlmIEBvcHRpb25zLmF1dG9Db21wbGV0ZSAgIGlzIHRydWUgdGhlbiBcIm9uXCIgZWxzZSBcIm9mZlwiKSlcblx0XHRAaW5wdXQuc2V0QXR0cmlidXRlKFwiYXV0b2NvcnJlY3RcIiwgICAgKGlmIEBvcHRpb25zLmF1dG9Db3JyZWN0ICAgIGlzIHRydWUgdGhlbiBcIm9uXCIgZWxzZSBcIm9mZlwiKSlcblx0XHQjIEZpbGUgVHlwZSBBZGp1c3RtZW50c1xuXHRcdEBpbnB1dC5zZXRBdHRyaWJ1dGUoXCJtdWx0aXBsZVwiLCBcIm11bHRpcGxlXCIpIGlmIEBpc0ZpbGVNdWx0aVxuXHRcdEBpbnB1dC5zZXRBdHRyaWJ1dGUoXCJhY2NlcHRcIiwgICBcInZpZGVvLypcIiApIGlmIEBpc0ZpbGVWaWRlb1xuXHRcdEBpbnB1dC5zZXRBdHRyaWJ1dGUoXCJhY2NlcHRcIiwgICBcImltYWdlLypcIiApIGlmIEBpc0ZpbGVQaG90b1xuXG5cdFx0QF9lbGVtZW50LmFwcGVuZENoaWxkIEBpbnB1dFxuXG5cdFx0IyBTZXR1cCBWYWx1ZXNcblx0XHRAaXNFbXB0eSAgICAgICAgICAgPSAhKEBvcHRpb25zLnZhbHVlPy5sZW5ndGggPiAwKVxuXHRcdEBvcmlnaW5hbFRleHRDb2xvciA9IEBvcHRpb25zLmNvbG9yXG5cblx0XHQjIFNldHVwIElucHV0IFN0eWxlXG5cblx0XHRpbnB1dFN0eWxlID1cblx0XHRcdGZvbnQ6IFwiI3tAb3B0aW9ucy5mb250V2VpZ2h0fSAje0BvcHRpb25zLmZvbnRTaXplfXB4LyN7QG9wdGlvbnMubGluZUhlaWdodH0gI3tAb3B0aW9ucy5mb250RmFtaWx5fVwiXG5cdFx0XHRvdXRsaW5lOiBcIm5vbmVcIlxuXHRcdFx0dGV4dEluZGVudDogXCIje0BvcHRpb25zLmluZGVudH1weFwiXG5cdFx0XHRiYWNrZ3JvdW5kQ29sb3I6IFwidHJhbnNwYXJlbnRcIlxuXHRcdFx0aGVpZ2h0OiBcIjEwMCVcIlxuXHRcdFx0d2lkdGg6ICBcIjEwMCVcIlxuXHRcdFx0bWFyZ2luOiAgXCIwXCJcblx0XHRcdHBhZGRpbmc6IFwiMFwiXG5cdFx0XHR2ZXJ0aWNhbEFsaWduOiBcInRvcFwiXG5cdFx0XHRcIi13ZWJraXQtYXBwZWFyYW5jZVwiOiBcIm5vbmVcIlxuXHRcdFx0b3BhY2l0eTogICAgICAgaWYgQGlzRmlsZSB0aGVuIDAgICAgIGVsc2UgMVxuXHRcdFx0cG9pbnRlckV2ZW50czogaWYgQGlzRmlsZSB0aGVuIFwiYWxsXCIgZWxzZSBcImF1dG9cIlxuXG5cdFx0QGlucHV0LnN0eWxlW2tleV0gID0gdmFsIGZvciBrZXksIHZhbCBvZiBpbnB1dFN0eWxlXG5cdFx0QGlucHV0LnN0eWxlLmNvbG9yID0gQG9wdGlvbnMuY29sb3IgaWYgQG9wdGlvbnMuY29sb3I/XG5cblx0XHRAaW5wdXQub25mb2N1cyA9ID0+XG5cdFx0XHRkb2N1bWVudC5ib2R5LnNjcm9sbFRvcCA9IDBcblx0XHRcdEBpbnB1dC5wbGFjZWhvbGRlciA9IEBvcHRpb25zLnBsYWNlSG9sZGVyRm9jdXMgaWYgQG9wdGlvbnMucGxhY2VIb2xkZXJGb2N1cz9cblx0XHRcdGRvY3VtZW50LmJvZHkuc2Nyb2xsVG9wID0gMFxuXHRcdFx0QGVtaXQoRXZlbnRzLkZvY3VzLCBAaW5wdXQudmFsdWUsIEApXG5cblx0XHRAaW5wdXQub25ibHVyICA9ID0+XG5cdFx0XHRkb2N1bWVudC5ib2R5LnNjcm9sbFRvcCA9IDBcblx0XHRcdHVubGVzcyBAaW5wdXQucGxhY2Vob2xkZXIgaXMgQG9wdGlvbnMucGxhY2VIb2xkZXIgb3IgIUBvcHRpb25zLnBsYWNlSG9sZGVyP1xuXHRcdFx0XHRAaW5wdXQucGxhY2Vob2xkZXIgPSBAb3B0aW9ucy5wbGFjZUhvbGRlclxuXHRcdFx0QGVtaXQoRXZlbnRzLkJsdXIsIEBpbnB1dC52YWx1ZSwgQClcblxuXHRcdEBpbnB1dC5vbmlucHV0ID0gPT5cblx0XHRcdEBpc0VtcHR5ID0gISggQGlucHV0LnZhbHVlPy5sZW5ndGggPiAwKVxuXHRcdFx0QGVtaXQoRXZlbnRzLklucHV0LCBAaW5wdXQudmFsdWUsIEApXG5cdFx0XHRAY2hlY2tWYWxpZGl0eSgpXG5cblx0XHRAaW5wdXQuYWRkRXZlbnRMaXN0ZW5lcihcImNoYW5nZVwiLCBAZmlsZVNlbGVjdEhhbmRsZXIsIGZhbHNlKSBpZiBAaXNGaWxlXG5cblx0XHRAb24gRXZlbnRzLlRvdWNoRW5kLCAtPiBAaW5wdXQuZm9jdXMoKVxuXHRcdEBvbiBcImNoYW5nZTpjb2xvclwiLCAgLT4gQGNoYW5nZUlucHV0VGV4dENvbG9yKClcblxuXHRcdEB3cmFwRmlsZUlucHV0VG9QYXJlbnQoKVxuXG5cblx0IyBodHRwOi8vd3d3LnNpdGVwb2ludC5jb20vaHRtbDUtamF2YXNjcmlwdC1vcGVuLWRyb3BwZWQtZmlsZXMvXG5cdGZpbGVTZWxlY3RIYW5kbGVyOiAoZXZlbnQpID0+XG5cdFx0cmV0dXJuIHVubGVzcyBldmVudCAjIGZpeCBDaGVjayB0aGlzIGJldHRlcj9cblx0XHRmaWxlID0gZXZlbnQudGFyZ2V0LmZpbGVzWzBdXG5cdFx0aWYgZmlsZS50eXBlLmluZGV4T2YoXCJpbWFnZVwiKSA9PSAwXG5cdFx0XHRyZWFkZXIgPSBuZXcgRmlsZVJlYWRlcigpXG5cdFx0XHRyZWFkZXIub25sb2FkID0gKHJlYWRFdmVudCkgPT5cblx0XHRcdFx0QGVtaXQoRXZlbnRzLkZpbGVEYXRhLCByZWFkRXZlbnQudGFyZ2V0LnJlc3VsdCwgQClcblx0XHRcdFx0Y29uc29sZS5sb2cgcmVhZEV2ZW50XG5cdFx0XHRcdGNvbnNvbGUubG9nIGZpbGVcblx0XHRcdHJlYWRlci5yZWFkQXNEYXRhVVJMIGZpbGVcblxuXHRjaGVja1ZhbGlkaXR5OiAtPlxuXHRcdHJldHVybiB1bmxlc3MgQHNob3VsZENoZWNrVmFsaWRpdHlcblxuXHRcdGlmIEBvcHRpb25zLnBhdHRlcm4/XG5cdFx0XHR2YWxpZGl0eSA9IEBpbnB1dC5jaGVja1ZhbGlkaXR5KClcblx0XHRcdEBpc0VtcHR5ID0gISggQGlucHV0LnZhbHVlPy5sZW5ndGggPiAwKVxuXG5cdFx0XHRpZiBAaXNWYWxpZCBpc250IHZhbGlkaXR5IG9yIEBpc0VtcHR5XG5cdFx0XHRcdGlmIEBpc0VtcHR5IG9yICF2YWxpZGl0eVxuXHRcdFx0XHRcdEBpc1ZhbGlkID0gZmFsc2Vcblx0XHRcdFx0XHRAZW1pdChFdmVudHMuSW52YWxpZCwgQGlucHV0LnZhbHVlLCBAKVxuXHRcdFx0XHRlbHNlXG5cdFx0XHRcdFx0QGlzVmFsaWQgPSB0cnVlXG5cdFx0XHRcdFx0QGVtaXQoRXZlbnRzLlZhbGlkLCAgIEBpbnB1dC52YWx1ZSwgQClcblxuXHRcdGlmIEBjaGVja01hdGNoKClcblx0XHRcdEBpc1ZhbGlkID0gdHJ1ZVxuXHRcdFx0QGVtaXQoRXZlbnRzLk1hdGNoLCBAaW5wdXQudmFsdWUsIEApXG5cblx0Y2hlY2tNYXRjaDogLT5cblx0XHRyZXR1cm4gZmFsc2UgdW5sZXNzIEBvcHRpb25zLm1hdGNoP1xuXHRcdGlmIEFycmF5LmlzQXJyYXkoQG9wdGlvbnMubWF0Y2gpXG5cdFx0XHRmb3IgbWF0Y2ggaW4gQG9wdGlvbnMubWF0Y2hcblx0XHRcdFx0cmV0dXJuIHRydWUgaWYgQGlucHV0LnZhbHVlLmluZGV4T2YobWF0Y2gpID4gLTFcblx0XHRlbHNlXG5cdFx0XHRyZXR1cm4gdHJ1ZSBpZiBAaW5wdXQudmFsdWUuaW5kZXhPZihAb3B0aW9ucy5tYXRjaCkgPiAtMVxuXHRcdHJldHVybiBmYWxzZVxuXG5cdGNsZWFyOiAtPlxuXHRcdEBpbnB1dC52YWx1ZSA9IFwiXCJcblx0XHRAaXNWYWxpZCA9IG51bGxcblx0XHRAaXNFbXB0eSA9IHRydWVcblxuXHRjaGFuZ2VJbnB1dFRleHRDb2xvcjogLT5cblx0XHRAaW5wdXQuc3R5bGUuY29sb3IgPSBAY29sb3IudG9IZXhTdHJpbmcoKVxuXG5cdGNoYW5nZUlucHV0VmFsdWU6ICh2KSAtPlxuXHRcdEBpbnB1dC52YWx1ZSA9IHZcblx0XHRAaW5wdXQub25pbnB1dCgpXG5cblx0d3JhcEZpbGVJbnB1dFRvUGFyZW50OiAtPlxuXHRcdHJldHVybiB1bmxlc3MgQGlzRmlsZVxuXHRcdGlmIEAucGFyZW50XG5cdFx0XHRALndpZHRoICA9IEAucGFyZW50LmZyYW1lLndpZHRoXG5cdFx0XHRALmhlaWdodCA9IEAucGFyZW50LmZyYW1lLmhlaWdodFxuXHRcdGVsc2Vcblx0XHRcdEBpbnB1dC5zdHlsZS5vcGFjaXR5ID0gMVxuXHRcdFx0QGlucHV0LnN0eWxlLmxpbmVIZWlnaHQgPSBcIiN7QC5oZWlnaHR9cHhcIlxuXHRcdFx0QGlucHV0LnN0eWxlLmNvbG9yID0gXCIjZmZmXCJcblx0XHRcdEBpbnB1dC5zdHlsZS50ZXh0SW5kZW50ID0gXCIxZW1cIlxuXHRcdFx0QC5iYWNrZ3JvdW5kQ29sb3IgID0gXCIjZmZmXCJcbiIsIihmdW5jdGlvbiBlKHQsbixyKXtmdW5jdGlvbiBzKG8sdSl7aWYoIW5bb10pe2lmKCF0W29dKXt2YXIgYT10eXBlb2YgcmVxdWlyZT09XCJmdW5jdGlvblwiJiZyZXF1aXJlO2lmKCF1JiZhKXJldHVybiBhKG8sITApO2lmKGkpcmV0dXJuIGkobywhMCk7dmFyIGY9bmV3IEVycm9yKFwiQ2Fubm90IGZpbmQgbW9kdWxlICdcIitvK1wiJ1wiKTt0aHJvdyBmLmNvZGU9XCJNT0RVTEVfTk9UX0ZPVU5EXCIsZn12YXIgbD1uW29dPXtleHBvcnRzOnt9fTt0W29dWzBdLmNhbGwobC5leHBvcnRzLGZ1bmN0aW9uKGUpe3ZhciBuPXRbb11bMV1bZV07cmV0dXJuIHMobj9uOmUpfSxsLGwuZXhwb3J0cyxlLHQsbixyKX1yZXR1cm4gbltvXS5leHBvcnRzfXZhciBpPXR5cGVvZiByZXF1aXJlPT1cImZ1bmN0aW9uXCImJnJlcXVpcmU7Zm9yKHZhciBvPTA7bzxyLmxlbmd0aDtvKyspcyhyW29dKTtyZXR1cm4gc30pIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQ0FBO0FEMEJBLElBQUE7Ozs7QUFBTSxPQUFPLENBQUM7QUFFYixNQUFBOzs7O0VBQUEsY0FBQSxHQUFpQjs7RUFFakIsb0JBQUEsR0FBd0I7O0VBQ3hCLHFCQUFBLEdBQXdCOztFQUN4QixxQkFBQSxHQUF3Qjs7RUFFeEIsTUFBTSxDQUFDLEtBQVAsR0FBa0I7O0VBQ2xCLE1BQU0sQ0FBQyxLQUFQLEdBQWtCOztFQUNsQixNQUFNLENBQUMsSUFBUCxHQUFrQjs7RUFDbEIsTUFBTSxDQUFDLEtBQVAsR0FBa0I7O0VBQ2xCLE1BQU0sQ0FBQyxPQUFQLEdBQWtCOztFQUNsQixNQUFNLENBQUMsS0FBUCxHQUFrQjs7RUFDbEIsTUFBTSxDQUFDLFFBQVAsR0FBa0I7O0VBRWxCLFVBQUMsQ0FBQSxNQUFELENBQVEsT0FBUixFQUNDO0lBQUEsR0FBQSxFQUFLLFNBQUE7YUFDSixJQUFDLENBQUEsS0FBSyxDQUFDO0lBREgsQ0FBTDtJQUdBLEdBQUEsRUFBSyxTQUFDLENBQUQ7TUFDSixJQUFBLENBQWMsQ0FBZDtBQUFBLGVBQUE7O01BQ0EsSUFBRyxJQUFDLENBQUEsS0FBSjtlQUNDLElBQUMsQ0FBQSxnQkFBRCxDQUFrQixDQUFsQixFQUREOztJQUZJLENBSEw7R0FERDs7RUFVYSxvQkFBQyxPQUFEO0FBRVosUUFBQTtJQUZhLElBQUMsQ0FBQSw0QkFBRCxVQUFTOztJQUV0QixJQUFDLENBQUEsUUFBRCxHQUFZO0lBQ1osSUFBQyxDQUFBLFFBQUQsR0FBWTtJQUNaLElBQUMsQ0FBQSxNQUFELEdBQVk7SUFFWixJQUFDLENBQUEsT0FBRCxHQUFZO0lBQ1osSUFBQyxDQUFBLE9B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
