import { useState } from "react"

export default function Subscribe() {
  const [email, setEmail] = useState("")
  const [status, setStatus] = useState("")

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!email.includes("@")) {
      setStatus("Email tidak valid")
      return
    }

    try {
      const res = await fetch(
        "https://lumoshive-api-furniture.vercel.app/api/subscribe",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({ email })
        }
      )

      if (!res.ok) throw new Error()

      setStatus("Berhasil subscribe!")
      setEmail("")
    } catch {
      setStatus("Gagal subscribe")
    }
  }

  return (
    <section className="subscribe">
      <h2>Subscribe Our Newsletter</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={e => setEmail(e.target.value)}
        />
        <button type="submit">Subscribe</button>
      </form>

      {status && <p>{status}</p>}
    </section>
  )
}
