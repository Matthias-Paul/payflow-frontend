"use client";

import Image from "next/image";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { authFormSchema, signInFormSchema } from "@/lib/utils";
import CustomInput from "@/components/CustomInput";
import { Button } from "@/components/ui/button";
import { FieldGroup } from "@/components/ui/field";
import { Loader2 } from "lucide-react";
import { useUserSignIn, useUserSignUp } from "@/app/sevices/auth.services";

type AuthFormValues = z.infer<typeof authFormSchema>;

const AuthForm = ({ type }: AuthFormProps) => {
  const user = null;
  const formSchema = type === "sign-in" ? signInFormSchema : authFormSchema;
  const { mutate: signUp, isPending: signUpPending } = useUserSignUp();
  const { mutate: signIn, isPending: signInPending } = useUserSignIn();


  const form = useForm<AuthFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      address1: "",
      city: "",
      state: "",
      postalCode: "",
      dateOfBirth: "",
      ssn: "",
      email: "",
      password: "",
    },
  });

  const onSubmit = (data: AuthFormValues) => {
    if (type === "sign-up") {
      signUp(data);
    } else {
      signIn({ email: data.email, password: data.password });
    }
  };

  return (
    <section className="auth-form">
      <header className="flex flex-col gap-5 md:gap-8">
        <Link href="/" className="flex cursor-pointer items-center gap-1">
          <Image
            src="/icons/logo.svg"
            width={34}
            height={34}
            alt="payflow logo"
          />
          <h1 className="text-26 font-ibm-plex-serif font-bold text-black-1">
            PayFlow
          </h1>
        </Link>

        <div className="flex flex-col gap-1 md:gap-3">
          <h1 className="text-24 lg:text-34 font-semibold text-gray-900">
            {user ? "Link Account" : type === "sign-in" ? "Sign In" : "Sign Up"}
          </h1>
          <p className="text-16 text-gray-600 font-normal">
            {user
              ? "Link your account to get started"
              : "Please enter your details"}
          </p>
        </div>
      </header>

      {user ? (
        <div className="flex flex-col gap-4">{/* Plaid link */}</div>
      ) : (
        <form
          id="auth-form"
          onSubmit={form.handleSubmit(onSubmit)}
          className="flex flex-col gap-5"
        >
          <FieldGroup>
            {type === "sign-up" && (
              <>
                <div className="flex flex-col sm:flex-row w-full justify-between  ">
                  <CustomInput<AuthFormValues>
                    form={form}
                    name="firstName"
                    label="First Name"
                    placeholder="Enter your first name"
                    type="text"
                    autoComplete="text"
                  />

                  <CustomInput<AuthFormValues>
                    form={form}
                    name="lastName"
                    label="Last Name"
                    placeholder="Enter your last name"
                    type="text"
                    autoComplete="text"
                  />
                </div>

                <CustomInput<AuthFormValues>
                  form={form}
                  name="address1"
                  label="Address"
                  placeholder="Enter your specific address"
                  type="text"
                  autoComplete="text"
                />

                <CustomInput<AuthFormValues>
                  form={form}
                  name="city"
                  label="City"
                  placeholder="Enter your city"
                  type="text"
                  autoComplete="text"
                />

                <div className="flex flex-col sm:flex-row w-full justify-between  ">
                  <CustomInput<AuthFormValues>
                    form={form}
                    name="state"
                    label="State"
                    placeholder="Eg New york"
                    type="text"
                    autoComplete="text"
                  />
                  <CustomInput<AuthFormValues>
                    form={form}
                    name="postalCode"
                    label="Postal Code"
                    placeholder="Eg 10011"
                    type="text"
                    autoComplete="text"
                  />
                </div>
                <div className="flex flex-col sm:flex-row w-full justify-between  ">
                  <CustomInput<AuthFormValues>
                    form={form}
                    name="dateOfBirth"
                    label="Date Of Birth"
                    placeholder=""
                    type="date"
                    autoComplete="date"
                  />
                  <CustomInput<AuthFormValues>
                    form={form}
                    name="ssn"
                    label="SSN"
                    placeholder="Eg 1234"
                    type="text"
                    autoComplete="text"
                  />
                </div>
              </>
            )}
            <CustomInput<AuthFormValues>
              form={form}
              name="email"
              label="Email"
              placeholder="Enter your email"
              type="email"
              autoComplete="email"
            />

            <CustomInput<AuthFormValues>
              form={form}
              name="password"
              label="Password"
              placeholder="Enter your password"
              type="password"
              autoComplete={
                type === "sign-in" ? "current-password" : "new-password"
              }
            />
          </FieldGroup>

          <div className="flex gap-3">
            <Button
              type="submit"
              disabled={signUpPending || signInPending}
              className="form-btn"
            >
              {signUpPending || signInPending ? (
                <>
                  <Loader2 size={20} className="animate-spin" /> Loading...
                </>
              ) : (
                <>{type === "sign-in" ? "Sign In" : "Create Account"}</>
              )}
            </Button>
          </div>

          <footer className="flex justify-center gap-1">
            <p className="text-14 font-normal text-gray-600">
              {type === "sign-in"
                ? "Don't have an account?"
                : "Already have an account?"}
            </p>
            <Link
              href={type === "sign-in" ? "/sign-up" : "/sign-in"}
              className="form-link"
            >
              {type === "sign-in" ? "Sign up" : "Sign in"}
            </Link>
          </footer>
        </form>
      )}
    </section>
  );
};

export default AuthForm;
