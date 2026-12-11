import type { Metadata } from 'next'
import JsonLd from '@/components/JsonLd'
import { breadcrumbJsonLd, servicesJsonLd } from '@/lib/seo'

const title = 'Rize Elektrikçi: Tesisat, Arıza ve Kompanzasyon'
const description = "Rize elektrikçi hizmetleri: elektrik tesisatı, arıza tespiti, kompanzasyon panosu, LED aydınlatma ve endüstriyel çözümler. Rize Merkez ve tüm ilçeler."

export const metadata: Metadata = {
  title,
  description,
  keywords: ['rize elektrikçi', 'elektrikçi rize', 'rize kompanzasyon', 'kompanzasyon pano rize', 'rize elektrik arıza', 'rize elektrik tesisatı', 'rize acil elektrikçi', 'çayeli elektrikçi', 'pazar elektrikçi', 'ardeşen elektrikçi'],
  alternates: { canonical: '/services' },
  openGraph: { title, description, url: '/services' },
}

export default function ServicesLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd('Hizmetler', '/services')} />
      <JsonLd data={servicesJsonLd()} />
      {children}
    </>
  )
}
