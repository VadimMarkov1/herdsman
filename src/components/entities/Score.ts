import { Application, Text, TextStyle } from "pixi.js";

export class Score extends Text {
    private value: number = 0;

    constructor(app: Application) {
        const style = new TextStyle({
            fontFamily: "Arial",
            fontSize: 28,
            fill: 0xffffff,
            stroke: { color: 0x000000, width: 4 },
        });

        super({ text: `Score: 0`, style });
        this.x = 20;
        this.y = 20;
        app.stage.addChild(this);
    }

    public add() {
        this.value += 1;
        this.updateText();
    }

    public updateText() {
        this.text = `Score: ${this.value}`;
    }
}