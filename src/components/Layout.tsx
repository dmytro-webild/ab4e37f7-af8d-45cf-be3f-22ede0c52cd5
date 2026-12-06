import { Outlet } from "react-router-dom";
import NavbarHairline from "@/components/navbars/NavbarHairline";
import FooterQuietColumns from "@/components/sections/footer/FooterQuietColumns";
import { Mountain } from "lucide-react";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="default" data-card="glass" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarHairline
          brand="APEX DIGITL"
          logoIcon={Mountain}
          navItems={[
            {
              name: "Services",
              href: "#product"
            },
            {
              name: "About Us",
              href: "#about"
            },
            {
              name: "Pricing",
              href: "#pricing"
            },
            {
              name: "Reviews",
              href: "#testimonial"
            }
          ]}
          primaryButton={{
            text: "Start a Build",
            href: "#contact"
          }}
        />
      </header>
      <main className="flex-grow" data-button="default" data-card="glass" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterQuietColumns
          brand="APEX DIGITL"
          brandIcon={Mountain}
          description="High-performance website development agency based in Round Top, Texas. Building modern digital experiences for ambitious brands."
          columns={[
            {
              title: "Agency",
              items: [
                {
                  label: "About Us",
                  href: "#about"
                },
                {
                  label: "Pricing Tiers",
                  href: "#pricing"
                },
                {
                  label: "Client Reviews",
                  href: "#testimonial"
                },
                {
                  label: "Get in Touch",
                  href: "#contact"
                }
              ]
            },
            {
              title: "Services",
              items: [
                {
                  label: "Basic Website ($799)",
                  href: "#pricing"
                },
                {
                  label: "Intermediate ($1,899)",
                  href: "#pricing"
                },
                {
                  label: "Advanced ($2,499)",
                  href: "#pricing"
                },
                {
                  label: "Website Development",
                  href: "#hero"
                }
              ]
            },
            {
              title: "Contact",
              items: [
                {
                  label: "northmassey1234@gmail.com",
                  href: "mailto:northmassey1234@gmail.com"
                },
                {
                  label: "grantkieke01@gmail.com",
                  href: "mailto:grantkieke01@gmail.com"
                },
                {
                  label: "100 Bauer Rd, Round Top, TX 78954",
                  href: "#contact"
                },
                {
                  label: "Mon-Fri: 9am - 5pm CT",
                  href: "#contact"
                }
              ]
            }
          ]}
          copyright="© 2026 APEX DIGITL. All rights reserved."
        />
      </footer>
    </div>
  );
}
