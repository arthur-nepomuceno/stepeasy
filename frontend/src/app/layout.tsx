/**
 * Root Layout - StepEasy Frontend
 * Layout Principal - Frontend StepEasy
 * 
 * This is the root layout component that wraps all pages.
 * Este é o componente de layout principal que envolve todas as páginas.
 */

import type { Metadata } from 'next';
import { Inter, Poppins } from 'next/font/google';
import { Toaster } from 'react-hot-toast';
import './globals.css';

// Font configuration / Configuração de fontes
const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const poppins = Poppins({ 
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-poppins',
  display: 'swap',
});

// Metadata configuration / Configuração de metadados
export const metadata: Metadata = {
  title: {
    default: 'StepEasy - Smart Shoe Store Terminal',
    template: '%s | StepEasy',
  },
  description: 'Smart terminal system for shoe stores that allows customers to browse products and request assistance only when needed. / Sistema inteligente de terminais para lojas de calçados que permite aos clientes navegar pelos produtos e solicitar assistência apenas quando necessário.',
  keywords: [
    'shoe store',
    'terminal',
    'self-service',
    'retail',
    'customer experience',
    'loja de calçados',
    'terminal',
    'autoatendimento',
    'varejo',
    'experiência do cliente'
  ],
  authors: [{ name: 'StepEasy Team' }],
  creator: 'StepEasy',
  publisher: 'StepEasy',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL(process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000'),
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    alternateLocale: 'en_US',
    title: 'StepEasy - Smart Shoe Store Terminal',
    description: 'Smart terminal system for shoe stores / Sistema inteligente de terminais para lojas de calçados',
    siteName: 'StepEasy',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'StepEasy - Smart Shoe Store Terminal',
    description: 'Smart terminal system for shoe stores / Sistema inteligente de terminais para lojas de calçados',
  },
  robots: {
    index: false, // Don't index terminal interfaces / Não indexar interfaces de terminal
    follow: false,
    googleBot: {
      index: false,
      follow: false,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 1,
    userScalable: false, // Prevent zooming on touch devices / Prevenir zoom em dispositivos touch
  },
};

interface RootLayoutProps {
  children: React.ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${poppins.variable}`}>
      <head>
        {/* Prevent text selection on touch devices / Prevenir seleção de texto em dispositivos touch */}
        <style jsx global>{`
          * {
            -webkit-touch-callout: none;
            -webkit-user-select: none;
            -khtml-user-select: none;
            -moz-user-select: none;
            -ms-user-select: none;
            user-select: none;
          }
          
          /* Allow text selection in input fields / Permitir seleção de texto em campos de entrada */
          input, textarea {
            -webkit-user-select: text;
            -khtml-user-select: text;
            -moz-user-select: text;
            -ms-user-select: text;
            user-select: text;
          }
          
          /* Prevent context menu on touch devices / Prevenir menu de contexto em dispositivos touch */
          * {
            -webkit-touch-callout: none;
          }
        `}</style>
      </head>
      <body className={`${inter.className} antialiased bg-gray-50`}>
        {/* Main application content / Conteúdo principal da aplicação */}
        <main className="min-h-screen">
          {children}
        </main>
        
        {/* Toast notifications / Notificações toast */}
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 4000,
            style: {
              background: '#363636',
              color: '#fff',
              fontSize: '14px',
              borderRadius: '8px',
            },
            success: {
              style: {
                background: '#10b981',
              },
            },
            error: {
              style: {
                background: '#ef4444',
              },
            },
          }}
        />
        
        {/* Prevent right-click context menu / Prevenir menu de contexto do botão direito */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              document.addEventListener('contextmenu', function(e) {
                e.preventDefault();
              });
              
              // Prevent F12, Ctrl+Shift+I, Ctrl+Shift+J, Ctrl+U / Prevenir F12, Ctrl+Shift+I, Ctrl+Shift+J, Ctrl+U
              document.addEventListener('keydown', function(e) {
                if (e.key === 'F12' || 
                    (e.ctrlKey && e.shiftKey && (e.key === 'I' || e.key === 'J')) ||
                    (e.ctrlKey && e.key === 'U')) {
                  e.preventDefault();
                }
              });
            `,
          }}
        />
      </body>
    </html>
  );
}
