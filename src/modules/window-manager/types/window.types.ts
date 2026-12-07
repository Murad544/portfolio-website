export type AppId =
  | "about"
  | "projects"
  | "terminal"
  | "synth"
  | "contact"
  | "admin"
  | "display";

export interface IAppDefinition {
  id: AppId;
  title: string;
  shortTitle: string;
  icon: string;
  defaultWidth: number;
  defaultHeight: number;
  minWidth: number;
  minHeight: number;
  defaultX: number;
  defaultY: number;
  resizable: boolean;
}

export interface IWindowState {
  id: AppId;
  title: string;
  icon: string;
  isOpen: boolean;
  isMinimized: boolean;
  isMaximized: boolean;
  zIndex: number;
  x: number;
  y: number;
  width: number;
  height: number;
}
