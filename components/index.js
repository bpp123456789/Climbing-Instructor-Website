fetch("data.json")
  .then(function (res) {
    return res.json();
  })
  .then(function (data) {
    if (data.site) {
      var t = document.getElementById("site-title");
      var tag = document.getElementById("site-tagline");
      if (t) t.textContent = data.site.title;
      if (tag) tag.textContent = data.site.tagline;
    }
  });
