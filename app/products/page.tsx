'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import WhatsAppButton from '@/components/WhatsAppButton'
import SectionTitle from '@/components/SectionTitle'
import ProductCard from '@/components/ProductCard'
import productsData from '@/data/products.json'

const MATERIAL_GROUPS = [
  { title: 'Kablo ve iletken', text: 'Bina tesisatı için NYA ve NYM kablolar, TTR kablolar, enerji ve sanayi kabloları.' },
  { title: 'Sigorta ve koruma', text: 'Otomatik sigortalar, kaçak akım röleleri, şalterler ve parafudrlar.' },
  { title: 'Pano ve dağıtım', text: 'Sigorta kutuları, dağıtım panoları ve kompanzasyon malzemeleri: kondansatör, reaktör, röle.' },
  { title: 'Anahtar ve priz', text: 'Sıva altı ve sıva üstü anahtar ve prizler, nemli mekânlar için su geçirmez seriler.' },
  { title: 'Aydınlatma', text: 'LED ampuller, LED paneller, LED şeritler, avizeler ve dış mekân armatürleri.' },
  { title: 'Ölçüm ve el aletleri', text: 'Test cihazları, pense, tornavida ve tesisat için yardımcı malzemeler.' },
]

export default function ProductsPage() {
  // Sadece ilk 10 ürünü göster
  const displayedProducts = productsData.slice(0, 10)

  return (
    <main className="min-h-screen pt-20">
      <Navbar />
      
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <SectionTitle
            as="h1"
            title="Rize Elektrik Malzemeleri"
            subtitle="Rize mağazamızdaki geniş ürün yelpazesinden seçilmiş örnekler. Tüm ürünlerimiz için bizimle iletişime geçin."
          />

          {/* Products Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-6">
            {displayedProducts.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>

          <div className="glass rounded-2xl p-8 md:p-10 border border-neon-blue/20 mt-16 text-gray-300 leading-relaxed">
            <h2 className="text-2xl md:text-3xl font-bold mb-6 bg-gradient-to-r from-neon-blue to-neon-orange bg-clip-text text-transparent">
              Rize&apos;de Elektrik Malzemesi: Mağazamızda Neler Var?
            </h2>
            <p className="mb-6">
              Rize Merkez, Atatürk Caddesi&apos;ndeki mağazamızda ev, iş yeri ve sanayi tesisleri için
              elektrik malzemelerini bir arada bulabilirsiniz. Yukarıdaki ürünler sadece örnektir; stok ve
              fiyat bilgisi için{' '}
              <a href="tel:05368108553" className="text-neon-blue hover:underline">0 536 810 85 53</a>{' '}
              numarasından bize ulaşabilirsiniz.
            </p>
            <div className="grid gap-6 md:grid-cols-2">
              {MATERIAL_GROUPS.map((g) => (
                <div key={g.title}>
                  <h3 className="text-lg font-semibold text-white mb-2">{g.title}</h3>
                  <p className="text-gray-400 text-sm md:text-base">{g.text}</p>
                </div>
              ))}
            </div>
            <p className="mt-6 text-gray-400">
              Siemens, Schneider, Legrand, Viko, Philips, Prysmian ve HES gibi bilinen markaların ürünlerini satıyoruz.
            </p>
          </div>

          <p className="text-gray-400 text-lg text-center max-w-3xl mx-auto mt-12 leading-relaxed">
            Aldığınız malzemenin montajını da yapıyoruz. Panonuzu{' '}
            <Link href="/kompanzasyon" className="text-neon-blue hover:underline">kompanzasyon panosu kurulumu</Link>{' '}
            ile devreye alıyor, tesisattan aydınlatmaya kadar tüm{' '}
            <Link href="/services" className="text-neon-blue hover:underline">Rize elektrikçi hizmetlerimizi</Link>{' '}
            aynı ekiple sunuyoruz.
          </p>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </main>
  )
}

