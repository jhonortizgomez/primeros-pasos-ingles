export function EducationOverviewSection() {
  return (
    <section className="section-shell education-overview" id="about" aria-labelledby="overview-title">
      <div className="overview-intro">
        <p className="eyebrow">About the project</p>
        <h2 id="overview-title">Learning English through meaningful digital experiences.</h2>
      </div>
      <div className="overview-panels">
        <article className="overview-panel overview-panel--objective">
          <span className="overview-panel__index">01</span>
          <h3>Meaningful vocabulary</h3>
          <p>
            The project strengthens basic English vocabulary and listening awareness by connecting words with familiar images, oral practice and meaningful cultural contexts from the United States.
          </p>
        </article>
        <article className="overview-panel overview-panel--context">
          <span className="overview-panel__index">02</span>
          <h3>Visual, active learning</h3>
          <p>
            Flashcards combine images, repetition and listening with matching games, friendly challenges and vocabulary hunts. These varied activities make participation more accessible and help students recognize words before using them.
          </p>
        </article>
        <article className="overview-panel overview-panel--audience">
          <span className="overview-panel__index">03</span>
          <h3>Designed with evidence</h3>
          <p>
            The experience was developed for 12 learners aged 8 to 13 at Fundación DANAVE. Their pilot responses supported visual and auditory vocabulary learning and highlighted words that benefit from extra practice, especially in the Christmas section.
          </p>
        </article>
      </div>
    </section>
  );
}