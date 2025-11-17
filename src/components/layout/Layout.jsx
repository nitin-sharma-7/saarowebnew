"use server";

import { Suspense } from "react";
import Header from "./Header";
import Footer from "./Footer";

const Layout = ({ children, hideLayout }) => {
  if (hideLayout) return <>{children}</>;
  return (
    <>
      <Suspense fallback={<div className="h-24 bg-gray-100"></div>}>
        <Header />
      </Suspense>
      <main className="pt-[72px] md:pt-[96px]">{children}</main>
      <Footer />
    </>
  );
};

export default Layout;
