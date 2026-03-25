import type { MenuItem } from "../../types/MenuItems";
import Menu from "./Menu";

const data: MenuItem[] = [
  { label: "Home", href: "#" },
  { label: "Features", href: "#" },
  { label: "Community", href: "#" },
  { label: "Blog", href: "#" },
  { label: "Pricing", href: "#" },
];

export default function NavBar() {
  return <Menu Items={data} />;
}
