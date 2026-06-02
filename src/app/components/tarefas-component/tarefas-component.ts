import { Component, DestroyRef, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { TarefaService } from '../../services/tarefa-service';

@Component({
  selector: 'app-tarefas-component',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './tarefas-component.html',
  styleUrl: './tarefas-component.css',
})
export class TarefasComponent {
  private fb = inject(FormBuilder);
  private tarefaService = inject(TarefaService);
  private destroyRef = inject(DestroyRef);

  tarefas: string[] = [];

  tarefaForm = this.fb.group({
    titulo: ['', Validators.required],
  });

  ngOnInit() {
    this.tarefas = this.tarefaService.getTarefa();

    this.destroyRef.onDestroy(() => {
      console.log('Componente destruído');
    });
  }

  onSubmit() {
    if (this.tarefaForm.invalid) {
      return;
    }

    const titulo = this.tarefaForm.value.titulo ?? '';

    this.tarefaService.addTarefa(titulo);

    this.tarefas = this.tarefaService.getTarefa();

    this.tarefaForm.reset();
  }
}
