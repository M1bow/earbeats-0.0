const loader = document.querySelector("#loader");
window.addEventListener("load", () => {
  loader.style.opacity = "0";
  loader.style.pointerEvents = "none";
});

let next = document.getElementById("next");
let prev = document.getElementById("prev");
let back = document.getElementById("back");
let moreBtns = document.querySelectorAll(".moreBtn");
let list = document.querySelector(".content-list");
let section = document.querySelector("section");
let header = document.querySelector("header");
let watchCompleteBtn = document.querySelectorAll(".checkBtn");

let counter = document.querySelector(".cur");
let total = document.querySelector(".total"); //um i might use it later

console.log(moreBtns, section);

next.onclick = function () {
  showSlide("next");
};
prev.onclick = function () {
  showSlide("prev");
};
back.onclick = function () {
  showSlide("back");
};

const showSlide = (type) => {
  next.style.pointerEvents = "none";
  prev.style.pointerEvents = "none";
  section.classList.remove("next", "prev");

  let items = document.querySelectorAll(".item");
  if (type === "next") {
    if (curInd == items.length) {
      curInd = 1;
    } else {
      curInd++;
    }

    list.appendChild(items[0]);
    section.classList.add("next");
  } else if (type === "prev") {
    list.prepend(items[items.length - 1]);
    section.classList.add("prev");
    if (curInd == 1) {
      curInd = items.length;
    } else {
      curInd--;
    }
  } else {
    if (section.classList.contains("showLastPage"))
      section.classList.remove("showLastPage");
    else section.classList.remove("showMore");
  }

  counter.textContent = curInd > 10 ? curInd : "0" + curInd;
  let AcceptClick = setTimeout(() => {
    next.style.pointerEvents = "auto";
    prev.style.pointerEvents = "auto";
  }, 1000);
};

moreBtns.forEach((e) => {
  e.onclick = function () {
    section.classList.add("showMore");
  };
});

watchCompleteBtn.forEach((e) => {
  e.onclick = function () {
    section.classList.add("showLastPage");
  };
});

//
let curInd = 1;
let menuBtn = document.querySelector(".menu");

function isPc() {
  return window.innerWidth > 1000;
}

function handleScreenEvent(e) {
  if (isPc() && isSliding()) {
    const halfWidth = window.innerWidth / 2.5;
    if (e.clientX > halfWidth) {
      console.log("next clicked");
      return "next";
    } else {
      console.log("prev clicked");
      return "prev";
    }
  }
}

// let start = 0;
// let end = 0;
// document.addEventListener("touchstart", (e) => {
//   start = e.changedTouches[0].clientX; // start pos in x
// });
// document.addEventListener("touchend", (e) => {
//   end = e.changedTouches[0].clientX; // end pos in x
// });

document.addEventListener("mousemove", (e) => {
  if (isPc()) {
    if (isSliding()) {
      if (isClickable(e)) return cursorType("normal");
      cursorType(handleScreenEvent(e));
    } else {
      return cursorType("normal");
    }
  }
});

function isSliding() {
  if (section.classList.contains("showMore")) return false;
  return true;
}

function cursorType(type) {
  if (isSliding()) {
    if (type === "next") {
      document.body.classList.remove("leftArr", "normal");
      document.body.classList.add("rightArr");
    } else if (type === "prev") {
      document.body.classList.remove("rightArr", "normal");
      document.body.classList.add("leftArr");
    }
  } else {
    document.body.classList.remove("rightArr", "leftArr");
    document.body.classList.add("normal");
  }
}

function isClickable(e) {
  if (
    e.target.tagName === "A" ||
    e.target.tagName === "BUTTON" ||
    e.target.tagName === "INPUT"
  ) {
    return true;
  } else return false;
}

document.addEventListener("click", (e) => {
  if (isClickable(e) || !isSliding()) return;
  if (e.target.tagName === "HEADER") return;
  showSlide(handleScreenEvent(e));
});

//

// document.querySelectorAll("a").forEach((link) => {
//   link.addEventListener("click", function (e) {
//     const href = link.getAttribute("href");
//     if (href && !href.startsWith("#") && !href.startsWith("javascript:")) {
//       document.getElementById("loader").style.display = "flex";
//     }
//   });
// });

//header hiding   (not working) :<
// window.addEventListener("scroll", (header) => {
//   if (window.pageYOffset > 0 || document.documentElement.scrollTop > 0) {
//     header.style.top = "-10%";
//   } else {
//     header.style.top = "0";
//   }
// });

// menuBtn.onclick = function () {
//   header.classList.toggle("showMenu");
// }; //not working :/

// function swipe() {
//   let diff = end - start;
//   if (diff > 50) {
//     showSlide("right");
//   } else if (diff < -50) {
//     showSlide("left");
//   }
// }
