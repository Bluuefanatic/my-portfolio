import { experience } from '../data/experience'
import { skills } from '../data/skills'
import styles from './Experience.module.css'

const Experience = ({ profile }) => (
    <section className={styles.section} id="experience" aria-labelledby="experience-title">
        <div className={styles.intro}>
            <h2 id="experience-title">Where I have worked</h2>
            <dl>
                {skills.map((group) => (
                    <div key={group.id}>
                        <dt>{group.title}</dt>
                        <dd>{group.items}</dd>
                    </div>
                ))}
            </dl>
            <a className="btn" href={profile.resumeUrl} download="Joel-Iziren-CV.pdf">Download CV</a>
        </div>
        <div>
            {experience.map((item) => (
                <article key={item.id} className={styles.row}>
                    <h3>{item.place}</h3>
                    <div>
                        <p><strong>{item.role}</strong><br />{item.period}</p>
                        {item.description && <p>{item.description}</p>}
                    </div>
                </article>
            ))}
        </div>
    </section>
)

export default Experience
