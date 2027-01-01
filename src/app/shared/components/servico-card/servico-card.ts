import { Component, computed, inject, input, output, viewChild } from '@angular/core';
import { CommunityService } from '../../../data/community-services/models/communityService';
import { optionsStylesArea } from '../../utils/optionsStylesArea';
import { NgClass } from '@angular/common';
import { Button } from '../button/button';
import { AuthService } from '../../../features/auth/services/auth';
import { UserRole } from '../../../features/model/user-role';
import { SubscribeDialog } from '../subscribe-dialog/subscribe-dialog';
@Component({
  selector: 'app-servico-card',
  imports: [NgClass, Button, SubscribeDialog],
  templateUrl: './servico-card.html',
  styles: ``,
})
export class ServicoCard {
  subscribed = output<void>();
  private authService = inject(AuthService);
  user = this.authService.currentUser();

  service = input.required<CommunityService>();
  private subscribeDialog = viewChild(SubscribeDialog);

  onSubscribed() {
    this.subscribed.emit();
  }
  get showBtnDisabled(): boolean {
    return this.user?.role === UserRole.BENEFICIARY;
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

  showDialog() {
    this.subscribeDialog()?.showDialog();
  }
}
