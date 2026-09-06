import styles from "@/app/styles/skillsStyles.module.css"
export default function SkillsComponent() {

    return (
        <div className={styles.skillWrapper} id='skills'>
            <p className={styles.skillSectionTitle}>Skills</p>
            
            <div className={styles.skillBoxRow}>

            {/* Skill boxes that contain different skillsets */}
            <div className={styles.skillSection}>
                <p className={styles.skillTitle}>Programming Languages</p>
                <div className={styles.skillBox}>
                <div className={styles.skill}>
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg" />
                <p>Java</p>
                </div>
                <div className={styles.skill}>
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-plain.svg" />
                <p>JavaScript</p>
                </div>
                <div className={styles.skill}>
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg" />
                <p>Python</p>
                </div>
                </div>
            </div>
            <div className={styles.skillSection}>
                <p className={styles.skillTitle}>Frontend Development</p>
                <div className={styles.skillBox}>
                <div className={styles.skill}>
                    <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg" />
                    <p>React</p>
                </div>
                <div className={styles.skill}> 
                    <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-plain.svg" />
                    <p>NextJS</p>
                </div>
                <div className={styles.skill}>
                    <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vite/vite-original.svg" />  
                    <p>Vite</p>        
                </div>
                <div className={styles.skill}>
                    <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg" />
                    <p>HTML</p>
                </div>
                <div className={styles.skill}>
                    <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg" />
                    <p>CSS</p>
                </div>

                </div>
            </div>
            <div className={styles.skillSection}>
                <p className={styles.skillTitle}>Backend Development</p>
                <div className={styles.skillBox}>        
                <div className={styles.skill}>
                    <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/spring/spring-original.svg" />
                    <p>Spring Boot</p>
                </div>
                <div className={styles.skill}>
                    <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg" />
                    <p>NodeJS</p>
                </div>
                <div className={styles.skill}>
                    <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/fastapi/fastapi-original.svg" />
                    <p>FastAPI</p>
                </div>

                </div>
            </div>
            </div>
            <div className={styles.skillBoxRow}>
            <div className={styles.skillSection}>
                <p className={styles.skillTitle}>Database Management</p>
                <div className={styles.skillBox}>
                <div className={styles.skill}>
                    <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg" />
                    <p>PostgreSQL</p>
                </div>
                <div className={styles.skill}>
                    <img src="https://thumb.wikimedia.org/wikipedia/commons/thumb/7/73/Amazon-Redshift-Logo.svg/1280px-Amazon-Redshift-Logo.svg.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=thumbnail" />
                    <p>AWS Redshift</p>
                </div>
                <div className={styles.skill}>
                    <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg" />
                    <p>MySQL</p>
                </div>

                </div>
            </div>
            <div className={styles.skillSection}>
                <p className={styles.skillTitle}>DevOps</p>
                
                <div className={styles.skillBox}>
                <div className={styles.skill}>
                    <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-original-wordmark.svg" />
                    <p>AWS</p>
                </div>
                <div className={styles.skill}>
                    <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg" />
                    <p>Docker</p>
                </div>
                <div className={styles.skill}>
                    <img src="/github-142-svgrepo-com.svg" />
                    <p>Github</p>
                </div>
                </div>
            </div>
            <div className={styles.skillSection}>
                <p className={styles.skillTitle}>Data Analytics</p>
                <div className={styles.skillBox}>
                <div className={styles.skill}>
                    <img src="/pandas-svgrepo-com.svg" />
                    <p>Pandas</p>
                </div>
                <div className={styles.skill}>
                    <img src="/excellogo.png" />
                    <p>Excel</p>
                </div>
                <div className={styles.skill}>
                    <img src="/power-bi-2021.png" />
                    <p>Power BI</p>
                </div>

                </div>
            </div>
            
            </div>

        </div>
    )
}