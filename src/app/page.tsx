"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import HeroOverlay from '@/components/sections/hero/HeroOverlay';
import AboutMetric from '@/components/sections/about/AboutMetric';
import ProductCardFour from '@/components/sections/product/ProductCardFour';
import FeatureCardSixteen from '@/components/sections/feature/FeatureCardSixteen';
import MetricCardTwo from '@/components/sections/metrics/MetricCardTwo';
import TestimonialCardTwelve from '@/components/sections/testimonial/TestimonialCardTwelve';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import ContactFaq from '@/components/sections/contact/ContactFaq';
import FooterMedia from '@/components/sections/footer/FooterMedia';
import { Leaf, HandshakeIcon, Zap, Sparkles, Heart, Mail } from 'lucide-react';

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="hover-magnetic"
      defaultTextAnimation="background-highlight"
      borderRadius="soft"
      contentWidth="mediumLarge"
      sizing="largeSmallSizeMediumTitles"
      background="noiseDiagonalGradient"
      cardStyle="layered-gradient"
      primaryButtonStyle="shadow"
      secondaryButtonStyle="radial-glow"
      headingFontWeight="extrabold"
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingOverlay
          brandName="ELEVATE"
          navItems={[
            { name: "Collections", id: "products" },
            { name: "About", id: "about" },
            { name: "Sustainability", id: "sustainability" },
            { name: "Contact", id: "contact" }
          ]}
          button={{
            text: "Shop Now",            href: "#products"
          }}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroOverlay
          title="Elevate Your Wardrobe with Sustainable Style"
          description="Discover timeless, ethically-crafted clothing designed for those who value quality, sustainability, and authentic craftsmanship. Every piece tells a story of responsible manufacturing and premium materials."
          tag="Eco-Conscious Fashion"
          tagIcon={Leaf}
          tagAnimation="slide-up"
          buttons={[
            { text: "Explore Collection", href: "#products" },
            { text: "Learn Our Story", href: "#about" }
          ]}
          buttonAnimation="slide-up"
          imageSrc="http://img.b2bpic.net/free-photo/light-brown-beige-pants-arrangement_23-2148576692.jpg?_wi=1"
          imageAlt="Sustainable fashion collection showcase"
          showBlur={true}
          showDimOverlay={false}
        />
      </div>

      <div id="about" data-section="about">
        <AboutMetric
          title="Crafted with Purpose"
          metrics={[
            { icon: Leaf, label: "Sustainable Materials", value: "100%" },
            { icon: HandshakeIcon, label: "Ethical Production", value: "Global" },
            { icon: Zap, label: "Zero Waste Process", value: "Certified" }
          ]}
          metricsAnimation="slide-up"
          useInvertedBackground={false}
        />
      </div>

      <div id="products" data-section="products">
        <ProductCardFour
          title="Signature Collection"
          description="Handpicked essentials that transcend trends. Each piece is designed to last, made from premium organic and recycled materials."
          tag="New Arrivals"
          tagIcon={Sparkles}
          tagAnimation="slide-up"
          buttons={[
            { text: "View All", href: "#" }
          ]}
          buttonAnimation="slide-up"
          products={[
            {
              id: "tee-natural",              name: "Essential Organic Tee",              price: "$68",              variant: "Natural White",              imageSrc: "http://img.b2bpic.net/free-photo/still-life-spring-wardrobe-switch_23-2150478954.jpg?_wi=1",              imageAlt: "Organic cotton t-shirt"
            },
            {
              id: "linen-pants",              name: "Relaxed Linen Pants",              price: "$129",              variant: "Sage Green",              imageSrc: "http://img.b2bpic.net/free-photo/flat-lay-pigments-made-with-natural-ingredients-arrangement_23-2148734236.jpg?_wi=1",              imageAlt: "Sustainable linen trousers"
            },
            {
              id: "denim-jacket",              name: "Heritage Denim Jacket",              price: "$189",              variant: "Indigo",              imageSrc: "http://img.b2bpic.net/free-photo/beautiful-young-female-wearing-jumpsuit_23-2148880223.jpg?_wi=1",              imageAlt: "Ethical denim jacket"
            }
          ]}
          gridVariant="three-columns-all-equal-width"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="features" data-section="features">
        <FeatureCardSixteen
          title="Why Choose ELEVATE"
          description="We believe in creating clothes that make you feel good—inside and out. Our commitment to sustainability, quality, and ethical practices sets us apart."
          negativeCard={{
            items: [
              "Fast fashion cycles",              "Unknown sourcing",              "Poor working conditions",              "Environmental waste"
            ]
          }}
          positiveCard={{
            items: [
              "Timeless designs",              "Transparent sourcing",              "Fair wages & safe conditions",              "Minimal environmental impact"
            ]
          }}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="sustainability" data-section="sustainability">
        <MetricCardTwo
          title="Our Impact by Numbers"
          description="Transparency matters. Here's what we've achieved together with our community of conscious consumers."
          metrics={[
            { id: "trees", value: "50K+", description: "Trees Planted" },
            { id: "carbon", value: "1000T", description: "Carbon Offset" },
            { id: "waste", value: "95%", description: "Waste Diverted" },
            { id: "community", value: "500+", description: "Artisans Supported" }
          ]}
          gridVariant="bento-grid"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardTwelve
          testimonials={[
            {
              id: "1",              name: "Sarah Johnson",              imageSrc: "http://img.b2bpic.net/free-photo/businessman-smiling-looking-camera_23-2148112827.jpg?_wi=1",              imageAlt: "Sarah Johnson testimonial"
            },
            {
              id: "2",              name: "Michael Chen",              imageSrc: "http://img.b2bpic.net/free-photo/portrait-outdoors-business-man-smiles_23-2148763856.jpg?_wi=1",              imageAlt: "Michael Chen testimonial"
            },
            {
              id: "3",              name: "Emma Rodriguez",              imageSrc: "http://img.b2bpic.net/free-photo/portrait-adult-male-posing_23-2148729642.jpg?_wi=1",              imageAlt: "Emma Rodriguez testimonial"
            },
            {
              id: "4",              name: "David Kim",              imageSrc: "http://img.b2bpic.net/free-photo/portrait-young-successful-businesswoman-suit-cross-arms-chest-smile-look-confident_1258-194088.jpg?_wi=1",              imageAlt: "David Kim testimonial"
            }
          ]}
          cardTitle="Loved by Conscious Consumers"
          cardTag="Every purchase makes a difference"
          cardTagIcon={Heart}
          cardAnimation="slide-up"
          useInvertedBackground={false}
        />
      </div>

      <div id="socialproof" data-section="socialproof">
        <SocialProofOne
          title="Trusted by Sustainability Leaders"
          description="We're proud to collaborate with and be recognized by leading sustainable fashion organizations worldwide."
          names={[
            "Patagonia",            "Everlane",            "Reformation",            "Veja",            "Allbirds",            "Organic Basics",            "Girlfriend Collective"
          ]}
          logos={[
            "http://img.b2bpic.net/free-photo/ecological-toothbrushes-grass_23-2148576692.jpg?_wi=1",            "http://img.b2bpic.net/free-vector/outlet-badge-collection_23-2148057505.jpg?_wi=1",            "http://img.b2bpic.net/free-vector/monochrome-ecology-stickers-collection_23-2150125941.jpg?_wi=1",            "http://img.b2bpic.net/free-vector/logotype_23-2148144447.jpg?_wi=1",            "http://img.b2bpic.net/free-photo/opened-luggage-with-clothes-folded-shoes_23-2148927409.jpg?_wi=1",            "http://img.b2bpic.net/free-vector/hand-drawn-fashion-boutique-template_23-2150728912.jpg?_wi=1",            "http://img.b2bpic.net/free-vector/bpa-free-label-green-flat-style_1017-19664.jpg?_wi=1"
          ]}
          textboxLayout="default"
          useInvertedBackground={false}
          showCard={true}
          speed={40}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactFaq
          ctaTitle="Ready to Shop Sustainably?"
          ctaDescription="Join our community of conscious consumers. Get exclusive access to new collections, sustainability tips, and special offers."
          ctaButton={{
            text: "Start Shopping",            href: "#products"
          }}
          ctaIcon={Mail}
          faqs={[
            {
              id: "1",              title: "What materials do you use?",              content: "We source organic cotton, recycled polyester, linen, and hemp from certified suppliers. All materials are chosen for durability and minimal environmental impact."
            },
            {
              id: "2",              title: "How do you ensure ethical production?",              content: "Every factory we work with is certified for fair wages, safe working conditions, and transparent practices. We conduct regular audits and maintain direct relationships with our manufacturers."
            },
            {
              id: "3",              title: "What's your return policy?",              content: "We offer 30-day returns on unworn items with original tags. We encourage repairs and reselling through our take-back program to extend clothing lifecycles."
            },
            {
              id: "4",              title: "How do you ship your products?",              content: "We use carbon-neutral shipping partners and compostable packaging materials. Every shipment is offset through our reforestation partnership."
            },
            {
              id: "5",              title: "Do you offer size inclusivity?",              content: "Yes! We offer a full range of sizes from XS to 3XL across all collections, because sustainable fashion should be accessible to everyone."
            },
            {
              id: "6",              title: "How can I care for my ELEVATE pieces?",              content: "Most items are machine washable on cold settings. We include detailed care cards with each purchase to help you maintain your clothes and maximize their lifespan."
            }
          ]}
          animationType="slide-up"
          useInvertedBackground={false}
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterMedia
          imageSrc="http://img.b2bpic.net/free-photo/detail-orange-leaf_23-2148211844.jpg?_wi=1"
          imageAlt="ELEVATE sustainable clothing production"
          columns={[
            {
              title: "Shop",              items: [
                { label: "New Arrivals", href: "#products" },
                { label: "Collections", href: "#products" },
                { label: "Sale", href: "#" },
                { label: "Gift Cards", href: "#" }
              ]
            },
            {
              title: "About",              items: [
                { label: "Our Story", href: "#about" },
                { label: "Sustainability", href: "#sustainability" },
                { label: "Transparency", href: "#" },
                { label: "Careers", href: "#" }
              ]
            },
            {
              title: "Support",              items: [
                { label: "Contact Us", href: "#contact" },
                { label: "Shipping Info", href: "#" },
                { label: "Returns", href: "#" },
                { label: "Size Guide", href: "#" }
              ]
            },
            {
              title: "Connect",              items: [
                { label: "Instagram", href: "https://instagram.com" },
                { label: "Facebook", href: "https://facebook.com" },
                { label: "Pinterest", href: "https://pinterest.com" },
                { label: "Newsletter", href: "#" }
              ]
            }
          ]}
          logoText="ELEVATE"
          copyrightText="© 2025 ELEVATE. All rights reserved. | Committed to sustainable fashion."
        />
      </div>
    </ThemeProvider>
  );
}