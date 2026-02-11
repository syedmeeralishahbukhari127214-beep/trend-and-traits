"use client";

import React from "react";
import { FaTwitter, FaYoutube, FaFacebookF, FaInstagram } from "react-icons/fa6";
import { MdOutlineEditNote } from "react-icons/md";

export default function Footer() {
  return (
    <footer className="w-full bg-white border-t border-gray-200 font-sans pt-12">
      <div className="max-w-[1600px] mx-auto px-4 lg:px-16">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-6 gap-8 mb-12">
          
          <FooterColumn title="Market">
            <FooterLink href="#"> List</FooterLink>
            <FooterLink href="#"> Real-Time Picks</FooterLink>
            <FooterLink href="#">13F Holdings</FooterLink>
            <FooterLink href="#">Institutional Investors</FooterLink>
          </FooterColumn>

          <FooterColumn title="Insiders">
            <FooterLink href="#">Insider Trades</FooterLink>
            <FooterLink href="#">Insider Cluster</FooterLink>
            <FooterLink href="#">CEO Buys</FooterLink>
            <FooterLink href="#">Insider Penny Stocks</FooterLink>
          </FooterColumn>

          <FooterColumn title="Market & News">
            <FooterLink href="#">Economic Indicators</FooterLink>
            <FooterLink href="#">Buffett Indicator</FooterLink>
            <FooterLink href="#">Yield Curve Today</FooterLink>
            <FooterLink href="#">Latest News</FooterLink>
          </FooterColumn>

          <FooterColumn title="Tools">
            <FooterLink href="#">All-In-One Screener</FooterLink>
            <FooterLink href="#">DCF Calculator</FooterLink>
            <FooterLink href="#">Excel Add-In</FooterLink>
            <FooterLink href="#">30-Year Financials</FooterLink>
          </FooterColumn>

          <FooterColumn title="Company">
            <FooterLink href="#">About Us</FooterLink>
            <FooterLink href="#">Pricing Plans</FooterLink>
            <FooterLink href="#">Contact Us</FooterLink>
            <FooterLink href="#">Privacy Policy</FooterLink>
          </FooterColumn>

          <div className="space-y-6">
            <div className="bg-[#F8F9FA] border border-gray-200 rounded-md p-5">
              <h3 className="text-[#0057B8] font-bold mb-2 text-sm">Survey</h3>
              <p className="text-gray-600 text-[12px] leading-relaxed mb-4">
                Help us learn more about your experiences!
              </p>
              <button className="flex items-center gap-2 border border-gray-300 bg-white px-3 py-1.5 rounded text-xs font-bold">
                <MdOutlineEditNote className="text-lg" /> Take Survey
              </button>
            </div>
            <div className="flex gap-4 text-gray-400">
              <SocialIcon Icon={FaTwitter} />
              <SocialIcon Icon={FaYoutube} />
              <SocialIcon Icon={FaFacebookF} />
              <SocialIcon Icon={FaInstagram} />
            </div>
          </div>
        </div>

        <div className="border-t border-gray-100 py-8">
          <p className="text-gray-400 text-[11px] leading-relaxed">
            TrendnTrades.com is not operated by a broker or a dealer. Under no circumstances does any information represent a recommendation to buy or sell a security. © 2004-2026 TrendnTrades.com, LLC.
          </p>
        </div>
      </div>
      <div className="bg-[#0057B8] py-3 text-center text-white text-xs">
        © 2004-2026 TrendnTrades.com, LLC. All Rights Reserved.
      </div>
    </footer>
  );
}

// Helper components (JavaScript only)
function FooterColumn({ title, children }) {
  return (
    <div>
      <h3 className="text-[#0057B8] font-bold text-[13px] mb-5 uppercase tracking-wider">{title}</h3>
      <ul className="space-y-2">{children}</ul>
    </div>
  );
}

function FooterLink({ href, children }) {
  return (
    <li>
      <a href={href} className="text-gray-500 hover:text-[#0057B8] text-[13px] transition-colors block">
        {children}
      </a>
    </li>
  );
}

function SocialIcon({ Icon }) {
  return (
    <a href="#" className="hover:text-[#0057B8] transition-colors text-lg">
      <Icon />
    </a>
  );
}