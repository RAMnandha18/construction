import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ViolationsService } from '../../services/violations.service';
import { CodeViolation } from '../../models/violation.model';

@Component({
  selector: 'app-violations',
  templateUrl: './violations.component.html',
  styleUrls: ['./violations.component.css']
})
export class ViolationsComponent implements OnInit {
  violations: CodeViolation[] = [];
  activeSeverityFilter = 'All';
  selectedProjectFilter = 'All Projects';
  showToast = false;
  toastMessage = '';

  constructor(
    private violationsService: ViolationsService,
    private router: Router
  ) { }

  ngOnInit() {
    this.violations = this.violationsService.getAllViolations();
  }

  get filteredViolations(): CodeViolation[] {
    return this.violations.filter(v => {
      const matchesSeverity = this.activeSeverityFilter === 'All' || v.severity === this.activeSeverityFilter;
      const matchesProject = this.selectedProjectFilter === 'All Projects' || v.project === this.selectedProjectFilter;
      return matchesSeverity && matchesProject;
    });
  }

  setSeverityFilter(sev: string) {
    this.activeSeverityFilter = sev;
  }

  setProjectFilter(proj: string) {
    this.selectedProjectFilter = proj;
  }

  inspectOnPlan(violation: CodeViolation) {
    this.router.navigate(['/violation-details', violation.id]);
  }
}
