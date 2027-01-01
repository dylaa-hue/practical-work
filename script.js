const myEmail="nuradilah090708@gmail.com";

const themeButton = document.getElementById("theme-button");

function setTheme(theme) {
  const isDark = theme === "dark";
  document.body.classList.toggle("dark", isDark);
  themeButton.textContent = isDark ? "☀️" : "🌙";
  localStorage.setItem("theme", theme);
}

if (themeButton) {
  setTheme(localStorage.getItem("theme") || "light");

  themeButton.addEventListener("click", function () {
    const isDark = document.body.classList.contains("dark");
    setTheme(isDark ? "light" : "dark");
  });
}

const feedbackButton = document.getElementById("feedback-button");

if (feedbackButton) {
  const feedbackBox = document.getElementById("feedback-box");
  const feedbackForm = document.getElementById("feedback-form");

  feedbackButton.addEventListener("click", function () {
    feedbackBox.showModal();
  });

  document.getElementById("close-feedback").addEventListener("click", function () {
    feedbackBox.close();
  });

  feedbackForm.addEventListener("submit", function () {
    const name = document.getElementById("visitor-name").value;
    const comment = document.getElementById("visitor-comment").value;
    const subject = encodeURIComponent("Website feedback from " + name);
    const message = encodeURIComponent(comment);

    window.location.href = "mailto:" + myEmail + "?subject=" + subject + "&body=" + message;
    feedbackForm.reset();
  });
}

const screenSize = document.getElementById("screen-size");

function showScreenSize() {
  const width = window.innerWidth;
  const cards = width >= 1200 ? 3 : width >= 768 ? 2 : 1;
  screenSize.textContent = "Screen width: " + width + "px | Cards per row: " + cards;
}

if (screenSize) {
  showScreenSize();
  window.addEventListener("resize", showScreenSize);
}

const previewArea = document.getElementById("preview-area");

if (previewArea) {
  const previewWindow = document.getElementById("preview-window");
  const previewFrame = document.getElementById("preview-frame");
  const previewLabel = document.getElementById("preview-label");
  const previewButtons = document.querySelectorAll(".preview-button");
  let previewWidth = 0;

  if (window.location.search === "?preview=1") {
    document.body.classList.add("preview");
  }

  function fitPreview() {
    if (previewWidth === 0) return;
    const scale = Math.min(1, previewWindow.clientWidth / previewWidth);
    previewFrame.style.width = previewWidth + "px";
    previewFrame.style.transform = "scale(" + scale + ")";
    previewWindow.style.height = (650 * scale + 4) + "px";
  }

  previewButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      previewWidth = Number(button.dataset.width);
      previewButtons.forEach(function (item) {
        item.classList.toggle("active", item === button);
      });
      previewLabel.textContent = "Preview: " + previewWidth + " px";
      previewArea.hidden = false;
      fitPreview();
      previewFrame.src = "?preview=1";
    });
  });

  document.getElementById("close-preview").addEventListener("click", function () {
    previewArea.hidden = true;
    previewWidth = 0;
    previewButtons.forEach(function (item) {
      item.classList.remove("active");
    });
  });

  window.addEventListener("resize", fitPreview);
}
