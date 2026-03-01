import { Animal } from "../entities/Animal";

export class GameData {
    private static _instance: GameData;
    public animals: Animal[] = [];

    private constructor() {}

    public static get instance(): GameData {
        if (!GameData._instance) {
            GameData._instance = new GameData();
        }
        return GameData._instance;
    }
}