import { Routes } from '@angular/router';
import { HomeComponent } from './home.component';
import { NotesComponent } from './notes.component';
import { UploadComponent } from './upload.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'notes', component: NotesComponent },
  { path: 'upload', component: UploadComponent }
];
