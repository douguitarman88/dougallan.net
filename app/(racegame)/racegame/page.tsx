import { redirect } from 'next/navigation'
import Game from '../../../components/DotCardGame'

export default async function GamePage() {
   
  return (
    <main style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div className="row">
        <div className="col-12">        
          <Game />
        </div>
      </div>
    </main>
  )
}
