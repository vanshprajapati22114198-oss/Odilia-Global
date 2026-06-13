import './globals.css';import type {Metadata} from 'next';import Header from '@/components/Header';import Footer from '@/components/Footer';
export const metadata:Metadata={title:'ODILIA STYLE | Luxury Within Reach',description:'Premium women’s fashion crafted in India and curated for Europe.',openGraph:{title:'ODILIA STYLE',description:'Luxury Within Reach',images:['/odilia-logo.png']}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body><Header/>{children}<Footer/></body></html>}
