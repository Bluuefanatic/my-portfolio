import { useState } from 'react'
import { featuredProjects, moreProjects } from '../data/projects'
import styles from './Work.module.css'

const Preview = ({ project }) => {
    const [isOpen, setIsOpen] = useState(false)
    const isPhone = window.matchMedia('(max-width: 599px)').matches
    const captureImages = project.capture?.[isPhone ? 'phone' : 'wide'] ?? []
    const openLabel = project.embedUrl ? 'Try it here' : 'Scroll through it here'

    return (
        <div className={styles.preview}>
            {isOpen && project.embedUrl && (
                // No allow-popups, allow-top-navigation or allow-forms: visitors stay
                // on this page and cannot send the site's real forms.
                <iframe
                    className={styles.open}
                    src={project.embedUrl}
                    title={`${project.title}, live preview`}
                    sandbox="allow-scripts allow-same-origin"
                    referrerPolicy="no-referrer"
                />
            )}
            {isOpen && project.capture && (
                <div className={styles.open} tabIndex={0} role="region" aria-label={`${project.title}, full page`}>
                    {captureImages.map((image, index) => (
                        <img key={image.src} {...image} loading="lazy" alt={index === 0 ? `Full page capture of ${project.title}` : ''} />
                    ))}
                </div>
            )}
            {!isOpen && (
                <img
                    className={styles.cover}
                    src={`${project.image}-1424.webp`}
                    srcSet={`${project.image}-720.webp 720w, ${project.image}-1424.webp 1424w`}
                    sizes="(min-width: 1000px) 45vw, 92vw"
                    alt={project.imageAlt}
                    width="1424"
                    height="801"
                    loading="lazy"
                />
            )}
            <div>
                <button className="btn" type="button" aria-expanded={isOpen} onClick={() => setIsOpen(!isOpen)}>
                    {isOpen ? 'Close preview' : openLabel}
                </button>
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
