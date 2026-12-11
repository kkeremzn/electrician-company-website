import type { Metadata } from 'next'
import JsonLd from '@/components/JsonLd'
import { breadcrumbJsonLd } from '@/lib/seo'

const title = "Hakkımızda: 1990'dan Beri Rize'de Elektrik"
const description = "Temizler Elektrik, 1990'dan beri Rize'de elektrik malzemeleri mağazası ve elektrikçi hizmeti sunan köklü bir aile firmasıdır."

export const metadata: Metadata = {
  title,
  description,
  keywords: ['temizler elektrik', 'temizler elektrik hakkında', 'rize elektrikçi', 'rize elektrik firması', 'rize elektrik malzemeleri mağazası'],
  alternates: { canonical: '/about' },
  openGraph: { title, description, url: '/about' },
}

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd('Hakkımızda', '/about')} />
      {children}
    </>
  )
}
