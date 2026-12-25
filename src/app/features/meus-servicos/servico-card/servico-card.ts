import { Component, computed, input, output } from '@angular/core';
import { CommunityService } from '../../../data/community-services/models/communityService';
import { optionsStylesArea } from '../../../shared/utils/optionsStylesArea';
import { NgClass } from '@angular/common';
import { format } from 'date-fns';
@Component({
  selector: 'app-servico-card',
  imports: [NgClass],
  templateUrl: './servico-card.html',
  styles: ``,
})
export class ServicoCard {
  service = input.required<CommunityService>();
  showDelete = input(false);

  delete = output<number>();

  onDelete(): void {
    this.delete.emit(this.service().id);
  }

  styleCardbyArea = computed(() => {
    const styles = optionsStylesArea(this.service().area);

    return styles;
  });

  formatedate = computed(() => {
    const horarios = this.service().horariosDisponiveis.map((horarios) =>
      horarios.replace(':00', ''),
    );
    return horarios;
  });
}
