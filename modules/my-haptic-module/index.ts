import MyHapticModule from "./src/MyHapticModule";

export type HapticType =
  | "success"
  | "warning"
  | "error"
  | "light"
  | "medium"
  | "heavy";

export function triggerHaptic(type: HapticType) {
  return MyHapticModule.trigger(type);
}

export { default } from "./src/MyHapticModule";
export * from "./src/MyHapticModule.types";
export { default as MyHapticModuleView } from "./src/MyHapticModuleView";

