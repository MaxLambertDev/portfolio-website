import styles from "@/app/styles/contactStyles.module.css"
export default function ContactComponent() {
    return (
        <div  className={styles.contactWrapper}>
            <p className={styles.contactSectionTitle}>Get In Touch</p>
            <div className={styles.contactBox}>
                <p>Feel free to reach out to me on LinkedIn or through email</p>
            </div>
        </div>
    )
}