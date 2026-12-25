import styles from './Header.module.css'
import { useTheme } from '../contexts/ThemeContext'

const Header = ({ profile }) => {
    const { theme, toggleTheme } = useTheme()
    const nextTheme = theme === 'dark' ? 'light' : 'dark'

    return (
        <header className={styles.header}>
            <a className={styles.name} href="#main">{profile.name}</a>
            <nav className={styles.nav} aria-label="Main">
                <a href="#work">Work</a>
                <a href="#experience">Experience</a>
                <a href="#contact">Contact</a>
                <button type="button" onClick={toggleTheme} aria-label={`Switch to ${nextTheme} mode`}>
                    {nextTheme === 'dark' ? 'Dark' : 'Light'}
                </button>
            </nav>
        </header>
    )
}

export default Header
