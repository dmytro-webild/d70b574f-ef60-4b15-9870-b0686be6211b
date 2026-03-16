"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingInline from "@/components/navbar/NavbarLayoutFloatingInline";
import HeroSplitKpi from "@/components/sections/hero/HeroSplitKpi";
import InlineImageSplitTextAbout from "@/components/sections/about/InlineImageSplitTextAbout";
import FeatureCardEight from "@/components/sections/feature/FeatureCardEight";
import ProductCardOne from "@/components/sections/product/ProductCardOne";
import FaqSplitMedia from "@/components/sections/faq/FaqSplitMedia";
import BlogCardOne from "@/components/sections/blog/BlogCardOne";
import ContactText from "@/components/sections/contact/ContactText";
import FooterCard from "@/components/sections/footer/FooterCard";
import { Leaf, CheckCircle, HelpCircle, Newspaper } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="hover-bubble"
      defaultTextAnimation="reveal-blur"
      borderRadius="pill"
      contentWidth="mediumSmall"
      sizing="mediumLarge"
      background="aurora"
      cardStyle="gradient-mesh"
      primaryButtonStyle="shadow"
      secondaryButtonStyle="layered"
      headingFontWeight="medium"
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingInline
          brandName="PM-Kisan Yojana"
          navItems={[
            { name: "About", id: "about" },
            { name: "Benefits", id: "benefits" },
            { name: "Apply", id: "services" },
            { name: "FAQ", id: "faq" }
          ]}
          button={{
            text: "Official Portal",            href: "https://pmkisan.gov.in"
          }}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroSplitKpi
          title="Pradhan Mantri Kisan Samman Nidhi (PM-Kisan)"
          description="Direct income support scheme providing ₹6,000 per year (in three installments) to all eligible farmer families across India. Simple registration, transparent benefits, government-backed security."
          background={{ variant: "radial-gradient" }}
          kpis={[
            { value: "₹6,000", label: "Annual Support per Farmer" },
            { value: "3 Installments", label: "Quarterly Benefits" },
            { value: "Direct Transfer", label: "To Bank Account" }
          ]}
          enableKpiAnimation={true}
          tag="Government Scheme"
          tagIcon={Leaf}
          tagAnimation="slide-up"
          buttons={[
            { text: "Visit Official Portal", href: "https://pmkisan.gov.in" },
            { text: "Check Status", href: "https://pmkisan.gov.in" }
          ]}
          buttonAnimation="slide-up"
          mediaAnimation="opacity"
          imagePosition="right"
        />
      </div>

      <div id="about" data-section="about">
        <InlineImageSplitTextAbout
          heading={[{ type: "text", content: "About PM-Kisan Yojana" }]}
          buttons={[
            { text: "Learn More on Official Site", href: "https://pmkisan.gov.in/aboutUs" }
          ]}
          buttonAnimation="slide-up"
          useInvertedBackground={false}
        />
      </div>

      <div id="features" data-section="features">
        <FeatureCardEight
          title="Key Benefits & Features"
          description="Understanding the PM-Kisan scheme structure and what makes it beneficial for Indian farmers."
          tag="Scheme Details"
          tagIcon={CheckCircle}
          tagAnimation="slide-up"
          features={[
            {
              id: 1,
              title: "₹6,000 Annual Support",              description: "Receive ₹2,000 in three equal installments directly to your registered bank account every financial year.",              imageSrc: "http://img.b2bpic.net/free-photo/portrait-indian-man-bazaar_23-2150913316.jpg"
            },
            {
              id: 2,
              title: "Simple Registration Process",              description: "Easy online and offline registration through PM-Kisan portal. No complex paperwork or hidden charges involved.",              imageSrc: "http://img.b2bpic.net/free-photo/greenhouse-owner-presenting-flowers-options-potential-customer-retailer_158595-7007.jpg"
            },
            {
              id: 3,
              title: "Direct Bank Transfer",              description: "Transparent fund transfer directly to your registered bank account. Complete security and instant verification.",              imageSrc: "http://img.b2bpic.net/free-photo/smiley-woman-holding-tablet-full-shot_23-2149894710.jpg"
            },
            {
              id: 4,
              title: "Government Guaranteed",              description: "Backed by the Ministry of Agriculture. Secure and reliable scheme for all eligible Indian farmers.",              imageSrc: "http://img.b2bpic.net/free-vector/set-six-badges-ready-independence-day_23-2147628562.jpg"
            }
          ]}
          textboxLayout="default"
          useInvertedBackground={true}
        />
      </div>

      <div id="eligibility" data-section="eligibility">
        <ProductCardOne
          title="Eligibility Criteria"
          description="Check if you qualify for PM-Kisan benefits. The scheme has specific eligibility requirements to ensure fair distribution."
          gridVariant="three-columns-all-equal-width"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          products={[
            {
              id: "eligible-1",              name: "Who Can Apply",              price: "Farmer Families",              imageSrc: "http://img.b2bpic.net/free-photo/front-view-senior-couple-garden_23-2148256668.jpg"
            },
            {
              id: "eligible-2",              name: "Land Holding",              price: "Up to 2 Hectares",              imageSrc: "http://img.b2bpic.net/free-photo/man-loading-bunch-folders_1187-3237.jpg"
            },
            {
              id: "eligible-3",              name: "Citizenship",              price: "Indian Farmer",              imageSrc: "http://img.b2bpic.net/free-vector/india-republic-day_23-2147729326.jpg"
            }
          ]}
        />
      </div>

      <div id="services" data-section="services">
        <ProductCardOne
          title="Quick Service Links"
          description="Access all PM-Kisan services directly. Click on any service link below to be redirected to the official PM-Kisan portal."
          gridVariant="two-columns-alternating-heights"
          animationType="opacity"
          textboxLayout="default"
          useInvertedBackground={true}
          products={[
            {
              id: "service-1",              name: "Farmer Registration",              price: "Register Now",              imageSrc: "http://img.b2bpic.net/free-photo/female-freelancer-taking-notes-online-school-webinar-learning-about-business-doing-remote-work-writing-notebook-using-laptop-attend-class-working-remotely-from-home-close-up_482257-48562.jpg"
            },
            {
              id: "service-2",              name: "Check Beneficiary Status",              price: "Track Your Status",              imageSrc: "http://img.b2bpic.net/free-vector/flat-design-join-us-pop-up_23-2149122204.jpg"
            },
            {
              id: "service-3",              name: "Edit Aadhaar Details",              price: "Update Information",              imageSrc: "http://img.b2bpic.net/free-vector/cyber-monday-concept-template_23-2148665047.jpg"
            },
            {
              id: "service-4",              name: "e-KYC Verification",              price: "Complete Verification",              imageSrc: "http://img.b2bpic.net/free-photo/futuristic-touchscreen-security_23-2152001153.jpg"
            },
            {
              id: "service-5",              name: "Check Installment Status",              price: "View Payments",              imageSrc: "http://img.b2bpic.net/free-photo/flat-lay-top-view-office-table-desk-workspace-background_1150-6717.jpg"
            },
            {
              id: "service-6",              name: "Download Documents",              price: "Get Certificates",              imageSrc: "http://img.b2bpic.net/free-photo/agronomist-signing-clipboard_23-2148233485.jpg"
            }
          ]}
        />
      </div>

      <div id="faq" data-section="faq">
        <FaqSplitMedia
          title="Frequently Asked Questions"
          description="Find answers to common questions about PM-Kisan scheme registration, benefits, eligibility, and fund transfers."
          tag="Need Help?"
          tagIcon={HelpCircle}
          tagAnimation="slide-up"
          faqs={[
            {
              id: "1",              title: "How do I register for PM-Kisan?",              content: "You can register online through the official PM-Kisan portal (pmkisan.gov.in) or visit your nearest Common Service Center (CSC). Offline registration is also available at taluka/block agricultural offices. You'll need basic details like land records and bank account information."
            },
            {
              id: "2",              title: "What are the eligibility criteria?",              content: "You must be an Indian farmer with up to 2 hectares of land. Landholding should be in your name as per land records. Non-eligible categories include high-income individuals, government employees, and those earning above certain thresholds. Agricultural workers without land are not eligible."
            },
            {
              id: "3",              title: "How is the ₹6,000 distributed?",              content: "The amount is distributed in three equal installments of ₹2,000 each. These are transferred directly to your registered bank account in December, April, and August months of each financial year."
            },
            {
              id: "4",              title: "How do I check my beneficiary status?",              content: "Visit pmkisan.gov.in, click on 'Beneficiary Status', enter your Aadhaar number or registration number, and verify with OTP. Your status and payment history will be displayed immediately on the portal."
            },
            {
              id: "5",              title: "What if my payment is pending or not credited?",              content: "Check your beneficiary status on the official portal. If payment is pending, ensure your bank details are correct and you've completed e-KYC verification. Contact your nearest CSC or agricultural office for assistance with rejected or delayed payments."
            },
            {
              id: "6",              title: "Can I edit my registered details?",              content: "Yes, you can edit your Aadhaar details, bank account information, and other details through the PM-Kisan portal. Log in with your registered mobile number and follow the edit option. Changes may take time to reflect in the system."
            }
          ]}
          faqsAnimation="slide-up"
          textboxLayout="default"
          mediaAnimation="opacity"
          mediaPosition="right"
          useInvertedBackground={false}
        />
      </div>

      <div id="blog" data-section="blog">
        <BlogCardOne
          title="Latest Updates & News"
          description="Stay informed about PM-Kisan scheme announcements, new guidelines, and important notifications for farmers."
          tag="News"
          tagIcon={Newspaper}
          tagAnimation="slide-up"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={true}
          blogs={[
            {
              id: "1",              category: "Announcement",              title: "New e-KYC Process Launched",              excerpt: "PM-Kisan scheme introduces simplified e-KYC verification process through Aadhaar OTP. All farmers must complete e-KYC verification to ensure continuous benefit eligibility and fund transfers.",              imageSrc: "http://img.b2bpic.net/free-photo/woman-using-smartphone-technology_23-2149263982.jpg",              authorName: "PM-Kisan Team",              authorAvatar: "http://img.b2bpic.net/free-photo/close-up-reporter-preparing-interview_23-2149183571.jpg",              date: "2024-01-15"
            },
            {
              id: "2",              category: "Guide",              title: "How to Check Your Installment Status",              excerpt: "Step-by-step guide to track your PM-Kisan installment status online. Check payment dates, amounts, and transaction history through the official portal in just a few clicks.",              imageSrc: "http://img.b2bpic.net/free-vector/infographic-steps-template-flat-design_23-2148216024.jpg",              authorName: "Farmer Support",              authorAvatar: "http://img.b2bpic.net/free-photo/farmer-examines-field-agronomist-farmer-examines-growth-wheat_1157-39744.jpg",              date: "2024-01-10"
            },
            {
              id: "3",              category: "Update",              title: "December Installment Schedule",              excerpt: "The December installment of PM-Kisan scheme has been scheduled for distribution. Check your registered bank account for the ₹2,000 deposit. Contact your CSC if payment is delayed.",              imageSrc: "http://img.b2bpic.net/free-photo/people-checking-bankbook-isolated-white-table_53876-13386.jpg",              authorName: "Ministry of Agriculture",              authorAvatar: "http://img.b2bpic.net/free-photo/medium-shot-man-working-as-lawyer_23-2151151982.jpg",              date: "2024-01-05"
            },
            {
              id: "4",              category: "Guidance",              title: "Correcting Farmer Details in PM-Kisan",              excerpt: "Learn how to update incorrect bank details, Aadhaar information, or land records in the PM-Kisan system to ensure uninterrupted benefit transfers without rejection or delays.",              imageSrc: "http://img.b2bpic.net/free-photo/unrecognizable-colleagues-looking-pointing-laptop-screen-work-meeting_1098-20274.jpg",              authorName: "PM-Kisan Support",              authorAvatar: "http://img.b2bpic.net/free-vector/call-center-avatar-set_23-2147946173.jpg",              date: "2024-01-01"
            }
          ]}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactText
          text="Need Further Assistance?\n\nThis website is informational in nature and provides guidance about PM-Kisan Yojana. For official registrations, fund transfers, and account management, visit the official PM-Kisan portal at pmkisan.gov.in.\n\nVisit your nearest Common Service Center (CSC) or agricultural office for in-person support, offline registration, or if you face any issues with your application or payment status."
          animationType="entrance-slide"
          buttons={[
            { text: "Official PM-Kisan Portal", href: "https://pmkisan.gov.in" },
            { text: "Find Your CSC", href: "https://pmkisan.gov.in" }
          ]}
          background={{ variant: "radial-gradient" }}
          useInvertedBackground={true}
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterCard
          logoText="PM-Kisan Information Portal"
          copyrightText="© 2024 PM-Kisan Yojana Information Portal | This is an informational guide. Official services available at pmkisan.gov.in"
        />
      </div>
    </ThemeProvider>
  );
}