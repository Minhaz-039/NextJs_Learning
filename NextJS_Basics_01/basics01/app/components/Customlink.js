"use client";
import Link from "next/link";
import React from "react";

function Customlink({ href, children }) {
  return (
    <Link href={href} className="text-blue-500 hover:underline">
      {children}
    </Link>
  );
}

export default Customlink;
