export default function Navbar() {
  return (
    <>
      <section className="navbar-area navbar-one">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <nav className="navbar navbar-expand-lg">
                <a className="navbar-brand" href="javascript:void(0)">
                  <img
                    src="./src/images/logonav.png" 
                    alt="Logo"
                    style={{width: "220px", height: "auto"}}
                  ></img>
                </a>
                <button
                  className="navbar-toggler"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#navbarOne"
                  aria-controls="navbarOne"
                  aria-expanded="false"
                  aria-label="Toggle navigation"
                >
                  <span className="toggler-icon"></span>
                  <span className="toggler-icon"></span>
                  <span className="toggler-icon"></span>
                </button>
                <div
                  className="collapse navbar-collapse sub-menu-bar"
                  id="navbarOne"
                >
                  <ul className="navbar-nav m-auto">
                    <li className="nav-item">
                      <a href="/">Home</a>
                    </li>
                    <li className="nav-item">
                      <a href="/services">Services</a>
                    </li>

                    <li className="nav-item">
                      <a
                        className="page-scroll"
                        data-bs-toggle="collapse"
                        data-bs-target="#sub-nav1"
                        aria-controls="sub-nav1"
                        aria-expanded="false"
                        aria-label="Toggle navigation"
                        href="javascript:void(0)"
                      >
                        About
                        <div className="sub-nav-toggler">
                          <span>
                            <i className="lni lni-chevron-down"></i>
                          </span>
                        </div>
                      </a>
                      <ul className="sub-menu collapse" id="sub-nav1">
                        <li>
                          <a href="/about">About Us</a>
                        </li>
                        <li>
                          <a
                            className="page-scroll"
                            data-bs-toggle="collapse"
                            data-bs-target="#sub-nav2"
                            aria-controls="sub-nav2"
                            aria-expanded="false"
                            aria-label="Toggle navigation"
                            href="javascript:void(0)"
                          >
                            Our Portfolio
                            <div className="sub-nav-toggler">
                              <span>
                                <i className="lni lni-chevron-down"></i>
                              </span>
                            </div>
                          </a>
                          <ul className="sub-menu collapse" id="sub-nav2">
                            <li>
                              <a href="/villa-mercedes">
                                Villa Mercedes
                              </a>
                            </li>
                            <li>
                              <a href="/gestock">Gestock</a>
                            </li>
                            <li>
                              <a href="{{route('api-integration')}}">
                                REST API Integration El Salvador IRS
                              </a>
                            </li>
                          </ul>
                        </li>
                        <li>
                          <a href="/team">Our Teams</a>
                        </li>
                      </ul>
                    </li>
                  </ul>
                </div>
                <div className="navbar-btn d-none d-sm-inline-block">
                  <ul>
                    <li>
                      <a className="btn primary-btn-outline" href="#contact-us">
                        Get in Touch
                      </a>
                    </li>
                  </ul>
                </div>
              </nav>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
