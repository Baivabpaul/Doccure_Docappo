import Head from "next/head";
import { Geist, Geist_Mono } from "next/font/google";
import styles from "@/styles/Home.module.css";
import Header from "../layout/header/header";
import HeroSection from "../components/herobanner/heroBanner"
import FeatureSection from "../components/facilityavail/facility"
import BookWithUs from "../components/Bookus/bookus"
import FAQSection from "../components/FAQ/FAQ"
import Footer from "../layout/footer/footer"

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export default function Home() {
  return (
    <>
      <Head>
        <title>Doctor Appointment Booking Portal</title>
        <meta name="description" content="Book doctor appointments easily online" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <div className={`${geistSans.variable} ${geistMono.variable}`}>
        <main className={styles.main}>
          <Header/>
          <HeroSection/>
           <BookWithUs/>
          <FeatureSection/>
          <FAQSection/>
          <Footer/>
        </main>
      </div>
    </>
  );
}
