import {Application, Sprite, Rectangle, Container} from 'pixi.js';
import {AssetType} from "../type/AssetType";
import {Animal} from "./Animal";
import {PositionType} from "../type/PositionType";
import {ResourceLoader} from "../core/ResourceLoader";

export class Yard  extends Sprite {
    private innerArea: Rectangle;
    private storedAnimals: Animal[] = [];
    private readonly MAX_CAPACITY: number = 18;
    private readonly storedAnimalsContainer: Container;

    constructor(app: Application) {
        super()
        this.texture = ResourceLoader.get(AssetType.fence);
        this.position.set(PositionType.fence.x, PositionType.fence.y);
        this.anchor.set(0.5, 0.5);
        this.storedAnimalsContainer = new Container();
        this.storedAnimalsContainer.pivot.set(this.width/2, this.height/2);
        this.addChild(this.storedAnimalsContainer);
        app.stage.addChild(this);
        const padding = 15;
        this.innerArea = new Rectangle(this.x - this.width/2 + padding, this.y - this.height/2 + padding * 2, this.width - padding, this.height - padding * 4);
    }

    public contains(obj: { x: number, y: number }) {
        return this.innerArea.contains(obj.x, obj.y);
    }

    public addAnimal(animal: Animal): void {
        this.storedAnimals.push(animal);
        this.positionAnimals();
    }

    private positionAnimals() {
        const startX = 50;
        const startY = 70;
        const spacingX = 40;
        const spacingY = 20;

        this.storedAnimals.forEach((animal, index) => {
            this.storedAnimalsContainer.addChild(animal);
            const col = index % 6;
            const row = Math.floor(index / 6);

            animal.x =  startX + col * spacingX;
            animal.y =  startY + row * spacingY;
        });

        if (this.storedAnimals.length >= this.MAX_CAPACITY) {
            this.storedAnimals.length = 0;
            this.storedAnimalsContainer.children.forEach(child => {
                child.destroy({ children: true});
            });
            this.storedAnimalsContainer.removeChildren();
        }
    }
}