import { Animal } from "./Animal";
import { Herdsman } from "./Herdsman";

export class HerdGroup {
    private animals: Animal[] = [];
    private herdsman: Herdsman;
    private radius: number = 60;

    public constructor(herdsman: Herdsman) {
        this.herdsman = herdsman;
    }
    private getFormationOffsets() {
        const r = this.radius;

        return [
            { x: -r, y: -r },
            { x:  r, y: -r },
            { x:  r, y:  0 },
            { x: -r, y:  0 },
            { x:  0, y:  -r * 1.2},
        ];
    }

    public add(animal: Animal) {
        if (this.animals.length >= 5) return;
        this.animals.push(animal);
        animal.isFollowing = true;
    }

    public remove(animal: Animal) {
        this.animals = this.animals.filter(a => a !== animal);
        animal.isFollowing = false;
    }

    public update(delta: number) {
        const offsets = this.getFormationOffsets();

        this.animals.forEach((animal, index) => {
            const offset = offsets[index];

            const targetX = this.herdsman.x + offset.x;
            const targetY = this.herdsman.y + offset.y;

            animal.moveTo(targetX, targetY, delta);
        });
    }

}