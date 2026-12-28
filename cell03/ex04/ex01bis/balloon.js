$(document).ready(function () {
    var $balloon = $("#balloon");
    var colors = ["red", "green", "blue"];
    var size = 200;
    var colorIndex = 0;

    function update() {
        $balloon.css({
            "width": size + "px",
            "height": size + "px",
            "background-color": colors[colorIndex]
        });
    }

    $balloon.on("click", function () {
        size += 10;
        colorIndex = (colorIndex + 1) % 3;
        if (size > 420) {
            size = 200;
        }
        update();
    });

    $balloon.on("mouseleave", function () {
        size = Math.max(200, size - 5);
        colorIndex = (colorIndex + 2) % 3;
        update();
    });
});
