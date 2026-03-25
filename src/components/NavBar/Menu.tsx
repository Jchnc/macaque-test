import type { MenuItem } from "../../types/MenuItems";
import Button from "../Button/Button";
import Item from "./Item";

export default function Menu({ Items }: { Items: MenuItem[] }) {
  return (
    <nav className="flex justify-between container mx-auto py-4 items-center">
      <div>
        <a href="#" className="text-mc-secondary font-bold">
          <img src="/images/logo.svg" alt="Site Logo" />
        </a>
      </div>
      <div className="flex justify-end items-center">
        <ul className="bg-mc-neutral-700 flex gap-6">
          {Items.map((item, index) => (
            <Item key={index} Item={item} />
          ))}
        </ul>
        <Button className="ml-8">
          <div className="flex row items-center gap-4">
            <span>Register Now</span>
            <svg
              width="15"
              height="20"
              viewBox="0 0 5 3"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M3.105 2.18689L3.92956 1.36233C4.02735 1.26454 4.02735 1.10599 3.92956 1.0082L3.105 0.183638M3.85622 1.18526L0.183594 1.18526"
                stroke="white"
                stroke-width="0.367253"
                stroke-linecap="round"
              />
            </svg>
          </div>
        </Button>
      </div>
    </nav>
  );
}
