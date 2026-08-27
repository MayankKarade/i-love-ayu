import {
  ArrowLeft,
  Building2,
  Check,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  Phone,
  UserRound,
} from "lucide-react";
import React, { useState } from "react";
import { Link, useNavigate } from "react-router";
import { toast } from "react-toastify";
import * as Yup from "yup";

/* =========================
   STEP 1 VALIDATION
========================= */

const stepOneSchema = Yup.object({
  fullName: Yup.string()
    .trim()
    .required("Full name is required.")
    .min(2, "Full name must contain at least 2 characters.")
    .max(50, "Full name cannot exceed 50 characters.")
    .matches(
      /^[\p{L}\s.'-]+$/u,
      "Full name can only contain letters and spaces.",
    ),

  email: Yup.string()
    .trim()
    .required("Email address is required.")
    .email("Please enter a valid email address.")
    .max(100, "Email address is too long."),

  phone: Yup.string()
    .transform((value) => value?.replace(/[\s()-]/g, ""))
    .required("Phone number is required.")
    .matches(/^\+?[1-9]\d{9,14}$/, "Please enter a valid phone number."),
});

/* =========================
   STEP 2 VALIDATION
========================= */

const stepTwoSchema = Yup.object({
  course: Yup.string().required("Please select your course."),

  professionalYear: Yup.string().required(
    "Please select your current professional year.",
  ),

  institute: Yup.string()
    .trim()
    .required("Institute or college name is required.")
    .min(2, "Please enter a valid institute or college name.")
    .max(120, "Institute name cannot exceed 120 characters."),

  admissionDate: Yup.string()
    .required("Date of admission is required.")
    .test(
      "not-future-date",
      "Admission date cannot be in the future.",
      (value) => {
        if (!value) return false;

        const selectedDate = new Date(`${value}T00:00:00`);
        const today = new Date();

        today.setHours(0, 0, 0, 0);

        return selectedDate <= today;
      },
    ),

  password: Yup.string()
    .required("Password is required.")
    .min(8, "Password must contain at least 8 characters.")
    .max(64, "Password cannot exceed 64 characters.")
    .matches(/[a-z]/, "Password must contain a lowercase letter.")
    .matches(/[A-Z]/, "Password must contain an uppercase letter.")
    .matches(/[0-9]/, "Password must contain a number."),

  confirmPassword: Yup.string()
    .required("Please repeat your password.")
    .oneOf([Yup.ref("password")], "Passwords do not match."),

  acceptedTerms: Yup.boolean().oneOf(
    [true],
    "You must accept the Terms and Privacy Policy.",
  ),
});

const SignUp = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",

    course: "",
    professionalYear: "",
    institute: "",
    admissionDate: "",

    password: "",
    confirmPassword: "",

    acceptedTerms: false,
  });

  const [errors, setErrors] = useState({});

  const maximumAdmissionDate = new Date().toISOString().split("T")[0];

  /* =========================
     HANDLE FIELD CHANGE
  ========================= */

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

  /* =========================
     FORMAT YUP ERRORS
  ========================= */

  const formatYupErrors = (validationError) => {
    const validationErrors = {};

    validationError.inner?.forEach((error) => {
      if (error.path && !validationErrors[error.path]) {
        validationErrors[error.path] = error.message;
      }
    });

    return validationErrors;
  };

  /* =========================
     FIELD BLUR VALIDATION
  ========================= */

  const handleBlur = async (event) => {
    const { name } = event.target;

    const activeSchema = currentStep === 1 ? stepOneSchema : stepTwoSchema;

    try {
      await activeSchema.validateAt(name, formData);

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

  /* =========================
     STEP 1 SUBMIT
  ========================= */

  const handleStepOneSubmit = async (event) => {
    event.preventDefault();

    try {
      await stepOneSchema.validate(formData, {
        abortEarly: false,
      });

      setErrors({});
      setCurrentStep(2);

      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    } catch (validationError) {
      setErrors(formatYupErrors(validationError));

      toast.error("Please correct the highlighted fields.");
    }
  };

  /* =========================
     FINAL SUBMIT
  ========================= */

  const handleFinalSubmit = async (event) => {
    event.preventDefault();

    try {
      await stepTwoSchema.validate(formData, {
        abortEarly: false,
      });

      // Step 1 dobara verify hoga
      await stepOneSchema.validate(formData, {
        abortEarly: false,
      });

      setErrors({});
      setIsSubmitting(true);

      const signupPayload = {
        fullName: formData.fullName.trim(),

        email: formData.email.trim().toLowerCase(),

        phone: formData.phone.replace(/[\s()-]/g, ""),

        course: formData.course,

        professionalYear: formData.professionalYear,

        institute: formData.institute.trim(),

        admissionDate: formData.admissionDate,

        password: formData.password,

        acceptedTerms: formData.acceptedTerms,
      };

      console.log("Final signup data:", signupPayload);
        
      navigate("/login");

      // Backend API yahan call karna hai
      // const response = await signupApi(signupPayload);

      toast.success("Registration completed successfully.");
    } catch (validationError) {
      setErrors(formatYupErrors(validationError));

      toast.error("Please correct the highlighted fields.");
    } finally {
      setIsSubmitting(false);
    }
  };

  /* =========================
     PREVIOUS STEP
  ========================= */

  const handlePreviousStep = () => {
    setCurrentStep(1);
    setErrors({});

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  /* =========================
     INPUT CLASSES
  ========================= */

  const inputClassName = (fieldName) => `
    h-[58px] w-full rounded-xl
    bg-bg-base py-3
    text-[15px] text-text-primary
    outline-none transition duration-300
    placeholder:text-text-secondary/45
    focus:ring-4
    ${
      errors[fieldName]
        ? "border border-red-500 focus:border-red-500 focus:ring-red-500/10"
        : "border border-bg-third/30 focus:border-bg-primary focus:ring-bg-primary/10"
    }
  `;

  return (
    <main className="min-h-screen px-5 py-12 sm:px-8 sm:py-16">
      <div className="mx-auto flex w-full max-w-[480px] flex-col items-center">
        {/* Logo and heading */}
        <div className="flex w-full flex-col items-center text-center">
          <Link to="/">
            <div className="h-[82px] w-[82px] sm:h-[96px] sm:w-[96px]">
              <img
                src="/icons/logo.png"
                alt="iLearnAyu"
                className="h-full w-full object-contain"
              />
            </div>
          </Link>

          {currentStep === 2 && (
            <span
              className="
                mt-6 rounded-full
                bg-bg-third/20
                px-5 py-2
                text-[13px] font-bold
                tracking-[0.08em] text-text-forth
              "
            >
              STEP 2 OF 2
            </span>
          )}

          <h1 className="mt-6 text-[32px] font-extrabold leading-10 text-text-forth sm:text-[36px]">
            {currentStep === 1 ? "Start Your Journey" : "Create Account"}
          </h1>

          <p className="mt-3 max-w-[400px] text-[16px] leading-6 text-text-secondary">
            {currentStep === 1
              ? "Join VedaLearn to explore Ayurvedic Digital Learning Platforms."
              : "Tell us more about your academic background."}
          </p>
        </div>

        {/* Form card */}
        <form
          onSubmit={currentStep === 1 ? handleStepOneSubmit : handleFinalSubmit}
          noValidate
          className="
            relative mt-12 w-full overflow-hidden
            rounded-[20px]
            border border-bg-primary/10
            bg-white px-5 py-8
            shadow-[0_14px_40px_rgba(14,135,39,0.10)]
            sm:px-10 sm:py-10
          "
        >
          {/* Top green line */}
          <div
            className="
              absolute left-0 top-0
              h-[5px] w-full
              bg-gradient-to-r
              from-[#9dff92]
              via-[#8df383]
              to-[#abff9d]
            "
          />

          {/* Progress bar */}
          <div className="mb-8 h-[6px] overflow-hidden rounded-full bg-bg-third/20">
            <div
              className={`
                h-full rounded-full bg-bg-primary
                transition-all duration-500
                ${currentStep === 1 ? "w-1/2" : "w-full"}
              `}
            />
          </div>

          {currentStep === 1 ? (
            <>
              {/* Full Name */}
              <div>
                <label
                  htmlFor="fullName"
                  className="mb-2 block text-[15px] font-medium text-text-primary"
                >
                  Full Name
                </label>

                <div className="relative">
                  <UserRound
                    size={22}
                    strokeWidth={2}
                    className={`
                      pointer-events-none absolute
                      left-4 top-1/2 -translate-y-1/2
                      ${errors.fullName ? "text-red-500" : "text-bg-third"}
                    `}
                  />

                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    value={formData.fullName}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="Enter your full name"
                    autoComplete="name"
                    aria-invalid={Boolean(errors.fullName)}
                    className={`${inputClassName("fullName")} pl-12 pr-4`}
                  />
                </div>

                {errors.fullName && (
                  <p className="mt-2 text-[12px] font-medium text-red-600">
                    {errors.fullName}
                  </p>
                )}
              </div>

              {/* Email */}
              <div className="mt-7">
                <label
                  htmlFor="email"
                  className="mb-2 block text-[15px] font-medium text-text-primary"
                >
                  Email Address
                </label>

                <div className="relative">
                  <Mail
                    size={22}
                    strokeWidth={2}
                    className={`
                      pointer-events-none absolute
                      left-4 top-1/2 -translate-y-1/2
                      ${errors.email ? "text-red-500" : "text-bg-third"}
                    `}
                  />

                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="Enter your email address"
                    autoComplete="email"
                    aria-invalid={Boolean(errors.email)}
                    className={`${inputClassName("email")} pl-12 pr-4`}
                  />
                </div>

                {errors.email && (
                  <p className="mt-2 text-[12px] font-medium text-red-600">
                    {errors.email}
                  </p>
                )}
              </div>

              {/* Phone */}
              <div className="mt-7">
                <label
                  htmlFor="phone"
                  className="mb-2 block text-[15px] font-medium text-text-primary"
                >
                  Phone Number
                </label>

                <div className="relative">
                  <Phone
                    size={22}
                    strokeWidth={2}
                    className={`
                      pointer-events-none absolute
                      left-4 top-1/2 -translate-y-1/2
                      ${errors.phone ? "text-red-500" : "text-bg-third"}
                    `}
                  />

                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="+91 98765 43210"
                    autoComplete="tel"
                    aria-invalid={Boolean(errors.phone)}
                    className={`${inputClassName("phone")} pl-12 pr-4`}
                  />
                </div>

                {errors.phone && (
                  <p className="mt-2 text-[12px] font-medium text-red-600">
                    {errors.phone}
                  </p>
                )}
              </div>

              {/* Continue */}
              <button
                type="submit"
                className="
                  mt-7 flex h-[52px] w-full
                  items-center justify-center
                  rounded-xl bg-bg-primary
                  text-[15px] font-semibold text-white
                  shadow-[0_10px_22px_rgba(14,135,39,0.15)]
                  transition duration-300
                  hover:-translate-y-0.5
                  hover:bg-bg-hover-primary
                  focus:outline-none
                  focus:ring-4 focus:ring-bg-primary/20
                "
              >
                Continue
              </button>

              {/* Divider */}
              <div className="my-8 flex items-center gap-4">
                <div className="h-px flex-1 bg-bg-third/30" />

                <span className="text-[14px] text-text-secondary">Or</span>

                <div className="h-px flex-1 bg-bg-third/30" />
              </div>

              {/* Login */}
              <p className="text-center text-[14px] text-text-secondary sm:text-[15px]">
                Already have an account?{" "}
                <Link
                  to="/login"
                  className="
                    font-medium text-text-forth
                    underline underline-offset-4
                    transition-colors
                    hover:text-bg-hover-primary
                  "
                >
                  Login instead
                </Link>
              </p>
            </>
          ) : (
            <>
              {/* Course */}
              <div>
                <label
                  htmlFor="course"
                  className="mb-2 block text-[15px] font-semibold text-text-primary"
                >
                  Name of Course
                </label>

                <select
                  id="course"
                  name="course"
                  value={formData.course}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  aria-invalid={Boolean(errors.course)}
                  className={`${inputClassName("course")} cursor-pointer px-4`}
                >
                  <option value="">Select your course</option>
                  <option value="BAMS">BAMS</option>
                  <option value="MD Ayurveda">MD Ayurveda</option>
                  <option value="MS Ayurveda">MS Ayurveda</option>
                  <option value="PhD Ayurveda">PhD Ayurveda</option>
                  <option value="Certificate Course">Certificate Course</option>
                  <option value="Other">Other</option>
                </select>

                {errors.course && (
                  <p className="mt-2 text-[12px] font-medium text-red-600">
                    {errors.course}
                  </p>
                )}
              </div>

              {/* Professional Year */}
              <div className="mt-7">
                <label
                  htmlFor="professionalYear"
                  className="mb-2 block text-[15px] font-semibold text-text-primary"
                >
                  Professional/Year
                </label>

                <select
                  id="professionalYear"
                  name="professionalYear"
                  value={formData.professionalYear}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  aria-invalid={Boolean(errors.professionalYear)}
                  className={`${inputClassName(
                    "professionalYear",
                  )} cursor-pointer px-4`}
                >
                  <option value="">Select current year</option>
                  <option value="First Professional">First Professional</option>
                  <option value="Second Professional">
                    Second Professional
                  </option>
                  <option value="Third Professional">Third Professional</option>
                  <option value="Final Professional">Final Professional</option>
                  <option value="Internship">Internship</option>
                  <option value="Postgraduate">Postgraduate</option>
                  <option value="Practitioner">Practitioner</option>
                </select>

                {errors.professionalYear && (
                  <p className="mt-2 text-[12px] font-medium text-red-600">
                    {errors.professionalYear}
                  </p>
                )}
              </div>

              {/* Institute */}
              <div className="mt-7">
                <label
                  htmlFor="institute"
                  className="mb-2 block text-[15px] font-semibold text-text-primary"
                >
                  Name of Your Institute/College
                </label>

                <div className="relative">
                  <Building2
                    size={22}
                    strokeWidth={2}
                    className={`
                      pointer-events-none absolute
                      left-4 top-1/2 -translate-y-1/2
                      ${errors.institute ? "text-red-500" : "text-bg-third"}
                    `}
                  />

                  <input
                    id="institute"
                    name="institute"
                    type="text"
                    value={formData.institute}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="Enter college name"
                    autoComplete="organization"
                    aria-invalid={Boolean(errors.institute)}
                    className={`${inputClassName("institute")} pl-12 pr-4`}
                  />
                </div>

                {errors.institute && (
                  <p className="mt-2 text-[12px] font-medium text-red-600">
                    {errors.institute}
                  </p>
                )}
              </div>

              {/* Admission Date */}
              <div className="mt-7">
                <label
                  htmlFor="admissionDate"
                  className="mb-2 block text-[15px] font-semibold text-text-primary"
                >
                  Date of Admission
                </label>

                <input
                  id="admissionDate"
                  name="admissionDate"
                  type="date"
                  value={formData.admissionDate}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  max={maximumAdmissionDate}
                  aria-invalid={Boolean(errors.admissionDate)}
                  className={`${inputClassName(
                    "admissionDate",
                  )} cursor-pointer px-4`}
                />

                {errors.admissionDate && (
                  <p className="mt-2 text-[12px] font-medium text-red-600">
                    {errors.admissionDate}
                  </p>
                )}
              </div>

              {/* Separator */}
              <div className="my-8 h-px w-full bg-bg-third/30" />

              {/* Create Password */}
              <div>
                <label
                  htmlFor="password"
                  className="mb-2 block text-[15px] font-semibold text-text-primary"
                >
                  Create Password
                </label>

                <div className="relative">
                  <LockKeyhole
                    size={22}
                    strokeWidth={2}
                    className={`
                      pointer-events-none absolute
                      left-4 top-1/2 -translate-y-1/2
                      ${errors.password ? "text-red-500" : "text-bg-third"}
                    `}
                  />

                  <input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    value={formData.password}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="Create your password"
                    autoComplete="new-password"
                    aria-invalid={Boolean(errors.password)}
                    className={`${inputClassName("password")} pl-12 pr-12`}
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword((value) => !value)}
                    className="
                      absolute right-4 top-1/2
                      flex -translate-y-1/2 items-center
                      justify-center text-text-secondary
                      transition-colors
                      hover:text-text-forth
                    "
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                  >
                    {showPassword ? (
                      <EyeOff size={22} strokeWidth={2} />
                    ) : (
                      <Eye size={22} strokeWidth={2} />
                    )}
                  </button>
                </div>

                {errors.password ? (
                  <p className="mt-2 text-[12px] font-medium text-red-600">
                    {errors.password}
                  </p>
                ) : (
                  <p className="mt-2 text-[12px] text-text-secondary">
                    Use at least 8 characters with uppercase, lowercase and a
                    number.
                  </p>
                )}
              </div>

              {/* Repeat Password */}
              <div className="mt-7">
                <label
                  htmlFor="confirmPassword"
                  className="mb-2 block text-[15px] font-semibold text-text-primary"
                >
                  Repeat Password
                </label>

                <div className="relative">
                  <LockKeyhole
                    size={22}
                    strokeWidth={2}
                    className={`
                      pointer-events-none absolute
                      left-4 top-1/2 -translate-y-1/2
                      ${
                        errors.confirmPassword
                          ? "text-red-500"
                          : "text-bg-third"
                      }
                    `}
                  />

                  <input
                    id="confirmPassword"
                    name="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="Repeat your password"
                    autoComplete="new-password"
                    aria-invalid={Boolean(errors.confirmPassword)}
                    className={`${inputClassName(
                      "confirmPassword",
                    )} pl-12 pr-12`}
                  />

                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword((value) => !value)}
                    className="
                      absolute right-4 top-1/2
                      flex -translate-y-1/2 items-center
                      justify-center text-text-secondary
                      transition-colors
                      hover:text-text-forth
                    "
                    aria-label={
                      showConfirmPassword
                        ? "Hide repeated password"
                        : "Show repeated password"
                    }
                  >
                    {showConfirmPassword ? (
                      <EyeOff size={22} strokeWidth={2} />
                    ) : (
                      <Eye size={22} strokeWidth={2} />
                    )}
                  </button>
                </div>

                {errors.confirmPassword && (
                  <p className="mt-2 text-[12px] font-medium text-red-600">
                    {errors.confirmPassword}
                  </p>
                )}
              </div>

              {/* Terms */}
              <div className="mt-7">
                <label className="flex cursor-pointer items-start gap-3">
                  <input
                    name="acceptedTerms"
                    type="checkbox"
                    checked={formData.acceptedTerms}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-invalid={Boolean(errors.acceptedTerms)}
                    className="
                      mt-[2px] h-5 w-5 shrink-0
                      cursor-pointer rounded
                      border-bg-third
                      accent-bg-primary
                    "
                  />

                  <span className="text-[14px] leading-6 text-text-secondary sm:text-[15px]">
                    By registering, you agree to our{" "}
                    <Link
                      to="/terms"
                      className="
                        font-medium text-text-forth
                        hover:underline
                      "
                    >
                      Terms of Service
                    </Link>{" "}
                    and{" "}
                    <Link
                      to="/privacy"
                      className="
                        font-medium text-text-forth
                        hover:underline
                      "
                    >
                      Privacy Policy
                    </Link>
                    .
                  </span>
                </label>

                {errors.acceptedTerms && (
                  <p className="mt-2 text-[12px] font-medium text-red-600">
                    {errors.acceptedTerms}
                  </p>
                )}
              </div>

              {/* Previous */}
              <button
                type="button"
                onClick={handlePreviousStep}
                className="
                  mt-8 flex h-[52px] w-full
                  items-center justify-center gap-2
                  rounded-xl bg-bg-base
                  text-[15px] font-semibold text-text-forth
                  transition-colors duration-300
                  hover:bg-bg-third/20
                "
              >
                <ArrowLeft size={20} strokeWidth={2} />
                Previous Step
              </button>

              {/* Complete Registration */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="
                  mt-3 flex h-[52px] w-full
                  items-center justify-center gap-3
                  rounded-xl bg-bg-primary
                  text-[15px] font-semibold text-white
                  shadow-[0_10px_22px_rgba(14,135,39,0.15)]
                  transition duration-300
                  hover:-translate-y-0.5
                  hover:bg-bg-hover-primary
                  focus:outline-none
                  focus:ring-4 focus:ring-bg-primary/20
                  disabled:cursor-not-allowed
                  disabled:opacity-60
                "
              >
                {isSubmitting ? "Completing..." : "Complete Registration"}

                {!isSubmitting && (
                  <span
                    className="
                      flex h-5 w-5 items-center justify-center
                      rounded-full bg-white text-bg-primary
                    "
                  >
                    <Check size={14} strokeWidth={3} />
                  </span>
                )}
              </button>
            </>
          )}
        </form>
      </div>
    </main>
  );
};

export default SignUp;
