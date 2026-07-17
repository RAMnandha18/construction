import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-upload-blueprint',
  templateUrl: './upload-blueprint.component.html',
  styleUrls: ['./upload-blueprint.component.css']
})
export class UploadBlueprintComponent implements OnInit {
  selectedFile: File | null = null;
  fileName = 'Floor_Plan_Level_4_Rev_B.pdf';
  fileSize = '18.4 MB';
  isUploaded = false;
  isScanning = false;
  scanProgress = 0;
  scanStepText = 'Initializing AI Computer Vision Scanner...';

  selectedProject = 'Commercial Complex - Sector 42';
  auditCategory = 'Fire Egress & Life Safety (NFPA 101 / IBC)';
  floorLevel = 'Typical Multi-Story Level (Floors 3-12)';

  constructor(private router: Router) {}

  ngOnInit() {}

  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      this.selectedFile = file;
      this.fileName = file.name;
      this.fileSize = `${(file.size / (1024 * 1024)).toFixed(2)} MB`;
      this.isUploaded = true;
    }
  }

  triggerDemoFile() {
    this.isUploaded = true;
    this.fileName = 'Architectural_Egress_Plan_Level_4.pdf';
    this.fileSize = '14.8 MB';
  }

  removeFile() {
    this.selectedFile = null;
    this.isUploaded = false;
    this.isScanning = false;
    this.scanProgress = 0;
  }

  startAiScan() {
    if (!this.isUploaded) return;

    this.isScanning = true;
    this.scanProgress = 10;
    this.scanStepText = 'Extracting CAD lines and architectural vector boundaries...';

    setTimeout(() => {
      this.scanProgress = 40;
      this.scanStepText = 'Analyzing stairwell widths and corridor egress dimensions against IBC Section 1011.2...';
    }, 1200);

    setTimeout(() => {
      this.scanProgress = 75;
      this.scanStepText = 'Verifying ADA wheelchair turning radius and fire rated enclosure assemblies...';
    }, 2500);

    setTimeout(() => {
      this.scanProgress = 100;
      this.scanStepText = 'AI Compliance Audit Complete! 3 Minor Violations Detected.';
    }, 3800);
  }

  goToDashboard() {
    this.router.navigate(['/dashboard']);
  }
}
