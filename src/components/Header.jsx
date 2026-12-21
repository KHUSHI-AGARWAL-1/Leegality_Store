import { Menu, ShoppingCart, UserRound, CircleUserRound, Search } from "lucide-react";

const Header = ({ onMenuClick }) => {
  return (
    <header className="header">
      <button className="menu-button" onClick={onMenuClick}>
        <Menu size={26} />
      </button>

      <div className="search-bar">
        <Search size={21} />
        <input type="text" placeholder="Search products..." />
      </div>

      <div className="header-icons">
        <ShoppingCart />
        <UserRound />
        <CircleUserRound />
      </div>
    </header>
  );
};

export default Header;