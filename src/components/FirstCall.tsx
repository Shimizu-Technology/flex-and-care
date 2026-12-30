import { useState } from 'react'
import { ChevronDown, Phone } from 'lucide-react'
import type { CareNeed, Resource } from '../types'

export function CallLink({ resource }: { resource: Resource }) {
  if (!resource.phone) return null
  const digits = resource.phone.replace(/\D/g, '')
  const number = digits.length === 10 ? '+1' + digits : digits
  return <a className="call-link" href={'tel:' + number} aria-label={`Call ${resource.shortName} at ${resource.phone}`}>
    <Phone size={16} aria-hidden="true"/>{resource.phone}
  </a>
}

const openings: Record<Exclude<CareNeed, 'safety'>, string> = {
  'new-diagnosis': 'Someone in my family was just diagnosed with dementia. I’m helping with their care here on Guam. Could you walk me through the first step?',
  respite: 'I’m caring for a family member and need a break. What options are there for someone to take over for a few hours?',
  'daily-care': 'We need help with everyday tasks at home. Could we talk about what services might be available?',
  transportation: 'My family member needs help getting to appointments. How do we find out if paratransit would work for them?',
  equipment: 'I’m looking for equipment to use at home. Can you help me find a device to try, or tell me where to ask about supplies?',
  planning: 'I’m trying to make sense of benefits and planning for a family member. Who can help me understand our options?',
}

interface FirstCallProps {
  need: CareNeed
  contacts: Resource[]
}

export function FirstCall({ need, contacts }: FirstCallProps) {
  const [expanded, setExpanded] = useState(false)
  const [first, backup] = contacts
  if (need === 'safety' || !first) return null
  return (
    <section className="warm-handoff">
      <div className="first-contact">
        <div>
          <span>A place to start</span>
          <h2>{first.shortName}</h2>
        </div>
        <CallLink resource={first} />
      </div>
      <button type="button" aria-expanded={expanded} aria-controls="call-script" onClick={() => setExpanded(!expanded)}>
        Prepare for a support call <ChevronDown size={18}/>
      </button>
      <div id="call-script" className={expanded ? 'script open' : 'script'}>
        <h3>What you could say</h3>
        <blockquote>“Hi. {openings[need]}”</blockquote>
        <ul>
          <li>Who qualifies, and is there a cost or a waiting list?</li>
          <li>What should I have ready, and who should I follow up with?</li>
        </ul>
        {backup && <p>If you can’t reach them, try {backup.shortName} <CallLink resource={backup} /></p>}
        <p className="paper-notes">Who I spoke with ___________________ &nbsp; Next call ________________</p>
      </div>
    </section>
  )
}
