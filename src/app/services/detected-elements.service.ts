import { Injectable } from '@angular/core';
import { DetectedElementCategory, BoundingBoxOverlay } from '../models/detected-element.model';

@Injectable({
  providedIn: 'root'
})
export class DetectedElementsService {
  private categories: DetectedElementCategory[] = [
    { id: 'cat-win', type: 'Windows', count: 16, confidence: 94, visible: true, color: '#2563eb', iconBg: '#eff6ff', iconBorder: '#bfdbfe' },
    { id: 'cat-door', type: 'Doors', count: 12, confidence: 91, visible: true, color: '#10b981', iconBg: '#ecfdf5', iconBorder: '#a7f3d0' },
    { id: 'cat-room', type: 'Rooms', count: 6, confidence: 93, visible: true, color: '#9333ea', iconBg: '#faf5ff', iconBorder: '#e9d5ff' },
    { id: 'cat-stair', type: 'Staircases', count: 1, confidence: 96, visible: true, color: '#f97316', iconBg: '#fff7ed', iconBorder: '#fed7aa' },
    { id: 'cat-col', type: 'Columns', count: 8, confidence: 90, visible: true, color: '#ef4444', iconBg: '#fef2f2', iconBorder: '#fecaca' },
    { id: 'cat-wall', type: 'Walls', count: 24, confidence: 92, visible: true, color: '#0d9488', iconBg: '#f0fdf4', iconBorder: '#99f6e4' }
  ];

  private overlays: BoundingBoxOverlay[] = [
    // Windows (#2563eb)
    { id: 'w1', category: 'Windows', label: 'WIN-101', xPct: 20, yPct: 15, widthPct: 12, heightPct: 3, color: '#2563eb' },
    { id: 'w2', category: 'Windows', label: 'WIN-102', xPct: 45, yPct: 15, widthPct: 14, heightPct: 3, color: '#2563eb' },
    { id: 'w3', category: 'Windows', label: 'WIN-103', xPct: 75, yPct: 15, widthPct: 11, heightPct: 3, color: '#2563eb' },
    { id: 'w4', category: 'Windows', label: 'WIN-104', xPct: 14, yPct: 38, widthPct: 3, heightPct: 10, color: '#2563eb' },
    { id: 'w5', category: 'Windows', label: 'WIN-105', xPct: 14, yPct: 68, widthPct: 3, heightPct: 10, color: '#2563eb' },
    { id: 'w6', category: 'Windows', label: 'WIN-106', xPct: 24, yPct: 83, widthPct: 12, heightPct: 3, color: '#2563eb' },
    { id: 'w7', category: 'Windows', label: 'WIN-107', xPct: 62, yPct: 76, widthPct: 10, heightPct: 3, color: '#2563eb' },

    // Doors (#10b981)
    { id: 'd1', category: 'Doors', label: 'DOOR-201', xPct: 33, yPct: 20, widthPct: 6, heightPct: 8, color: '#10b981' },
    { id: 'd2', category: 'Doors', label: 'DOOR-202', xPct: 63, yPct: 43, widthPct: 5, heightPct: 7, color: '#10b981' },
    { id: 'd3', category: 'Doors', label: 'DOOR-203', xPct: 32, yPct: 48, widthPct: 6, heightPct: 7, color: '#10b981' },
    { id: 'd4', category: 'Doors', label: 'DOOR-204', xPct: 42, yPct: 73, widthPct: 6, heightPct: 7, color: '#10b981' },

    // Rooms (#9333ea)
    { id: 'r1', category: 'Rooms', label: 'BEDROOM 3.6m x 4.0m', xPct: 19, yPct: 24, widthPct: 18, heightPct: 16, color: '#9333ea' },
    { id: 'r2', category: 'Rooms', label: 'KITCHEN 3.0m x 4.0m', xPct: 46, yPct: 21, widthPct: 16, heightPct: 15, color: '#9333ea' },
    { id: 'r3', category: 'Rooms', label: 'DINING AREA 4.2m x 3.6m', xPct: 45, yPct: 46, widthPct: 18, heightPct: 13, color: '#9333ea' },
    { id: 'r4', category: 'Rooms', label: 'LIVING ROOM 5.0m x 4.8m', xPct: 22, yPct: 61, widthPct: 20, heightPct: 13, color: '#9333ea' },
    { id: 'r5', category: 'Rooms', label: 'VERANDAH 5.4m x 1.8m', xPct: 58, yPct: 80, widthPct: 14, heightPct: 8, color: '#9333ea' },

    // Staircase (#f97316)
    { id: 's1', category: 'Staircases', label: 'STAIRCASE 2.6m x 4.0m', xPct: 68, yPct: 52, widthPct: 16, heightPct: 22, color: '#f97316' },

    // Columns (#ef4444)
    { id: 'c1', category: 'Columns', label: 'COL-A1', xPct: 14, yPct: 15, widthPct: 2.5, heightPct: 3.5, color: '#ef4444' },
    { id: 'c2', category: 'Columns', label: 'COL-A2', xPct: 63, yPct: 59, widthPct: 2.5, heightPct: 3.5, color: '#ef4444' },
    { id: 'c3', category: 'Columns', label: 'COL-A3', xPct: 84, yPct: 75, widthPct: 2.5, heightPct: 3.5, color: '#ef4444' },
    { id: 'c4', category: 'Columns', label: 'COL-A4', xPct: 44, yPct: 68, widthPct: 2.5, heightPct: 3.5, color: '#ef4444' }
  ];

  constructor() { }

  getCategories(): DetectedElementCategory[] {
    return this.categories;
  }

  getOverlays(): BoundingBoxOverlay[] {
    return this.overlays;
  }

  toggleCategoryVisibility(type: string): boolean {
    const found = this.categories.find(c => c.type === type);
    if (found) {
      found.visible = !found.visible;
      return found.visible;
    }
    return false;
  }
}
