'use client';

import HeroGeometric from "@/components/mvpblocks/geometric-hero";
import LoginForm1 from "@/components/mvpblocks/login-form1";
import AnimatedAIChat from "@/components/mvpblocks/ChatUI";

import { useState } from "react";
import AboutUs1 from "@/components/mvpblocks/about-us-1";
import Feature3 from "@/components/mvpblocks/feature-3";
import SimplePricing from "@/components/mvpblocks/simple-pricing";

import TestimonialsMarquee from "@/components/mvpblocks/testimonials-marquee";
import ContactUs1 from "@/components/mvpblocks/contact-us-1";
import Faq3 from "@/components/mvpblocks/faq-3";
import FooterGlow from "@/components/mvpblocks/footer-glow";

export default function Home() {
  const [showLoginForm, setShowLoginForm] = useState(false);
  const [showChatUI, setShowChatUI] = useState(false);


  const handleGetStartedClick = () => {
    setShowLoginForm(true);
  };



  if (showChatUI) {
    return <AnimatedAIChat />;
  }

  if (showLoginForm) {
    return <LoginForm1 onSuccess={() => setShowChatUI(true)} />;
  }

  return (
    <>
      <HeroGeometric onGetStartedClick={handleGetStartedClick} />
      <AboutUs1 />
      <Feature3 />
      <SimplePricing />
      <TestimonialsMarquee />
      <ContactUs1 />
      <Faq3 />
      <FooterGlow />
    </>
  );
}
