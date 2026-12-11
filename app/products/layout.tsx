import type { Metadata } from 'next'
import JsonLd from '@/components/JsonLd'
import { breadcrumbJsonLd } from '@/lib/seo'

const title = 'Rize Elektrik Malzemeleri Mağazası'
const description = "Rize elektrik malzemeleri: kablo, sigorta, pano, anahtar, priz, LED ve kompanzasyon ürünleri. Siemens, Schneider, Legrand, Viko markaları mağazamızda."

export const metadata: Metadata = {
  title,
  description,
  keywords: ['rize elektrik malzemeleri', 'elektrik malzemeleri rize', 'rize elektrik mağazası', 'rize kablo', 'rize led', 'rize aydınlatma', 'rize priz anahtar'],
  alternates: { canonical: '/products' },
  openGraph: { title, description, url: '/products' },
}

export default function ProductsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd('Ürünler', '/products')} />
      {children}
    </>
  )
}
