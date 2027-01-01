import { Location } from '@angular/common';
import { Component, inject, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MessageService } from 'primeng/api';
import { CommunityServices } from '../../data/community-services/community-services';
import { CommunityService } from '../../data/community-services/models/communityService';
import { ServicoCard } from '../../shared/components/servico-card/servico-card';

@Component({
  selector: 'app-buscar-servicos',
  imports: [FormsModule, ServicoCard],
  templateUrl: './buscar-servicos.html',
  styles: ``,
})
export class BuscarServicos implements OnInit {
  private readonly location = inject(Location);
  private readonly communityServiceService = inject(CommunityServices);
  private readonly messageService = inject(MessageService);

  loading = signal<boolean>(true);

  // Lista original recebida da API
  private allServices: CommunityService[] = [];

  // Lista exibida após aplicação dos filtros
  services = signal<CommunityService[]>([]);

  especialidadeSelecionada = '';
  disponibilidadeSelecionada = '';

  especialidades = [
    { label: 'Beleza', value: 'BEAUTY' },
    { label: 'Saúde', value: 'HEALTH' },
    { label: 'Educação', value: 'EDUCATION' },
    { label: 'Esporte', value: 'SPORTS' },
    { label: 'Lazer', value: 'LEISURE' },
    { label: 'Outros', value: 'OTHER' },
  ];

  ngOnInit(): void {
    this.carregarServicos();
  }

  onServiceSubscribed() {
    this.carregarServicos();
  }

  private carregarServicos(): void {
    this.loading.set(true);

    this.communityServiceService.get().subscribe({
      next: (servicos) => {
        this.allServices = servicos;
        this.filtrarServicos();
        this.loading.set(false);
      },
      error: () => {
        this.messageService.add({
          severity: 'error',
          summary: 'Erro',
          detail: 'Erro ao carregar serviços',
        });

        this.loading.set(false);
      },
    });
  }

  back(): void {
    this.location.back();
  }

  filtrarServicos(): void {
    const filtrados = this.allServices.filter((servico) => {
      const correspondeEspecialidade =
        !this.especialidadeSelecionada || servico.area === this.especialidadeSelecionada;

      const correspondeDisponibilidade =
        !this.disponibilidadeSelecionada ||
        (this.disponibilidadeSelecionada === 'disponivel' && servico.vagas > 0) ||
        (this.disponibilidadeSelecionada === 'indisponivel' && servico.vagas === 0);

      return correspondeEspecialidade && correspondeDisponibilidade;
    });

    this.services.set(filtrados);
  }
}
