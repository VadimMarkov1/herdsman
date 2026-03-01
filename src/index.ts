import { Application } from 'pixi.js';
import {ResourceLoader} from "./components/сore/ResourceLoader";
import {Game} from "./components/сore/Game";

const app = new Application();

await app.init({
    width: 800,
    height: 800,
    antialias: true,
    resolution: 1
});

document.body.appendChild(app.canvas);

await ResourceLoader.loadAll();

const game = new Game(app);
game.init();