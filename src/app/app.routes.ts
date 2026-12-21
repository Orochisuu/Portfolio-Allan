import { Routes } from '@angular/router';

const SUFFIX = ' | Allan Pongetti';

export const routes: Routes = [
  {
    path: '',
    title: 'Allan Pongetti | Desarrollador Backend Java',
    loadComponent: () => import('./pages/menu/menu').then((m) => m.Menu),
  },
  {
    path: 'proyectos',
    title: 'Proyectos' + SUFFIX,
    loadComponent: () => import('./pages/projects/projects').then((m) => m.Projects),
  },
  {
    path: 'experiencia',
    title: 'Experiencia' + SUFFIX,
    loadComponent: () => import('./pages/experience/experience').then((m) => m.Experience),
  },
  {
    path: 'sobre-mi',
    title: 'Sobre mí' + SUFFIX,
    loadComponent: () => import('./pages/about/about').then((m) => m.About),
  },
  {
    path: 'habilidades',
    title: 'Habilidades' + SUFFIX,
    loadComponent: () => import('./pages/skills/skills').then((m) => m.Skills),
  },
  {
    path: 'educacion',
    title: 'Educación' + SUFFIX,
    loadComponent: () => import('./pages/education/education').then((m) => m.Education),
  },
  {
    path: 'contacto',
    title: 'Contacto' + SUFFIX,
    loadComponent: () => import('./pages/contact/contact').then((m) => m.Contact),
  },
  { path: 'skills', redirectTo: 'habilidades' },
  { path: '**', redirectTo: '' },
];
