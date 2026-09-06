'use client'
import { useEffect, useRef } from "react";
import styles from "@/app/styles/experienceStyles.module.css"
export default function ExperienceComponent() {

    const wrapperRef = useRef<HTMLDivElement | null>(null);
    const progressRef = useRef<HTMLDivElement | null>(null);
    const dotRefs = useRef<(HTMLDivElement | null)[]>([]);
    const timelineRef = useRef<HTMLDivElement | null>(null);
    useEffect(() => {
        const updateTimeline = () => {
            if (!wrapperRef.current || !progressRef.current) return;

            const wrapper = wrapperRef.current;
            const progress = progressRef.current;

            if (!timelineRef.current) return;

            const rect = timelineRef.current.getBoundingClientRect();

            // Point on the screen where the line "draws"
            const viewportMarker = window.innerHeight * 0.5;

            // How far the marker has traveled through the wrapper
            const traveled = viewportMarker - rect.top;

            // Prevent line from going below 0 or past wrapper height
            const progressHeight = Math.max(
                0,
                Math.min(traveled, rect.height)
            );

            progress.style.height = `${progressHeight}px`;
            dotRefs.current.forEach((dot) => {
            if (!dot) return;

            const dotRect = dot.getBoundingClientRect();
            const dotCenter = dotRect.top + dotRect.height / 2;

            if (dotCenter <= viewportMarker) {
                dot.classList.add(styles.timelineDotActive);
            } else {
                dot.classList.remove(styles.timelineDotActive);
            }
        });
        };

        window.addEventListener("scroll", updateTimeline);
        window.addEventListener("resize", updateTimeline);

        updateTimeline();

        return () => {
            window.removeEventListener("scroll", updateTimeline);
            window.removeEventListener("resize", updateTimeline);
        };
    }, []);


    return (
        <>
            <div className={styles.doubleWrapper} id="experience">
                <div className={styles.titleBox} >
                <p className={styles.projectSectionTitle}>Work Experience</p>
                </div>
            </div>
            <div ref={wrapperRef} className={styles.projectWrapper}>
                <div className={styles.timelineColumn}>
                    <div className={styles.timeline} ref={timelineRef}>
                        <div ref={progressRef} className={styles.timelineProgress}></div>
                    </div>
                </div>
                {/* Column that holds all the projects */}
                <div className={styles.projectColumn}>

                    {/* Job one */}
                    <div className={styles.project}>
                        <div ref={(element) => {dotRefs.current[0] = element;}} className={styles.timelineDot}></div>
                        <div className={styles.projectInfo}>
                            <p className={styles.projectTitle}>Lenovo Accelerated Sales Rotational (LASR) Program</p>
                            <p className={styles.company}>@Lenovo</p>
                            <p className={styles.projectDateText}>06/01/2026 - Present</p>
                            <ul className={styles.bulletPoints}>
                                <li>I was selected from a pool of 2,000+ applicants for a 24-person cohort.</li>
                                <li>Worked as a data analyst within the eCommerce business group during the first three months</li>
                                <li>Processed over 11.4M rows of Excel data for reports and Power BI dashboards</li>
                                <li>Automated reporting and data coverage checks using Python</li>
                                <li>Moved into a solutions architect role providing server configurations for clients</li>
                                <li>Learned the server and networking infrastructure in depth to provide clients solutions</li>
                            </ul>
                        </div>
                    </div>

                    {/* Job two */}
                    <div className={styles.project}>
                        <div ref={(element) => {dotRefs.current[1] = element;}} className={styles.timelineDot}></div>
                        <div className={styles.projectInfo}>
                            <p className={styles.projectTitle}>Principal Software Engineer</p>
                            <p className={styles.company}>@SquareScan</p>
                            <div className={styles.projectDate}>
                            <p className={styles.projectDateText}>04/15/2025 - 04/01/2026</p>
                            </div>
                            <ul className={styles.bulletPoints}>
                                <li>Worked as a software engineer laying the foundation for SquareScan, a computer vision powered startup for contractors</li>
                                <li>Developed the front and backend of their mobile app built in React Native</li>
                                <li>Developed the front and backend of their website built in NextJS</li>
                                <li>Created image processing pipelines using Docker & AWS services</li>
                                <li>Integrated security measures, email based verification, and payment methods to the website</li>
                            </ul>
                        </div>

                    </div>
                </div>
            </div>
        </>
    )
}