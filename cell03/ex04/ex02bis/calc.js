$(document).ready(function () {
    function isPositiveInt(str) {
        return /^\d+$/.test($.trim(str));
    }

    function calculate(a, op, b) {
        switch (op) {
            case '+': return a + b;
            case '-': return a - b;
            case '*': return a * b;
            case '/': return a / b;
            case '%': return a % b;
        }
    }

    $('#calc-form').on('submit', function (e) {
        e.preventDefault();

        var leftStr = $('#left').val();
        var rightStr = $('#right').val();
        var op = $('#operator').val();

        if (!isPositiveInt(leftStr) || !isPositiveInt(rightStr)) {
            alert('Error :(');
            return;
        }

        var a = parseInt(leftStr, 10);
        var b = parseInt(rightStr, 10);

        if ((op === '/' || op === '%') && b === 0) {
            alert("It's over 9000!");
            console.log("It's over 9000!");
            return;
        }

        var result = calculate(a, op, b);
        alert(result);
        console.log(result);
    });

    setInterval(function () {
        alert('Please, use me...');
    }, 30000);
});
