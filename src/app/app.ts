import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { GlobalUiComponent } from './core/shell/global-ui/global-ui.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, GlobalUiComponent],
  templateUrl: './app.html',
})
export class App {}
