import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import {
  User,
  Mail,
  Phone,
  MapPinned,
  Briefcase,
  Lock,
  CheckCircle2,
  Eye,
  EyeOff,
  Leaf,
} from "lucide-react";
import { saveFarmerProfile, setCurrentAccountEmail } from "../../utils/farmerStore";
import { registerUser } from "../../features/auth/services/authService";

function Register() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    district: "",
    sector: "",
    village: "",
    role: "",
    password: "",
    confirmPassword: "",
    terms: false,
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name) newErrors.name = "Full name is required";
    if (!formData.email) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = "Email is invalid";
    if (!formData.phone) newErrors.phone = "Phone number is required";
    if (!formData.district) newErrors.district = "District is required";
    if (!formData.sector) newErrors.sector = "Sector is required";
    if (!formData.village) newErrors.village = "Village is required";
    if (!formData.role) newErrors.role = "Please select your role";
    if (!formData.password) newErrors.password = "Password is required";
    else if (formData.password.length < 6) newErrors.password = "Password must be at least 6 characters";
    if (!formData.confirmPassword) newErrors.confirmPassword = "Please confirm your password";
    else if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = "Passwords do not match";
    if (!formData.terms) newErrors.terms = "You must accept the terms";
    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = validateForm();
    if (Object.keys(newErrors).length === 0) {
      setIsLoading(true);
      try {
        await registerUser({
          full_name: formData.name,
          email: formData.email,
          phone: formData.phone,
          password: formData.password,
          role: formData.role,
          location: `${formData.district}, ${formData.sector}, ${formData.village}`,
        });
        setCurrentAccountEmail(formData.email);
        saveFarmerProfile({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          district: formData.district,
          sector: formData.sector,
          village: formData.village,
          role: formData.role,
        });
        setIsLoading(false);
        navigate("/login");
      } catch (error) {
        setIsLoading(false);
        setErrors({ form: error.message });
      }
    }
    setErrors(newErrors);
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-green-100 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-6xl items-center justify-center">
        <div className="relative w-full max-w-md overflow-hidden rounded-[28px] border border-emerald-100 bg-white/95 shadow-[0_25px_70px_rgba(16,185,129,0.12)] backdrop-blur-xl">
          <div className="absolute -left-16 top-8 h-36 w-36 rounded-full bg-emerald-200/50 blur-3xl" />
          <div className="absolute -right-12 bottom-8 h-40 w-40 rounded-full bg-green-300/40 blur-3xl" />

          <div className="relative p-6 sm:p-8">
            <div className="mb-8 text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-green-600 text-white shadow-lg shadow-emerald-500/30">
                <Leaf size={28} />
              </div>
              <h1 className="text-3xl font-bold tracking-tight text-neutral-900">Create account</h1>
              <p className="mt-2 text-sm text-neutral-600">Join AgriLink Hub and grow your network.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <div>
                <label className="mb-2 block text-sm font-medium text-neutral-700">Full name</label>
                <div className={`flex items-center gap-3 rounded-xl border bg-neutral-50 px-3 py-3 transition-all duration-200 ${
                  errors.name
                    ? "border-red-300 bg-red-50"
                    : "border-neutral-200 focus-within:border-emerald-500 focus-within:bg-white focus-within:ring-4 focus-within:ring-emerald-100"
                }`}>
                  <User className={`h-4 w-4 ${errors.name ? "text-red-500" : "text-neutral-400"}`} />
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    className="w-full border-0 bg-transparent text-sm text-neutral-800 placeholder:text-neutral-400 focus:outline-none"
                  />
                </div>
                {errors.name && <p className="mt-1 text-xs font-medium text-red-600">{errors.name}</p>}
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-neutral-700">Email address</label>
                <div className={`flex items-center gap-3 rounded-xl border bg-neutral-50 px-3 py-3 transition-all duration-200 ${
                  errors.email
                    ? "border-red-300 bg-red-50"
                    : "border-neutral-200 focus-within:border-emerald-500 focus-within:bg-white focus-within:ring-4 focus-within:ring-emerald-100"
                }`}>
                  <Mail className={`h-4 w-4 ${errors.email ? "text-red-500" : "text-neutral-400"}`} />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="w-full border-0 bg-transparent text-sm text-neutral-800 placeholder:text-neutral-400 focus:outline-none"
                  />
                </div>
                {errors.email && <p className="mt-1 text-xs font-medium text-red-600">{errors.email}</p>}
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-neutral-700">I am a</label>
                <div className={`flex items-center gap-3 rounded-xl border bg-neutral-50 px-3 py-3 transition-all duration-200 ${
                  errors.role
                    ? "border-red-300 bg-red-50"
                    : "border-neutral-200 focus-within:border-emerald-500 focus-within:bg-white focus-within:ring-4 focus-within:ring-emerald-100"
                }`}>
                  <Briefcase className={`h-4 w-4 ${errors.role ? "text-red-500" : "text-neutral-400"}`} />
                  <select
                    name="role"
                    value={formData.role}
                    onChange={handleChange}
                    className="w-full border-0 bg-transparent text-sm text-neutral-800 focus:outline-none"
                  >
                    <option value="">Select your role</option>
                    <option value="farmer">Farmer</option>
                    <option value="buyer">Buyer</option>
                    <option value="vendor">Vendor</option>
                  </select>
                </div>
                {errors.role && <p className="mt-1 text-xs font-medium text-red-600">{errors.role}</p>}
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-neutral-700">Phone number</label>
                <div className="flex items-center gap-3 rounded-xl border border-neutral-200 bg-neutral-50 px-3 py-3 focus-within:border-emerald-500 focus-within:bg-white focus-within:ring-4 focus-within:ring-emerald-100">
                  <Phone className="h-4 w-4 text-neutral-400" />
                  <input type="tel" name="phone" value={formData.phone} onChange={handleChange} placeholder="+250 7XX XXX XXX" className="w-full border-0 bg-transparent text-sm text-neutral-800 placeholder:text-neutral-400 focus:outline-none" />
                </div>
                {errors.phone && <p className="mt-1 text-xs font-medium text-red-600">{errors.phone}</p>}
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                {[
                  ["district", "District", "Nyanza"],
                  ["sector", "Sector", "Busasamana"],
                  ["village", "Village", "Village name"],
                ].map(([name, label, placeholder]) => (
                  <div key={name}>
                    <label className="mb-2 block text-sm font-medium text-neutral-700">{label}</label>
                    <div className="flex items-center gap-2 rounded-xl border border-neutral-200 bg-neutral-50 px-3 py-3 focus-within:border-emerald-500 focus-within:bg-white focus-within:ring-4 focus-within:ring-emerald-100">
                      {name === "district" && <MapPinned className="h-4 w-4 shrink-0 text-neutral-400" />}
                      <input required name={name} value={formData[name]} onChange={handleChange} placeholder={placeholder} className="w-full border-0 bg-transparent text-sm text-neutral-800 placeholder:text-neutral-400 focus:outline-none" />
                    </div>
                    {errors[name] && <p className="mt-1 text-xs font-medium text-red-600">{errors[name]}</p>}
                  </div>
                ))}
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-neutral-700">Password</label>
                <div className={`flex items-center gap-3 rounded-xl border bg-neutral-50 px-3 py-3 transition-all duration-200 ${
                  errors.password
                    ? "border-red-300 bg-red-50"
                    : "border-neutral-200 focus-within:border-emerald-500 focus-within:bg-white focus-within:ring-4 focus-within:ring-emerald-100"
                }`}>
                  <Lock className={`h-4 w-4 ${errors.password ? "text-red-500" : "text-neutral-400"}`} />
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="••••••••"
                    className="w-full border-0 bg-transparent text-sm text-neutral-800 placeholder:text-neutral-400 focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="text-neutral-500 transition-colors hover:text-emerald-600"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
                {errors.password && <p className="mt-1 text-xs font-medium text-red-600">{errors.password}</p>}
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-neutral-700">Confirm password</label>
                <div className={`flex items-center gap-3 rounded-xl border bg-neutral-50 px-3 py-3 transition-all duration-200 ${
                  errors.confirmPassword
                    ? "border-red-300 bg-red-50"
                    : "border-neutral-200 focus-within:border-emerald-500 focus-within:bg-white focus-within:ring-4 focus-within:ring-emerald-100"
                }`}>
                  <CheckCircle2 className={`h-4 w-4 ${errors.confirmPassword ? "text-red-500" : "text-neutral-400"}`} />
                  <input
                    type="password"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    placeholder="••••••••"
                    className="w-full border-0 bg-transparent text-sm text-neutral-800 placeholder:text-neutral-400 focus:outline-none"
                  />
                </div>
                {errors.confirmPassword && (
                  <p className="mt-1 text-xs font-medium text-red-600">{errors.confirmPassword}</p>
                )}
              </div>

              <label className={`flex items-start gap-3 rounded-xl border p-3 text-sm transition-colors ${
                errors.terms ? "border-red-200 bg-red-50" : "border-neutral-200 bg-neutral-50 hover:bg-emerald-50"
              }`}>
                <input
                  type="checkbox"
                  name="terms"
                  checked={formData.terms}
                  onChange={handleChange}
                  className="mt-0.5 h-4 w-4 rounded accent-emerald-600"
                />
                <span className={errors.terms ? "text-red-600" : "text-neutral-600"}>
                  I agree to the Terms of Service and Privacy Policy.
                </span>
              </label>
              {errors.terms && <p className="-mt-2 text-xs font-medium text-red-600">{errors.terms}</p>}

              <button
                type="submit"
                disabled={isLoading}
                className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-600 to-green-700 px-4 py-3.5 text-sm font-semibold text-white shadow-lg shadow-emerald-600/20 transition-all duration-200 hover:translate-y-[-1px] hover:shadow-xl hover:shadow-emerald-700/25 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {isLoading ? (
                  <>
                    <span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                    Creating account...
                  </>
                ) : (
                  <>
                    <Leaf size={16} />
                    Create account
                  </>
                )}
              </button>
            </form>

            <p className="mt-6 text-center text-sm text-neutral-600">
              Already have an account? {" "}
              <Link to="/login" className="font-semibold text-emerald-600 transition-colors hover:text-emerald-700 hover:underline">
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}

export default Register;