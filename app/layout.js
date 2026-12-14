import "./globals.css";
export const metadata = {
  title: "BOOST GROWTH | Community Management que vende",
  description: "Gestionamos tus redes sociales para atraer clientes: Instagram, Facebook, contenido, reels y publicidad. Pedí tu presupuesto por WhatsApp.",
  openGraph: { title: "Community Management que convierte seguidores en clientes", description: "Estrategia, contenido y gestión de redes para negocios y marcas personales." },
};
export const viewport = { width: "device-width", initialScale: 1, viewportFit: "cover" };
export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,700;12..96,800&family=Instrument+Sans:wght@400;500;600&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  );
}
