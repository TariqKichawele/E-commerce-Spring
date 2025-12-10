import { Component } from '@angular/core';
import { DemoAngularMaterialModule } from "../DemoAngularMaterialModule";
import { RouterOutlet, RouterLinkActive, RouterLink } from '@angular/router';
import { DashboardComponent } from './components/dashboard/dashboard.component';

@Component({
  selector: 'app-admin',
  imports: [DemoAngularMaterialModule, RouterOutlet, DashboardComponent],
  templateUrl: './admin.component.html',
  styleUrl: './admin.component.scss'
})
export class AdminComponent {
  
}
