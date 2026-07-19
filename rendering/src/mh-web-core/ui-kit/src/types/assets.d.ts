declare module "*.mp4" {
  const src: string;
  export default src;
}

declare module "*.png" {
  const content: { src: string; height: number; width: number };
  export default content;
}

declare module "*.jpg" {
  const content: { src: string; height: number; width: number };
  export default content;
}

declare module "*.jpeg" {
  const content: { src: string; height: number; width: number };
  export default content;
}

declare module "*.webp" {
  const content: { src: string; height: number; width: number };
  export default content;
}
