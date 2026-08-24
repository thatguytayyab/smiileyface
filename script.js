const eyes = document.querySelectorAll('.eyes');
const nose = document.querySelectorAll('.nose');
const mouth = document.querySelectorAll('.mouth');

// Eyes Code

eyes.forEach(function (eye) {
    eye.addEventListener("mouseover", function () {
        eye.style.backgroundColor = "red";
        console.log("Eye colour is changed to red");
    });

    eye.addEventListener("mouseout", function () {
        eye.style.backgroundColor = "black";
        console.log("Eye colour is changed to black");
    });

});

// Nose Code

nose.forEach(function (nose) {
    nose.addEventListener("mouseover", function () {
        nose.style.backgroundColor = "red";
        console.log("Nose colour is changed to red");
    });

    nose.addEventListener("mouseout", function () {
        nose.style.backgroundColor = "black";
        console.log("Nose colour is changed to black");
    });

});

// Mouth Code

mouth.forEach(function (mouth) {
    mouth.addEventListener("mouseover", function () {
        mouth.style.backgroundColor = "red";
        console.log("Mouth colour is changed to red");
    });

    mouth.addEventListener("mouseout", function () {
        mouth.style.backgroundColor = "black";
        console.log("Mouth colour is changed to black");
    });

});
