import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TarefasComponent } from './components/tarefas-component/tarefas-component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, TarefasComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
}
