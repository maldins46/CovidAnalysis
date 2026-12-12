import { Component, OnInit } from '@angular/core';
import {ThemeService} from '../../../../../core/theme/theme.service';
import {MatSnackBar} from '@angular/material/snack-bar';

@Component({
  selector: 'app-notifications-toggle',
  templateUrl: './notifications-toggle.component.html',
  styleUrls: ['./notifications-toggle.component.scss']
})
export class NotificationsToggleComponent implements OnInit {
  isThemeDark = false;

  constructor(private readonly themeService: ThemeService,
              private readonly snackbar: MatSnackBar) { }

  ngOnInit(): void {
    this.themeService.themeDark.subscribe(x =>  this.isThemeDark = x);
  }

  showArchivedNotice(): void {
    this.snackbar.open(
      'Questo pulsante attivava le notifiche push, inviate a ogni aggiornamento dei grafici. ' +
      'Il progetto è archiviato e il server che le inviava non è più attivo.',
      'Chiudi'
    );
  }
}
