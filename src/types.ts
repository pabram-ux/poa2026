export type ProjectStatus = 'Pendiente' | 'Ejecutado' | 'Cambio';

export interface ProjectState {
  status: ProjectStatus;
  note: string;
}

export interface Program {
  code: string;
  name: string;
  amount: number;
}

export interface Project {
  code: string;
  program: string;
  detail: string;
  amount: number;
  community: string;
  originalIndex?: number;
}

export interface Sector {
  id: string;
  name: string;
  total: number;
  programs: Program[];
  projects: Project[];
}

export interface Community {
  key: string;
  name: string;
  sectorId: string;
  sectorName: string;
  total: number;
  projects: Project[];
  angle: number;
  normRadius: number;
  color: string;
  currentAngle?: number;
  currentRadius?: number;
  currentOpacity?: number;
  x: number;
  y: number;
}
