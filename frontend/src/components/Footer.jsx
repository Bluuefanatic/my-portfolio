import styles from './Footer.module.css'
import useCurrentYear from '../hooks/useCurrentYear'

const Footer = ({ profile }) => {
    const currentYear = useCurrentYear()

    return (
        <footer className={styles.footer}>
            <span>© {currentYear} {profile.name}, {profile.location}</span>
            <span className={styles.links}>
                <a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a>
                <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
            </span>
        </footer>
    )
}

export default Footer
