import type Chunk from "./Chunk";
import { chunk_size } from "./Chunk";
import Transform from "./Transform";
import GameObject, { type Bounds } from "./GameObject";

export type OutOfBounds = {
  x: boolean;
  y: boolean;
};

// must be a square!!!
export default class GameMap {
  // is set to false after the first render of the map
  private chunks = new Set<Chunk>();
  private chunkGameObjects = new Map<string, Set<GameObject>>();
  private drawnGameObjects = new Set<GameObject>();
  size = 0;

  constructor(chunks: Set<Chunk>, gameObjects: Set<GameObject>) {
    this.chunks = chunks;
    this.setMapSize();
    this.assignGOsChunkKeys(gameObjects);
  }

  private setMapSize() {
    if (this.chunks.size === 0) return;

    let minX = Infinity;
    let minY = Infinity;
    let maxX = -Infinity;
    let maxY = -Infinity;

    this.chunks.forEach((chunk) => {
      minX = Math.min(minX, chunk.transform.position.x);
      minY = Math.min(minY, chunk.transform.position.y);
      maxX = Math.max(maxX, chunk.transform.position.x + chunk_size);
      maxY = Math.max(maxY, chunk.transform.position.y + chunk_size);
    });

    this.size = Math.max(maxX - minX, maxY - minY);
  }

  private assignGOsChunkKeys(gameObjects: Set<GameObject>) {
    this.chunks.forEach((chunk) => {
      gameObjects.forEach((gameObject) => {
        if (chunk.areBoundsInside(gameObject.getCollisionBounds())) {
          gameObject.addChunkKey(chunk.key);
          let chunkObjects = this.chunkGameObjects.get(chunk.key);
          if (!chunkObjects) {
            chunkObjects = new Set<GameObject>();
            this.chunkGameObjects.set(chunk.key, chunkObjects);
          }
          chunkObjects.add(gameObject);
        }
      });
    });
  }

  draw(
    transform: Transform,
    ctx: CanvasRenderingContext2D,
    canvas: HTMLCanvasElement,
  ) {
    this.drawnGameObjects.clear();
    let loadedChunks = 0;
    const screenLeftPos = transform.position.x - canvas.width / 2;
    const screenRightPos = transform.position.x + canvas.width / 2;
    const screenTopPos = transform.position.y - canvas.height / 2;
    const screenBottomPos = transform.position.y + canvas.height / 2;

    this.chunks.forEach((chunk) => {
      const chunkX = chunk.transform.position.x;
      const chunkY = chunk.transform.position.y;
      const visible =
        chunkX < screenRightPos &&
        chunkX + chunk_size > screenLeftPos &&
        chunkY < screenBottomPos &&
        chunkY + chunk_size > screenTopPos;

      if (!visible) return;

      chunk.draw(
        transform.position.x - canvas.width / 2,
        transform.position.y - canvas.height / 2,
        ctx,
      );

      const objects = this.chunkGameObjects.get(chunk.key);
      const offsetX = transform.position.x - canvas.width / 2;
      const offsetY = transform.position.y - canvas.height / 2;

      objects?.forEach((gameObject) => {
        if (this.drawnGameObjects.has(gameObject)) return;

        this.drawnGameObjects.add(gameObject);
        gameObject.draw(new Transform(offsetX, offsetY), ctx);
      });

      loadedChunks++;
    });

    console.log(`Loaded chunks ${loadedChunks} / ${this.chunks.size}`);
  }

  private getGameObjectsInBounds(bounds: Bounds): Set<GameObject> {
    const objects = new Set<GameObject>();

    const minChunkX = Math.floor(bounds.left / chunk_size);
    const maxChunkX = Math.floor(bounds.right / chunk_size);
    const minChunkY = Math.floor(bounds.top / chunk_size);
    const maxChunkY = Math.floor(bounds.bottom / chunk_size);

    for (let chunkX = minChunkX; chunkX <= maxChunkX; chunkX++) {
      for (let chunkY = minChunkY; chunkY <= maxChunkY; chunkY++) {
        this.chunkGameObjects
          .get(`${chunkX}:${chunkY}`)
          ?.forEach((gameObject) => objects.add(gameObject));
      }
    }

    return objects;
  }

  isOutOfBounds(bounds: Bounds): OutOfBounds {
    const outOfBounds: OutOfBounds = {
      x: bounds.left < 0 || bounds.right > this.size,
      y: bounds.top < 0 || bounds.bottom > this.size,
    };

    for (const gameObject of this.getGameObjectsInBounds(bounds)) {
      const objectBounds = gameObject.getCollisionBounds();

      const overlapsX =
        bounds.left < objectBounds.right && bounds.right > objectBounds.left;
      const overlapsY =
        bounds.top < objectBounds.bottom && bounds.bottom > objectBounds.top;

      if (overlapsX && overlapsY) {
        outOfBounds.x = true;
        outOfBounds.y = true;
        break;
      }
    }

    return outOfBounds;
  }
}
