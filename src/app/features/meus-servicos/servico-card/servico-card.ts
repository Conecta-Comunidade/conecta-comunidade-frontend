import { Component, input, output } from '@angular/core';
import { CommunityService } from '../../../data/community-services/models/communityService';

@Component({
  selector: 'app-servico-card',
  imports: [],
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
}
