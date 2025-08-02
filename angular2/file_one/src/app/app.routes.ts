import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { AboutComponent } from './about/about.component';
import { EventsComponent } from './events/events.component';
import { FomrComponent } from './fomr/fomr.component';
import { ContactComponent } from './contact/contact.component';
import { FooterComponent } from './footer/footer.component';

export const routes: Routes = [
    {path:'',component:HomeComponent},
    {path: 'about', component:AboutComponent},
    {path: 'event', component:EventsComponent},
    {path:'fomr',component:FomrComponent},
    {path:'contact', component:ContactComponent},
    {path: 'footer', component:FooterComponent}
];
