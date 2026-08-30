let imagelist = [
    "image1.jpg",
    "image2.jpg",
    "image3.jpg",
    "image4.jpg",
    "image5.jpg"
];
let i = 0;
let parent = document.getElementById("image");

function showImage() {
    parent.innerHTML = "";

    let images = document.createElement("img");
    images.src = imagelist[i];

    parent.appendChild(images);
}
let nextbtn = document.getElementById("next");

nextbtn.addEventListener("click", function() {

    i++;

    if (i == imagelist.length) {
        i = 0;
    }

    showImage();
});


let prevbtn = document.getElementById("previous");

prevbtn.addEventListener("click", function() {

    i--;

    if (i < 0) {
        i = imagelist.length - 1;
    }

    showImage();
});