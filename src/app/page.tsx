import type { Metadata } from "next";
import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { CitrynTeam, Onyx } from "@/components/onyx";
import { Closing, Footer, Intro, Questions, SelectedWork } from "@/components/sections";
import { SolutionsIndex } from "@/components/marketing-shell";
import { Services } from "@/components/services";
import { Reveal } from "@/components/ui";
export const metadata: Metadata = { title: "Citryn | ONYX software & managed marketing", description: "Tools to run your business. A team to help it grow. Explore ONYX software your team manages and custom marketing plans managed by Citryn.", alternates: { canonical: "/" } };
export default function Home() {
  return <>
    <a className="skip-link" href="#main">Skip to content</a><Header/>
    <main id="main">
      <Hero/>
      <Reveal><Services introduction={<Intro/>}/></Reveal>
      <Reveal><SelectedWork/></Reveal>
      <CitrynTeam/>
      <Reveal><Onyx/></Reveal>
      <SolutionsIndex/>
      <Reveal><Questions/></Reveal>
      <Reveal><Closing/></Reveal>
    </main>
    <Reveal><Footer/></Reveal>
  </>;
}
