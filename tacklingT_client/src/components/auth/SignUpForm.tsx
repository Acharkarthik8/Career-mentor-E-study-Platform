import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";
import { ChevronLeftIcon, EyeCloseIcon, EyeIcon } from "../../icons";
import Label from "../form/Label";
import Input from "../form/input/InputField";
import Checkbox from "../form/input/Checkbox";
import { emailValidator, mobileNoValidator, passwordValidator } from "../../utils/validator";
import { LanguageBody } from "../../model/LanguageBody";
import { getLanguagesList, useRegister } from "../../services/Services";
import Select from "../form/Select";
import { UserRole } from "../../model/enums/UserRoles";

interface SelectOption {
  id: number;
  value: string;
}

export default function SignUpForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [isChecked, setIsChecked] = useState(false);
  const [errors, setErrors] = useState<{ userName?: string; email?: string; password?: string; phoneNumber?: any }>({});
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [uName, setUName] = useState("");
  const [phNumber, setPhNumber] = useState("");
  const [languages, setLanguage] = useState<LanguageBody[]>([]);
  const [selectedLang, setSelectedLang] = useState(0);
  const [languageState, getLanguageList] = getLanguagesList();
  const [options, setOptions] = useState<SelectOption[]>([]);
  const [registerState, signUp] = useRegister();
  const navigate = useNavigate();


  const validate = () => {
    const newErrors: {
      userName?: string;
      email?: string;
      password?: string;
      phoneNumber?: string;
    } = {};

    // Run validators
    newErrors.email = emailValidator(email);
    newErrors.password = passwordValidator(password);
    newErrors.phoneNumber = mobileNoValidator(phNumber);
    newErrors.userName = !uName ? "Enter user name" : "";

    // Update the state
    setErrors(newErrors);

    // Check if any field has an error message
    const hasError =
      !!newErrors.email ||
      !!newErrors.password ||
      !!newErrors.phoneNumber ||
      !!newErrors.userName;

    // Return true if valid, false if errors exist
    return !hasError;
  };

  useEffect(() => {
    // Fetch the languages from API
    getLanguageList();
  }, []);

  useEffect(() => {
    if (languageState?.data) {
      setLanguage(languageState.data);
    }
  }, [languageState]);

  useEffect(() => {
    if (languages.length > 0) {
      const mappedOptions = languages.map((lang: LanguageBody) => ({
        id: lang.id!,
        value: lang.lName,
      }));
      setOptions(mappedOptions);
    }
  }, [languages]);

  const handleSelectChange = (value: string) => {
    // Find the selected language id from value
    const selected = options.find(opt => opt.value === value);
    if (selected) {
      setSelectedLang(selected.id); // save id for API
    }
  };

  const handleSignUp = async (e: any) => {
    e.preventDefault();

    if (validate()) {
      await signUp({
        userName: uName,
        email: email,
        phone: phNumber,
        password: password,
        roleId: UserRole.User,
        languageId: selectedLang
      });

      navigate('/signIn', { replace: true });
    }
  };


  return (
    <div className="flex flex-col flex-1 w-full overflow-y-auto lg:w-1/2 no-scrollbar">
      <div className="w-full max-w-md mx-auto mb-5 sm:pt-10">
        <Link
          to="/"
          className="inline-flex items-center text-sm text-gray-500 transition-colors hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300"
        >
          <ChevronLeftIcon className="size-5" />
          Back to dashboard
        </Link>
      </div>
      <div className="flex flex-col justify-center flex-1 w-full max-w-md mx-auto">
        <div>
          <div className="mb-5 sm:mb-8">
            <h1 className="mb-2 font-semibold text-gray-800 text-title-sm dark:text-white/90 sm:text-title-md">
              Sign Up
            </h1>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Enter your email and password to sign up!
            </p>
          </div>
          <div>
            <form onSubmit={handleSignUp}>
              <div className="space-y-5">
                {/* <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                  <div className="sm:col-span-1">
                    <Label>
                      First Name<span className="text-error-500">*</span>
                    </Label>
                    <Input
                      type="text"
                      id="fname"
                      name="fname"
                      placeholder="Enter your first name"
                    />
                  </div>

                  <div className="sm:col-span-1">
                    <Label>
                      Last Name<span className="text-error-500">*</span>
                    </Label>
                    <Input
                      type="text"
                      id="lname"
                      name="lname"
                      placeholder="Enter your last name"
                    />
                  </div>
                </div> */}

                <div>
                  <Label>
                    User Name<span className="text-error-500">*</span>
                  </Label>
                  <Input
                    type="name"
                    id="name"
                    name="name"
                    placeholder="Enter your UserName"
                    value={uName}
                    onChange={(e) => setUName(e.target.value)}
                    error={errors.userName}
                  />
                </div>

                {/* <!-- Email --> */}
                <div>
                  <Label>
                    Email<span className="text-error-500">*</span>
                  </Label>
                  <Input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    error={errors.email}
                  />
                </div>

                {/* <!-- PhoneNumber --> */}
                <div>
                  <Label>
                    Phone Number<span className="text-error-500">*</span>
                  </Label>
                  <Input
                    type="tel"
                    id="mobile"
                    name="mobile"
                    placeholder="Enter your phone number"
                    value={phNumber}
                    onChange={(e) => setPhNumber(e.target.value)}
                    error={errors.phoneNumber}
                  />
                </div>

                <div>
                  <Label>Select Language <span className="text-error-500">*</span>{" "}</Label>
                  <Select
                    options={options}
                    placeholder="Select Option"
                    onChange={handleSelectChange}
                    className="dark:bg-dark-900"
                  />
                </div>

                {/* <!-- Password --> */}
                <div>
                  <Label>
                    Password<span className="text-error-500">*</span>
                  </Label>
                  <div className="relative">
                    <Input
                      placeholder="Enter your password"
                      type={showPassword ? "text" : "password"}
                      name="password"
                      id="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      error={errors.password}
                    />
                    <span
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute z-30 -translate-y-1/2 cursor-pointer right-4 top-1/2"
                    >
                      {showPassword ? (
                        <EyeIcon className="fill-gray-500 dark:fill-gray-400 size-5" />
                      ) : (
                        <EyeCloseIcon className="fill-gray-500 dark:fill-gray-400 size-5" />
                      )}
                    </span>
                  </div>
                </div>
                {/* <!-- Checkbox --> */}
                {/* <div className="flex items-center gap-3">
                  <Checkbox
                    className="w-5 h-5"
                    checked={isChecked}
                    onChange={setIsChecked}
                  />
                  <p className="inline-block font-normal text-gray-500 dark:text-gray-400">
                    By creating an account means you agree to the{" "}
                    <span className="text-gray-800 dark:text-white/90">
                      Terms and Conditions,
                    </span>{" "}
                    and our{" "}
                    <span className="text-gray-800 dark:text-white">
                      Privacy Policy
                    </span>
                  </p>
                </div> */}
                {/* <!-- Button --> */}
                <div>
                  <button className="flex items-center justify-center w-full px-4 py-3 text-sm font-medium text-white transition rounded-lg bg-brand-500 shadow-theme-xs hover:bg-brand-600"
                  >
                    Sign Up
                  </button>
                </div>
              </div>
            </form>

            <div className="mt-5">
              <p className="text-sm font-normal text-center text-gray-700 dark:text-gray-400 sm:text-start">
                Already have an account?
                <Link
                  to="/signin"
                  className="text-brand-500 hover:text-brand-600 dark:text-brand-400"
                >
                  Sign In
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
