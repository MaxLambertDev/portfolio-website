'use client'
import { useEffect, useRef } from "react";
import styles from "@/app/styles/awardsStyles.module.css"
export default function AwardsComponent() {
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
        <div className={styles.doubleWrapper} id='awards'>
            <div className={styles.titleBox}>
                <p className={styles.projectSectionTitle}>Competitions & Awards</p>
            </div>
        <div  ref={wrapperRef} className={styles.awardsWrapper}>

            <div className={styles.timelineColumn}>
                <div className={styles.timeline} ref={timelineRef}>
                    <div ref={progressRef} className={styles.timelineProgress}></div>
                </div>
            </div>
            <div className={styles.projectColumn}>
            {/* Award one */}
            <div className={styles.project}>
                <div ref={(element) => {dotRefs.current[0] = element;}} className={styles.timelineDot}></div>
                <div className={styles.projectInfo}>
                    <p className={styles.projectTitle}>Rainforest Pitch Contest</p>
                    <p className={styles.company}>@University of New Mexico</p>
                    <a href="https://innovations.unm.edu/2025/11/13/2025-fall-rainforest-pitch-competition-winners-announced/" className={styles.articleLink}>Related Article</a>
                    <div className={styles.projectDate}>
                        <p className={styles.projectDateText}>11/13/2025</p>
                    </div>
                    <ul className={styles.bulletPoints}>
                        <li>Presented SquareScan, a mobile app based startup for which I worked as an engineer</li>
                        <li>Won judges choice out of 10+ competitors in a 90 second pitch contest, and was awarded 1900 dollars </li>
                        <li>Learned to perform under pressure, and communicate value propositions clearly</li>
                    </ul>
                </div>

                </div>
                {/* Award Two */}

                    <div className={styles.project}>
                    <div ref={(element) => {dotRefs.current[1] = element;}} className={styles.timelineDot}></div>
                    <div className={styles.projectInfo}>
                        <p className={styles.projectTitle}>2025 Lobo Hackathon </p>
                        <p className={styles.company}>@University of New Mexico</p>
                        <a href="https://innovations.unm.edu/2025/04/14/2025-lobo-hackathon-fast-tracks-ideas-and-awards-19k-in-cash-prizes/" className={styles.articleLink}>Related Article</a>
                        <div className={styles.projectDate}>
                            <p className={styles.projectDateText}>04/11/2025</p>
                        </div>
                        <ul className={styles.bulletPoints}>
                            <li>Presented LoboLibrary, a mobile app designed to unify on campus library services for students</li>
                            <li>Answered Q&A from CEO's and Engineers who served as judges, and was awarded 500 dollars</li>
                            <li>Learned to work across different university departments and handle objections</li>
                        </ul>
                    </div>

                </div>
                {/* Third award */}
                <div className={styles.project}>
                    <div ref={(element) => {dotRefs.current[2] = element;}} className={styles.timelineDot}></div>
                    <div className={styles.projectInfo}>
                        <p className={styles.projectTitle}>Lobo Venture Capital Cup</p>
                        <p className={styles.company}>@University of New Mexico</p>
                        <div className={styles.projectDate}>
                            <p className={styles.projectDateText}>04/26/2026</p>
                        </div>
                        <ul className={styles.bulletPoints}>
                                <li>Competed in a 6 week program, focusing on performing the role of an venture capitalist who is analyzing student startups</li>
                                <li>Placed fourth winning 1000$ and providing funding of over 4000$ towards student startups</li>
                                <li>Learned how to identify feasible investment opportunities</li>
                                <li>Learned to handle business negotiations and the mindset of a venture capitalist</li>
                        </ul>
                    </div>

                </div>
                {/* Fourth award */}
                <div className={styles.project}>
                    <div ref={(element) => {dotRefs.current[3] = element;}} className={styles.timelineDot}></div>
                    <div className={styles.projectInfo}>
                        <p className={styles.projectTitle}>UNM App Contest</p>
                        <p className={styles.company}>@University of New Mexico</p>
                        <div className={styles.projectDate}>
                            <p className={styles.projectDateText}>11/21/2025</p>
                        </div>
                        <ul className={styles.bulletPoints}>
                            <li>Competed in a 6 week app contest program through the University of New Mexico</li>
                            <li>Placed as one of 10 finalists chosen to present their application to judges</li>
                            <li>Spoke with real world engineers to brainstorm and troubleshoot my application</li>
                            <li>Presented a MVP in front of judges and answered Q&A about the feasability and market appeal of the application</li>
                        </ul>
                    </div>

                </div>
            </div>
        </div>
        </div>
    )
}