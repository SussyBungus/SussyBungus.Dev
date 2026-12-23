import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CommandPalette from "@/components/CommandPalette";
import ResumeModal from "@/components/ResumeModal";
import FestiveOverlay from "@/components/FestiveOverlay";

export default function SiteLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <FestiveOverlay />
      <Navbar />
      <CommandPalette />
      <ResumeModal />
      {children}
      <Footer />
    </>
  );
}
