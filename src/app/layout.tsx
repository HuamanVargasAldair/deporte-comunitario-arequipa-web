import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
 title: "Deporte Comunitario | Arequipa",
 description: "Encuentra actividades deportivas comunitarias, consulta cupos y confirma tu inscripción."
};
export default function RootLayout({children}:{children:React.ReactNode}) {
 return <html lang="es"><body>{children}</body></html>;
}
