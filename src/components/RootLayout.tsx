import { Navbar } from './Navbar'
import { Footer } from './Footer'
import { Outlet } from 'react-router-dom'


export default function RootLayout() {
  return (
    <div>
      <Navbar />
      
      <main className='min-h-screen'>
        <Outlet />
      </main>



      <Footer />
      
    </div>
  )
}
