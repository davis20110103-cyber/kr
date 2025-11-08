import React from 'react'

export default function Flowers() {
  const flowers = [
    { name: 'fig1 (plant)', desc: '' },
    { name: 'fig2 (flower)', desc: '' },
    { name: 'fig3 (leaf)', desc: '' },
    { name: 'fig4 (wood)', desc: '' },
  ]

  return (
    <section id="flowers" className="flowers">
      <h3></h3>
      <div className="flower-list">
        {flowers.map((f, i) => (
          <div key={i} className="flower-card">
            <h4>{f.name}</h4>
            <p>{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}