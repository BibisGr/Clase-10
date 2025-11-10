import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZoneChangeDetection } from '@angular/core';
import { provideRouter, withComponentInputBinding } from '@angular/router';

import { routes } from './app.routes';
import { provideHttpClient, withFetch } from '@angular/common/http';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    // IMPORTANTEEEEEEEEEEE PARA APROBAR
    // OJO QUE NO SE TE OLVIDE
    provideRouter(routes, withComponentInputBinding()),
    provideHttpClient(withFetch())
  ]
};
