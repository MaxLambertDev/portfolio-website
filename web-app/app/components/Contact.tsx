'use client'
import styles from "@/app/styles/contactStyles.module.css"
export default function ContactComponent() {
    return (
        <div  className={styles.contactWrapper} id='contact'>
            <p className={styles.contactSectionTitle}>Get In Touch</p>
            <p className={styles.subheader}>Feel free to reach out to me on LinkedIn or through email!</p>
            <div className={styles.contactBox}>
                <div className={styles.iconBox}>
                    <div className={styles.contactButton} onClick={()=>{open("https://mail.google.com/mail/?view=cm&fs=1&to=max.lambert429@gmail.com")}}>
                    <p>Max Lambert</p><img src="/Gmail_Logo_512px.png" alt="" />
                    </div>
                    <div className={styles.contactButton} onClick={()=>{open("https://mail.google.com/mail/?view=cm&fs=1&to=max.lambert429@gmail.com")}}>
                        <p>MaxLambertDev</p>
                        <img src="/linkedinsvg.svg" alt="" />
                    </div>
                </div>
            </div>
        </div>
    )
}