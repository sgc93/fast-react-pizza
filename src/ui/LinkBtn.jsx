import React from "react";
import { Link, useNavigate } from "react-router-dom";

export default function LinkBtn({ children, to }) {
  const navigateTo = useNavigate();
  const className = "text-blue-500 font-semibold text-lg";
  if (to === "-1") {
    return (
      <button className={className} onClick={() => navigateTo(to)}>
        {children}
      </button>
    );
  }
  return (
    <Link to={to} className={className}>
      {children}
    </Link>
  );
}
