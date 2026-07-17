import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ViolationsService } from '../../services/violations.service';
import { CodeViolation } from '../../models/violation.model';

@Component({
  selector: 'app-violation-details',
  templateUrl: './violation-details.component.html',
  styleUrls: ['./violation-details.component.css']
})
export class ViolationDetailsComponent implements OnInit {
  violation: CodeViolation | undefined;
  selectedImage: string | null = null;
  showToast = false;
  toastMessage = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private violationsService: ViolationsService
  ) { }

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const idParam = params.get('id');
      const id = idParam ? Number(idParam) : 101;
      this.violation = this.violationsService.getViolationById(id) || this.violationsService.getViolationById(101);
    });
  }

  printReport(): void {
    window.print();
  }

  downloadPdf(): void {
    this.toastMessage = `Downloading PDF Report for ${this.violation?.pinLabel || 'Violation'}...`;
    this.showToast = true;
    setTimeout(() => { this.showToast = false; }, 3500);
  }

  openZoom(imagePath: string): void {
    this.selectedImage = imagePath;
  }

  closeZoom(): void {
    this.selectedImage = null;
  }

  goBack(): void {
    this.router.navigate(['/violations']);
  }
}
