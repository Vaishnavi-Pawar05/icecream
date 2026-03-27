import "./navbar.css";
function Navbar(){
    return (
        <nav>
            <div className="nav-menus">
            <span className="logoname">IceCream Shop</span>
            <a href="/">Home</a>{" "}
            <a href="/about">About Us</a>{" "}
            <a href="/contact">Contact Us</a>
            </div>
        </nav>
    );
}
export default Navbar;