'use client'
import styles from "@/app/styles/projectStyles.module.css"
export default function ProjectComponent() {

    return (
        <div className={styles.projectWrapper} id='projects'>
            <p className={styles.projectSectionTitle}>Projects</p>
            <div className={styles.projectRow}>

                <div className={styles.projectBox}>
                    <img src="/pokeball.png" alt="" className={styles.projectImage}/>
                    <p className={styles.projectTitle}>PokéMatch</p>
                    <p className={styles.projectDescription}>Pokemon matching card game built in React.</p>
                    <div className={styles.buttonRow}>
                        <button onClick={()=>{open("https://github.com/MaxLambertDev/PokeMatch")}} className={styles.githubButton}>GitHub</button>
                        <button onClick={()=>{open("https://maxpokematch.vercel.app/")}} className={styles.demoButton}>Live Demo</button>
                    </div>
                </div>

                <div className={styles.projectBox}>
                    <img src="/membersonly.png" alt="" className={styles.projectImage}/>
                    <p className={styles.projectTitle}>Members Only</p>
                    <p className={styles.projectDescription}>Simple message board website created to demonstrate authentication practices and unique user identification.</p>
                    <div className={styles.buttonRow}>
                        <button onClick={()=>{open("https://github.com/MaxLambertDev/Members_Only/tree/main")}} className={styles.githubButton}>GitHub</button>
                        <button onClick={()=>{open("https://members-only-t456.onrender.com/")}} className={styles.demoButton}>Live Demo</button>
                    </div>
                </div>
            </div>

            <div className={styles.projectRow}>
                <div className={styles.projectBox}>
                    <br />
                    <img src="/cv_PNG30.png" alt="" className={styles.projectImage}/>
                    <p className={styles.projectTitle}>Resume Builder</p>
                    <p className={styles.projectDescription}>Personal resume builder created in React that allows you to input values to create a downloadable resume.</p>
                    <div className={styles.buttonRow}>
                        <button onClick={()=>{open("https://github.com/MaxLambertDev/cv-builder")}} className={styles.githubButton}>GitHub</button>
                        <button onClick={()=>{open("https://cosmiccvbuilder.vercel.app/")}} className={styles.demoButton}>Live Demo</button>
                    </div>
                </div>

                <div className={styles.projectBox}>
                    <img src="/scroll.png" alt="" className={styles.projectImage}/>
                    <p className={styles.projectTitle}>TicketFlow</p>
                    <p className={styles.projectDescription}>Ticket and project management system inspired by Jira. Frontend built in React with a Spring Boot backend.</p>
                    <div className={styles.buttonRow}>
                        <button className={styles.githubButton}>GitHub</button>
                        <button className={styles.demoButton}>Live Demo</button>
                    </div>
                </div>
            </div>
        </div>
    )
}