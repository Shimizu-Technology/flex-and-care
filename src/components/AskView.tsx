import { ArrowRight, Compass, MapPin, Search } from 'lucide-react'
import { useState } from 'react'
import { guidance } from '../data/careGuidance'
import type { Guidance } from '../types'
import { IslandBay } from './IslandBay'

interface AskViewProps {
  onAsk: (question: string) => void
  onChoose: (answer: Guidance) => void
  onBuildPlan: () => void
  initialQuestion: string
}

export function AskView({ onAsk, onChoose, onBuildPlan, initialQuestion }: AskViewProps) {
  const [question, setQuestion] = useState(initialQuestion)
  return (
    <main id="main-content" className="home" tabIndex={-1}>
      <section className="welcome">
        <div>
          <div className="concept-label"><MapPin size={16}/> Dementia care on Guam</div>
          <h1>Caregiving is hard.<br/><em>Finding help shouldn’t be.</em></h1>
          <p>Not sure where to begin? Answer three questions to find a first step, a local contact and what to say when you call.</p>
          <button type="button" className="guided-entry" onClick={onBuildPlan}>
            <Compass size={21}/> Build a simple caregiver plan <ArrowRight size={20}/>
          </button>
          <small>About 2 minutes · No account needed</small>
        </div>
        <IslandBay/>
      </section>
      <section className="home-topics">
        <form className="ask-box" onSubmit={event => {
          event.preventDefault()
          if (question.trim()) onAsk(question)
        }}>
          <label htmlFor="care-question">What do you need help with today?</label>
          <div className="ask-box__field">
            <input id="care-question" value={question} onChange={event => setQuestion(event.target.value)}
              placeholder="Try “respite” or “diapers”" autoComplete="off" maxLength={320}/>
            <button type="submit" disabled={!question.trim()}><Search size={18}/>Search topics</button>
          </div>
          <p>Search sample articles by keyword. Leave out names and personal details. For emergencies, call 911.</p>
        </form>
        <div className="suggested-questions">
          <h2>Common questions</h2>
          {guidance.map(item =>
            <button key={item.id} type="button" onClick={() => onChoose(item)}>
              {item.question}<ArrowRight size={17}/>
            </button>
          )}
        </div>
      </section>
    </main>
  )
}
