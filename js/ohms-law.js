// Ohm's law calculator: fill in any two of voltage, current and resistance,
// and the page works out the rest, plus power.
//   V = I x R      P = V x I

(function () {
  var form = document.getElementById("ohms-form");
  var message = document.getElementById("message");
  var results = document.getElementById("results");
  var inputs = {
    voltage: document.getElementById("voltage"),
    current: document.getElementById("current"),
    resistance: document.getElementById("resistance")
  };
  var labels = { voltage: "Voltage", current: "Current", resistance: "Resistance" };
  var outputs = {
    voltage: [document.getElementById("out-voltage"), "V"],
    current: [document.getElementById("out-current"), "A"],
    resistance: [document.getElementById("out-resistance"), "Ω"],
    power: [document.getElementById("out-power"), "W"]
  };

  // Show up to 6 significant digits and drop trailing zeros (e.g. 0.0200000 -> 0.02).
  function format(number) {
    return String(Number(number.toPrecision(6)));
  }

  function showError(text) {
    message.textContent = text;
    results.hidden = true;
  }

  function calculate() {
    var values = {};
    var filled = [];

    // Read each box. Empty boxes are skipped; filled ones must be numbers of zero or more.
    for (var name in inputs) {
      var text = inputs[name].value.trim();
      if (text === "") continue;
      var number = Number(text);
      if (!isFinite(number)) {
        return showError(labels[name] + " must be a number, like 12 or 0.5.");
      }
      if (number < 0) {
        return showError(labels[name] + " can't be negative. Enter zero or a positive number.");
      }
      values[name] = number;
      filled.push(name);
    }

    if (filled.length < 2) {
      return showError("Fill in two of the three boxes.");
    }
    if (filled.length > 2) {
      return showError("Fill in only two boxes. Clear one and try again.");
    }

    var v = values.voltage;
    var i = values.current;
    var r = values.resistance;

    if (v !== undefined && i !== undefined) {
      if (i === 0) return showError("Current can't be zero when finding resistance (that would divide by zero).");
      r = v / i;
    } else if (v !== undefined && r !== undefined) {
      if (r === 0) return showError("Resistance can't be zero when finding current (that would divide by zero).");
      i = v / r;
    } else {
      v = i * r;
    }

    var p = v * i;
    var found = { voltage: v, current: i, resistance: r, power: p };

    message.textContent = "";
    for (var key in outputs) {
      outputs[key][0].textContent = format(found[key]) + " " + outputs[key][1];
    }
    results.hidden = false;
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    calculate();
  });

  document.getElementById("clear").addEventListener("click", function () {
    form.reset();
    message.textContent = "";
    results.hidden = true;
    inputs.voltage.focus();
  });
})();
