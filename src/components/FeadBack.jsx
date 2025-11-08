import React from 'react'

export default function FeadBack() {
  return (
    <section id="feedback" className="feedback">
      <h3>Связаться с нами</h3>
      <form>
        <input type="text" placeholder="Ваше имя" />
        <input type="email" placeholder="Ваш email" />
        <button type="submit">Отправить</button>
      </form>
    </section>
  )
}