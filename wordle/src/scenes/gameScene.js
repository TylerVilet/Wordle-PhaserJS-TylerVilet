import { locationColor } from './game.js';


export class gameScene extends Phaser.Scene {
    
    constructor() {
        super("gameScene");

        // instance variables
    this.guessNumber = 0;
    this.guessLetter = 0;
    this.letterObjects = [];

    this.gameStart = false;
    }

    preload() {
        this.load.image('darkgray', 'assets/DarkGray-1.png.png');
        this.load.image('lightgray', 'assets/GrayBox-1.png.png');
        this.load.image('green', 'assets/GreenBox-1.png.png');
        this.load.image('yellow', 'assets/YellowBox-1.png.png');

        this.gameStart = true;
        this.currentWord = [];
    }

    create() {
        // make the squares
        let y = 550;
        let x = 250;
        // creat rows of gray
        for (let i = 0; i < 6; i++) {
            for (let j = 0; j < 5; j++) {
                let image = this.add.image(x, y, 'lightgray');
                image.setScale(2);
                x += 70;
            }
            x = 250;
            y -= 100;

        }

        // to get the key value

        this.input.keyboard.on('keydown', (event) => {
                var currentKey = event.key;
                

                // if backspace remove one
                if (this.currentWord.length > 0 && currentKey === 'Backspace') {
                    this.currentWord.pop();
                    // remove text
                    const letterToRemove = this.letterObjects.pop();
                    letterToRemove.destroy();
                    this.guessLetter--;
                }
                else if (/^[a-zA-Z]$/.test(currentKey) && this.currentWord.length < 5) {
                    this.currentWord.push(currentKey.toUpperCase());
                    // add text
                    let x = 250;
                    let y = 550;
                    x += 70 * this.guessLetter;
                    y += -100 * this.guessNumber;

                    const letter = this.add.text(x, y, currentKey.toUpperCase(), 
                    {fontSize: '48px', color: '#000',
                    fontFamily: 'Arial'}).setOrigin(0.5);
                    letter.setDepth(3);
                    this.letterObjects.push(letter);

                    this.guessLetter++;
                }

                
                console.log(currentKey);
                console.log(this.currentWord);

                // check if done
                if (this.currentWord.length == 5 && currentKey === 'Enter') {
                    this.guessLetter = 0;
                    // iterate through word
                    for (let i = 0; i < 5; i++) {
                        // gets color
                        console.log('current letter' + this.currentWord[i]);
                        let color = (locationColor(this.currentWord[i], i));
                        // call function to put color on screen
                        this.createBox(color);
                        this.guessLetter++;
                    }
                    // reset current word
                    this.currentWord.length = 0;
                    this.guessNumber++;
                    this.guessLetter = 0;

                }

            });
        
    }

    // the function to create the box
    createBox(color) {
        let x = 250;
        let y = 550;
        x += 70 * this.guessLetter;
        y += -100 * this.guessNumber;

        let image = this.add.image(x, y, color);
        image.setScale(2);
    }

    update() {

    }
}