import { grid_size } from "./Chunk";
import Transform, { type Orientation } from "./Transform";

export type Bounds = {
  left: number;
  top: number;
  right: number;
  bottom: number;
};

export default abstract class GameObject {
  transform = new Transform();
  chunkKeys = new Set<string>();
  constructor(gridX: number, gridY: number, orientation?: Orientation) {
    this.transform.position.x = gridX * grid_size;
    this.transform.position.y = gridY * grid_size;
    this.transform.orientation = orientation ?? this.transform.orientation;
  }
  abstract addChunkKey(chunkKey: string): void;

  abstract draw(transform: Transform, ctx: CanvasRenderingContext2D): void;

  abstract getCollisionBounds(): Bounds;
}
