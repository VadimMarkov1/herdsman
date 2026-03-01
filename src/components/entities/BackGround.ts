import { Application, Sprite } from 'pixi.js';
import {AssetType} from "../type/AssetType";
import {ResourceLoader} from "../core/ResourceLoader";

export class BackGround {
    private readonly sprite: Sprite;

    constructor(app: Application) {
        const texture = ResourceLoader.get(AssetType.background);
        this.sprite = new Sprite(texture);

        this.sprite.width = app.screen.width;
        this.sprite.height = app.screen.height;

        this.sprite.x = 0;
        this.sprite.y = 0;

        app.stage.addChild(this.sprite);
    }
}