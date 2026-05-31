import Header from "@/components/header/Header";
import Sidebar from "@/components/sidebar/Sidebar";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <div className="w-full min-h-screen flex">
        <Sidebar />
        <div className="w-full ml-72 flex flex-col">
          <Header />
          <div className="w-full p-4 lg:p-8">{children}</div>
        </div>
      </div>
    </>
  );
}
