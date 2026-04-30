'use client'

import MobileNav from "@/components/MobileNav";
import SideBar from "@/components/SideBar";
import Image from "next/image";
import { useSelector } from "react-redux";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { RootState } from "@/app/redux/store"; 

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
    const { loggedInUser } = useSelector((state: RootState) => state.auth);
    const router = useRouter();

   useEffect(() => {
     if (!loggedInUser) {
       router.replace("/sign-in");
     }
   }, [loggedInUser, router]);

  if (!loggedInUser) {
    return null;
  }
  return (
    <main className="flex h-screen w-full font-inter">
      <SideBar user={loggedInUser?.data as User} />
      <div className="flex size-full flex-col  ">
        <div className="root-layout  ">
          <Image
            src="/icons/logo.svg"
            width={30}
            height={30}
            alt="payflow logo"
          />
          <div>
            <MobileNav user={loggedInUser?.data as User} />
          </div>
        </div>
        {children}
      </div>
    </main>
  );
}
