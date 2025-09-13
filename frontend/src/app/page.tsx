/**
 * Home Page - StepEasy Frontend
 * Página Inicial - Frontend StepEasy
 * 
 * This is the main landing page that redirects to the catalog.
 * Esta é a página principal que redireciona para o catálogo.
 */

import { redirect } from 'next/navigation';

export default function HomePage() {
  // Redirect to catalog page / Redirecionar para página do catálogo
  redirect('/catalog');
}
