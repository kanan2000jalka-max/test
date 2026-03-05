// js/game.js

// Глобальное состояние игры
let gameState = {
    currentScene: null,
    inventory: [],
    settings: {
        typing: true,
        sound: true,
        music: true
    }
};

// Основной объект игры
const game = {
    // Инициализация
    init: function () {
        // Создаём SCENES, если его нет
        if (!window.SCENES) window.SCENES = {};

        // Telegram
        if (typeof Telegram !== 'undefined') {
            Telegram.init();
        }

        // Загружаем сохранение
        this.load();

        // Показываем меню или продолжаем
        if (gameState.currentScene && SCENES[gameState.currentScene]) {
            this.loadScene(gameState.currentScene);
        } else {
            this.showMenu();
        }
    },

    // Загрузка сцены по ID
    loadScene: function (sceneId) {
        const scene = SCENES[sceneId];
        if (!scene) {
            console.error('Сцена не найдена:', sceneId);
            return;
        }

        gameState.currentScene = sceneId;

        // Эффект при входе
        if (scene.onEnter && EFFECTS[scene.onEnter]) {
            EFFECTS[scene.onEnter]();
        }

        // Смена фона
        if (scene.background) {
            document.getElementById('background').style.backgroundImage =
                `url('assets/images/backgrounds/${scene.background}')`;
        }

        // Смена музыки
        if (scene.music && gameState.settings.music) {
            this.playMusic(scene.music);
        }

        // Начинаем показывать сообщения
        if (scene.messages && scene.messages.length > 0) {
            this.showMessages(scene.messages, scene.onComplete);
        }
    },

    // Показать последовательность сообщений
    showMessages: function (messages, onComplete) {
        let index = 0;

        const showNext = () => {
            if (index < messages.length) {
                this.showMessage(messages[index], () => {
                    index++;
                    showNext();
                });
            } else {
                // Все сообщения показаны
                if (onComplete) {
                    if (onComplete.type === 'choices') {
                        this.showChoices(onComplete.list);
                    }
                }
            }
        };

        showNext();
    },

    // Показать одно сообщение
    showMessage: function (messageData, callback) {
        const wrapper = document.querySelector('.messages-wrapper');
        if (!wrapper) return;

        const messageDiv = document.createElement('div');
        messageDiv.className = 'message';

        // Применяем стиль, если указан
        if (messageData.style && CONFIG.textStyles[messageData.style]) {
            messageDiv.classList.add(messageData.style);
        }

        wrapper.appendChild(messageDiv);

        // Определяем скорость печати
        let speed = CONFIG.typingSpeeds.normal;
        if (messageData.speed && CONFIG.typingSpeeds[messageData.speed]) {
            speed = CONFIG.typingSpeeds[messageData.speed];
        }

        // Печатаем текст
        if (gameState.settings.typing && speed > 0) {
            this.typeMessage(messageData.text, messageDiv, speed, callback);
        } else {
            messageDiv.textContent = messageData.text;
            this.scrollToBottom();
            if (callback) setTimeout(callback, 100);
        }
    },

    // Побуквенная печать
    typeMessage: function (text, element, speed, callback) {
        let i = 0;
        element.textContent = '';

        const typing = setInterval(() => {
            if (i < text.length) {
                element.textContent += text.charAt(i);
                i++;
                this.scrollToBottom();
            } else {
                clearInterval(typing);
                if (callback) callback();
            }
        }, speed);

        // Сохраняем интервал для возможности прерывания
        this.currentTyping = typing;
    },

    // Прокрутка вниз
    scrollToBottom: function () {
        const wrapper = document.querySelector('.messages-wrapper');
        if (wrapper) {
            wrapper.scrollTop = wrapper.scrollHeight;
        }
    },

    // Показать кнопки выбора
    showChoices: function (choices) {
        const container = document.getElementById('choices');
        if (!container) return;

        container.innerHTML = '';

        choices.forEach(choice => {
            // Проверяем условие, если есть
            if (choice.condition) {
                const conditionFn = EFFECTS[choice.condition];
                if (conditionFn && !conditionFn()) {
                    return; // не показываем эту кнопку
                }
            }

            const button = document.createElement('button');
            button.className = 'choice-btn';
            button.textContent = choice.text;

            button.onclick = () => {
                // Применяем эффект, если есть
                if (choice.effect && EFFECTS[choice.effect]) {
                    EFFECTS[choice.effect]();
                }

                // Переходим к следующей сцене
                if (choice.next) {
                    this.loadScene(choice.next);
                }
            };

            container.appendChild(button);
        });
    },

    // Показать меню
    showMenu: function () {
        document.getElementById('menu').classList.remove('hidden');
        document.getElementById('choices').innerHTML = '';
    },

    // Скрыть меню
    hideMenu: function () {
        document.getElementById('menu').classList.add('hidden');
    },

    // Показать настройки
    showSettings: function () {
        alert('Настройки будут позже');
        // Здесь можно сделать модальное окно с настройками
    },

    // Новая игра
    newGame: function () {
        gameState = {
            currentScene: null,
            inventory: [],
            settings: gameState.settings
        };
        this.hideMenu();
        this.loadScene('prlg_01');
        this.save();
    },

    // Загрузить игру
    loadGame: function () {
        this.load();
        if (gameState.currentScene) {
            this.hideMenu();
            this.loadScene(gameState.currentScene);
        }
    },

    // Сохранить игру
    save: function () {
        try {
            localStorage.setItem('gameSave', JSON.stringify(gameState));
        } catch (e) {
            console.error('Ошибка сохранения:', e);
        }
    },

    // Загрузить сохранение
    load: function () {
        try {
            const saved = localStorage.getItem('gameSave');
            if (saved) {
                const parsed = JSON.parse(saved);
                gameState = { ...gameState, ...parsed };
            }
        } catch (e) {
            console.error('Ошибка загрузки:', e);
        }
    },

    // Воспроизвести музыку
    playMusic: function (filename) {
        console.log('Играет музыка:', filename);
        // Здесь будет код для аудио
    }
};

// Запуск после загрузки страницы
document.addEventListener('DOMContentLoaded', () => {
    game.init();
});