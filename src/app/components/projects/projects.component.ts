import { Component } from '@angular/core';

@Component({
  selector: 'app-projects',
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.css']
})
export class ProjectsComponent {
  projects = [
  {
    title: 'FixFiy',
    desc: 'Service marketplace platform connecting clients with technicians.',
    img: 'assets/project2.webp',
    github: 'https://github.com/OmarGamal-201/FixFiy',
  },
  {
    title: 'Instruvia',
    desc: 'Full stack online Learning Platform with authentication & dashboard.',
    img: 'assets/project2.webp',
    github: 'https://github.com/OmarGamal-201/Instruvia',
  },
];

}
