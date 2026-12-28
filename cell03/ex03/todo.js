var list = document.getElementById('ft_list');
var COOKIE_NAME = 'ft_list';

function saveCookie() {
    var todos = [];
    for (var i = 0; i < list.children.length; i++) {
        todos.push(list.children[i].textContent);
    }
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
    var div = document.createElement('div');
    div.textContent = text;
    div.addEventListener('click', function () {
        if (confirm('Do you want to remove this TO DO?')) {
            list.removeChild(div);
            saveCookie();
        }
    });
    list.insertBefore(div, list.firstChild);
    if (save) {
        saveCookie();
    }
}

document.getElementById('new').addEventListener('click', function () {
    var text = prompt('New TO DO:');
    if (text !== null && text.trim() !== '') {
        addTodo(text.trim(), true);
    }
});

var saved = loadCookie();
for (var i = saved.length - 1; i >= 0; i--) {
    addTodo(saved[i], false);
}
