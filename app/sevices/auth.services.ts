import { api } from "@/lib/api";
import { useMutation } from "@tanstack/react-query";
import { signInSuccess } from "../redux/slice/auth.slice";
import { useDispatch } from "react-redux";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

export const useUserSignUp = () => {
  const dispatch = useDispatch();
  const router = useRouter();

  return useMutation({
    mutationKey: ["user-signUp"],
    mutationFn: (data: any) =>
      api("/auth/register", {
        method: "POST",
        body: data,
      }),
    onSuccess: (data) => {
      dispatch(signInSuccess(data));
      toast.success("Sign up successful!");
      console.log(data, "sign up data");
      router.push("/");
    },
    onError: (error: any) => {
      console.log(error, "sign up error");
      toast.error(error?.message ?? "An error occurred");
    },
  });
};

export const useUserSignIn = () => {
  const dispatch = useDispatch();
  const router = useRouter();

  return useMutation({
    mutationKey: ["user-signIn"],
    mutationFn: (data: any) =>
      api("/auth/login", {
        method: "POST",
        body: data,
      }),
    onSuccess: (data) => {
      dispatch(signInSuccess(data));
      toast.success("Sign in successful!");
      console.log(data, "sign in data");
      router.push("/");
    },
    onError: (error: any) => {
      console.log(error, "sign in error");
      toast.error(error?.message ?? "An error occurred");
    },
  });
};