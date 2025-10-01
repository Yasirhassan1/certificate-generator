import React from "react";
import { Links as footerLink } from "/src/app/data/footerLink"; // Named export
import Link from "next/link";
export default function Footer() {
  return (
    <footer className="bg-gray-800 py-10 px-5">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 text-gray-200">
        {footerLink.map((section, outerInd) => (
          <div key={outerInd}>
            <h3 className="text-lg font-semibold mb-2">{section.title}</h3>
            <ul className="space-y-1">
              {section.links.map((link, innerInd) => (
                <li key={`${outerInd}-${innerInd}`}>
                  <Link
                    href={link.navigationAddress}
                    className={`text-gray-400 hover:underline hover:text-[var(--primaryColor)] ${outerInd}-${innerInd}`}
                  >
                    {link.linkName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </footer>
  );
}
