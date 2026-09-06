import styles from "@/app/styles/projectStyles.module.css"
export default function ProjectComponent() {

    return (
        <div className={styles.projectWrapper}>
            <p className={styles.projectSectionTitle}>Projects</p>
            <div className={styles.projectRow}>
                <div className={styles.projectBox}>
                    <p className={styles.projectTitle}>PokéMatch</p>
                </div>
                <div className={styles.projectBox}>
                    <p className={styles.projectTitle}>Members Only</p>
                </div>
            </div>
            <div className={styles.projectRow}>
                <div className={styles.projectBox}>
                    <p className={styles.projectTitle}>Resume Builder</p>
                </div>
                <div className={styles.projectBox}>
                    <p className={styles.projectTitle}>TicketFlow</p>
                </div>
            </div>
        </div>
    )
}