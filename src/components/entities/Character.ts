import {Application, Sprite} from 'pixi.js';

export abstract class Character extends Sprite {
    protected app: Application;
    public speed: number;

    protected constructor(app: Application, speed: number = 2) {
        super();
        this.app = app;
        this.speed = speed;
    }

    abstract move(delta: number): void;
}