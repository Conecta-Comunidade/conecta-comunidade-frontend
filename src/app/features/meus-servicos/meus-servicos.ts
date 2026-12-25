import { Location } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Toast } from 'primeng/toast';
import { ServicoCard } from './servico-card/servico-card';
import { CommunityService } from '../../data/community-services/models/communityService';
import { CommunityServices } from '../../data/community-services/community-services';

@Component({
  selector: 'app-meus-servicos',
  imports: [Toast, ServicoCard],
  templateUrl: './meus-servicos.html',
  styles: ``,
})
export class MeusServicos implements OnInit {
  private location = inject(Location);
  private communityServiceService = inject(CommunityServices);
  services: CommunityService[] = [];

  ngOnInit(): void {
    this.onInit();
  }

  private onInit() {
    this.communityServiceService.get().subscribe({
      next: (services) => {
        this.services = services;
        console.log('MeusServicos component initialized', this.services);
      },
      error: () => {
        // Exibir mensagem de erro
      },
    });
  }

  public back() {
    this.location.back();
  }

  confirmDelete(serviceId: number): void {
    // Abrir confirmação antes de excluir
  }

  deleteService(serviceId: number): void {
    this.communityServiceService.delete(serviceId).subscribe({
      next: () => {
        this.services = this.services.filter((service) => service.id !== serviceId);
      },
      error: () => {
        // Exibir mensagem de erro
      },
    });
  }
}
