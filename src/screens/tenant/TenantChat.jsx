import { useEffect, useRef, useState } from 'react'
import { useAuth } from '../../context/AuthContext.jsx'
import Avatar from '../../components/ui/Avatar.jsx'
import Icon from '../../components/ui/Icon.jsx'
import PageHeader from '../../components/ui/PageHeader.jsx'
import Pill from '../../components/ui/Pill.jsx'
import { ALL_CHIPS, LEASE_FAQ, START_CHIPS, matchFaq } from '../../data/leaseFaq.js'
import './TenantChat.css'

const NO_MATCH =
  "I couldn't find that in your lease. Please contact Priya Mehta directly so nothing is missed — or tap a topic below."

export default function TenantChat() {
  const { user } = useAuth()
  const firstName = (user?.name || 'there').split(' ')[0]

  const [messages, setMessages] = useState(() => [
    {
      id: 'greeting',
      from: 'ai',
      text: `Hello ${firstName}! I have your lease for 3B, Sunrise Apartments. Tap a topic below for an exact answer, or type your question.`,
    },
  ])
  const [chips, setChips] = useState(START_CHIPS)
  const [chipMode, setChipMode] = useState('start') // 'start' | 'follow' | 'all'
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const bodyRef = useRef(null)
  const timerRef = useRef(null)
  const idRef = useRef(0)

  useEffect(() => {
    const body = bodyRef.current
    if (body) body.scrollTop = body.scrollHeight
  }, [messages, typing])

  useEffect(() => () => window.clearTimeout(timerRef.current), [])

  const showStartTopics = () => {
    setChips(START_CHIPS)
    setChipMode('start')
  }

  const showAllTopics = () => {
    setChips(ALL_CHIPS)
    setChipMode('all')
  }

  /* send(text) → typed question goes through matchFaq()
     send(null, id) → chip click uses the exact FAQ entry, no guessing */
  const send = (raw, topicId = null) => {
    if (typing) return

    const byTopic = topicId ? LEASE_FAQ[topicId] : null
    const typed = String(raw || '').trim()
    const userText = byTopic ? byTopic.question : typed
    if (!userText) return

    setMessages((current) => [
      ...current,
      { id: `u-${++idRef.current}`, from: 'user', text: userText },
    ])
    setInput('')
    setTyping(true)

    window.clearTimeout(timerRef.current)
    timerRef.current = window.setTimeout(() => {
      const entry = byTopic || matchFaq(typed)
      const reply = entry
        ? {
            id: `a-${++idRef.current}`,
            from: 'ai',
            text: entry.answer,
            section: entry.section,
            sectionTitle: entry.sectionTitle,
            quote: entry.quote,
          }
        : { id: `a-${++idRef.current}`, from: 'ai', text: NO_MATCH }

      setMessages((current) => [...current, reply])

      if (entry) {
        setChips(entry.followUps)
        setChipMode('follow')
      } else {
        setChips(START_CHIPS)
        setChipMode('start')
      }
      setTyping(false)
    }, 850)
  }

  return (
    <div className="page chat-page">
      <PageHeader
        title="Lease assistant"
        subtitle="Ask anything about your tenancy — available 24/7"
        action={
          <Pill tone="mint" dot>
            Grounded in your lease
          </Pill>
        }
      />

      <section className="chat-card">
        <header className="chat-head">
          <span className="chat-head__avatar">
            <Icon name="sparkles" size={18} />
          </span>
          <div className="chat-head__copy">
            <h3>PropEase assistant</h3>
            <p>3B, Sunrise Apartments · Lease v2</p>
          </div>
          <Pill tone="mint" dot>
            AI online
          </Pill>
        </header>

        <div className="chat-body" ref={bodyRef} role="log" aria-live="polite">
          {messages.map((message) => (
            <div key={message.id} className={`msg msg--${message.from}`}>
              {message.from === 'ai' ? (
                <span className="msg__avatar msg__avatar--ai">
                  <Icon name="sparkles" size={14} />
                </span>
              ) : (
                <Avatar initials={user?.initials || 'RS'} size={30} tone="blue" />
              )}
              <div className="msg__bubble">
                {message.text}
                {message.section ? (
                  <details className="cite">
                    <summary className="cite__chip">
                      <Icon name="file" size={11} />
                      Section {message.section} · {message.sectionTitle}
                      <span className="cite__toggle" aria-hidden="true" />
                    </summary>
                    <blockquote className="cite__quote">“{message.quote}”</blockquote>
                  </details>
                ) : null}
              </div>
            </div>
          ))}

          {typing ? (
            <div className="msg msg--ai">
              <span className="msg__avatar msg__avatar--ai">
                <Icon name="sparkles" size={14} />
              </span>
              <div className="msg__bubble msg__bubble--typing" aria-label="Assistant is typing">
                <span />
                <span />
                <span />
              </div>
            </div>
          ) : null}
        </div>

        <div className="chat-suggest" role="group" aria-label="Suggested lease topics">
          {chips.map((id) => (
            <button
              key={id}
              type="button"
              className="suggest"
              onClick={() => send(null, id)}
              disabled={typing}
            >
              {LEASE_FAQ[id].label}
            </button>
          ))}

          {chipMode === 'follow' ? (
            <button
              type="button"
              className="suggest suggest--reset"
              onClick={showAllTopics}
              disabled={typing}
            >
              <Icon name="grid" size={11} />
              All topics
            </button>
          ) : null}

          {chipMode === 'all' ? (
            <button
              type="button"
              className="suggest suggest--reset"
              onClick={showStartTopics}
              disabled={typing}
            >
              <Icon name="grid" size={11} />
              Main topics
            </button>
          ) : null}
        </div>

        <form
          className="chat-foot"
          onSubmit={(event) => {
            event.preventDefault()
            send(input)
          }}
        >
          <input
            className="input chat-foot__input"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder="Ask about your lease..."
            aria-label="Message the lease assistant"
          />
          <button
            type="submit"
            className="chat-send"
            disabled={!input.trim() || typing}
            aria-label="Send message"
          >
            <Icon name="send" size={18} />
          </button>
        </form>
      </section>

      <p className="chat-note">
        <Icon name="lock" size={12} />
        Answers are limited to your lease document. For anything else, contact your owner.
      </p>
    </div>
  )
}
