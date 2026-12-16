import { redirect } from 'next/navigation'
import LandingPage from '../../../components/consulting/LandingPage'

export default async function GamePage() {
   
  return (
    <main style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div className="row">
        <div className="col-12">        
          <LandingPage />
        </div>
      </div>
    </main>
  )
}
