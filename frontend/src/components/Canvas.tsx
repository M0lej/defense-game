import { useEffect, useRef } from "react";
import Player from "../classes/Player";
import Chunk from "../classes/Chunk";
import Camera from "../classes/Camera";
import GameMap from "../classes/GameMap";
import GameObject from "../classes/GameObject";
import Wall from "../classes/Wall";

export const Canvas = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const player = new Player();
  const camera = new Camera(player);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.height = window.innerHeight;
    canvas.width = window.innerWidth;

    const chunks = new Set<Chunk>();
    for (let y = 0; y < 2; y++) {
      for (let x = 0; x < 2; x++) {
        chunks.add(new Chunk(x, y));
      }
    }
    const gameObjects = new Set<GameObject>();
    const walls = [
      new Wall(5, 0, 5, "vertical"),
      new Wall(2, 22, 5, "horizontal"),
      new Wall(4, 6, 21, "vertical"),
      new Wall(6, 22, 21, "horizontal"),
      new Wall(2, 0, 0, "horizontal"),
    ];

    walls.forEach((wall) => gameObjects.add(wall));

    const map = new GameMap(chunks, gameObjects);

    player.transform.position.x = map.size / 2;
    player.transform.position.y = map.size / 2;

    const keys = new Set<string>();

    const handleKeyDown = (e: KeyboardEvent) => keys.add(e.key.toLowerCase());
    const handleKeyUp = (e: KeyboardEvent) => keys.delete(e.key.toLowerCase());
    const handleResize = (_: UIEvent) => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    addEventListener("keydown", handleKeyDown);
    addEventListener("keyup", handleKeyUp);
    addEventListener("resize", handleResize);

    let lastTime = 0;
    let animationFrameId = 0;

    const update = (dt: number) => {
      let dx = 0;
      let dy = 0;

      if (keys.has("w") || keys.has("arrowup")) dy -= 1;
      if (keys.has("s") || keys.has("arrowdown")) dy += 1;
      if (keys.has("a") || keys.has("arrowleft")) dx -= 1;
      if (keys.has("d") || keys.has("arrowright")) dx += 1;

      const length = Math.hypot(dx, dy);
      if (length > 0) {
        dx /= length;
        dy /= length;
      }

      player.move(map, dx * player.speed * dt, dy * player.speed * dt);
    };

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      camera.followTarget(map, ctx, canvas);
      player.draw(
        ctx,
        canvas,
        camera.transform.position.x,
        camera.transform.position.y,
      );
    };

    const gameLoop = (currentTime: number) => {
      if (lastTime === 0) lastTime = currentTime;

      const dt = Math.min((currentTime - lastTime) / 1000, 0.1);
      lastTime = currentTime;

      update(dt);
      draw();

      animationFrameId = requestAnimationFrame(gameLoop);
    };

    animationFrameId = requestAnimationFrame(gameLoop);

    return () => {
      cancelAnimationFrame(animationFrameId);
      removeEventListener("keydown", handleKeyDown);
      removeEventListener("keyup", handleKeyUp);
      removeEventListener("resize", handleResize);
    };
  }, []);
  return <canvas ref={canvasRef} className="bg-green-400"></canvas>;
};
