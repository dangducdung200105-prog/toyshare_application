function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg bg-white py-4 sticky-top">
      <div className="container">
        <h3 className="brand">ToyShare</h3>

        <div className="mx-auto d-flex gap-5">
          <a href="/">Discover</a>

          <a href="/">My Toys</a>

          <a href="/">Borrow</a>

          <a href="/">About</a>
        </div>

        <button className="btn btn-outline-dark rounded-pill px-4">
          Share a Toy
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
