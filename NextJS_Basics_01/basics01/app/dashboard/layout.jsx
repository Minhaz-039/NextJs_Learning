import React from "react";

function layout({ children }) {
  return (
    <>
      <div className="text-2xl flex justify-center py-2 px-auto">
        This is a dashboard layout
      </div>
      <ul>
        <li className="text-lg text-blue-500">
          <a href="/dashboard/analytics">Analytics</a>
        </li>
        <li className="text-lg text-blue-500">
          <a href="/dashboard/setting">Settings</a>
        </li>
      </ul>
      {children}
    </>
  );
}

export default layout;
