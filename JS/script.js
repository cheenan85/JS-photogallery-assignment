function pickimage() {
  console.log("onload -> pickimage() fired");

  const images = document.querySelectorAll("img.thumbnail");
  console.log(`Found ${images.length} thumbnail images`);

  for (let i = 0; i < images.length; i++) {
    images[i].setAttribute("tabindex", "0");
    console.log(`Added tabindex="0" to image ${i + 1}: ${images[i].alt}`);
  }
}

function upDate(previewPic) {
  console.log("upDate() fired (onmouseover/onfocus)", {
    src: previewPic.src,
    alt: previewPic.alt,
  });

  const imageDiv = document.getElementById("image");
  imageDiv.textContent = previewPic.alt;
  imageDiv.style.backgroundImage = `url("${previewPic.src}")`;
}

function undo() {
  console.log("undo() fired (onmouseleave/onblur)");

  const imageDiv = document.getElementById("image");
  imageDiv.style.backgroundImage = "url('')";
  imageDiv.textContent = "Hover over an image to see its properties";
}
