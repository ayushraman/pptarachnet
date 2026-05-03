import './globals.css';

export const metadata = {
  title: 'Immersive Presentation',
  description: 'A highly interactive Next.js presentation app',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
