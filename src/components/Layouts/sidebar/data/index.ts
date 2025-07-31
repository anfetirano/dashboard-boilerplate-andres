import * as Icons from "../icons";

const base = "/dashboard"; // ✅ base path

export const NAV_DATA = [
  {
    label: "MAIN MENU",
    items: [
      {
        title: "Dashboard",
        icon: Icons.HomeIcon,
        items: [
          {
            title: "eCommerce",
            url: `${base}`, // ✅ /dashboard
          },
        ],
      },
      {
        title: "Calendar",
        url: `${base}/calendar`, // ✅ /dashboard/calendar
        icon: Icons.Calendar,
        items: [],
      },
      {
        title: "Profile",
        url: `${base}/profile`, // ✅ /dashboard/profile
        icon: Icons.User,
        items: [],
      },
      {
        title: "Forms",
        icon: Icons.Alphabet,
        items: [
          {
            title: "Form Elements",
            url: `${base}/forms/form-elements`,
          },
          {
            title: "Form Layout",
            url: `${base}/forms/form-layout`,
          },
        ],
      },
      {
        title: "Tables",
        url: `${base}/tables`,
        icon: Icons.Table,
        items: [
          {
            title: "Tables",
            url: `${base}/tables`,
          },
        ],
      },
      {
        title: "Pages",
        icon: Icons.Alphabet,
        items: [
          {
            title: "Settings",
            url: `${base}/pages/settings`,
          },
        ],
      },
    ],
  },
  {
    label: "OTHERS",
    items: [
      {
        title: "Charts",
        icon: Icons.PieChart,
        items: [
          {
            title: "Basic Chart",
            url: `${base}/charts/basic-chart`,
          },
        ],
      },
      {
        title: "UI Elements",
        icon: Icons.FourCircle,
        items: [
          {
            title: "Alerts",
            url: `${base}/ui-elements/alerts`,
          },
          {
            title: "Buttons",
            url: `${base}/ui-elements/buttons`,
          },
        ],
      },
      {
        title: "Authentication",
        icon: Icons.Authentication,
        items: [
          {
            title: "Sign In",
            url: "/auth/sign-in", // ✅ Este sí se queda fuera del dashboard
          },
        ],
      },
    ],
  },
];
