import NavBar from "./navbar";





const Header = () => {
  return (
    <>
      <header>
        <div>
          <h2>logo</h2>
          <div>
            <a href="#">home</a>
          </div>
        </div>
      </header>

      <section>
        <div>
          <h3>About Us</h3>
        </div>
      </section>

      <NavBar />
    </>
  );
};

export default Header;

export const Button = () => {
  const data = "register";
  return <button>{data}</button>;
};
