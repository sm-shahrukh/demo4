// TravelDeals - Search popups library: builds the two-month calendar (Nov + Dec 2026)
(function () {
  var host = document.getElementById("cal");
  if (!host) {
    return;
  }
  var months = [
    [2026, 10, "November 2026"],
    [2026, 11, "December 2026"],
  ];
  months.forEach(function (mo) {
    var first = new Date(mo[0], mo[1], 1).getDay();
    var days = new Date(mo[0], mo[1] + 1, 0).getDate();
    var box = document.createElement("div");
    var title = document.createElement("h4");
    var grid = document.createElement("div");
    title.textContent = mo[2];
    grid.className = "g";
    ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].forEach(function (d) {
      var b = document.createElement("b");
      b.textContent = d;
      grid.appendChild(b);
    });
    for (var i = 0; i < first; i++) {
      grid.appendChild(document.createElement("span"));
    }
    for (var d = 1; d <= days; d++) {
      var cell = document.createElement("span");
      var n = mo[1] === 10 ? d : 100 + d; // Nov = 1..30, Dec = 101..131
      cell.textContent = d;
      if (n === 21 || n === 105) {
        cell.className = "sel";
      } else if ((n > 21 && n <= 30) || (n > 100 && n < 105)) {
        cell.className = "rg";
      }
      grid.appendChild(cell);
    }
    box.appendChild(title);
    box.appendChild(grid);
    host.appendChild(box);
  });
})();
