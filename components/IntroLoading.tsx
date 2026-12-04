"use client";

import LoadingSvg from "./LoadingSvg";

export function IntroLoading() {
  return (
    <div className="fixed w-screen h-screen bg-inherit grid place-items-center">
      <LoadingSvg />
    </div>
  );
}
