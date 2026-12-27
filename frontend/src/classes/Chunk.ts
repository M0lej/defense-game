import type { Bounds } from "./GameObject";
import Transform from "./Transform";

export const chunk_size = 400;
export const chunk_grid_size = 16;
export const grid_size = chunk_size / chunk_grid_size;

export default class Chunk {
  chunkCanvas = document.createElement("canvas");
  key = "";
  drawGrid = true;
  transform = new Transform();
  constructor(xIndex: number, yIndex: number) {
    this.key = `${xIndex}:${yIndex}`;
    this.transform.position.x = xIndex * chunk_size;
    this.transform.position.y = yIndex * chunk_size;
    this.chunkCanvas.height = chunk_size;
    this.chunkCanvas.width = chunk_size;
    if (this.drawGrid) {
      this.createGrid();
    }
  }
  private createGrid() {
    if (!this.drawGrid) return;
    const ctx = this.chunkCanvas.getContext("2d");
    if (!ctx) return;

    ctx.beginPath();
    ctx.strokeStyle = "rgba(255, 255, 255, 0.2)";
    ctx.lineWidth = 1;

    for (let i = 0; i <= chunk_grid_size; i++) {
      const position = i * grid_size;
      ctx.moveTo(position, 0);
      ctx.lineTo(position, chunk_size);
      ctx.moveTo(0, position);
      ctx.lineTo(chunk_size, position);
    }

    ctx.stroke();
  }
  draw(offsetX: number, offsetY: number, ctx: CanvasRenderingContext2D) {
    ctx.drawImage(
      this.chunkCanvas,
      this.transform.position.x - offsetX,
      this.transform.position.y - offsetY,
    );
  }
  areBoundsInside(bounds: Bounds) {
    return (
      bounds.left < this.transform.position.x + chunk_size &&
      bounds.right > this.transform.position.x &&
      bounds.top < this.transform.position.y + chunk_size &&
      bounds.bottom > this.transform.position.y
    );
  }
}
