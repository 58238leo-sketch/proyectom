import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config'; // <--- TIENE QUE ESTAR ESTO
import { AppComponent } from './app/app.component';

// Aquí le decimos a Angular que arranque usando la configuración (appConfig)
bootstrapApplication(AppComponent, appConfig)
  .catch((err) => console.error(err));

