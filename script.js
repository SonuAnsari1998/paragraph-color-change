var body = document.querySelector('body');
        var button = document.querySelector('#btn');

        button.onclick = function() {
            if (body.className == "black") {
                body.className = "white";
                button.className = "black";
            } else {
                body.className = "black";
                button.className = "white";
            }
        };