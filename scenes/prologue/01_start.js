// Используем уже существующий EFFECTS и CONFIG
SCENES.prlg_01 = {
    background: "001.png",
    music: "ambient.mp3",

    // Первое сообщение
    onEnter: "fadeIn",  // эффект при входе в сцену

    messages: [
        {
            text: "Свет...",
            speed: "normal"
        },
        {
            text: "Его здесь нет",
            speed: "normal"
        },
        {
            text: "Даже стекло на каком-то моменте заканчивается",
            speed: "slow",
            style: "thought"
        }
    ],

    // Что показать после всех сообщений
    onComplete: {
        type: "choices",
        list: [
            {
                text: "Что за эксперимент?",
                next: "prlg_02",
                effect: "clearChat"
            },
            {
                text: "Давай",
                next: "prlg_03",
                condition: "hasKey"  // покажем только если есть ключ
            },
            {
                text: "Не надо",
                next: "light_out",
                effect: "fadeOut"
            }
        ]
    }
};