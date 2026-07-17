import { Injectable } from '@angular/core';

export interface AppSettings {
  aiConfidenceThreshold: number;
  autoGenerateFixes: boolean;
  scanCADLayers: boolean;
  defaultRegulatoryCode: string;
  defaultFloorLevel: string;
  backendApiUrl: string;
  municipalPortalKey: string;
  enableEmailAlerts: boolean;
  enableSlackWebhook: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class SettingsService {
  private settings: AppSettings = {
    aiConfidenceThreshold: 88,
    autoGenerateFixes: true,
    scanCADLayers: true,
    defaultRegulatoryCode: 'IBC 2024 (International Building Code)',
    defaultFloorLevel: 'All Structural Stories',
    backendApiUrl: 'http://localhost:8000/api/v1/genai-engine',
    municipalPortalKey: 'CITY-PERMIT-KEY-9942-X',
    enableEmailAlerts: true,
    enableSlackWebhook: false
  };

  constructor() { }

  getSettings(): AppSettings {
    return { ...this.settings };
  }

  updateSettings(newSettings: AppSettings): void {
    this.settings = { ...newSettings };
  }
}
