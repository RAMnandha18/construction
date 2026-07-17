import { Component, OnInit } from '@angular/core';
import { ProjectService } from '../../services/project.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  stats: any[] = [];
  complianceBreakdown: any = {};
  recentProjects: any[] = [];

  constructor(private projectService: ProjectService) { }

  ngOnInit() {
    this.stats = this.projectService.getStats();
    this.complianceBreakdown = this.projectService.getComplianceBreakdown();
    this.recentProjects = this.projectService.getRecentProjects();
  }

  getStatusClass(status: string): string {
    switch (status) {
      case 'Compliant':
        return 'badge-green';
      case 'Non-Compliant':
        return 'badge-red';
      case 'In Review':
        return 'badge-amber';
      default:
        return 'badge-gray';
    }
  }
}
