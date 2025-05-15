import React from "react";
import {  LogoIconWhite } from "../../assets/icons";

interface FooterLinkProps {
  href: string;
  children: React.ReactNode;
}

interface FooterSectionProps {
  title: string;
  children: React.ReactNode;
}

const FooterLink: React.FC<FooterLinkProps> = ({ href, children }) => {
  return (
    <li className="mb-2">
      <a
        href={href}
        className="text-sm text-[#DBEAFE] hover:text-white transition-colors"
      >
        {children}
      </a>
    </li>
  );
};

const FooterSection: React.FC<FooterSectionProps> = ({ title, children }) => {
  return (
    <div className="w-full md:w-auto mb-8 md:mb-0">
      <h3 className="text-white text-xl font-semibold mb-4">{title}</h3>
      <ul className="space-y-2">{children}</ul>
    </div>
  );
};

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#1C398E] text-white md:px-6 lg:px-[5rem]">
      <div className="mx-auto px-4 md:px-8 pt-12 pb-6">
        <div className="flex flex-col lg:flex-row">
          {/* Company Info */}
          <div className="w-full lg:w-1/1 mb-8 lg:mb-0 pr-4">
            <div className="mb-6">
              <LogoIconWhite />
            </div>
            <p className="text-base text-[#DBEAFE] mb-6">
              Join thousands of students across Africa who are transforming
              their futures through Digicademic education.
            </p>
            <div className="flex space-x-4">
              <a
                href="#/"
                className="text-white hover:text-white/80 transition-colors"
              >
                <svg
                  width="32"
                  height="32"
                  viewBox="0 0 32 32"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <rect width="32" height="32" rx="16" fill="#353848" />
                  <path
                    d="M32 16C32 7.16479 24.8352 0 16 0C7.16479 0 0 7.16479 0 16C0 24.8352 7.16479 32 16 32C16.094 32 16.1875 31.998 16.2812 31.9963V19.541H12.8438V15.5349H16.2812V12.5869C16.2812 9.16797 18.3684 7.30713 21.4182 7.30713C22.8787 7.30713 24.134 7.41602 24.5 7.4646V11.0378H22.397C20.7378 11.0378 20.4165 11.8264 20.4165 12.9834V15.5349H24.3838L23.8667 19.541H20.4165V31.3818C27.1042 29.4646 32 23.3032 32 16Z"
                    fill="#F1F0EE"
                  />
                </svg>
              </a>
              <a
                href="#/"
                className="text-white hover:text-white/80 transition-colors"
              >
                <svg
                  width="32"
                  height="32"
                  viewBox="0 0 32 32"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <rect width="32" height="32" rx="16" fill="#353848" />
                  <path
                    d="M16 0C7.16479 0 0 7.16479 0 16C0 24.8352 7.16479 32 16 32C24.8352 32 32 24.8352 32 16C32 7.16479 24.8352 0 16 0ZM11.3506 24.1875H7.45386V12.4641H11.3506V24.1875ZM9.40234 10.8633H9.37695C8.06934 10.8633 7.22363 9.96313 7.22363 8.83813C7.22363 7.68774 8.09521 6.8125 9.42822 6.8125C10.7612 6.8125 11.5815 7.68774 11.6069 8.83813C11.6069 9.96313 10.7612 10.8633 9.40234 10.8633ZM25.4014 24.1875H21.5051V17.9158C21.5051 16.3396 20.9409 15.2646 19.531 15.2646C18.4546 15.2646 17.8135 15.9897 17.5317 16.6897C17.4287 16.9402 17.4036 17.2903 17.4036 17.6406V24.1875H13.5071C13.5071 24.1875 13.5581 13.564 13.5071 12.4641H17.4036V14.124C17.9214 13.3252 18.8479 12.189 20.9153 12.189C23.479 12.189 25.4014 13.8645 25.4014 17.4653V24.1875Z"
                    fill="#F1F0EE"
                  />
                </svg>
              </a>
              <a
                href="#/"
                className="text-white hover:text-white/80 transition-colors"
              >
                <svg
                  width="32"
                  height="32"
                  viewBox="0 0 32 32"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <rect width="32" height="32" rx="16" fill="#353848" />
                  <path
                    d="M16 0C7.16479 0 0 7.16479 0 16C0 24.8352 7.16479 32 16 32C24.8352 32 32 24.8352 32 16C32 7.16479 24.8352 0 16 0ZM23.3054 12.4751C23.3125 12.6326 23.3159 12.7908 23.3159 12.9497C23.3159 17.8025 19.6221 23.3984 12.8669 23.3987C10.793 23.3987 8.86304 22.7908 7.23779 21.749C7.52515 21.783 7.81763 21.7998 8.11377 21.7998C9.83447 21.7998 11.418 21.2129 12.675 20.2278C11.0674 20.198 9.71191 19.1362 9.24414 17.677C9.46802 17.72 9.69824 17.7434 9.93433 17.7434C10.2695 17.7434 10.5942 17.6982 10.9028 17.614C9.22241 17.2776 7.95654 15.7925 7.95654 14.0142C7.95654 13.9976 7.95654 13.9827 7.95703 13.9673C8.4519 14.2424 9.01782 14.408 9.62036 14.4265C8.63428 13.7686 7.98608 12.6438 7.98608 11.3696C7.98608 10.6968 8.16797 10.0664 8.4834 9.52368C10.2944 11.7458 13.001 13.2073 16.0532 13.3608C15.9902 13.0918 15.9578 12.8115 15.9578 12.5234C15.9578 10.4961 17.6025 8.85132 19.6306 8.85132C20.687 8.85132 21.6411 9.29785 22.3113 10.0117C23.1479 9.84668 23.9336 9.54102 24.6433 9.12036C24.3687 9.97754 23.7866 10.6968 23.0283 11.1516C23.7712 11.0627 24.4792 10.8657 25.1372 10.5732C24.6458 11.3098 24.0225 11.9568 23.3054 12.4751Z"
                    fill="#F1F0EE"
                  />
                </svg>
              </a>
              <a
                href="#/"
                className="text-white hover:text-white/80 transition-colors"
              >
                <svg
                  width="32"
                  height="32"
                  viewBox="0 0 32 32"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <rect width="32" height="32" rx="16" fill="#353848" />
                  <path
                    fill-rule="evenodd"
                    clip-rule="evenodd"
                    d="M16 0C24.8366 0 32 7.16344 32 16C32 24.8366 24.8366 32 16 32C7.16344 32 0 24.8366 0 16C0 7.16344 7.16344 0 16 0ZM12.4443 9.02344H7.22725V9.32419L8.905 11.3439C9.0685 11.4932 9.154 11.7114 9.13225 11.9312V19.8684C9.184 20.1542 9.091 20.4482 8.89 20.6559L7 22.9464V23.2434H12.3588V22.9427L10.4688 20.6559C10.264 20.4474 10.1672 20.1587 10.2085 19.8684V13.0029L14.9125 23.2472H15.4593L19.504 13.0029V21.1637C19.504 21.3789 19.504 21.4232 19.363 21.5642L17.908 22.9719V23.2734H24.967V22.9727L23.5645 21.5994C23.4415 21.5064 23.3777 21.3504 23.404 21.1989V11.0987C23.3777 10.9464 23.4408 10.7904 23.5637 10.6982L25 9.32419V9.02344H20.0245L16.4785 17.8494L12.4443 9.02344Z"
                    fill="#F1F0EE"
                  />
                </svg>
              </a>
            </div>
          </div>

          {/* Footer Links - using flex to create columns */}
          <div className="w-full lg:w-3/4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Courses Section */}
              <FooterSection title="Courses">
                <FooterLink href="/courses/web-development">
                  Web Development
                </FooterLink>
                <FooterLink href="/courses/data-science">
                  Data Science
                </FooterLink>
                <FooterLink href="/courses/digital-marketing">
                  Digital Marketing
                </FooterLink>
                <FooterLink href="/courses/business">Business</FooterLink>
                <FooterLink href="/courses/design">Design</FooterLink>
              </FooterSection>

              {/* About Section */}
              <FooterSection title="About">
                <FooterLink href="/about/our-story">Our Story</FooterLink>
                <FooterLink href="/about/careers">
                  Careers at Digicademic
                </FooterLink>
                <FooterLink href="/about/blog">Digicademic Blog</FooterLink>
                <FooterLink href="/about/press">Press</FooterLink>
                <FooterLink href="/about/partners">Partners</FooterLink>
              </FooterSection>

              {/* Support Section */}
              <FooterSection title="Support">
                <FooterLink href="/support/help-center">Help Center</FooterLink>
                <FooterLink href="/support/contact-us">Contact Us</FooterLink>
                <FooterLink href="/support/privacy-policy">
                  Privacy Policy
                </FooterLink>
                <FooterLink href="/support/terms-of-service">
                  Terms of Service
                </FooterLink>
                <FooterLink href="/support/accessibility">
                  Accessibility
                </FooterLink>
              </FooterSection>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="divider h-[2px] mt-14"></div>

        {/* Copyright */}
        
          <p className="text-[14px] text-white  my-5 text-center">
            © 2025 Digicademic. All rights reserved.
          </p>
        
      </div>
    </footer>
  );
};

export default Footer;
