import { useEffect, useRef, useState, type FormEvent } from 'react'
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail, Send } from 'lucide-react'
import { email, github, linkedin } from '../data'
import Module from './Module'

function EmailChannel() {
  const [message, announce] = useState('')
  useEffect(() => {
    if (!message) return
    const timeout = window.setTimeout(() => announce(''), 3200)
    return () => window.clearTimeout(timeout)
  }, [message])
  async function copy() {
    try {
      await navigator.clipboard.writeText(email)
      announce('Email copied')
    } catch {
      announce('Select the address to copy it manually.')
    }
  }
  return <div className="email-channel">
    <a href={'mailto:'+email}><Mail size={18}/>{email}</a>
    <button type="button" className="square" aria-label="Copy email address" title="Copy email address" onClick={copy}>
      {message==='Email copied' ? <Check size={17}/> : <Copy size={16}/>}
    </button>
    <span role="status">{message}</span>
  </div>
}

export default function Contact() {
  const [status, setStatus] = useState<'idle' | 'pending' | 'error'>('idle')
  const [draft, setDraft] = useState('')
  const pending = useRef<AbortController | null>(null)
  useEffect(() => () => {
    pending.current?.abort()
    pending.current = null
  }, [])
  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (pending.current) return
    for (const field of event.currentTarget.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('[required]')) {
      if (!field.value.trim()) {
        field.setCustomValidity('Please enter more than spaces.')
        field.reportValidity()
        return
      }
    }
    const data = new FormData(event.currentTarget)
    data.set('subject', 'Portfolio enquiry / Sujan S')
    data.set('access_key', 'c7633e56-8f24-4d1a-8777-b42416432c91')
    setDraft('mailto:'+email+'?subject=Portfolio%20enquiry&body='+encodeURIComponent(
      [data.get('name'),data.get('email'),'',data.get('message')].join('\n')))
    setStatus('pending')
    const abort = new AbortController()
    pending.current = abort
    const timeout = window.setTimeout(() => abort.abort(), 20000)
    try {
      const response = await fetch('https://api.web3forms.com/submit', {method:'POST',body:data,signal:abort.signal})
      if (!response.ok || (await response.json()).success !== true) throw Error()
      if (!abort.signal.aborted) {
        setStatus('idle')
        location.assign('/telegram-received.html')
      }
    } catch {
      if (pending.current === abort) setStatus('error')
    } finally {
      clearTimeout(timeout)
      pending.current = null
    }
  }

  return <Module index={9}>
    <div className="contact">
      <div className="channels">
        <h3>Contact Sujan S</h3>
        <div className="links">
          <EmailChannel/>
          <a href={github}><Github size={18}/>GitHub<ArrowUpRight size={15}/></a>
          <a href={linkedin}><Linkedin size={18}/>LinkedIn<ArrowUpRight size={15}/></a>
        </div>
      </div>
      <form onSubmit={send} aria-label="Send Sujan a message" onInput={event => {
        if (event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement) event.target.setCustomValidity('')
        if (status==='error') setStatus('idle')
      }}>
        <input type="checkbox" hidden name="botcheck" tabIndex={-1}/>
        <label>Your name<input name="name" autoComplete="name" required readOnly={status==='pending'} maxLength={100}/></label>
        <label>Email address<input name="email" type="email" autoComplete="email" required readOnly={status==='pending'} maxLength={254}/></label>
        <label>Message<textarea name="message" rows={4} required readOnly={status==='pending'} maxLength={4000}/></label>
        <button className="action primary" disabled={status==='pending'}><Send size={17}/>{status==='pending' ? 'Sending…' : 'Send message'}</button>
        <div role="status" className={status==='pending' ? 'visually-hidden' : status}>{status==='pending' && 'Sending your message…'}{status==='error' && <>Delivery unconfirmed. Try again or <a href={draft}>open your email app</a>.</>}</div>
      </form>
    </div>
  </Module>
}
