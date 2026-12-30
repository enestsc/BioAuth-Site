import type { Metadata } from "next";
import { Walkthrough } from "@/components/demo/Walkthrough";
import { PageIntro } from "@/components/ProjectUI";

export const metadata: Metadata = { title: "Demo" };

export default function DemoPage() {
  return <div className="site-container content-bottom">
    <PageIntro number="04" label="PRODUCT WALKTHROUGH" title="One change, one fresh check.">BioAuth asks for the face again right before a payout account is changed. This page walks through the mobile application. It does not use your camera or run any biometric analysis.</PageIntro>
    <Walkthrough />
  </div>;
}
