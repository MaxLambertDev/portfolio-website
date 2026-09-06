import styles from "@/app/styles/skillsStyles.module.css"
export default function SkillsComponent() {

    return (
        <div className={styles.skillWrapper}>
            <p className={styles.skillSectionTitle}>Skills</p>
            
            <div className={styles.skillBoxRow}>

            {/* Skill boxes that contain different skillsets */}
            <div className={styles.skillSection}>
                <p className={styles.skillTitle}>Programming Languages</p>
                <div className={styles.skillBox}>
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg" />
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-plain.svg" />
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg" />
                </div>
            </div>
            <div className={styles.skillSection}>
                <p className={styles.skillTitle}>Frontend Development</p>
                <div className={styles.skillBox}>
                    <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg" />
                    <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-plain.svg" />
                    <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vite/vite-original.svg" />          
                    <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg" />
                    <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg" />
                </div>
            </div>
            <div className={styles.skillSection}>
                <p className={styles.skillTitle}>Backend Development</p>
                <div className={styles.skillBox}>        
                    <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/spring/spring-original.svg" />
                    <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg" />
                    <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/fastapi/fastapi-original.svg" />
                </div>
            </div>
            </div>
            <div className={styles.skillBoxRow}>
            <div className={styles.skillSection}>
                <p className={styles.skillTitle}>Database Management</p>
                <div className={styles.skillBox}>
                    <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg" />
                    <img src="https://thumb.wikimedia.org/wikipedia/commons/thumb/7/73/Amazon-Redshift-Logo.svg/1280px-Amazon-Redshift-Logo.svg.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=thumbnail" />
                    <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg" />
                </div>
            </div>
            <div className={styles.skillSection}>
                <p className={styles.skillTitle}>DevOps</p>
                
                <div className={styles.skillBox}>
            <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-original-wordmark.svg" />
            <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg" />
            <img src="/github-142-svgrepo-com.svg" />
                </div>
            </div>
            <div className={styles.skillSection}>
                <p className={styles.skillTitle}>Data Analytics</p>
                <div className={styles.skillBox}>
             <img src="/pandas-svgrepo-com.svg" />
             <img src="/excellogo.png" />
             <img src="/power-bi-2021.png" />

                </div>
            </div>
            
            </div>

        </div>
    )
}