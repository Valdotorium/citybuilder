

class GameScene extends Phaser.Scene{
    constructor()
    {
        super({ key: 'GameScene' , active: false});
    }
    preload ()
    {
    }
    create ()
    {
        //setting up the game
        this.graphics = this.add.graphics();
        this.Text = this.add.text(20,20,"NEUTRALINO-PHASER-TEMPLATE", { fontFamily: 'Arial Black', fontSize: 20, color: '#999999'}).setDepth(1000000)

    }
    update (timestep, dt)
    {
        try{
            //main loop of the game
        } catch (e){
            console.warn("ERROR IN GAMESCENE: ", e)
            const textStyle = { fontFamily: 'Arial Black', fontSize: 24, color: '#ff4444'};
            this.Text.setText(`ERROR IN GAMESCENE: ${e.name}: ${e.message}, in file ${e.fileName} at ${e.lineNumber}`)
        }
        //  Update the controls and simulation

        //get current window dimensions
        this.windowWidth = window.innerWidth;
        this.windowHeight = window.innerHeight;

        //draw a tilemap
        this.frame++
        this.fps = Math.round(1000/dt)

    }
}

var config = {
    type: Phaser.AUTO,
    pixelArt: true,
    inputTouch: true,
    backgroundColor: "#161616",
    powerPreference:"high-performance",

    scene: [GameScene],
    scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH,
        width: 1200,
        height: 800,
        expandParent: true,
        resizeInterval: 50,
      },
    fps: {
        target: 30
    }
};

var game = new Phaser.Game(config);
