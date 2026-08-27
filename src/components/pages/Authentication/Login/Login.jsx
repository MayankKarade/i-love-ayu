import { LockKeyhole, LogIn, Mail } from "lucide-react";
import React, { useState } from "react";
import { Link, useNavigate } from "react-router";
import { toast } from "react-toastify";
import * as Yup from "yup";

const loginSchema = Yup.object({
  email: Yup.string()
    .trim()
    .required("Email address is required.")
    .email("Please enter a valid email address."),

  password: Yup.string()
    .required("Password is required.")
    .min(8, "Password must contain at least 8 characters."),

  rememberMe: Yup.boolean(),
});

const Login = () => {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    rememberMe: false,
  });

  const [errors, setErrors] = useState({});

  const handleChange = (event) => {
    const { name, value, checked, type } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: type === "checkbox" ? checked : value,
    }));

    setErrors((previousErrors) => ({
      ...previousErrors,
      [name]: "",
    }));
  };

  const handleBlur = async (event) => {
    const { name } = event.target;

    try {
      await loginSchema.validateAt(name, formData);

      setErrors((previousErrors) => ({
        ...previousErrors,
        [name]: "",
      }));
    } catch (error) {
      setErrors((previousErrors) => ({
        ...previousErrors,
        [name]: error.message,
      }));
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      const validatedData = await loginSchema.validate(formData, {
        abortEarly: false,
        stripUnknown: true,
      });

      setErrors({});
      setIsSubmitting(true);

      const loginPayload = {
        email: validatedData.email.trim().toLowerCase(),
        password: validatedData.password,
        rememberMe: validatedData.rememberMe,
      };

      console.log("Login payload:", loginPayload);

      // Backend API call:
      // const response = await loginApi(loginPayload);

      toast.success("Login successful.");
      navigate("/student/dashboard");
    } catch (validationError) {
      const validationErrors = {};

      validationError.inner?.forEach((error) => {
        if (error.path && !validationErrors[error.path]) {
          validationErrors[error.path] = error.message;
        }
      });

      setErrors(validationErrors);
      toast.error("Please correct the highlighted fields.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClassName = (fieldName) => `
    h-[58px] w-full
    rounded-xl bg-white
    py-3 pl-12 pr-4
    text-[15px] text-text-primary
    outline-none transition duration-300
    placeholder:text-text-secondary/50
    focus:ring-4
    ${
      errors[fieldName]
        ? "border border-red-500 focus:border-red-500 focus:ring-red-500/10"
        : "border-[1.5px] border-bg-third focus:border-bg-primary focus:ring-bg-primary/10"
    }
  `;

  return (
    <main className="flex min-h-screen items-center justify-center bg-bg-base px-4 py-8 sm:px-6 sm:py-[113px]">
      <div
        className="
          w-full max-w-[620px]
          rounded-[22px]
          border border-bg-third/40
          bg-white
          px-6 py-10
          shadow-[0_20px_50px_rgba(23,29,22,0.12)]
          sm:px-12 sm:py-14
        "
      >
        {/* Logo */}
        <div className="flex justify-center">
          <Link to="/">
            <img
              src="/icons/logo.png"
              alt="iLearnAyu"
              className="
                h-[92px] w-[92px]
                object-contain
                sm:h-[110px] sm:w-[110px]
              "
            />
          </Link>
        </div>

        {/* Heading */}
        <div className="mt-7 text-center">
          <h1
            className="
              text-[36px] font-extrabold
              leading-tight text-text-primary
              sm:text-[44px]
            "
          >
            Welcome Back
          </h1>

          <p
            className="
              mx-auto mt-4
              max-w-[500px]
              text-[16px] leading-7
              text-text-secondary
              sm:text-[18px]
            "
          >
            Sign in to access your Ayurvedic learning journey.
          </p>
        </div>

        {/* Login form */}
        <form onSubmit={handleSubmit} noValidate className="mt-10">
          {/* Email */}
          <div>
            <label
              htmlFor="email"
              className="
                mb-2 block
                text-[15px] font-medium
                text-text-primary
                sm:text-[16px]
              "
            >
              Email Address
            </label>

            <div className="relative">
              <Mail
                size={23}
                strokeWidth={2}
                className={`
                  pointer-events-none
                  absolute left-4 top-1/2
                  -translate-y-1/2
                  ${errors.email ? "text-red-500" : "text-text-secondary/60"}
                `}
              />

              <input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="you@example.com"
                autoComplete="email"
                aria-invalid={Boolean(errors.email)}
                className={inputClassName("email")}
              />
            </div>

            {errors.email && (
              <p className="mt-2 text-[12px] font-medium text-red-600">
                {errors.email}
              </p>
            )}
          </div>

          {/* Password */}
          <div className="mt-7">
            <label
              htmlFor="password"
              className="
                mb-2 block
                text-[15px] font-medium
                text-text-primary
                sm:text-[16px]
              "
            >
              Password
            </label>

            <div className="relative">
              <LockKeyhole
                size={23}
                strokeWidth={2}
                className={`
                  pointer-events-none
                  absolute left-4 top-1/2
                  -translate-y-1/2
                  ${errors.password ? "text-red-500" : "text-text-secondary/60"}
                `}
              />

              <input
                id="password"
                name="password"
                type="password"
                value={formData.password}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="Enter your password"
                autoComplete="current-password"
                aria-invalid={Boolean(errors.password)}
                className={inputClassName("password")}
              />
            </div>

            {errors.password && (
              <p className="mt-2 text-[12px] font-medium text-red-600">
                {errors.password}
              </p>
            )}
          </div>

          {/* Remember and forgot password */}
          <div className="mt-7 flex items-center justify-between gap-4">
            <label className="flex cursor-pointer items-center gap-3">
              <input
                name="rememberMe"
                type="checkbox"
                checked={formData.rememberMe}
                onChange={handleChange}
                className="
                  h-5 w-5 shrink-0
                  cursor-pointer rounded
                  border-bg-third
                  accent-bg-primary
                "
              />

              <span
                className="
                  whitespace-nowrap
                  text-[14px] text-text-secondary
                  sm:text-[16px]
                "
              >
                Remember me
              </span>
            </label>

            <Link
              to="/forgot-password"
              className="
                whitespace-nowrap
                text-[14px] font-semibold
                text-text-forth
                transition-colors duration-300
                hover:text-bg-hover-primary
                hover:underline
                sm:text-[16px]
              "
            >
              Forgot Password?
            </Link>
          </div>

          {/* Sign In button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="
              relative mt-9
              flex h-[54px] w-full
              items-center justify-center
              rounded-xl bg-bg-primary
              text-[16px] font-semibold text-white
              shadow-[0_10px_22px_rgba(14,135,39,0.16)]
              transition duration-300
              hover:-translate-y-0.5
              hover:bg-bg-hover-primary
              focus:outline-none
              focus:ring-4 focus:ring-bg-primary/20
              disabled:cursor-not-allowed
              disabled:opacity-60
            "
          >
            <LogIn size={23} strokeWidth={2.2} className="absolute left-5" />

            {isSubmitting ? "Signing In..." : "Sign In"}
          </button>

          {/* Create account */}
          <p
            className="
              mt-9 text-center
              text-[14px] text-text-secondary
              sm:text-[16px]
            "
          >
            Don&apos;t have an account?{" "}
            <Link
              to="/sign-up"
              className="
                font-medium text-text-forth
                transition-colors duration-300
                hover:text-bg-hover-primary
                hover:underline
              "
            >
              Create an account
            </Link>
          </p>
        </form>
      </div>
    </main>
  );
};

export default Login;
