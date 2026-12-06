import HeroBadgeCentered from "@/components/sections/hero/HeroBadgeCentered";
import GalleryGlassScroll from "@/components/sections/gallery/GalleryGlassScroll";
import AboutCompareLists from "@/components/sections/about/AboutCompareLists";
import PricingHairlineCards from "@/components/sections/pricing/PricingHairlineCards";
import BlogUpdateCards from "@/components/sections/blog/BlogUpdateCards";
import TestimonialLogoCarousel from "@/components/sections/testimonial/TestimonialLogoCarousel";
import ContactFormGlassPhoto from "@/components/sections/contact/ContactFormGlassPhoto";
import StrandField from "@/components/kit/StrandField";
import LoaderStrandRing from "@/components/loaders/LoaderStrandRing";
import { Briefcase, Building2, Globe, LayoutTemplate, Mountain, Rocket, Smartphone, Sparkles, TrendingUp } from "lucide-react";

export default function HomePage() {
  return (
    <>
      <StrandField

      />

      <LoaderStrandRing
        brand="APEX DIGITL"
        introDelay={1.4}
      />

      <div id="hero" data-webild-section="HeroBadgeCentered" data-webild-section-id="HeroBadgeCentered-1" data-section="hero">
        <HeroBadgeCentered
          introDelay={1.4}
          badge={{
            label: "TEXAS",
            text: "Custom website agency in Round Top",
            href: "#about"
          }}
          title="High performance websites built for growth."
          description="APEX DIGITL builds fast, custom websites for ambitious startups and growing brands."
          primaryButton={{
            text: "View packages",
            href: "#pricing"
          }}
          secondaryButton={{
            text: "Start a project",
            href: "#contact"
          }}
          images={[
            {
              imageSrc: "https://img.b2bpic.net/free-photo/hand-hold-mountains-paper-carving-with-nature-background_53876-23300.jpg",
              imageAlt: "hand holding mountain cutout against sky"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/mountain-adventure-peak-climbing-outdoor_53876-30291.jpg",
              imageAlt: "hand holding mountain cutout at sunset"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/blurred-lights-background_23-2148164845.jpg",
              imageAlt: "abstract background of blurred lights"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/still-life-graphic-design-office_23-2151345447.jpg",
              imageAlt: "graphic design office workspace"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/notebook-with-blank-screen_1253-291.jpg",
              imageAlt: "laptop with blank white screen"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/side-view-attractive-hispanic-developer-programming-software-using-computer-while-working-from-home_662251-988.jpg",
              imageAlt: "Side view of attractive Hispanic developer programming software using computer while working from home"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/smart-ai-assistant-displayed-computer-monitor-helping-person-complete-tasks_482257-120544.jpg",
              imageAlt: "Smart AI assistant displayed on computer monitor helping person complete tasks"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/two-company-programming-engineers-analyzing-html-code-standing-front-big-screen-checking-errors-artificial-intelligence-project-programmers-working-machine-learning-software_482257-64407.jpg",
              imageAlt: "Two of company programming engineers analyzing html code standing in front of big screen, checking errors in artificial intelligence project. Programmers working on machine learning software"
            }
          ]}
        />
      </div>

      <div id="product" data-webild-section="GalleryGlassScroll" data-webild-section-id="GalleryGlassScroll-1" data-section="product" data-scene>
        <GalleryGlassScroll
          tag="Agency Features"
          title="High performance sites"
          titleMuted="crafted for growth."
          items={[
            {
              icon: LayoutTemplate,
              title: "Bespoke Design",
              description: "Tailored site architecture crafted specifically to highlight your brand's unique value.",
              imageSrc: "https://img.b2bpic.net/free-photo/ideas-creation-design-process-icon_53876-132253.jpg",
              imageAlt: "Ideas Creation Design Process Icon"
            },
            {
              icon: Smartphone,
              title: "Mobile Responsive",
              description: "Seamless display across all smartphones and tablets with rapid load speeds.",
              imageSrc: "https://img.b2bpic.net/free-photo/vetical-shot-young-female-student-reading-digital-tablet-studying-outdoors-businesswoman-sitti_1258-118036.jpg",
              imageAlt: "Vetical shot of young female student reading on digital tablet studying outdoors businesswoman sitti"
            },
            {
              icon: TrendingUp,
              title: "Search Optimized",
              description: "Strategic metadata and clean code structure built to boost search engine visibility.",
              imageSrc: "https://img.b2bpic.net/free-photo/powerful-female-director-developing-corporate-innovation-plan_482257-124836.jpg",
              imageAlt: "Powerful female director developing corporate innovation plan"
            },
            {
              icon: Sparkles,
              title: "Dynamic Motion",
              description: "Engaging transitions and micro-interactions that captivate your site visitors.",
              imageSrc: "https://img.b2bpic.net/free-photo/side-view-man-working-desk_23-2149930959.jpg",
              imageAlt: "Side view man working at desk"
            },
            {
              icon: Rocket,
              title: "Full Ownership",
              description: "Complete launch setup, domain mapping, and 100% transfer of site ownership.",
              imageSrc: "https://img.b2bpic.net/free-photo/co-working-people-working-together_23-2149328285.jpg",
              imageAlt: "Co-working  people working together"
            }
          ]}
        />
      </div>

      <div id="about" data-webild-section="AboutCompareLists" data-webild-section-id="AboutCompareLists-1" data-section="about">
        <AboutCompareLists
          tag="Our Standard"
          title="Generic websites stall growth."
          titleMuted="We build for performance."
          otherTitle="Standard Agencies"
          otherItems={[
            "Outdated templates with slow turnarounds",
            "Bloated code causing poor performance",
            "No sales focus or conversion strategy",
            "Unclear pricing and unexpected extra fees",
            "Complicated handoffs without true ownership"
          ]}
          brandName="APEX DIGITL"
          brandIcon={Mountain}
          items={[
            "High-performance custom design builds",
            "Ambitious sales and marketing strategy",
            "Full mobile and tablet optimization",
            "Clear flat-rate pricing tiers",
            "Complete website launch and ownership transfer"
          ]}
        />
      </div>

      <div id="pricing" data-webild-section="PricingHairlineCards" data-webild-section-id="PricingHairlineCards-1" data-section="pricing">
        <PricingHairlineCards
          tag="Packages"
          title="Clear tiers,"
          titleMuted="fixed prices."
          primaryButton={{
            text: "Get Started",
            href: "#contact"
          }}
          items={[
            {
              title: "Basic",
              price: "$799",
              unit: "one-time",
              description: "Ideal for small businesses and personal brands needing up to 4 pages.",
              features: [
                "Up to 4 custom pages",
                "Professional template setup",
                "Mobile-friendly design",
                "Contact form and social links",
                "Basic SEO setup",
                "Launch and ownership transfer"
              ]
            },
            {
              title: "Intermediate",
              price: "$1,899",
              unit: "one-time",
              description: "Ideal for established businesses needing up to 8 custom pages.",
              features: [
                "Up to 8 custom pages",
                "Tailored website design",
                "Animations and image galleries",
                "Advanced contact forms",
                "Booking integration",
                "Launch and ownership transfer"
              ]
            },
            {
              title: "Advanced",
              price: "$2,499",
              unit: "one-time",
              description: "Ideal for larger businesses wanting up to 15 pages and e-commerce.",
              features: [
                "Up to 15 custom pages",
                "Advanced animations and blog",
                "Basic e-commerce setup",
                "Booking and custom forms",
                "Priority design revisions",
                "Launch and ownership transfer"
              ]
            }
          ]}
        />
      </div>

      <div id="blog" data-webild-section="BlogUpdateCards" data-webild-section-id="BlogUpdateCards-1" data-section="blog">
        <BlogUpdateCards
          tag="Agency Insights"
          title="Web strategy and growth"
          titleMuted="from our Texas studio."
          secondaryButton={{
            text: "All articles",
            href: "#contact"
          }}
          items={[
            {
              title: "Why fast loading speeds drive local customer conversions",
              description: "How optimizing image compression and code structure doubles form inquiries.",
              category: "Web Performance",
              date: "Nov 14, 2026",
              imageSrc: "https://img.b2bpic.net/free-photo/man-works-computer-night-top-view_169016-17378.jpg",
              imageAlt: "A man works at a computer at night top view",
              href: "#contact"
            },
            {
              title: "Designing mobile layouts that turn visitors into leads",
              description: "Key mobile user interface patterns for small businesses in Texas.",
              category: "UI Design",
              date: "Nov 02, 2026",
              imageSrc: "https://img.b2bpic.net/free-photo/tattooed-hand-drawing-art-work_53876-31701.jpg",
              imageAlt: "Tattooed hand drawing art work",
              href: "#contact"
            },
            {
              title: "Essential SEO foundations every startup needs at launch",
              description: "Simple technical SEO steps that help local brands rank higher.",
              category: "SEO Guide",
              date: "Oct 28, 2026",
              imageSrc: "https://img.b2bpic.net/free-photo/people-working-laptop-meeting_53876-64855.jpg",
              imageAlt: "People working on a laptop in a meeting",
              href: "#contact"
            },
            {
              title: "Choosing between template customization and custom web builds",
              description: "A breakdown of initial investment versus long term branding impact.",
              category: "Strategy",
              date: "Oct 15, 2026",
              imageSrc: "https://img.b2bpic.net/free-photo/group-people-working-website-template_53876-30729.jpg",
              imageAlt: "Group of people working on website template",
              href: "#contact"
            },
            {
              title: "How clear CTA buttons boost conversion rates significantly",
              description: "Strategic placement and copywriting techniques for high performance landing pages.",
              category: "Conversion",
              date: "Sep 29, 2026",
              imageSrc: "https://img.b2bpic.net/free-photo/projected-clothes-fashion-week_329181-14338.jpg",
              imageAlt: "Projected clothes for Fashion Week",
              href: "#contact"
            },
            {
              title: "Launching a modern web presence in under two weeks",
              description: "Our streamlined milestone process from kickoff call to domain transfer.",
              category: "Process",
              date: "Sep 11, 2026",
              imageSrc: "https://img.b2bpic.net/free-photo/teenage-freelance-working-business-tablet_1388-311.jpg",
              imageAlt: "Teenage freelance working business on tablet.",
              href: "#contact"
            }
          ]}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialLogoCarousel" data-webild-section-id="TestimonialLogoCarousel-1" data-section="testimonial">
        <TestimonialLogoCarousel
          tag="Client Trust"
          title="What Our Clients"
          titleMuted="Say About APEX."
          secondaryButton={{
            text: "Start Your Project",
            href: "#contact"
          }}
          testimonials={[
            {
              quote: "APEX DIGITL delivered a professional site that completely transformed our Texas business presence.",
              name: "Natalie Price",
              role: "Founder, Rural Craft",
              company: "Rural Craft",
              icon: Building2
            },
            {
              quote: "Incredible communication and detail. The team truly cared about driving real results for our growth.",
              name: "Daniel Walsh",
              role: "Owner, Oak Ridge",
              company: "Oak Ridge",
              icon: Briefcase
            },
            {
              quote: "The APEX team is fast, highly ambitious, and delivered our custom website right on schedule.",
              name: "Priya Bennett",
              role: "Startup Founder",
              company: "Venture West",
              icon: Rocket
            },
            {
              quote: "APEX made website development effortless. Our new site is clean, modern, and mobile optimized.",
              name: "Ryan Morales",
              role: "Owner, Top Goods",
              company: "Top Goods",
              icon: Globe
            }
          ]}
          labels={{
            previous: "Previous",
            next: "Next"
          }}
        />
      </div>

      <div id="contact" data-webild-section="ContactFormGlassPhoto" data-webild-section-id="ContactFormGlassPhoto-1" data-section="contact">
        <ContactFormGlassPhoto
          title="Ready to build your site?"
          titleMuted="Let's reach your apex today."
          labels={{
            firstName: "First name",
            lastName: "Last name",
            email: "Work email",
            secondaryEmail: "Secondary email",
            company: "Company name",
            message: "Tell us about your website"
          }}
          placeholders={{
            firstName: "Jordan",
            lastName: "Okafor",
            email: "northmassey1234@gmail.com",
            secondaryEmail: "grantkieke01@gmail.com",
            company: "Your business",
            message: "Which tier or custom features do you need?"
          }}
          primaryButton={{
            text: "Send message"
          }}
          note="We reply within 24 hours. Located in Round Top, Texas."
          successText="Thank you! Our team will get back to you within one business day."
          imageSrc="https://img.b2bpic.net/free-photo/view-majestic-3d-eagle_23-2150813554.jpg"
          imageAlt="golden eagle statue on rocks"
          sendingText="Sending..."
          errorText="Something went wrong. Please email northmassey1234@gmail.com or grantkieke01@gmail.com directly."
        />
      </div>
    </>
  );
}
