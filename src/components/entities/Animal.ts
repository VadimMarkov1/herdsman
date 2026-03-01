import { Character } from './Character';
import { Yard } from './Yard';
import {AssetType} from "../type/AssetType";
import {ResourceLoader} from "../core/ResourceLoader";

enum PatrolType {
    Horizontal = "horizontal",
    Vertical = "vertical",
    Diagonal = "diagonal"
}


export class Animal extends Character {
    private readonly startPos: { x: number; y: number };
    private pauseTime: number = 1000;

    public isFollowing: boolean = false;
    private readonly yard?: Yard;
    private dirX: number = 1;
    private dirY: number = 1;
    private readonly patrolType: PatrolType;
    private readonly SPEED: number = 0.4;
    private readonly DISTANCE: number = 50;


    constructor(app: any, yard?: Yard) {
        super(app, 1);
        this.texture = ResourceLoader.get(AssetType.animal);
        this.yard = yard;
        this.patrolType = this.getRandomPatrolType();
        this.startPos = this.randomPosOutsideYard();

        this.x = this.startPos.x;
        this.y = this.startPos.y;
        this.anchor.set(0.5, 0.5);
        app.stage.addChild(this);
    }

    private getRandomPatrolType(): PatrolType {
        const types = Object.values(PatrolType);
        const idx = Math.floor(Math.random() * types.length);
        return types[idx];
    }

    private randomPosOutsideYard(): { x: number; y: number } {
        let x: number, y: number;
        let targetPosition: {x: number; y: number};
        const padding = 40;
        do {
            x = padding + (Math.random() * (this.app.screen.width - padding * 4));
            y = padding + (Math.random() * (this.app.screen.height - padding * 4));
            targetPosition = this.getTargetPosition(x, y);
        } while (this.yard && (this.yard.contains({ x, y }) || this.yard.contains(targetPosition)));
        return { x, y };
    }

    private getTargetPosition (startPosX: number, startPosY: number): {x: number, y: number} {
        switch (this.patrolType) {
            case PatrolType.Horizontal:
                startPosX += this.DISTANCE;
                break;
            case PatrolType.Vertical:
                startPosY += this.DISTANCE;
               break;
            case PatrolType.Diagonal:
                startPosX += this.DISTANCE
                startPosY += this.DISTANCE;
                break;
        }

        return {x: startPosX, y: startPosY}
    }

    public move(delta: number) {

        if (this.pauseTime > 0) {
            this.pauseTime -= delta * 16.666;
            return;
        }
        switch (this.patrolType) {
            case PatrolType.Horizontal:
                this.x += this.SPEED * delta * this.dirX;
                if (Math.abs(this.x - this.startPos.x) >= this.DISTANCE) this.dirX *= -1;
                break;
            case PatrolType.Vertical:
                this.y += this.SPEED * delta * this.dirY;
                if (Math.abs(this.y - this.startPos.y) >= this.DISTANCE) this.dirY *= -1;
                break;
            case PatrolType.Diagonal:
                this.x += this.SPEED * delta * this.dirX;
                this.y += this.SPEED * delta * this.dirY;
                if (Math.abs(this.x - this.startPos.x) >= this.DISTANCE) this.dirX *= -1;
                if (Math.abs(this.y - this.startPos.y) >= this.DISTANCE) this.dirY *= -1;
                break;
        }
    }

    public moveTo(targetX: number, targetY: number, delta: number) {
        const dx = targetX - this.x;
        const dy = targetY - this.y;
        this.x += dx * delta;
        this.y += dy * delta;
    }
}