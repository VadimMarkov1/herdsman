import { Application } from 'pixi.js';
import {Animal} from "../entities/Animal";
import {Yard} from "../entities/Yard";
import {GameData} from "../Data/GameData";

export class SpawnManager {
    private readonly app: Application;
    private readonly yard: Yard;
    private readonly SPAWN_INTERVAL: number = 3000;
    private timer: number = 0;

    constructor(app: Application, yard: Yard) {
        this.app = app;
        this.yard = yard;
    }

    public update(delta: number) {
        this.timer -= delta * 16.666;

        if (this.timer <= 0) {
            this.spawnAnimal();
            this.timer = this.SPAWN_INTERVAL * (0.5 + Math.random() * 1.5);
        }
    }

    private spawnAnimal() {
        const animal = new Animal(this.app, this.yard);
        GameData.instance.animals.push(animal);
    }
}