
const searchDB = [

    { name: "Обо мне", id: "win-about" },

    {
        name: "GitHub",
        id: "",
        action: () => window.open('https://github.com/')
    },

    { name: "Навыки", id: "win-skills" },
    { name: "Корзина", id: "win-trash" }

];

let audioUnlocked = false;

function playSound(id) {

    const audio = document.getElementById(id);

    if (audio) {
        audio.currentTime = 0;
        audio.play().catch(() => { });
    }
}

document.addEventListener('mousedown', () => {

    if (!audioUnlocked) {

        const a = document.getElementById('snd-click');

        a.play().then(() => {

            a.pause();
            a.currentTime = 0;

        });

        audioUnlocked = true;
    }
});

function openWindow(id) {

    playSound('snd-click');

    const win = document.getElementById(id);

    if (win) {

        win.classList.remove('hidden');

        win.style.zIndex =
            getHighestZIndex() + 1;
    }
}

function closeWindow(id) {

    playSound('snd-click');

    document.getElementById(id)
        .classList.add('hidden');
}

function getHighestZIndex() {

    let max = 10;

    document.querySelectorAll('.window')
        .forEach(win => {

            let z =
                parseInt(win.style.zIndex) || 10;

            if (z > max) {
                max = z;
            }
        });

    return max;
}

// SEARCH
function runSearch() {

    const query =
        document.getElementById('taskbar-search')
            .value
            .toLowerCase();

    const popup =
        document.getElementById('search-popup');

    popup.innerHTML = "";

    if (query !== "") {

        const results =
            searchDB.filter(item =>
                item.name.toLowerCase()
                    .includes(query)
            );

        if (results.length > 0) {

            popup.classList.remove('hidden');

            results.forEach(item => {

                let div =
                    document.createElement('div');

                div.className = "search-item";

                div.textContent =
                    "📄 " + item.name;

                div.onclick = () => {

                    if (item.action) {

                        item.action();

                    } else {

                        openWindow(item.id);
                    }

                    popup.classList.add('hidden');
                };

                popup.appendChild(div);

            });

        } else {

            popup.classList.add('hidden');
        }

    } else {

        popup.classList.add('hidden');
    }
}

// DRAG WINDOWS
document.addEventListener('mousedown',
    function (e) {

        const header =
            e.target.closest('.window-header');

        if (!header) return;

        if (e.target.closest('.window-controls'))
            return;

        const win =
            header.closest('.window');

        let offX =
            e.clientX - win.offsetLeft;

        let offY =
            e.clientY - win.offsetTop;

        win.style.zIndex =
            getHighestZIndex() + 1;

        function move(e) {

            win.style.left =
                (e.clientX - offX) + 'px';

            win.style.top =
                (e.clientY - offY) + 'px';
        }

        document.addEventListener(
            'mousemove',
            move
        );

        document.addEventListener(
            'mouseup',
            () => {

                document.removeEventListener(
                    'mousemove',
                    move
                );

            },
            { once: true }
        );

    }
);

// CLOCK
setInterval(() => {

    document.getElementById('clock')
        .textContent =
        new Date().toLocaleTimeString(
            [],
            {
                hour: '2-digit',
                minute: '2-digit'
            }
        );

}, 1000);

// PROGRAMMER EASTER EGG
console.log(`
██╗  ██╗ █████╗  ██████╗██╗  ██╗███████╗██████╗
██║  ██║██╔══██╗██╔════╝██║ ██╔╝██╔════╝██╔══██╗
███████║███████║██║     █████╔╝ █████╗  ██████╔╝
██╔══██║██╔══██║██║     ██╔═██╗ ██╔══╝  ██╔══██╗
██║  ██║██║  ██║╚██████╗██║  ██╗███████╗██║  ██║
╚═╝  ╚═╝╚═╝  ╚═╝ ╚═════╝╚═╝  ╚═╝╚══════╝╚═╝  ╚═╝

Добро пожаловать, брат-программист 😎
Если ты читаешь это — значит DevTools уже открыт.
        `);

setTimeout(() => {

    console.warn("⚠️ WARNING:");
    console.warn("Не удаляйте папку node_modules");
    console.warn("Никто не знает зачем она нужна");
    console.warn("Но если удалить — всё сломается 😭");

}, 3000);
