
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-approvals',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './approvals.html',
  styleUrl: './approvals.scss',
})
export class Approvals {
}
