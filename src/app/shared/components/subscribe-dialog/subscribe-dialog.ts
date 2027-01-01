import { Component, computed, inject, input, output, signal } from '@angular/core';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { MessageService, ConfirmationService } from 'primeng/api';
import { ToastModule } from 'primeng/toast';
import { ButtonModule } from 'primeng/button';
import { CommunityService } from '../../../data/community-services/models/communityService';
import { DialogModule } from 'primeng/dialog';
import { Button } from '../button/button';
import { EnrollmentsService } from '../../../data/enrollments-services/enrollmentsService';

@Component({
  selector: 'app-subscribe-dialog',
  imports: [ButtonModule, ConfirmDialogModule, ToastModule, DialogModule, Button],
  providers: [ConfirmationService, MessageService],
  templateUrl: './subscribe-dialog.html',
  styles: ``,
})
export class SubscribeDialog {
  private enrollmentService = inject(EnrollmentsService);
  private messageService = inject(MessageService);
  service = input.required<CommunityService>();
  subscribed = output<void>();
  visible = false;
  selectedHorario = signal<string | null>(null);
  confirmando = signal<boolean>(false);

  showDialog() {
    this.selectedHorario.set(null);
    this.visible = true;
  }

  horarios = computed(() => {
    const horarios = this.service().horariosDisponiveis.map((horarios) =>
      horarios.replace(':00', ''),
    );
    return horarios;
  });

  selectHorario(horario: string) {
    this.selectedHorario.set(horario);
  }

  subscribe() {
    const horario = this.selectedHorario();

    if (!horario) return;

    this.confirmando.set(true);
    this.enrollmentService
      .createEnrollment({
        serviceId: this.service().id,
        horario,
      })
      .subscribe({
        next: () => {
          this.subscribed.emit();
          this.messageService.add({
            severity: 'success',
            summary: 'Sucesso',
            detail: 'Inscrição criada com sucesso!',
          });
          this.confirmando.set(false);
          this.visible = false;
        },
        error: (err) => {
          this.messageService.add({
            severity: 'error',
            summary: 'Erro',
            detail: err.error.message,
          });
          this.confirmando.set(false);
          this.visible = false;
        },
      });
  }
}
