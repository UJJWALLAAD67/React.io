import Header from './components/Header'
import Footer from './components/Footer'
import { Outlet } from 'react-router-dom'

export default function App() {
  return (
    <div className='flex flex-col justify-between min-h-screen'>
     <Header/>
      <Outlet />
      <Footer />
    </div>
  )
}
