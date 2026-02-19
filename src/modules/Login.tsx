// import { useNavigate } from "react-router-dom";
// import COMESOLOGO from "../assets/OmniApp_logo.png";
// import img from "../assets/Rectangle 3463583.png";
// // import Input from "../component/Input";
// import { Eye, Mail, Phone, User } from "lucide-react";
// import Input from "../component/form/Input";
// import Button from "../component/Button/Button";
// // import Button from "../component/Button";

// function Login() {
//     const navigate = useNavigate();

//     const handleLogin = async () => {
//         navigate("/dashboard");
//     };

//     return (
//         <div className=" bg-[#fff] flex h-screen relative md:overflow-hidden  px-[20px] ">
//             {/* LEFT SIDE */}
//             <div className="w-full px-[5px] md:px-[50px] overflow-y-auto  font-poppins flex flex-col">



//                 {/* CENTERED FORM */}
//                 <div className=" xl:max-w-[495px] flex-1 flex gap-[30px] xl:gap-2 flex-col justify-center">
//                     {/* LOGO (TOP) */}

//                     <img
//                         src={COMESOLOGO}
//                         className=" w-[165px] h-[41px]"
//                         alt="Logo"
//                     />
//                     <h1 className="text-[17px] md:mt-[20px] md:text-[20px]  font-semibold  leading-[12px] text-[#000]"
//                         style={{ fontFamily: "SPBold" }}>Welcome Back</h1>
//                     <h3 className="md:mt-2 md:text-[14px] leading-[12px]   text-[#000]"
//                         style={{ fontFamily: "SPNormal" }}>Sign in to the OmniApp admin dashboard.</h3>
//                     <form className="space-y-4 mt-[10px]">

//                         <Input
//                             border="#fff"
//                             className="border-[#C4C4C4]"
//                             // label="Email address"
//                             placeholder="Username/email"

//                         // leftIcon={<Mail size={18} />}
//                         />


//                         <Input
//                             type="password"
//                             className="border-[#C4C4C4]"

//                             // label="Phone number"
//                             placeholder="+234 901 334 7728"
//                             // leftIcon={<Phone size={18} />}
//                             rightIcon={<Eye />}
//                         />

//                     </form>

//                     <Button className="md:mt-[40px] bg-[#0078B2] py-[14px] md:py-[17px] rounded-full"
//                         children="Login" onClick={handleLogin} />



//                 </div>
//             </div>

//             {/* RIGHT SIDE IMAGE */}
//             <div className="hidden py-[20px] xl:flex w-full items-center justify-center bg-[#F8F9F9]">
//                 <img
//                     src={img}
//                     alt="Login Illustration"
//                     className="w-full h-full"
//                 />
//             </div>
//         </div>
//     );
// }

// export default Login;

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Eye, Mail, Phone, User } from "lucide-react";
// import { useAuthStore } from "../store/authStore";
import COMESOLOGO from "../assets/OmniApp_logo.png";
import img from "../assets/Rectangle 3463583.png";
import Input from "../component/form/Input";
import Button from "../component/Button/Button";
import { toast } from "sonner";
import { useAuthStore } from "../lib/hooks/usersStore";

function Login() {
  const navigate = useNavigate();
  const { login, loading } = useAuthStore();

  const [formData, setFormData] = useState({
    Email: "",
    PhoneNumber: '',
    Password: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validate form
    if (!formData.Email && !formData.PhoneNumber) {
      toast.error("Please enter email or phone number");
      return;
    }

    if (!formData.Password) {
      toast.error("Please enter password");
      return;
    }

    await login(formData, navigate);
  };

  return (
    <div className="bg-[#fff] flex h-screen relative md:overflow-hidden px-[20px]">
      {/* LEFT SIDE */}
      <div className="w-full px-[5px] md:px-[50px] overflow-y-auto font-poppins flex flex-col">
        {/* CENTERED FORM */}
        <div className="xl:max-w-[495px] flex-1 flex gap-[30px] xl:gap-2 flex-col justify-center">
          {/* LOGO */}
          <img
            src={COMESOLOGO}
            className="w-[165px] h-[41px]"
            alt="Logo"
          />

          <h1
            className="text-[17px] md:mt-[20px] md:text-[20px] font-semibold leading-[12px] text-[#000]"
            style={{ fontFamily: "SPBold" }}
          >
            Welcome Back
          </h1>

          <h3
            className="md:mt-2 md:text-[14px] leading-[12px] text-[#000]"
            style={{ fontFamily: "SPNormal" }}
          >
            Sign in to the OmniApp admin dashboard.
          </h3>

          <form onSubmit={handleSubmit} className="space-y-4 mt-[10px]">
            <Input
              name="Email"
              value={formData.Email}
              onChange={handleChange}
              border="#fff"
              className="border-[#C4C4C4] placeholder:text-[#000] text-[#000]"
              placeholder="Email address"
              type="email"
              disabled={loading}
            />

            <Input
              name="Password"
              value={formData.Password}
              onChange={handleChange}
              type="password"
              className="border-[#C4C4C4] placeholder:text-[#000]"
              placeholder="Password"
              rightIcon={<Eye />}
              disabled={loading}
            />

            <Button
              className="md:mt-[40px] bg-[#0078B2] py-[14px] md:py-[17px] rounded-full"
              children={loading ? "Logging in..." : "Login"}
              onClick={handleSubmit}
              disabled={loading}
              type="submit"
            />
          </form>
        </div>
      </div>

      {/* RIGHT SIDE IMAGE */}
      <div className="hidden py-[20px] xl:flex w-full items-center justify-center bg-[#F8F9F9]">
        <img
          src={img}
          alt="Login Illustration"
          className="w-full h-full"
        />
      </div>
    </div>
  );
}

export default Login;