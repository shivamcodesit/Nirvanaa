import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import axios, { AxiosError } from "axios";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardFooter } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Check, Lock, Scale, Gavel, FileText, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5001/api";

export default function Register() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    role: "LAWYER" // Default
  });

  const [passwordCriteria, setPasswordCriteria] = useState({
    length: false,
    upper: false,
    lower: false,
    number: false,
    special: false
  });

  const [isPasswordFocused, setIsPasswordFocused] = useState(false);

  const navigate = useNavigate();

  const registerMutation = useMutation({
    mutationFn: async () => {
      const res = await axios.post(`${API_URL}/auth/register`, {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        password: formData.password,
        confirmPassword: formData.confirmPassword,
        role: formData.role
      });
      return res.data;
    },
    onSuccess: (data) => {
      if (data.success) {
        alert("Registration successful! Please login.");
        navigate("/login");
      } else {
        alert(data.message || "Registration failed");
      }
    },
    onError: (error: AxiosError<{ message: string }>) => {
      console.log("Registration error response:", error.response?.data);
      const msg = error.response?.data?.message || "Registration failed";
      alert(`Error: ${msg}`);
    }
  });

  const validatePassword = (pass: string) => {
    const criteria = {
      length: pass.length >= 8,
      upper: /[A-Z]/.test(pass),
      lower: /[a-z]/.test(pass),
      number: /[0-9]/.test(pass),
      special: /[^A-Za-z0-9]/.test(pass)
    };
    setPasswordCriteria(criteria);
    return Object.values(criteria).every(Boolean);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    setFormData({ ...formData, [id]: value });

    if (id === "password") {
      validatePassword(value);
    }
  };

  const handleRoleChange = (value: string) => {
    setFormData({ ...formData, role: value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validatePassword(formData.password)) {
      alert("Please meet all password requirements.");
      return;
    }
    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }
    registerMutation.mutate();
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-background p-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="w-full max-w-[460px] space-y-6">
        <div className="text-center space-y-2">
          <h1 className="text-[2rem] font-[800] tracking-[-0.02em] text-foreground">
            Create an Account
          </h1>
          <p className="text-[#64748B] text-[0.95rem]">
            Register for Auchitya Justice Platform
          </p>
        </div>

        <Card className="border-border/50 shadow-xl shadow-slate-200/40 dark:shadow-none bg-card/50 backdrop-blur-sm">
          <CardHeader className="space-y-1 pb-2">
            {/* Header content moved outside for better visual hierarchy as per design, but keeping Card structure */}
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">

              <div className="space-y-5">
                {/* Full Name */}
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-sm font-[600] text-[#0F172A] dark:text-slate-200">
                    Full Name
                  </Label>
                  <Input
                    id="name"
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="h-12 border-[#E5E7EB] dark:border-slate-800 rounded-[12px] bg-background focus-visible:border-[#C89B3C] focus-visible:ring-[3px] focus-visible:ring-[#C89B3C]/15 placeholder:text-[#94A3B8] transition-all duration-200"
                  />
                </div>

                {/* Email */}
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-sm font-[600] text-[#0F172A] dark:text-slate-200">
                    Email
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="name@court.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="h-12 border-[#E5E7EB] dark:border-slate-800 rounded-[12px] bg-background focus-visible:border-[#C89B3C] focus-visible:ring-[3px] focus-visible:ring-[#C89B3C]/15 placeholder:text-[#94A3B8] transition-all duration-200"
                  />
                </div>

                {/* Phone */}
                <div className="space-y-2">
                  <Label htmlFor="phone" className="text-sm font-[600] text-[#0F172A] dark:text-slate-200">
                    Phone
                  </Label>
                  <Input
                    id="phone"
                    placeholder="9876543210"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="h-12 border-[#E5E7EB] dark:border-slate-800 rounded-[12px] bg-background focus-visible:border-[#C89B3C] focus-visible:ring-[3px] focus-visible:ring-[#C89B3C]/15 placeholder:text-[#94A3B8] transition-all duration-200"
                  />
                </div>

                {/* Role Selection */}
                <div className="space-y-2">
                  <Label htmlFor="role" className="text-sm font-[600] text-[#0F172A] dark:text-slate-200">
                    Role
                  </Label>
                  <Select value={formData.role} onValueChange={handleRoleChange}>
                    <SelectTrigger className="h-12 border-[#E5E7EB] dark:border-slate-800 rounded-[12px] bg-background focus:ring-[#C89B3C]/15 focus:border-[#C89B3C] focus:ring-[3px]">
                      <SelectValue placeholder="Select your role" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="LAWYER">
                        <div className="flex items-center gap-2">
                          <Scale className="h-4 w-4 text-muted-foreground" />
                          <span>Advocate</span>
                        </div>
                      </SelectItem>
                      <SelectItem value="JUDGE">
                        <div className="flex items-center gap-2">
                          <Gavel className="h-4 w-4 text-muted-foreground" />
                          <span>Judge (Invite Only)</span>
                        </div>
                      </SelectItem>
                      <SelectItem value="STAFF">
                        <div className="flex items-center gap-2">
                          <FileText className="h-4 w-4 text-muted-foreground" />
                          <span>Law Clerk/Staff</span>
                        </div>
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Password Section */}
                <div className="space-y-2">
                  <Label htmlFor="password" className="text-sm font-[600] text-[#0F172A] dark:text-slate-200">
                    Password
                  </Label>
                  <Input
                    id="password"
                    type="password"
                    value={formData.password}
                    onChange={handleChange}
                    onFocus={() => setIsPasswordFocused(true)}
                    // onBlur={() => setIsPasswordFocused(false)} // Optional: Keep showing if needed
                    required
                    className="h-12 border-[#E5E7EB] dark:border-slate-800 rounded-[12px] bg-background focus-visible:border-[#C89B3C] focus-visible:ring-[3px] focus-visible:ring-[#C89B3C]/15 transition-all duration-200"
                  />

                  {/* Inline Checklist */}
                  <div className={cn(
                    "grid grid-cols-2 gap-2 text-xs transition-all duration-300 overflow-hidden",
                    isPasswordFocused ? "opacity-100 max-h-24 mt-2" : "opacity-0 max-h-0 mt-0"
                  )}>
                    <CheckItem valid={passwordCriteria.length} label="8+ characters" />
                    <CheckItem valid={passwordCriteria.upper} label="Uppercase letter" />
                    <CheckItem valid={passwordCriteria.lower} label="Lowercase letter" />
                    <CheckItem valid={passwordCriteria.number} label="Number" />
                    <CheckItem valid={passwordCriteria.special} label="Special character" />
                  </div>
                </div>

                {/* Confirm Password */}
                <div className="space-y-2">
                  <Label htmlFor="confirmPassword" className="text-sm font-[600] text-[#0F172A] dark:text-slate-200">
                    Confirm Password
                  </Label>
                  <Input
                    id="confirmPassword"
                    type="password"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    required
                    className="h-12 border-[#E5E7EB] dark:border-slate-800 rounded-[12px] bg-background focus-visible:border-[#C89B3C] focus-visible:ring-[3px] focus-visible:ring-[#C89B3C]/15 transition-all duration-200"
                  />
                </div>
              </div>

              {/* Buttons */}
              <div className="flex flex-col gap-3 pt-2">
                <Button
                  type="submit"
                  disabled={registerMutation.isPending}
                  className="h-11 bg-gradient-to-br from-[#1E3A5F] to-[#24466E] hover:shadow-lg hover:shadow-[#1E3A5F]/20 text-white font-[600] rounded-[12px] transition-all duration-280"
                >
                  {registerMutation.isPending ? "Creating Account..." : "Register"}
                </Button>
                <Button
                  variant="ghost"
                  type="button"
                  onClick={() => navigate("/")}
                  className="h-11 border border-transparent hover:border-input hover:bg-muted/50 text-muted-foreground rounded-[12px]"
                >
                  Cancel
                </Button>
              </div>

            </form>
          </CardContent>

          <CardFooter className="flex flex-col gap-6 pt-0 pb-8">
            {/* Trust Signals */}
            <div className="flex flex-col items-center gap-2 text-center">
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground/80">
                <Lock className="h-3 w-3" />
                <span>Your data is encrypted & confidential</span>
              </div>
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground/80">
                <ShieldCheck className="h-3 w-3" />
                <span>Compliant with Indian legal data standards</span>
              </div>
            </div>

            <p className="text-sm text-muted-foreground">
              Already have an account? <Link to="/login" className="text-primary hover:underline font-medium">Login</Link>
            </p>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}

function CheckItem({ valid, label }: { valid: boolean; label: string }) {
  return (
    <div className={cn(
      "flex items-center gap-1.5 transition-colors duration-200",
      valid ? "text-green-600 dark:text-green-500" : "text-muted-foreground"
    )}>
      {valid ? (
        <Check className="h-3.5 w-3.5 shrink-0" />
      ) : (
        <div className="h-1.5 w-1.5 rounded-full bg-muted-foreground/30 shrink-0 mx-1" />
      )}
      <span>{label}</span>
    </div>
  );
}
