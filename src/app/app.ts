import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { PalestranteComponent } from './components/palestrante-component/palestrante-component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, PalestranteComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}
