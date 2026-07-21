(function loadOttoReferences() {
  "use strict";

  var galleries = {
    website: [
      { folder: "website", count: 11, mix: 1103, label: "Website" }
    ],
    portrait: [
      { folder: "portrait", count: 35, exclude: [1, 5, 12, 23], mix: 2207, label: "Portrait" }
    ],
    cut: [
      { folder: "cut", count: 87, exclude: [4, 5, 11, 16, 21, 26, 27, 41, 45, 46, 53], mix: 3301, label: "Montage" }
    ],
    styling: [
      { folder: "styling", count: 31, exclude: [7, 14, 18, 21, 26], mix: 4409, label: "Styling" }
    ],
    photo: [
      { folder: "photo", count: 13, mix: 5501, label: "Photography" }
    ]
  };

  function pad(number) {
    return String(number).padStart(3, "0");
  }

  function mixedIndices(group) {
    var indices = [];
    for (var index = 1; index <= group.count; index += 1) {
      if (!group.exclude || group.exclude.indexOf(index) === -1) indices.push(index);
    }

    var state = group.mix >>> 0;
    for (var cursor = indices.length - 1; cursor > 0; cursor -= 1) {
      state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
      var swapIndex = state % (cursor + 1);
      var value = indices[cursor];
      indices[cursor] = indices[swapIndex];
      indices[swapIndex] = value;
    }
    return indices;
  }

  document.querySelectorAll("[data-otto-gallery]").forEach(function (deck) {
    var groups = galleries[deck.getAttribute("data-otto-gallery")];
    if (!groups) return;

    var fragment = document.createDocumentFragment();
    var galleryIndex = 0;

    groups.forEach(function (group) {
      mixedIndices(group).forEach(function (index) {
        galleryIndex += 1;
        var figure = document.createElement("figure");
        var image = document.createElement("img");

        figure.className = "conceptstack__card";
        figure.dataset.num = String(galleryIndex);
        image.loading = "lazy";
        image.decoding = "async";
        image.src = "assets/otto/" + group.folder + "/" + pad(index) + ".webp";
        image.alt = group.label + " reference " + index;

        figure.appendChild(image);
        fragment.appendChild(figure);
      });
    });

    deck.appendChild(fragment);
  });
})();
