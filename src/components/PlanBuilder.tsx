import {
  Accessibility,
  ArrowLeft,
  ArrowRight,
  CalendarClock,
  Check,
  ClipboardList,
  FileText,
  HeartHandshake,
  Home,
  LifeBuoy,
  Printer,
  RotateCcw,
  ShieldAlert,
  Sparkles,
  Truck,
  Users,
  Wrench,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import { getResources } from '../data/careGuidance'
import { buildCarePlan } from '../lib/buildCarePlan'
import type { CareNeed, CareRecipient, CareUrgency, PlanAnswers } from '../types'
import { FirstCall } from './FirstCall'
import { ResourceCard } from './ResourceCard'

interface PlanBuilderProps {
  onBack: () => void
  onUrgentHelp: React.MouseEventHandler<HTMLButtonElement>
}

const recipientOptions = [
  { value: 'dementia' as const, title: 'Someone with dementia or Alzheimer’s', description: 'A family caregiver starting point', icon: HeartHandshake },
  { value: 'older-adult' as const, title: 'An older adult', description: 'Usually age 60 or older', icon: Users },
  { value: 'adult-disability' as const, title: 'An adult with a disability', description: 'Support at home or in the community', icon: Accessibility },
  { value: 'unsure' as const, title: 'I’m not sure', description: 'Help me find a starting point', icon: LifeBuoy },
]

const needOptions = [
  { value: 'new-diagnosis' as const, title: 'After a dementia diagnosis', icon: ClipboardList },
  { value: 'respite' as const, title: 'A break or respite', icon: CalendarClock },
  { value: 'daily-care' as const, title: 'Daily care at home', icon: Home },
  { value: 'transportation' as const, title: 'Transportation', icon: Truck },
  { value: 'equipment' as const, title: 'Equipment or supplies', icon: Wrench },
  { value: 'planning' as const, title: 'Benefits or legal planning', icon: FileText },
  { value: 'safety' as const, title: 'I’m worried about safety', icon: ShieldAlert },
]

const urgencyOptions = [
  { value: 'planning' as const, title: 'Planning ahead', description: 'I’m comparing options' },
  { value: 'this-week' as const, title: 'This week', description: 'I need to make progress soon' },
  { value: 'today' as const, title: 'Today', description: 'I need a human starting point now' },
  { value: 'immediate' as const, title: 'Immediate danger', description: 'Someone may not be safe' },
]

export function PlanBuilder({ onBack, onUrgentHelp }: PlanBuilderProps) {
  const [step, setStep] = useState(0)
  const [recipient, setRecipient] = useState<CareRecipient | null>(null)
  const [need, setNeed] = useState<CareNeed | null>(null)
  const [urgency, setUrgency] = useState<CareUrgency | null>(null)

  const completed = step === 3 && recipient && need && urgency
  const answers: PlanAnswers | null = completed ? { recipient, need, urgency } : null
  const plan = answers ? buildCarePlan(answers) : null

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      window.scrollTo({ top: 0, behavior: 'instant' })
      document.getElementById('main-content')?.focus({ preventScroll: true })
    })
    return () => window.cancelAnimationFrame(frame)
  }, [step])

  function reset() {
    setStep(0)
    setRecipient(null)
    setNeed(null)
    setUrgency(null)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const canContinue = (step === 0 && recipient) || (step === 1 && need) || (step === 2 && urgency)

  if (plan) {
    const recommendedResources = getResources(plan.resourceIds)
    return (
      <main className="plan-result-shell" id="main-content" tabIndex={-1}>
        <div className="plan-result__topline">
          <button className="back-button" type="button" onClick={onBack}><ArrowLeft size={17} /> Back to questions</button>
          <span><Sparkles size={15} /> Sample caregiver starting plan</span>
        </div>

        <div className="plan-result-layout">
          <article className="care-plan">
            <div className="care-plan__heading">
              <span>{plan.eyebrow}</span>
              <h1>{plan.title}</h1>
              <p>{plan.summary}</p>
            </div>

            {!plan.urgent && need && <FirstCall need={need} contacts={recommendedResources} />}

            {plan.urgent && (
              <button className="urgent-plan-banner" type="button" onClick={onUrgentHelp}>
                <ShieldAlert size={21} />
                <span><strong>Immediate danger? Call 911 now.</strong>Show urgent contacts</span>
                <ArrowRight size={18} />
              </button>
            )}

            <section className="plan-steps">
              <div className="section-kicker"><span>01</span><h2>Your starting plan</h2></div>
              <ol>
                {plan.steps.map((item, index) => (
                  <li key={item}>
                    <span>{index + 1}</span>
                    <p>
                      {!plan.urgent && need === 'new-diagnosis' &&
                        <strong className="milestone">{['Today', 'Before your next visit', 'When you’re ready'][index]}</strong>}
                      {item}
                    </p>
                  </li>
                ))}
              </ol>
            </section>

            <section className="prepare-list">
              <div className="section-kicker"><span>02</span><h2>Helpful to have ready</h2></div>
              <p>Check off what you have. Print before leaving this plan to keep your list.</p>
              <ul>{plan.prepare.map((item) => <li key={item}><label><input type="checkbox" />{item}</label></li>)}</ul>
            </section>

            <div className="plan-actions">
              <button type="button" onClick={() => window.print()}><Printer size={17} /> Print this plan</button>
              <button type="button" onClick={() => setStep(2)}><ArrowLeft size={17} /> Edit answers</button>
              <button type="button" onClick={reset}><RotateCcw size={17} /> Start over</button>
            </div>
          </article>

          <aside className="plan-resources" aria-label="Recommended Guam resources">
            <div className="sidebar-heading"><span>Your best starting points</span><h2>Who to contact</h2></div>
            {recommendedResources.map((resource) => <ResourceCard key={resource.id} resource={resource} compact />)}
            {need === 'new-diagnosis' && !plan.urgent && <a className="text-link" href="https://www.nia.nih.gov/health/alzheimers-treatment/next-steps-after-alzheimers-diagnosis" target="_blank" rel="noreferrer">National Institute on Aging · Next steps after an Alzheimer’s diagnosis</a>}
            <p className="plan-disclaimer">Sample plan awaiting partner review. It does not determine eligibility or replace professional advice. Confirm current details directly with each organization.</p>
          </aside>
        </div>
      </main>
    )
  }

  return (
    <main className="plan-builder-shell" id="main-content" tabIndex={-1}>
      <button className="back-button" type="button" onClick={onBack}><ArrowLeft size={17} /> Back to ask</button>
      <div className="plan-builder-layout">
        <section className="plan-builder-card">
          <div className="plan-progress" aria-label={`Step ${step + 1} of 3`}>
            <span>Build my plan</span>
            <div>{[0, 1, 2].map((item) => <i key={item} className={item <= step ? 'active' : ''} />)}</div>
            <small>Step {step + 1} of 3</small>
          </div>

          {step === 0 && (
            <fieldset className="plan-question">
              <legend>Who are you supporting?</legend>
              <p>Choose the closest fit. No names needed.</p>
              <div className="plan-option-grid plan-option-grid--two">
                {recipientOptions.map((option) => {
                  const Icon = option.icon
                  return (
                    <button key={option.value} type="button" className={recipient === option.value ? 'selected' : ''} onClick={() => setRecipient(option.value)} aria-pressed={recipient === option.value}>
                      <Icon size={22} /><span><strong>{option.title}</strong><small>{option.description}</small></span>{recipient === option.value && <Check size={17} />}
                    </button>
                  )
                })}
              </div>
            </fieldset>
          )}

          {step === 1 && (
            <fieldset className="plan-question">
              <legend>What feels most important today?</legend>
              <p>One starting point is enough. The plan can include related services afterward.</p>
              <div className="plan-option-grid plan-option-grid--two">
                {needOptions.map((option) => {
                  const Icon = option.icon
                  return (
                    <button key={option.value} type="button" className={need === option.value ? 'selected' : ''} onClick={event => {
                      setNeed(option.value)
                      if (option.value === 'safety') onUrgentHelp(event)
                    }} aria-pressed={need === option.value}>
                      <Icon size={22} /><span><strong>{option.title}</strong></span>{need === option.value && <Check size={17} />}
                    </button>
                  )
                })}
              </div>
            </fieldset>
          )}

          {step === 2 && (
            <fieldset className="plan-question">
              <legend>How soon do you need help?</legend>
              <p>In immediate danger? Call 911 now. You can skip the plan.</p>
              <div className="plan-option-grid">
                {urgencyOptions.map((option) => (
                  <button key={option.value} type="button" className={urgency === option.value ? 'selected' : ''} onClick={event => {
                    setUrgency(option.value)
                    if (option.value === 'immediate') onUrgentHelp(event)
                  }} aria-pressed={urgency === option.value}>
                    <span><strong>{option.title}</strong><small>{option.description}</small></span>{urgency === option.value && <Check size={17} />}
                  </button>
                ))}
              </div>
            </fieldset>
          )}

          <div className="plan-builder-actions">
            <button type="button" className="secondary-button" disabled={step === 0} onClick={() => setStep((current) => Math.max(0, current - 1))}>Back</button>
            <button type="button" className="primary-button" disabled={!canContinue} onClick={() => setStep((current) => Math.min(3, current + 1))}>
              {step === 2 ? 'Create my plan' : 'Continue'} <ArrowRight size={17} />
            </button>
          </div>
        </section>

        <aside className="plan-builder-aside">
          <ClipboardList size={28} />
          <span>About two minutes</span>
          <h2>A small plan is easier to act on than a long directory.</h2>
          <p>This plan uses only three answers. Nothing is sent to a provider. Your choices clear when you start over or reload.</p>
          <button type="button" onClick={onUrgentHelp}><ShieldAlert size={17} /> Skip to urgent help</button>
        </aside>
      </div>
    </main>
  )
}
