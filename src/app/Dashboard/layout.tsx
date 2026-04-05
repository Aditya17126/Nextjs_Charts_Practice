import Navbar from "@/Components/Navbar/navbar";
import Sidebar from "@/Components/Sidebar/sidebar";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
   <div className="h-screen flex">
      {/* LEFT */}
      <div className="w-[14%] bg-red-200 md:w-[8%] lg:w-[16%] xl:w-[14%] p-4">
        <Sidebar/>
      </div>
      {/* RIGHT */}
      <div className="w-[86%] md:w-[92%] lg:w-[84%] xl:w-[86%] bg-[#F7F8FA] overflow-scroll">
        <Navbar/>
        {children}
      </div>
   </div>
  );
}