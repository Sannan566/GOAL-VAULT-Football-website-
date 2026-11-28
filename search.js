var box = document.getElementById("q");
var btn = document.getElementById("go");
var cards = document.querySelectorAll(".card");
var msg = document.getElementById("none");

function search() {
  var text = box.value.toLowerCase().trim();
  var found = 0;

  for (var i = 0; i < cards.length; i++) {
    var name = cards[i].querySelector("h3").textContent.toLowerCase();
    if (name.indexOf(text) > -1) {
      cards[i].style.display = "";
      found++;
    } else {
      cards[i].style.display = "none";
    }
  }

  if (msg) {
    msg.style.display = found ? "none" : "block";
  }
}

if (document.body.id === "home") {
  btn.addEventListener("click", function () {
    location.href = "players.html?q=" + box.value;
  });
  box.addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
      location.href = "players.html?q=" + box.value;
    }
  });
} else {
  box.addEventListener("input", search);
  btn.addEventListener("click", search);
  var word = new URLSearchParams(location.search).get("q");
  if (word) {
    box.value = word;
    search();
  }
}
