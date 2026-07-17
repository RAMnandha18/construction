import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ProjectService } from '../../services/project.service';
import { Project } from '../../models/project.model';

@Component({
  selector: 'app-projects',
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.css']
})
export class ProjectsComponent implements OnInit {
  activeFilter = 'All';
  searchQuery = '';
  showNewModal = false;
  projects: Project[] = [];

  newProject = {
    name: '',
    architect: '',
    classification: 'Commercial Multi-Story',
    codeStandard: 'IBC 2024'
  };

  constructor(private projectService: ProjectService, private router: Router) { }

  ngOnInit() {
    this.projects = this.projectService.getAllProjects();
  }

  get filteredProjects(): Project[] {
    return this.projects.filter(p => {
      const matchesFilter = this.activeFilter === 'All' || p.status === this.activeFilter;
      const matchesSearch = !this.searchQuery ||
        p.name.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
        p.architect.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
        p.id.toLowerCase().includes(this.searchQuery.toLowerCase());
      return matchesFilter && matchesSearch;
    });
  }

  setFilter(filter: string) {
    this.activeFilter = filter;
  }

  openNewProjectModal() {
    this.showNewModal = true;
  }

  closeNewProjectModal() {
    this.showNewModal = false;
  }

  createProject() {
    if (this.newProject.name) {
      const created: Project = {
        id: `PRJ-2026-00${this.projects.length + 1}`,
        name: this.newProject.name,
        architect: this.newProject.architect || 'Current User',
        classification: this.newProject.classification,
        codeStandard: this.newProject.codeStandard,
        uploaded: 'Just Now',
        score: 100,
        violationsCount: 0,
        status: 'In Review'
      };
      this.projectService.addProject(created);
      this.projects = this.projectService.getAllProjects();
      this.newProject = { name: '', architect: '', classification: 'Commercial Multi-Story', codeStandard: 'IBC 2024' };
      this.showNewModal = false;
    }
  }

  goToUpload() {
    this.router.navigate(['/upload-blueprint']);
  }
}
