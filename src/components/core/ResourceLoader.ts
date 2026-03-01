import {Assets, Texture} from 'pixi.js';
import {AssetType} from "../type/AssetType";

export class ResourceLoader {
    public static textures: Record<string, Texture> = {};

    public static async loadAll() {
        const assets = [
            { name: AssetType.background, path: '../resource/assets/green_grass.png' },
            { name: AssetType.fence, path: '../resource/assets/fence.png' },
            { name: AssetType.animal, path: '../resource/assets/sheep.png' },
            { name: AssetType.herdsman, path: '../resource/assets/dog.png' },
        ];

        for (const asset of assets) {
            this.textures[asset.name] = await Assets.load(asset.path);
        }
    }

    public static get(name: string) {
        return this.textures[name];
    }
}