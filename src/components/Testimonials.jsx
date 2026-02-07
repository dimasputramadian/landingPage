import { useEffect, useState } from "react"

export default function Testimonials() {
  const [testimonial, setTestimonial] = useState(null)

  useEffect(() => {
    fetch("https://lumoshive-api-furniture.vercel.app/api/testimonials?page=1&limit=1")
      .then(res => res.json())
      .then(data => setTestimonial(data.testimonials[0]))
  }, [])

  if (!testimonial) return null

  return (
    <section className="testimonial">
      <h2>What People Say</h2>

      <div className="testimonial-card">
        <img src={testimonial.image} alt={testimonial.name} />
        <p>"{testimonial.message}"</p>
        <h4>{testimonial.name}</h4>
        <span>{testimonial.title}</span>
      </div>
    </section>
  )
}
