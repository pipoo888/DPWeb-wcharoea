$(document).ready(function () {
    var $list = $('#ft_list');
    var COOKIE_NAME = 'ft_list';

    function saveCookie() {
        var todos = $list.children().map(function () {
            return $(this).text();
        }).get();
        var value = encodeURIComponent(JSON.stringify(todos));
        var d = new Date();
        d.setTime(d.getTime() + 365 * 24 * 60 * 60 * 1000);
        document.cookie = COOKIE_NAME + '=' + value + '; expires=' + d.toUTCString() + '; path=/';
    }

    function loadCookie() {
        var cookies = document.cookie.split('; ');
        for (var i = 0; i < cookies.length; i++) {
            var parts = cookies[i].split('=');
            if (parts[0] === COOKIE_NAME) {
                try {
                    return JSON.parse(decodeURIComponent(parts.slice(1).join('=')));
                } catch (e) {
                    return [];
                }
            }
        }
        return [];
    }

    function addTodo(text, save) {
        var $div = $('<div></div>').text(text);
        $div.on('click', function () {
            if (confirm('Do you want to remove this TO DO?')) {
                $(this).remove();
                saveCookie();
            }
        });
        $list.prepend($div);
        if (save) {
            saveCookie();
        }
    }

    $('#new').on('click', function () {
        var text = prompt('New TO DO:');
        if (text !== null && $.trim(text) !== '') {
            addTodo($.trim(text), true);
        }
    });

    var saved = loadCookie();
    for (var i = saved.length - 1; i >= 0; i--) {
        addTodo(saved[i], false);
    }
});
