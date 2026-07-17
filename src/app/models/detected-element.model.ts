export interface DetectedElementCategory {
  id: string;
  type: 'Windows' | 'Doors' | 'Rooms' | 'Staircases' | 'Columns' | 'Walls';
  count: number;
  confidence: number;
  visible: boolean;
  color: string;
  iconBg: string;
  iconBorder: string;
}

export interface BoundingBoxOverlay {
  id: string;
  category: 'Windows' | 'Doors' | 'Rooms' | 'Staircases' | 'Columns' | 'Walls';
  label: string;
  xPct: number;
  yPct: number;
  widthPct: number;
  heightPct: number;
  color: string;
}
