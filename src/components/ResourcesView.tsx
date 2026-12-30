import { Search, ShieldCheck, Waypoints } from 'lucide-react'
import { useMemo, useState } from 'react'
import { resources } from '../data/careGuidance'
import type { ResourceTopic } from '../types'
import { ResourceCard } from './ResourceCard'

const filters: Array<'All' | ResourceTopic> = ['All', 'Breaks & care', 'Daily needs', 'Equipment', 'Benefits & planning', 'Transportation', 'Urgent help']

export function ResourcesView() {
  const [filter, setFilter] = useState<(typeof filters)[number]>('All')
  const [query, setQuery] = useState('')

  const visibleResources = useMemo(() => {
    const normalized = query.trim().toLowerCase()
    return resources.filter((resource) => {
      const matchesFilter = filter === 'All' || resource.topics.includes(filter)
      const matchesQuery = !normalized || `${resource.name} ${resource.shortName} ${resource.description} ${resource.category} ${resource.services?.join(' ') ?? ''}`.toLowerCase().includes(normalized)
      return matchesFilter && matchesQuery
    })
  }, [filter, query])

  return (
    <main className="directory-shell" id="main-content" tabIndex={-1}>
      <section className="page-heading">
        <div>
          <span><Waypoints size={16} /> Guam resource directory</span>
          <h1>Find the right door to knock on.</h1>
          <p>Search by need or organization. Open a listing to see what to have ready.</p>
        </div>
        <div className="source-promise">
          <ShieldCheck size={22} />
          <span><strong>Sample directory</strong>Confirm details with each provider. Listings do not imply endorsement.</span>
        </div>
      </section>

      <section className="directory-tools" aria-label="Resource filters">
        <label className="directory-search">
          <Search size={18} />
          <span className="sr-only">Search resources</span>
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search programs or support" />
        </label>
        <div className="filter-row" data-scroll-row="">
          {filters.map((item) => (
            <button key={item} type="button" className={filter === item ? 'active' : ''} aria-pressed={filter === item} onClick={event => {
              setFilter(item)
              event.currentTarget.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'instant' })
            }}>
              {item}
            </button>
          ))}
        </div>
      </section>

      <div className="directory-count" aria-live="polite"><strong>{visibleResources.length}</strong> local starting points</div>
      <section className="resource-grid">
        {visibleResources.map((resource) => <ResourceCard key={resource.id} resource={resource} />)}
        {visibleResources.length === 0 && <p className="empty-state">No resources match that search. <button type="button" className="secondary-button" onClick={() => { setQuery(''); setFilter('All') }}>Clear filters</button></p>}
      </section>
      <p className="directory-disclaimer">Program details can change. Confirm availability, eligibility, hours, and contact information directly with the organization.</p>
    </main>
  )
}
