'use client'

import { logOutSuccess } from "@/app/redux/slice/auth.slice";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useDispatch } from "react-redux";

const Footer = ({user, type="desktop"}: FooterProps) => {
 const dispatch = useDispatch();
  const router = useRouter();

    const handleLogOut = async () => {
    try {
      dispatch(logOutSuccess());
      console.log("log out successfully");
      router.replace("/sign-in");
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <>
      <footer className="footer ">
        <div
          className={`${type === "mobile" ? "footer_name-mobile" : "footer_name"}`}
        >
          <p className="text-xl shrink-0 w-full text-center font-bold text-gray-700 ">
            {user?.firstName[0]}
          </p>
        </div>

        <div
          className={`${type === "mobile" ? "footer_email-mobile" : "footer_email"}`}
        >
          <h1 className="text-14 truncate text-gray-700 font-semibold ">
            {user?.firstName} {user?.lastName}
          </h1>

          <p className="text-14 font-normal truncate text-gray-600">
            {user?.email} 
          </p>
        </div>

        <div onClick={handleLogOut}  className={`${type === "mobile" ? "footer_image-mobile" : "footer_image"}`}>
            <Image 
                src="/icons/logout.svg"
                alt="logout icon"
                width={20}
                height={20}
            />
        </div>
      </footer>
    </>
  );
}

export default Footer
