import { useState } from 'react'
import { Header } from './components/layout/Header'
import { Footer } from './components/layout/Footer'
import { Hero } from './components/sections/Hero'
import { About } from './components/sections/About'
import { Catalog } from './components/sections/Catalog'
import { Brewing } from './components/sections/Brewing'
import { Problems } from './components/sections/Problems'
import { Solutions } from './components/sections/Solutions'
import { Delivery } from './components/sections/Delivery'
import { Wholesale } from './components/sections/Wholesale'
import { Offer } from './components/sections/Offer'
import { Contacts } from './components/sections/Contacts'
import { ProductModal } from './components/sections/ProductModal'
import { LeadForm, type LeadRequest } from './components/forms/LeadForm'
import { useReveal } from './lib/useReveal'
import type { PackageId, Product } from './config/site'

interface DetailState {
  product: Product
  packageId: PackageId
}

export function App() {
  const [detail, setDetail] = useState<DetailState | null>(null)
  const [lead, setLead] = useState<LeadRequest | null>(null)

  useReveal()

  const openDetail = (product: Product, packageId: PackageId) => {
    setDetail({ product, packageId })
  }

  const openAvailability = (product: Product, packageId: PackageId) => {
    setDetail(null)
    setLead({ type: 'retail', product, packageId })
  }

  const openWholesale = () => setLead({ type: 'wholesale' })
  const openRetail = () => setLead({ type: 'retail' })
  const closeLead = () => setLead(null)
  const closeDetail = () => setDetail(null)

  return (
    <>
      <a className="skip-link" href="#catalog">
        Перейти к ассортименту
      </a>
      <Header />
      <main id="main">
        <Hero onWholesale={openWholesale} />
        <About />
        <Catalog
          onDetails={openDetail}
          onAvailability={openAvailability}
          onHelp={openRetail}
        />
        <Brewing />
        <Problems />
        <Solutions />
        <Delivery />
        <Wholesale onOpenForm={openWholesale} />
        <Offer onWholesale={openWholesale} onRetail={openRetail} />
        <Contacts onAsk={openRetail} />
      </main>
      <Footer />

      {detail && (
        <ProductModal
          product={detail.product}
          initialPackage={detail.packageId}
          onClose={closeDetail}
          onAvailability={openAvailability}
        />
      )}

      {lead && <LeadForm request={lead} onClose={closeLead} />}
    </>
  )
}
