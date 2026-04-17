import Navbar from "@/Components/Navbar/navbar";
import SidebarOptimist from "@/Components/Sidebar_Optimist/SidebarOptimist";
import "./dashboard-layout.css";
import Footer from "@/Components/Footer/Footer";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="dashboard-shell">

      <div className="dashboard-navbar">
        <Navbar />
      </div>

      <div className="dashboard-body">

        <div className="dashboard-sidebar-wrapper">
          <SidebarOptimist />
        </div>

        {/* RIGHT CONTENT */}
        <div className="dashboard-content">
          {children}
          <Footer />
        </div>


      </div>


    </div>
  );
}