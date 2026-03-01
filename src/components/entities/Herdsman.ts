import { Application } from 'pixi.js';
import {Character} from "./Character";
import {ResourceLoader} from "../сore/ResourceLoader";
import {AssetType} from "../type/AssetType";

export class Herdsman extends Character {
    private targetPos: { x: number; y: number } | null = null;

    public constructor(app: Application) {
        super(app, 3);

        this.texture = ResourceLoader.get(AssetType.herdsman);

        this.x = app.screen.width / 2;
        this.y = app.screen.height / 2;
        this.anchor.set(0.5, 0.5);
        app.stage.addChild(this);
        this.setupInput();
    }

    private setupInput() {
        this.app.canvas.addEventListener('pointerdown', (event: PointerEvent) => {
            const rect = this.app.canvas.getBoundingClientRect();
            const x = event.clientX - rect.left;
            const y = event.clientY - rect.top;
            this.targetPos = { x, y };
        });
    }

    public move(delta: number) {
        if (!this.targetPos) return;

        const dx = this.targetPos.x - this.x;
        const dy = this.targetPos.y - this.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < this.speed) {
            this.x = this.targetPos.x;
            this.y = this.targetPos.y;
            this.targetPos = null;
        } else {
            this.x += (dx / dist) * this.speed * delta;
            this.y += (dy / dist) * this.speed * delta;
        }
    }
}