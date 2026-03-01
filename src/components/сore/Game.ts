import { Application } from 'pixi.js';
import { SpawnManager } from './SpawnManager';
import {Herdsman} from "../entities/Herdsman";
import {Animal} from "../entities/Animal";
import {Yard} from "../entities/Yard";
import {BackGround} from "../entities/BackGround";
import {HerdGroup} from "../entities/HerdGroup";
import {Score} from "../entities/Score";
import {GameData} from "../Data/GameData";

export class Game {
    private readonly app: Application;
    private herdsman!: Herdsman;
    private yard!: Yard;
    private spawnManager!: SpawnManager;
    private herdGroup!: HerdGroup;
    private score!: Score;

    constructor(app: Application) {
        this.app = app;
    }

    public init() {
        new BackGround(this.app);
        this.yard = new Yard(this.app);
        this.herdsman = new Herdsman(this.app);
        this.herdGroup = new HerdGroup(this.herdsman);


        for (let i = 0; i < 5; i++) {
            const animal = new Animal(this.app, this.yard);
            GameData.instance.animals.push(animal);
        }

        this.spawnManager = new SpawnManager(this.app, this.yard);

        this.app.ticker.add((delta) => {
            const deltaFactor = this.app.ticker.deltaMS / (1000 / 60);
            this.update(deltaFactor);
        });
        this.score = new Score(this.app);
    }

    private update(delta: number) {
        this.herdsman.move(delta);
        GameData.instance.animals.forEach(a => {
            const dx = a.x - this.herdsman.x;
            const dy = a.y - this.herdsman.y;
            const dist = Math.sqrt(dx * dx + dy * dy);

            if (!a.isFollowing && dist < 50) {
                this.herdGroup.add(a);
            }
            if (!a.isFollowing) {
                a.move(delta);
            }

            if (a.isFollowing && this.yard.contains(this.herdsman)) {
                this.herdGroup.remove(a);
                this.yard.addAnimal(a);
                GameData.instance.animals = GameData.instance.animals.filter(animal => animal !== a);
                this.score.add();
            }
        });
        this.herdGroup.update(delta);
        this.spawnManager.update(delta);
    }
}