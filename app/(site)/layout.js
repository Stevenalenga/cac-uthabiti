import Navbar from "@/components/layouts/Header";
import Footer from "@/components/layouts/Footer";

export const metadata = {
  title: "Collaborative Action for Childcare",
  description: "Accelerating quality, affordable childcare for all in Africa",
};

export default function SiteLayout({ children }) {
  return (
    <>
      <Navbar />
        {children}
      <Footer />
    </>
  );
}