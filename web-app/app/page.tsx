import Image from "next/image";
import styles from "./page.module.css";
import HeaderComponent from "./components/Header";
import BiographyComponent from "./components/Biography";
import ProjectComponent from "./components/Projects";
import ExperienceComponent from "./components/Experience";
import AwardsComponent from "./components/Awards";
import SkillsComponent from "./components/Skills";
import ContactComponent from "./components/Contact";
export default function Home() {
  return (
    <>
    <div className={styles.page}>
      <HeaderComponent/>
      <br></br>
      <br></br>
      <BiographyComponent/>
      <ExperienceComponent/>
      <SkillsComponent/>
      <AwardsComponent/>
      <ProjectComponent/>
      <ContactComponent/>
    </div>
    </>
  );
}
