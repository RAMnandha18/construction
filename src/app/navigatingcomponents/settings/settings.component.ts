import { Component, OnInit } from '@angular/core';
import { SettingsService, AppSettings } from '../../services/settings.service';

@Component({
  selector: 'app-settings',
  templateUrl: './settings.component.html',
  styleUrls: ['./settings.component.css']
})
export class SettingsComponent implements OnInit {
  settings!: AppSettings;
  showToast = false;
  toastMessage = '';

  codeStandardOptions = [
    'IBC 2024 (International Building Code)',
    'ADA / ICC A117.1 (Accessible Buildings)',
    'NFPA 101 (Life Safety Code)',
    'OSHA 1910 Subpart D (Walking-Working Surfaces)',
    'ASHRAE 90.1 (Energy Standard for Buildings)'
  ];

  constructor(private settingsService: SettingsService) { }

  ngOnInit() {
    this.settings = this.settingsService.getSettings();
  }

  saveSettings() {
    this.settingsService.updateSettings(this.settings);
    this.toastMessage = 'Successfully updated AI Computer Vision engine parameters & API keys!';
    this.showToast = true;
    setTimeout(() => { this.showToast = false; }, 3500);
  }

  resetDefaults() {
    const defaults: AppSettings = {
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
    this.settings = defaults;
    this.settingsService.updateSettings(defaults);
    this.toastMessage = 'Restored default AI analysis parameters!';
    this.showToast = true;
    setTimeout(() => { this.showToast = false; }, 3000);
  }
}
