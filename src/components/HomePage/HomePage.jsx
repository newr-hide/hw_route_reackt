import S from './HomePage.module.css'


export function HomePage() {
    return (
        <article className={S["article"]}>
          <h1 className={S["article__title"]}>Гоночн​ое такси</h1>
          <p className={S["article__paragraph"]}>
            Гоночн​ое такси – отличная возможность насладиться скоростью и мастерством гонщика,
            сидя на месте штурмана, и стать свидетелем настоящего мастерства профессиональных
            инструкторов Сочи Автодрома, в полной мере ощутив крутые виражи на самой современной
            гоночной трассе России.
          </p>
        </article>
      )
}