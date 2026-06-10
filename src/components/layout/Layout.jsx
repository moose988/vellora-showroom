import { useLocation } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'
import './Layout.css'

export default function Layout({ children }) {
  const isHome = useLocation().pathname === '/'

  return (
    <>
      <Header />
      <main className={isHome ? 'main--home' : 'main--default'}>{children}</main>
      <Footer />
    </>
  )
}
