'use client'
import styles from "../styles/biographyStyles.module.css"
import Typewriter from "./Typewriter"
export default function BiographyComponent() {
    
    return (<>
        <div className={styles.bioPageWrapper} id="biography">
        <div className={styles.biographyWrapper}>
        <img className={styles.headshot} src="/headshot.jpeg" alt="" />
        {/* Bolded title, with rotating titles through the typewriter component */}
        <p className={styles.biographyTitle}>Hello, my name is <strong>Max Lambert</strong>. I am a{" "}<Typewriter className={styles.typewriterText} /></p>
         {/* Subheader */}
        <p className={styles.subheader}>{`BBA Management Information Systems 🎓   •   Software Engineer 👨‍💻   •   Always Learning 🧠`}</p>
        
        {/* Socials */}


        </div>
                <div className={styles.socialWrapper}>        
            <p className={styles.socialHeader}>Connect With Me</p>
            <div className = {styles.socialBox}>
            <img onClick={()=>{open("https://www.linkedin.com/in/max-dev-lambert/")}} className={styles.socialIcon} src="/linkedinsvg.svg" alt="" />
            <img onClick={()=>{open("https://github.com/maxlambertdev/")}} className={styles.socialIcon} src="/githubsvg.svg" alt="" />
            <img onClick={()=>{open("https://leetcode.com/u/maxlambertdev/")}} className={styles.socialIcon} src="/leetsvg.svg" alt="" />
            </div>
        </div>
        </div>
        {/* BR for breathability */}
        
       
        </>
    )
}