import { gameScene } from './scenes/gameScene.js';

const config = {
    type: Phaser.AUTO,
    title: 'Wordle',
    description: '',
    parent: 'game-container',
    width: 800,
    height: 600,
    backgroundColor: '#DDDDDD',
    pixelArt: false,
    scene: [
        gameScene
    ],
    scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH
    },
}

new Phaser.Game(config);
            