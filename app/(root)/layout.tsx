import Header from "@/components/shared/header";
import Footer from "@/components/shared/footer";
import { ToastContainer, toast } from 'react-toastify';
import { auth } from "@/auth";



export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const session = await auth()
  return (
    <div className="flex h-screen flex-col">
      <Header/>
      <main className="flex-1 wrapper md:mt-0">
        {children}
      </main>
      <Footer />      
    </div>
  );
}