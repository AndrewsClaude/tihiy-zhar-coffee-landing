import { Icon, type IconName } from '../ui/Icon'
import { SectionHead } from '../ui/SectionHead'

const problems: {
  number: string
  icon: IconName
  title: string
  text: string
}[] = [
  {
    number: '01',
    icon: 'question',
    title: 'Не понимаю, какой кофе выбрать.',
    text: 'На полках десятки упаковок, разные названия и описания. Не всегда понятно, чем они отличаются и какой кофе подойдёт именно мне. Не хочется покупать наугад и разочаровываться после первой чашки.',
  },
  {
    number: '02',
    icon: 'shield',
    title: 'Неизвестному производителю трудно доверять.',
    text: 'Вижу интересный кофе от небольшого бренда, но раньше о нём не слышал. Не знаю, кто его производит, что представляет собой продукция и стоит ли вообще пробовать.',
  },
  {
    number: '03',
    icon: 'handshake',
    title: 'Нужен кофе для бизнеса, но непонятно, с чего начать сотрудничество.',
    text: 'Я представляю кофейню, ресторан или офис. Хочу найти поставщика кофе, но не знаю, какие варианты доступны, какие объёмы можно заказать и на каких условиях работает производитель.',
  },
]

export function Problems() {
  return (
    <section className="section problems" aria-labelledby="problems-title">
      <div className="container">
        <SectionHead
          eyebrow="Знакомый выбор"
          title="Сложно найти кофе, который действительно хочется покупать?"
          titleId="problems-title"
          lead="Три ситуации, с которыми сталкиваются покупатели кофе — для дома и для бизнеса."
        />

        <div className="problem-grid">
          {problems.map((problem, index) => (
            <article
              className="problem-card"
              key={problem.number}
              data-reveal
              data-reveal-delay={String(index + 1)}
            >
              <div className="problem-card__top">
                <span className="problem-card__number">{problem.number}</span>
                <span className="problem-card__icon">
                  <Icon name={problem.icon} size={24} />
                </span>
              </div>
              <h3>{problem.title}</h3>
              <p>{problem.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
