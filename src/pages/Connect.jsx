import { useEffect, useRef, useState } from 'react'

// The sign-in answer stays in this browser: it is shown for copying and removed from the address bar.
export default function Connect() {
  const [answer, setAnswer] = useState({})
  const [note, setNote] = useState('')
  const box = useRef(null)

  useEffect(() => {
    if (!location.search) return
    const query = new URLSearchParams(location.search)
    const address = location.href
    history.replaceState(null, '', location.pathname)
    // eslint-disable-next-line react-hooks/set-state-in-effect -- the address is only known in the browser
    if (query.get('code') && query.get('state')) setAnswer({ address })
    else if (query.get('error')) setAnswer({ error: query.get('error_description') || query.get('error') })
  }, [])

  async function copy() {
    try {
      await navigator.clipboard.writeText(answer.address)
      setNote('Copied. Go back to the studio and paste it.')
    } catch {
      box.current.select()
      setNote('Press Ctrl+C to copy.')
    }
  }

  return (
    <main className="wrap">
      <article className="doc">
        <h1>Finish connecting</h1>
        {answer.address && (
          <>
            <p className="date">You signed in. Copy this address into the studio on your computer.</p>
            <ol>
              <li>Click <strong>Copy address</strong>.</li>
              <li>Go back to the studio.</li>
              <li>Paste it under <strong>Finish connecting</strong> and click <strong>Finish</strong>.</li>
            </ol>
            <label htmlFor="address">Address to copy</label>
            <textarea id="address" ref={box} readOnly spellCheck="false" value={answer.address} />
            <button className="button" type="button" onClick={copy}>Copy address</button>
            <p role="status">{note}</p>
            <p>The code works once and only for a short time. Do not send it to anyone.</p>
          </>
        )}
        {answer.error && (
          <>
            <p className="date">The account was not connected. The platform answered: <strong>{answer.error}</strong></p>
            <p>Go back to the studio and try again.</p>
          </>
        )}
        {!answer.address && !answer.error && (
          <p className="date">This page is used after you sign in on TikTok or Facebook. To begin, open <strong>Connected accounts</strong> in the studio on your computer.</p>
        )}
      </article>
    </main>
  )
}
