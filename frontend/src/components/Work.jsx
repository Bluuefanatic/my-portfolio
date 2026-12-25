import { useState } from 'react'
import { featuredProjects, moreProjects } from '../data/projects'
import styles from './Work.module.css'

const Preview = ({ project }) => {
    const [isLive, setIsLive] = useState(false)

    return (
        <div className={styles.preview}>
            <div className={`${styles.frame} ${isLive ? styles.frameLive : ''}`}>
                {isLive ? (
                    <iframe src={project.url} title={`${project.title}, live site`} />
                ) : (
                    <img src={project.image} alt={project.imageAlt} width="1440" height="810" loading="lazy" />
                )}
            </div>
            <div className="actions">
                {project.embed && (
                    <button className="btn" type="button" onClick={() => setIsLive(!isLive)}>
                        {isLive ? 'Close live site' : 'Try it here'}
                    </button>
                )}
                <a className="btn" href={project.url} target="_blank" rel="noopener noreferrer">Visit site</a>
            </div>
        </div>
    )
}

const Work = () => (
    <section id="work" aria-labelledby="work-title">
        <h2 id="work-title" className={styles.title}>Recent work</h2>
        {featuredProjects.map((project) => (
            <article key={project.id} className={`${styles.band} ${styles[project.tone]}`}>
                <div>
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                    <p className={styles.tech}>{project.tech}</p>
                </div>
                <Preview project={project} />
            </article>
        ))}
        <div className={styles.more}>
            {moreProjects.map((project) => (
                <article key={project.id}>
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                    {project.link && (
                        <a href={project.link.href} target="_blank" rel="noopener noreferrer">{project.link.label}</a>
                    )}
                </article>
            ))}
        </div>
    </section>
)

export default Work
