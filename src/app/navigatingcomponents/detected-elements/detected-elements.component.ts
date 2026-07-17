import { Component, OnInit } from '@angular/core';
import { DetectedElementsService } from '../../services/detected-elements.service';
import { DetectedElementCategory, BoundingBoxOverlay } from '../../models/detected-element.model';

@Component({
  selector: 'app-detected-elements',
  templateUrl: './detected-elements.component.html',
  styleUrls: ['./detected-elements.component.css']
})
export class DetectedElementsComponent implements OnInit {
  categories: DetectedElementCategory[] = [];
  overlays: BoundingBoxOverlay[] = [];
  zoomLevel = 1.0;
  showToast = false;
  toastMessage = '';

  constructor(private elementsService: DetectedElementsService) { }

  ngOnInit() {
    this.categories = this.elementsService.getCategories();
    this.overlays = this.elementsService.getOverlays();
  }

  zoomIn() {
    if (this.zoomLevel < 1.8) {
      this.zoomLevel += 0.15;
    }
  }

  zoomOut() {
    if (this.zoomLevel > 0.6) {
      this.zoomLevel -= 0.15;
    }
  }

  resetZoom() {
    this.zoomLevel = 1.0;
  }

  toggleCategory(cat: DetectedElementCategory) {
    this.elementsService.toggleCategoryVisibility(cat.type);
    this.toastMessage = `${cat.visible ? 'Showed' : 'Hidden'} all ${cat.type} overlay bounding boxes!`;
    this.showToast = true;
    setTimeout(() => { this.showToast = false; }, 2500);
  }

  isCategoryVisible(type: string): boolean {
    const found = this.categories.find(c => c.type === type);
    return found ? found.visible : true;
  }

  exportCSV() {
    this.toastMessage = 'Generating and downloading detected_elements_ground_floor.csv...';
    this.showToast = true;
    setTimeout(() => { this.showToast = false; }, 3500);
  }
}
