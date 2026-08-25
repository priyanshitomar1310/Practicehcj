// ==================== QUESTION 1 ====================

let q1 = document.getElementById("question1");

if (q1) {

    q1.addEventListener("click", function(event) {

        event.preventDefault();

        let answer = document.getElementById("q1").value;
        let status = document.getElementById("status");

        let res = Number(localStorage.getItem("score")) || 0;

        if (answer == "Hyper Text Markup Language") {

            res++;

            status.innerHTML = "Correct";

        } else {

            status.innerHTML = "Incorrect";
        }

        localStorage.setItem("score", res);

        setTimeout(function() {

            window.location.href = "q2.html";

        }, 2000);

    });
}


// ==================== QUESTION 2 ====================

let q2 = document.getElementById("question2");

if (q2) {

    q2.addEventListener("click", function(event) {

        event.preventDefault();

        let answer = document.getElementById("q2").value;
        let status = document.getElementById("status");

        let res = Number(localStorage.getItem("score")) || 0;

        if (answer == "Structuring webpages") {

            res++;

            status.innerHTML = "Correct";

        } else {

            status.innerHTML = "Incorrect";
        }

        localStorage.setItem("score", res);

        setTimeout(function() {

            window.location.href = "score.html";

        }, 2000);

    });
}


// ==================== SCORE PAGE ====================

let btn = document.getElementById("getscore");

if (btn) {

    btn.addEventListener("click", function() {

        let ans = document.getElementById("res");

        let res = localStorage.getItem("score");

        ans.innerHTML = res;

    });
}