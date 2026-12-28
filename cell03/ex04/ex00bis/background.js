$(document).ready(function () {
    $("#btn").on("click", function () {
        var number = Math.floor(Math.random() * 16777216);
        var color = "#" + number.toString(16).padStart(6, "0");
        $("body").css("background-color", color);
    });
});
