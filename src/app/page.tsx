"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactText from '@/components/sections/contact/ContactText';
import FaqDouble from '@/components/sections/faq/FaqDouble';
import FeatureHoverPattern from '@/components/sections/feature/featureHoverPattern/FeatureHoverPattern';
import FooterMedia from '@/components/sections/footer/FooterMedia';
import HeroSplitDoubleCarousel from '@/components/sections/hero/HeroSplitDoubleCarousel';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import ProductCardThree from '@/components/sections/product/ProductCardThree';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardOne from '@/components/sections/testimonial/TestimonialCardOne';
import TextAbout from '@/components/sections/about/TextAbout';
import { ShieldCheck, Star, Zap } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="text-stagger"
        defaultTextAnimation="reveal-blur"
        borderRadius="pill"
        contentWidth="medium"
        sizing="largeSmall"
        background="none"
        cardStyle="glass-elevated"
        primaryButtonStyle="flat"
        secondaryButtonStyle="radial-glow"
        headingFontWeight="extrabold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingOverlay
      navItems={[
        {
          name: "Home",
          id: "#hero",
        },
        {
          name: "About",
          id: "#about",
        },
        {
          name: "Products",
          id: "#products",
        },
        {
          name: "Contact",
          id: "#contact",
        },
      ]}
      brandName="Apache Roof Tiles"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitDoubleCarousel
      background={{
        variant: "gradient-bars",
      }}
      title="Quality Roofing Solutions for Your Project"
      description="Locally manufactured roof tiles designed for durability, style, and peace of mind. Trusted by contractors and builders for over a decade."
      leftCarouselItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/contrasting-outdoor-texture-design_23-2149756549.jpg",
          imageAlt: "Roofing Tile Factory",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/man-working-with-heavy-wooden-materials_23-2148976280.jpg",
          imageAlt: "Roofing Tile Factory",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/man-sitting-roof_23-2148748778.jpg",
          imageAlt: "Roofing Tile Factory",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/iron-steel-material-storage_1127-3261.jpg",
          imageAlt: "Roofing Tile Factory",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/chinise-building_1417-1695.jpg",
          imageAlt: "Roofing Tile Factory",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/tile-roof-house-home-textures_74190-9990.jpg",
          imageAlt: "Roofing Tile Factory",
        },
      ]}
      rightCarouselItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/thai-style-gold-decoration-concept_53876-23418.jpg",
          imageAlt: "Construction Site",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/low-view-man-working-roof-with-drill_23-2148748773.jpg",
          imageAlt: "Construction Site",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/metallic-iron-textured-abstract-backdrop_23-2148139853.jpg",
          imageAlt: "Construction Site",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/construction-worker-with-hard-hat-building-roof-house_23-2148748846.jpg",
          imageAlt: "Construction Site",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/full-shot-man-working-roof-with-hammer_23-2149343667.jpg",
          imageAlt: "Construction Site",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/simple-gray-wooden-fence-background_23-2148262058.jpg",
          imageAlt: "Construction Site",
        },
      ]}
      buttons={[
        {
          text: "Get a Quote",
          href: "#contact",
        },
        {
          text: "Browse Products",
          href: "#products",
        },
      ]}
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/industrial-worker-indoors-factory-businessman-with-orange-hard-hat-man-blue-shirt_1157-40906.jpg",
          alt: "Industrial worker",
        },
        {
          src: "http://img.b2bpic.net/free-photo/worker-holding-wood-plank-working-furniture-factory-wood-processing-industry_342744-205.jpg",
          alt: "Wood worker",
        },
        {
          src: "http://img.b2bpic.net/free-photo/arrangement-old-objects-antiques-market_23-2148950899.jpg",
          alt: "Antiques market",
        },
        {
          src: "http://img.b2bpic.net/free-photo/pallets-with-stacked-gray-paving-slabs-selective-focus-stack-paving-slabs-warehouse-road-repair-finished-tile-sale-space-text_166373-3193.jpg",
          alt: "Stacked paving slabs",
        },
        {
          src: "http://img.b2bpic.net/free-photo/medium-shot-man-working-roof_23-2149343701.jpg",
          alt: "Roofer working",
        },
      ]}
      avatarText="Trusted by over 500 local building projects."
      marqueeItems={[
        {
          type: "image",
          src: "http://img.b2bpic.net/free-photo/medium-shot-man-working-with-earphones_23-2149343656.jpg",
          alt: "Worker with earphones",
        },
        {
          type: "image",
          src: "http://img.b2bpic.net/free-photo/many-metal-kegs-beer_1398-2537.jpg",
          alt: "Metal kegs",
        },
        {
          type: "image",
          src: "http://img.b2bpic.net/free-photo/construction-site_1203-3121.jpg",
          alt: "Construction site",
        },
        {
          type: "image",
          src: "http://img.b2bpic.net/free-photo/man-working-mdf-boards-warehouse_23-2149384856.jpg",
          alt: "Warehouse mdf",
        },
        {
          type: "image",
          src: "http://img.b2bpic.net/free-photo/man-working-mdf-boards-warehouse_23-2149384865.jpg",
          alt: "Warehouse mdf storage",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <TextAbout
      useInvertedBackground={false}
      tag="About Apache Roof Tiles"
      title="Built on Trust and Local Excellence"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureHoverPattern
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          icon: ShieldCheck,
          title: "Durable Finish",
          description: "High-quality tiles resistant to harsh weather conditions.",
        },
        {
          icon: Zap,
          title: "Fast Turnaround",
          description: "Same-day quotations and quick delivery services.",
        },
        {
          icon: Star,
          title: "Expert Service",
          description: "Reception and staff focused on your building success.",
        },
      ]}
      title="Why Choose Our Roofing"
      description="We combine local manufacturing precision with durable materials to ensure your roof stands the test of time."
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardThree
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="four-items-2x2-equal-grid"
      useInvertedBackground={false}
      products={[
        {
          id: "p1",
          name: "Classic Red Profile",
          price: "Contact for Quote",
          imageSrc: "http://img.b2bpic.net/free-photo/photo-wood-texture-pattern_58702-15608.jpg",
        },
        {
          id: "p2",
          name: "Midnight Slate Style",
          price: "Contact for Quote",
          imageSrc: "http://img.b2bpic.net/free-photo/roof-pattern_74190-4523.jpg",
        },
        {
          id: "p3",
          name: "Terracotta Premium",
          price: "Contact for Quote",
          imageSrc: "http://img.b2bpic.net/free-photo/concrete-building_1127-2031.jpg",
        },
        {
          id: "p4",
          name: "Concrete Grey Standard",
          price: "Contact for Quote",
          imageSrc: "http://img.b2bpic.net/free-photo/full-frame-brick-wall_1359-1135.jpg",
        },
        {
          id: "p5",
          name: "Rustic Brown Tile",
          price: "Contact for Quote",
          imageSrc: "http://img.b2bpic.net/free-photo/old-brown-roof-tile-pattern-background-texture_1150-21736.jpg",
        },
        {
          id: "p6",
          name: "Textured Slate Range",
          price: "Contact for Quote",
          imageSrc: "http://img.b2bpic.net/free-photo/3d-geometric-abstract-twist-background_1048-17023.jpg",
        },
      ]}
      title="Our Roofing Products"
      description="Explore our range of premium, locally manufactured roof tiles suitable for residential and commercial construction projects."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardOne
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="asymmetric-60-wide-40-narrow"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "t1",
          name: "Sarah Johnson",
          role: "Contractor",
          company: "GrowthCo",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/young-successful-architector-smiling-holding-drawings-standing-office-wall_176420-16815.jpg",
        },
        {
          id: "t2",
          name: "Michael Chen",
          role: "Builder",
          company: "InnovateLab",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/shallow-focus-young-female-construction-worker-with-yellow-helmet-daytime_181624-53062.jpg",
        },
        {
          id: "t3",
          name: "David Kim",
          role: "Project Manager",
          company: "StartupXYZ",
          rating: 4,
          imageSrc: "http://img.b2bpic.net/free-photo/young-man-civil-engineer-safety-hat_185193-108959.jpg",
        },
        {
          id: "t4",
          name: "Emily Rodriguez",
          role: "Architect",
          company: "GrowthCo",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/laptop-digitally-generated-paper-logistics-working_1134-928.jpg",
        },
        {
          id: "t5",
          name: "Robert Smith",
          role: "Home Builder",
          company: "BuildRight",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-people-talking-about-construction-project_23-2148269313.jpg",
        },
      ]}
      title="Customer Reviews"
      description="Don't just take our word for it—hear what builders and contractors think about our service."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqDouble
      textboxLayout="default"
      useInvertedBackground={false}
      faqs={[
        {
          id: "f1",
          title: "How long do your tiles last?",
          content: "Our roof tiles are manufactured for high durability and are designed to last for decades.",
        },
        {
          id: "f2",
          title: "Do you provide installation services?",
          content: "While we are a manufacturer, we can provide professional installation recommendations upon request.",
        },
        {
          id: "f3",
          title: "How can I request a quote?",
          content: "You can contact us via phone or through the form on this page for a same-day quotation.",
        },
      ]}
      title="Frequently Asked Questions"
      description="Answers to common queries regarding our roofing materials and services."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="social" data-section="social">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={false}
      names={[
        "Construction Guild",
        "BuildRight Association",
        "Home Pro Network",
        "Certified Roofing Partners",
        "Industrial Standard Corp",
        "Local Supply Group",
        "Elite Roofing Network",
      ]}
      title="Trusted Partners"
      description="We are proud to work with leading construction and building supply partners."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactText
      useInvertedBackground={false}
      background={{
        variant: "gradient-bars",
      }}
      text="Ready to discuss your next roofing project? Contact our professional team today for a fast quotation and reliable supply."
      buttons={[
        {
          text: "Contact Us",
          href: "tel:+2670000000",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterMedia
      imageSrc="http://img.b2bpic.net/free-photo/rows-seats_1398-4403.jpg"
      logoText="Apache Roof Tiles"
      columns={[
        {
          title: "Company",
          items: [
            {
              label: "About Us",
              href: "#about",
            },
            {
              label: "Products",
              href: "#products",
            },
            {
              label: "Contact",
              href: "#contact",
            },
          ],
        },
        {
          title: "Legal",
          items: [
            {
              label: "Privacy Policy",
              href: "#",
            },
            {
              label: "Terms of Service",
              href: "#",
            },
          ],
        },
      ]}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
