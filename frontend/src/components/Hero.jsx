import styles from './Hero.module.css'

// Decorative, hidden on phones: a form drawn like a measured design spec.
const SpecCard = () => (
    <div className={styles.spec} role="img" aria-label="A visit booking form marked up with design measurements">
        <div className={styles.across}><i />440<i /></div>
        <div className={styles.card}>
            <div className={styles.cardTop}><b>Schedule a visit</b><em>Fast Lane</em></div>
            <div className={styles.field}>Visitor<span>Ada Example</span></div>
            <div className={styles.pair}>
                <div className={styles.field}>Date<span>12 Jan</span></div>
                <div className={styles.field}>Host<span>You</span></div>
            </div>
            <div className={styles.send}>Send invite</div>
        </div>
        <div className={styles.down}><i />336<i /></div>
        <p className={styles.caption}>Illustration of a design spec, not a live form</p>
    </div>
)

const Hero = ({ profile }) => (
    <section className={styles.hero}>
        <h1>{profile.headline}</h1>
        <div className={styles.lower}>
            <div className={styles.text}>
                <p>{profile.intro}</p>
                <div className="actions">
                    <a className="btn btnSolid" href="#contact">Start a project</a>
                    <a className="btn" href={profile.resumeUrl} download="Joel-Iziren-CV.pdf">Download CV</a>
                </div>
            </div>
            <SpecCard />
        </div>
    </section>
)

export default Hero
