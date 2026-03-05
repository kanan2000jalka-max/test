// js/config.js
const CONFIG = {
    // Скорости печати (мс на символ)
    typingSpeeds: {
        'slow': 50,
        'normal': 25,
        'fast': 10,
        'instant': 0
    },

    // Стили текста (CSS классы)
    textStyles: {
        'default': 'message',
        'thought': 'message thought',
        'whisper': 'message whisper',
        'shout': 'message shout'
    },

    // Настройки звука
    musicVolume: 0.7,
    sfxVolume: 0.8,

    // Пути к ресурсам
    paths: {
        backgrounds: 'assets/images/backgrounds/',
        illustrations: 'assets/images/illustrations/',
        music: 'assets/audio/music/',
        sfx: 'assets/audio/sfx/'
    },

    // Настройки Telegram
    telegram: {
        enableSwipeGuard: true,
        fullscreen: true
    }
};