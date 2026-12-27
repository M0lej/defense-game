export const Orientation = {
  horizontal: "horizontal",
  vertical: "vertical",
} as const;

export type Orientation = (typeof Orientation)[keyof typeof Orientation];

export default class Transform {
  position = {
    x: 0,
    y: 0,
  };
  orientation: Orientation = Orientation.horizontal;
  constructor(x?: number, y?: number, orientation?: Orientation) {
    this.position.x = x ?? this.position.x;
    this.position.y = y ?? this.position.y;
    this.orientation = orientation ?? this.orientation;
  }
  isHorizontal(): boolean {
    return this.orientation === Orientation.horizontal;
  }
}
