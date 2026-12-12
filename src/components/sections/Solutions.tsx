import { Icon, type IconName } from '../ui/Icon'
import { SectionHead } from '../ui/SectionHead'

const solutions: {
  number: string
  icon: IconName
  title: string
  lead: string
  outcome: string
}[] = [
  {
    number: '01',
    icon: 'compass',
    title: 'Рассказываем об ассортименте и помогаем определиться.',
    lead: 'Знакомим вас с доступной продукцией и её характеристиками',
    outcome:
      'Вы понимаете, какие варианты можно рассмотреть для своих предпочтений и способов приготовления.',
  },
  {
    number: '02',
    icon: 'store',
    title: 'Открываем для вас кофейню и собственное производство.',
    lead: 'Рассказываем о кофейне, производстве и продукции',
    outcome:
      'Вы можете познакомиться с брендом и получить больше информации о том, какой кофе собираетесь приобрести.',
  },
  {
    number: '03',
    icon: 'handshake',
    title: 'Обсуждаем сотрудничество напрямую.',
    lead: 'Предоставляем информацию о доступном ассортименте, объёмах и условиях поставки',
    outcome:
      'Вы можете оценить предложение и решить, подходит ли оно вашему бизнесу.',
  },
]

export function Solutions() {
  return (
    <section className="section solutions" aria-labelledby="solutions-title">
      <div className="container">
        <SectionHead
          eyebrow="Как мы помогаем"
          title="Знакомьтесь с кофе и выбирайте осознанно"
          titleId="solutions-title"
          lead="Каждой ситуации — понятный следующий шаг: без навязывания и сложных терминов."
        />

        <div className="solution-list">
          {solutions.map((solution, index) => (
            <article
              className="solution"
              key={solution.number}
              data-reveal
              data-reveal-delay={String(index + 1)}
            >
              <div className="solution__meta">
                <span className="solution__number">{solution.number}</span>
                <span className="solution__icon">
                  <Icon name={solution.icon} size={24} />
                </span>
                <span className="solution__tag">К вопросу {solution.number}</span>
              </div>
              <div className="solution__main">
                <h3>{solution.title}</h3>
                <p>{solution.lead}</p>
              </div>
              <div className="solution__outcome">
                <span className="solution__arrow" aria-hidden="true">
                  <Icon name="arrow-right" size={18} />
                </span>
                <div>
                  <span>В результате</span>
                  <p>{solution.outcome}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
