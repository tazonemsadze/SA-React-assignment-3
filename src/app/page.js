import Image from "next/image";
import styles from "./page.module.css";
import Navbar from "@/components/Navbar/Navbar";
import SectionProducts from "@/components/MainSection/SectionProducts";

export default function Home() {
  return (
    <>
      <div className={styles.container}>
        <Navbar />
        <SectionProducts />
      </div>
    </>
  );
}
