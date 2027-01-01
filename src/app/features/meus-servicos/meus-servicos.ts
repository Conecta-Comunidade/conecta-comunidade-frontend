import { Location } from '@angular/common';
import { Component, inject, OnInit, signal } from '@angular/core';
import { Toast } from 'primeng/toast';
import { ServicoCard } from '../../shared/components/servico-card/servico-card';
import { CommunityService } from '../../data/community-services/models/communityService';
import { CommunityServices } from '../../data/community-services/community-services';
import { finalize } from 'rxjs';
import { MessageService } from 'primeng/api';
import { AuthService } from '../auth/services/auth';
@Component({
  selector: 'app-meus-servicos',
  imports: [Toast, ServicoCard],
  templateUrl: './meus-servicos.html',
  styles: ``,
})
export class MeusServicos implements OnInit {
  private location = inject(Location);
  private communityServiceService = inject(CommunityServices);
  private messageService = inject(MessageService);
  private authService = inject(AuthService);

  services = signal<CommunityService[]>([]);
  loading = signal<boolean>(true);

  ngOnInit(): void {
    this.loadServices();
  }

  onServiceSubscribed(): void {
    this.loadServices();
  }

  private loadServices(): void {
    this.loading.set(true);
    const user = this.authService.currentUser();

    this.communityServiceService
      .get()
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (services) => {
          if (user) {
            const userServices = services.filter((service) => service.contributorId === user.id);
            this.services.set(userServices);
          }
        },
        error: () => {
          this.messageService.add({
            severity: 'error',
            summary: 'Erro',
            detail: 'Algo deu errado, Tente novamente mais tarde.',
          });
        },
      });
  }

  public back() {
    this.location.back();
  }

  deleteService(serviceId: number): void {
    this.communityServiceService.delete(serviceId).subscribe({
      next: () => {
        this.services.set(this.services().filter((service) => service.id !== serviceId));
      },
      error: () => {
        this.messageService.add({
          severity: 'error',
          summary: 'Erro',
          detail: 'Algo deu errado, Tente novamente mais tarde.',
        });
      },
    });
  }
}
