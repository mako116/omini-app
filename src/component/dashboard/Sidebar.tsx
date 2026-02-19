import { NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  ShoppingBag,
  Truck,
  Users,
  BarChart3,
  DollarSign,
  Settings,
  HelpCircle,
  Tags,
  MenuIcon,
  Bell,
  Home,
  Bolt,
  BellRing,
  BriefcaseBusiness,
} from "lucide-react";
import { cn } from "../../lib/utils";
import logo from "../../assets/OmniApp_logo.png";
import Cardholder from "../../assets/Cardholder";
import ChatsCircle from "../../assets/ChatsCircle";
import Analytics from "../../assets/image 199.png";
import Support from "../../assets/image 201.png";
import Shield from "../../assets/image 202 (1).png";
import Orders from "../../assets/image 198.png";
import Teams from "../../assets/image 204.png";
import Briefcase from "../../assets/image 200.png";
const IconRenderer = ({ icon }: { icon: any }) => {
  // If icon is a string (image path)
  if (typeof icon === "string") {
    return (
      <img
        src={icon}
        alt="icon"
        className="w-5 h-5 object-contain"
      />
    );
  }

  // Otherwise assume it's a React component
  const Icon = icon;
  return <Icon className="w-5 h-5" />;
};


const navigation = [
  {
    items: [{ name: "Overview", href: "/", icon: Home }],
  },
  {
    items: [
      { name: "Analytics", href: "/analytics", icon: Analytics },
      { name: "Community", href: "/community", icon: ChatsCircle },
      { name: "Transaction", href: "/transaction", icon: Cardholder },
      { name: "Businesses", href: "/business-page", icon: Briefcase },
      { name: "Orders", href: "/orders", icon: Orders }, // image
    ],
  },
  {
    title: "Platform",
    items: [
      { name: "Support", href: "/support", icon: Support },
      { name: "Security", href: "/security", icon: Shield },
      { name: "Notifcation", href: "/notifcation", icon: BellRing },
      { name: "Team", href: "/team", icon: Teams },
      { name: "Settings", href: "/settings", icon: Bolt },
    ],
  },
];



export function Sidebar() {
  const navigate = useNavigate();

  return (
    <aside className="w-[200px] h-full bg-sidebar border-[#F0F4F8] border-r border-sidebar-border flex flex-col">
      {/* Logo */}

      {/* <div className="p-6">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-lg">E</span>
          </div>
          <span className="text-xl font-bold text-foreground">eatly</span>
        </div>
      </div> */}

      <div className="p-6">
        <div className="flex items-center gap-2">
          <img
            src={logo} // Replace with your logo path
            alt="Eatly Logo"
            className="w-[150px] h-[37px] object-contain rounded-lg"
          />
          {/* <span className="text-xl font-bold text-foreground">Eatly</span> */}
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 space-y-6 scroll-container overflow-y-auto">
        {navigation.map((section) => (
          <div key={section.title}>
            <h3
              style={{ fontFamily: 'SPBold' }}
              className="px-3 text-[#008ACB] mb-2 text-xs font-medium  uppercase tracking-wider">
              {section.title}
            </h3>
            <div className="space-y-1">
              {section.items.map((item) => (
                <NavLink
                  key={item.name}
                  to={item.href}
                  end={item.href === "/"}
                  className={({ isActive }) =>
                    cn(
                      "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                      isActive
                        ? "bg-primary/10 text-[#008ACB] border"
                        : "text-sidebar-foreground hover:bg-secondary"
                    )
                  }
                >
                  <IconRenderer icon={item.icon} />
                  <span>{item.name}</span>
                </NavLink>
              ))}
            </div>
          </div>
        ))}
      </nav>

      {/* Bottom CTA */}
      {/* <div className="p-4 m-4 bg-primary rounded-xl text-primary-foreground">
        <div className="flex items-start gap-3 mb-3">
          <div className="text-4xl">👨‍🍳</div>
          <p className="text-sm font-medium">
            Please, organize your vendors through button below!
          </p>
        </div>
        <Button onClick={() => navigate("/menu")} variant="secondary" size="sm" className="w-full">
          Manage Vendors
        </Button>
      </div> */}
    </aside>
  );
}
