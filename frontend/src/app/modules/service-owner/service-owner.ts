import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-service-owner',
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './service-owner.html',
  styleUrl: './service-owner.scss',
})
export class ServiceOwner {}
