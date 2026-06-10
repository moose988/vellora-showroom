import PageWrapper from '../components/layout/PageWrapper'
import Hero from '../components/home/Hero'
import FeaturedCollections from '../components/home/FeaturedCollections'
import WhyChooseUs from '../components/home/WhyChooseUs'
import Experience from '../components/home/Experience'
import ParallaxBand from '../components/home/ParallaxBand'
import FeaturedProducts from '../components/home/FeaturedProducts'
import GalleryPreview from '../components/home/GalleryPreview'
import Process from '../components/home/Process'
import Testimonials from '../components/home/Testimonials'
import ContactCTA from '../components/home/ContactCTA'

export default function Home() {
  return (
    <PageWrapper>
      <Hero />
      <FeaturedCollections />
      <WhyChooseUs />
      <Experience />
      <ParallaxBand />
      <FeaturedProducts />
      <GalleryPreview />
      <Process />
      <Testimonials />
      <ContactCTA />
    </PageWrapper>
  )
}
