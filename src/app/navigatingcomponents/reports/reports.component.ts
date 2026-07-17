import { Component, OnInit } from '@angular/core';
import { ReportsService } from '../../services/reports.service';
import { AuditReport, ComplianceDashboardData } from '../../models/report.model';

@Component({
  selector: 'app-reports',
  templateUrl: './reports.component.html',
  styleUrls: ['./reports.component.css']
})
export class ReportsComponent implements OnInit {
  selectedProject = 'Commercial Complex - Phase 1';
  dashboardData!: ComplianceDashboardData;
  showToast = false;
  toastMessage = '';
  reports: AuditReport[] = [];

  projectList = [
    'Commercial Complex - Phase 1',
    'Residential Building A - Phase 2',
    'Hospital Medical Annex Tower',
    'Metropolitan Shopping Mall',
    'Logistics Park & Warehouse Shed 4'
  ];

  constructor(private reportsService: ReportsService) { }

  ngOnInit() {
    this.reports = this.reportsService.getReports();
    this.loadDashboard(this.selectedProject);
  }

  loadDashboard(proj: string) {
    this.selectedProject = proj;
    this.dashboardData = this.reportsService.getDashboardData(proj);
  }

  onProjectChange(proj: string) {
    this.loadDashboard(proj);
  }

  get filteredReports(): AuditReport[] {
    if (this.selectedProject === 'Commercial Complex - Phase 1') {
      return this.reports;
    }
    return this.reports.filter(r => r.project === this.selectedProject || r.project.includes('Phase 1'));
  }

  downloadPDF() {
    this.showNotification(`Generating & Downloading "${this.dashboardData.projectName}" Official PDF Report...`);
  }

  downloadDOCX() {
    this.showNotification(`Exporting "${this.dashboardData.projectName}" Compliance Dossier as DOCX...`);
  }

  shareReport() {
    this.showNotification(`Secure sharing link generated for "${this.dashboardData.projectName}". Copied to clipboard!`);
  }

  downloadTableReport(report: AuditReport) {
    this.showNotification(`Downloading "${report.title}" (${report.size})...`);
  }

  sendToMunicipality(report: AuditReport) {
    this.showNotification(`Successfully submitted "${report.id}" to Municipal E-Permitting Portal!`);
  }

  getGaugeDasharray(score: number): string {
    const arcLength = 238.761;
    const clamped = Math.max(0, Math.min(100, score));
    const filled = arcLength * (clamped / 100);
    return `${filled} ${arcLength}`;
  }

  getNeedleTransform(score: number): string {
    const clamped = Math.max(0, Math.min(100, score));
    const angle = (clamped * 1.8) - 90;
    return `rotate(${angle} 100 100)`;
  }

  private showNotification(msg: string) {
    this.toastMessage = msg;
    this.showToast = true;
    setTimeout(() => {
      this.showToast = false;
    }, 3800);
  }
}
