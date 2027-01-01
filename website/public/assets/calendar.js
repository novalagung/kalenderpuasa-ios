// Draws the month card and the full-year overview from window.KP_CALENDAR (calendar-<year>.js)
// with the page's strings in window.KP_TEXT.
(function () {
  var data = window.KP_CALENDAR;
  var text = window.KP_TEXT;
  // The app's month colours repeat every four months. The darker shade is for text on white.
  var palette = [
    { base: "#ef6a9b", text: "#c2346a", on: "#212429" },
    { base: "#f9a37d", text: "#b4562d", on: "#212429" },
    { base: "#feb51a", text: "#8f6200", on: "#212429" },
    { base: "#865ca5", text: "#6f4691", on: "#ffffff" }
  ];

  function paint(el, month) {
    var c = palette[month % 4];
    el.style.setProperty("--m-base", c.base);
    el.style.setProperty("--m-text", c.text);
    el.style.setProperty("--m-on", c.on);
  }

  function hijri(part) {
    var label = text.hijriDay(part.day, text.hijriMonths[part.month]);
    return part.year ? label + " " + text.hijriYear(part.year) : label;
  }

  function weekday(month, day) {
    return (day + data.months[month].left - 1) % 7;
  }

  var card = document.querySelector("[data-month-card]");
  var title = card.querySelector(".month-title");
  var sub = card.querySelector(".month-hijri");
  var grid = card.querySelector(".grid");
  var detail = card.querySelector(".detail");
  var prev = card.querySelector("[data-prev]");
  var next = card.querySelector("[data-next]");
  var current = 0;

  var today = new Date();
  if (today.getFullYear() === data.year) current = today.getMonth();
  else if (today.getFullYear() > data.year) current = 11;

  card.querySelector(".weekdays").innerHTML = text.weekdaysShort.map(function (d) {
    return "<span>" + d + "</span>";
  }).join("");

  function show(month) {
    current = month;
    var m = data.months[month];
    paint(card, month);
    title.textContent = text.months[month];
    sub.textContent = hijri(m.hijri[0]) + " – " + hijri(m.hijri[1]);
    prev.disabled = month === 0;
    next.disabled = month === 11;
    detail.innerHTML = text.hint;

    var cells = [];
    for (var i = 0; i < m.left; i++) cells.push('<span class="day blank"></span>');
    for (var day = 1; day <= m.length; day++) {
      var info = m.days[day];
      var sun = weekday(month, day) === 0 ? " sun" : "";
      if (info) {
        cells.push('<button type="button" class="day' + sun + '" data-type="' + info[0] + '" data-day="' + day +
          '" aria-pressed="false" aria-label="' + text.longDate(text.weekdays[weekday(month, day)], day, text.months[month], data.year) +
          ", " + text.types[info[0]].name + '">' + day + "</button>");
      } else {
        cells.push('<span class="day' + sun + '">' + day + "</span>");
      }
    }
    grid.innerHTML = cells.join("");
  }

  grid.addEventListener("click", function (event) {
    var cell = event.target.closest("button.day");
    if (!cell) return;
    var day = Number(cell.dataset.day);
    var info = data.months[current].days[day];
    grid.querySelectorAll('[aria-pressed="true"]').forEach(function (b) { b.setAttribute("aria-pressed", "false"); });
    cell.setAttribute("aria-pressed", "true");
    var reason = info[1] ? text.reasons[info[1]] : text.types[info[0]].phrase;
    detail.innerHTML = "<strong>" + text.longDate(text.weekdays[weekday(current, day)], day, text.months[current], data.year) +
      '</strong><span class="kind" data-type="' + info[0] + '">' + reason + "</span>";
  });
  prev.addEventListener("click", function () { if (current > 0) show(current - 1); });
  next.addEventListener("click", function () { if (current < 11) show(current + 1); });
  show(current);

  // Full-year overview. Each month opens in the card above.
  var year = document.querySelector("[data-year]");
  if (!year) return;
  year.innerHTML = data.months.map(function (m, month) {
    var cells = [];
    for (var i = 0; i < m.left; i++) cells.push('<i class="blank"></i>');
    for (var day = 1; day <= m.length; day++) {
      var info = m.days[day];
      cells.push(info ? '<i data-type="' + info[0] + '"></i>' : "<i></i>");
    }
    return '<button type="button" class="mini" data-month="' + month + '" aria-label="' + text.openMonth(text.months[month]) + '">' +
      '<span class="mini-name">' + text.months[month] + '</span><span class="mini-grid" aria-hidden="true">' + cells.join("") + "</span></button>";
  }).join("");
  year.querySelectorAll(".mini").forEach(function (el) { paint(el, Number(el.dataset.month)); });
  year.addEventListener("click", function (event) {
    var mini = event.target.closest(".mini");
    if (!mini) return;
    show(Number(mini.dataset.month));
    card.scrollIntoView({ block: "center" });
    title.focus({ preventScroll: true });
  });
})();
