import { Component, OnInit } from '@angular/core';
import { AiAnalysisService } from '../../services/ai-analysis.service';
import { CodeViolation } from '../../models/violation.model';

@Component({
  selector: 'app-ai-analysis',
  templateUrl: './ai-analysis.component.html',
  styleUrls: ['./ai-analysis.component.css']
})
export class AiAnalysisComponent implements OnInit {
  selectedPinId = 1;
  filterSeverity = 'All';
  violations: CodeViolation[] = [];

  constructor(private aiService: AiAnalysisService) { }

  ngOnInit() {
    this.violations = this.aiService.getViolations();
  }

  selectPin(id: number) {
    this.selectedPinId = id;
  }

  get selectedViolation(): CodeViolation | undefined {
    return this.violations.find(v => v.id === this.selectedPinId) || this.violations[0];
  }

  get filteredViolations(): CodeViolation[] {
    if (this.filterSeverity === 'All') return this.violations;
    return this.violations.filter(v => v.severity === this.filterSeverity);
  }

  setSeverityFilter(sev: string) {
    this.filterSeverity = sev;
  }

  markResolved(violation: CodeViolation) {
    this.aiService.markViolationResolved(violation.id);
  }
}
