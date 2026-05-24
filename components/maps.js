fetch("data.json")
  .then(function (res) {
    return res.json();
  })
  .then(function (data) {
    var maps = data.maps;
    if (!maps) return;

    var titleEl = document.getElementById("maps-section-title");
    var listEl = document.getElementById("maps-list");

    titleEl.textContent = maps.title || "Maps and Directions";

    var ul = document.createElement("ul");
    ul.className = "resource-list";

    (maps.locations || []).forEach(function (loc) {
      var li = document.createElement("li");
      var href;

      if (loc.fileUrl) {
        // Direct link to a PDF or other file (Quincy site map)
        href = loc.fileUrl;
      } else {
        // Default: open in Google Maps
        var query =
          loc.mapsQuery || loc.name + (loc.address ? ", " + loc.address : "");
        href =
          "https://www.google.com/maps/search/?api=1&query=" +
          encodeURIComponent(query);
      }

      var a = document.createElement("a");
      a.href = href;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.textContent = loc.name;
      li.appendChild(a);

      var details = [];
      if (loc.note) details.push(loc.note);
      if (loc.address) details.push(loc.address);

      if (details.length > 0) {
        var span = document.createElement("span");
        span.textContent = " – " + details.join(" – ");
        li.appendChild(span);
      }

      if (loc.directions && loc.directions.length > 0) {
        var subList = document.createElement("ul");
        loc.directions.forEach(function (step) {
          var stepLi = document.createElement("li");
          stepLi.textContent = step;
          subList.appendChild(stepLi);
        });
        li.appendChild(subList);
      }

      ul.appendChild(li);
    });

    listEl.appendChild(ul);
  })
  .catch(function (err) {
    console.error("Error loading maps data:", err);
    document.getElementById("maps-list").textContent =
      "There was a problem loading the maps.";
  });
