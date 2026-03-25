import type { MenuItem } from "../../types/MenuItems";

export default function Item({ Item }: { Item: MenuItem }) {
  return (
    <li>
      <a className="text-mc-secondary hover:text-mc-primary" href={Item.href}>{Item.label}</a>
    </li>
  );
}
