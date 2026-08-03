import MainLayout from "../layouts/MainLayout";

import { useEffect } from "react";

export default function Gestock() {
  useEffect(() => {
    const filters = document.querySelectorAll(".portfolio-menu button");

    filters.forEach((filter) => {
      filter.addEventListener("click", function () {
        filters.forEach((btn) => {
          btn.classList.remove("active");
        });

        this.classList.add("active");

        let selectedFilter = filter.getAttribute("data-filter");

        let itemsToHide = document.querySelectorAll(
          `.grid .col-lg-4:not([data-filter='${selectedFilter}'])`,
        );

        let itemsToShow = document.querySelectorAll(
          `.grid [data-filter='${selectedFilter}']`,
        );

        if (selectedFilter === "all") {
          itemsToHide = [];
          itemsToShow = document.querySelectorAll(".grid [data-filter]");
        }

        itemsToHide.forEach((el) => {
          el.classList.add("hide");
          el.classList.remove("show");
        });

        itemsToShow.forEach((el) => {
          el.classList.remove("hide");
          el.classList.add("show");
        });
      });
    });

    // GLightbox
    const myGallery = GLightbox({
      selector: ".glightbox",
      type: "image",
      width: 900,
    });

    // limpieza cuando desmonta el componente
    return () => {
      filters.forEach((filter) => {
        filter.replaceWith(filter.cloneNode(true));
      });
    };
  }, []);

  return (
    <MainLayout>
      <link
        rel="stylesheet"
        href="https://cdn.jsdelivr.net/npm/glightbox@3.1.0/dist/css/glightbox.min.css"
      />

      <section className="portfolio-area portfolio-one py-5">
        <div className="container-fluid px-lg-5 px-3">
          <div className="row align-items-center mb-5">
            {/*          <!-- Texto -->
             */}
            <div className="col-lg-8">
              <h1 className="display-2 fw-bold mt-2">Gestock</h1>
              <span className=" fw-semibold text-uppercase">
                Sales Management System
              </span>

              <p>
                <br></br>
              </p>

              <div className="tech-stack">
                <div className="tech-icon">
                  <i className="devicon-laravel-original colored"></i>
                </div>

                <div className="tech-icon">
                  <i className="devicon-php-plain colored"></i>
                </div>

                <div className="tech-icon">
                  <i className="devicon-mysql-original colored"></i>
                </div>

                <div className="tech-icon">
                  <i className="devicon-bootstrap-plain colored"></i>
                </div>

                <div className="tech-icon">
                  <i className="devicon-javascript-plain colored"></i>
                </div>

                <div className="tech-icon">
                  <i className="devicon-docker-plain colored"></i>
                </div>

                <div className="tech-icon">
                  <i className="devicon-oracle-original colored"></i>
                </div>

                <div className="tech-icon">
                  <i className="devicon-linux-plain colored"></i>
                </div>
              </div>

              <br></br>
              <p className="lead text-muted">
                Gestock is a multi-tenant business management platform designed
                to adapt to different industries. It provides tools for
                inventory control, sales management, customer administration,
                reporting, and electronic invoicing, allowing each business to
                operate in an independent and scalable environment.
              </p>
            </div>
            {/*          <!-- Logo -->
             */}
            <div className="col-lg-4 text-center">
              <img
                src="https://i.ibb.co/605r0jry/Gestock.png"
                className="img-fluid"
                style={{ maxWidth: "220px", marginTop: "30px" }}
              ></img>
            </div>
         </div>
          <div className="row">
            <div className="col-lg-12">
              <div className="portfolio-menu">
                <button className="active" data-filter="features">
                  FEATURES
                </button>
                <button data-filter="tech">TECH STACK</button>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="portfolio-area portfolio-one py-0">
        <div className="container-fluid px-lg-5 px-3">
          <div className="row grid">
            <div className="col-lg-4 col-sm-6 show" data-filter="features">
              <div className="portfolio-style-one text-center">
                <div className="portfolio-image">
                  <a>
                    <img
                      src="https://i.ibb.co/1tkwbXHS/login.png"
                      alt="login"
                      border="0"
                    ></img>
                  </a>
                </div>
                <div className="portfolio-overlay d-flex align-items-center">
                  <div className="portfolio-content">
                    <div className="portfolio-icon">
                      <a
                        className="image-popup-two glightbox"
                        href="https://i.ibb.co/1tkwbXHS/login.png"
                      >
                        <i className="lni lni-zoom-in"></i>
                      </a>
                    </div>
                    <div className="portfolio-text">
                      <h4 className="portfolio-title">
                        <a href="javascript:void(0)">Login</a>
                      </h4>
                      <p className="text">
                        Fast point-of-sale interface designed for high-volume
                        daily sales.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-4 col-sm-6 show" data-filter="features">
              <div className="portfolio-style-one text-center">
                <div className="portfolio-image">
                  <a>
                    <img
                      src="https://i.ibb.co/LDgtZDyp/multitennant.png"
                      alt="multitennant"
                    ></img>
                  </a>
                </div>
                <div className="portfolio-overlay d-flex align-items-center">
                  <div className="portfolio-content">
                    <div className="portfolio-icon">
                      <a
                        className="image-popup-two glightbox"
                        href="https://i.ibb.co/LDgtZDyp/multitennant.png"
                      >
                        <i className="lni lni-zoom-in"></i>
                      </a>
                    </div>
                    <div className="portfolio-text">
                      <h4 className="portfolio-title">
                        <a href="javascript:void(0)">Multi-tenant Platform</a>
                      </h4>
                      <p className="text">
                        Generate and send DTEs directly to the tax authority.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              {/*             <!-- single portfolio -->
               */}
            </div>

            <div className="col-lg-4 col-sm-6 show" data-filter="features">
              <div className="portfolio-style-one text-center">
                <div className="portfolio-image">
                  <img
                    src="https://i.ibb.co/99rJDsTP/dashboard.png"
                    alt="dashboard"
                  />
                </div>
                <div className="portfolio-overlay d-flex align-items-center">
                  <div className="portfolio-content">
                    <div className="portfolio-icon">
                      <a
                        className="image-popup-two glightbox"
                        href="https://i.ibb.co/99rJDsTP/dashboard.png"
                      >
                        <i className="lni lni-zoom-in"></i>
                      </a>
                    </div>
                    <div className="portfolio-text">
                      <h4 className="portfolio-title">
                        <a href="javascript:void(0)">Dashboard</a>
                      </h4>
                      <p className="text">
                        Manage user accounts, assign roles, and control access
                        to different areas of the system, ensuring a secure and
                        organized workflow.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              {/*             <!-- single portfolio -->
               */}
            </div>

            <div className="col-lg-4 col-sm-6 show" data-filter="features">
              <div className="portfolio-style-one text-center">
                <div className="portfolio-image">
                  <img src="https://i.ibb.co/whQd278d/users.png" alt="users" />
                </div>
                <div className="portfolio-overlay d-flex align-items-center">
                  <div className="portfolio-content">
                    <div className="portfolio-icon">
                      <a
                        className="image-popup-two glightbox"
                        href="https://i.ibb.co/whQd278d/users.png"
                      >
                        <i className="lni lni-zoom-in"></i>
                      </a>
                    </div>
                    <div className="portfolio-text">
                      <h4 className="portfolio-title">
                        <a href="javascript:void(0)">Users Management</a>
                      </h4>
                      <p className="text">
                        Export all sales documents within a selected date range
                        into a ZIP file containing PDF invoices and their
                        corresponding JSON files for accounting and tax
                        purposes.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              {/*             <!-- single portfolio -->
               */}
            </div>

            <div className="col-lg-4 col-sm-6 show" data-filter="features">
              <div className="portfolio-style-one text-center">
                <div className="portfolio-image">
                  <img
                    src="https://i.ibb.co/RZcpFLW/customers.png"
                    alt="customers"
                  />
                </div>
                <div className="portfolio-overlay d-flex align-items-center">
                  <div className="portfolio-content">
                    <div className="portfolio-icon">
                      <a
                        className="image-popup-two glightbox"
                        href="https://i.ibb.co/RZcpFLW/customers.png"
                      >
                        <i className="lni lni-zoom-in"></i>
                      </a>
                    </div>
                    <div className="portfolio-text">
                      <h4 className="portfolio-title">
                        <a href="javascript:void(0)">Customer Management</a>
                      </h4>
                      <p className="text">
                        Centralize customer information, quickly search existing
                        records, and simplify the sales process with organized
                        and up-to-date customer profiles.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              {/*             <!-- single portfolio -->
               */}
            </div>

            <div className="col-lg-4 col-sm-6 show" data-filter="features">
              <div className="portfolio-style-one text-center">
                <div className="portfolio-image">
                  <img
                    src="https://i.ibb.co/4RGfk4KN/salesindex.png"
                    alt="salesindex"
                  />
                </div>
                <div className="portfolio-overlay d-flex align-items-center">
                  <div className="portfolio-content">
                    <div className="portfolio-icon">
                      <a
                        className="image-popup-two glightbox"
                        href="https://i.ibb.co/4RGfk4KN/salesindex.png"
                      >
                        <i className="lni lni-zoom-in"></i>
                      </a>
                    </div>
                    <div className="portfolio-text">
                      <h4 className="portfolio-title">
                        <a href="javascript:void(0)">Sales History</a>
                      </h4>
                      <p className="text">
                        Manage user accounts, assign roles, and control access
                        to different areas of the system, ensuring a secure and
                        organized workflow.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              {/*             <!-- single portfolio -->
               */}
            </div>

            <div className="col-lg-4 col-sm-6 show" data-filter="features">
              <div className="portfolio-style-one text-center">
                <div className="portfolio-image">
                  <img
                    src="https://i.ibb.co/LDwfzPPc/salescreate.png"
                    alt="salesindex"
                  />
                </div>
                <div className="portfolio-overlay d-flex align-items-center">
                  <div className="portfolio-content">
                    <div className="portfolio-icon">
                      <a
                        className="image-popup-two glightbox"
                        href="https://i.ibb.co/LDwfzPPc/salescreate.png"
                      >
                        <i className="lni lni-zoom-in"></i>
                      </a>
                    </div>
                    <div className="portfolio-text">
                      <h4 className="portfolio-title">
                        <a href="javascript:void(0)">POS</a>
                      </h4>
                      <p className="text">
                        Manage user accounts, assign roles, and control access
                        to different areas of the system, ensuring a secure and
                        organized workflow.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              {/*             <!-- single portfolio -->
               */}
            </div>

            <div className="row grid">
              <div className="col-lg-4 col-sm-6 hide" data-filter="tech">
                <div className="portfolio-style-one text-center">
                  <div className="portfolio-tech-image">
                    <img
                      src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/laravel/laravel-original-wordmark.svg"
                      border="0"
                    />
                  </div>
                  <div className="portfolio-overlay d-flex align-items-center">
                    <div className="portfolio-content">
                      <div className="portfolio-icon">
                        <a
                          className="image-popup-two glightbox"
                          href="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/laravel/laravel-original-wordmark.svg"
                        >
                          <i className="lni lni-zoom-in"></i>
                        </a>
                      </div>
                      <div className="portfolio-text">
                        <h4 className="portfolio-title">
                          <a href="javascript:void(0)">Laravel</a>
                        </h4>
                        <p className="text">
                          Built the backend, business logic, authentication, and
                          electronic invoicing workflows.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                {/*                <!-- single portfolio -->
                 */}
              </div>

              <div className="col-lg-4 col-sm-6 hide" data-filter="tech">
                <div className="portfolio-style-one text-center">
                  <div className="portfolio-tech-image">
                    <img
                      src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/php/php-original.svg"
                      border="0"
                    />
                  </div>
                  <div className="portfolio-overlay d-flex align-items-center">
                    <div className="portfolio-content">
                      <div className="portfolio-icon">
                        <a
                          className="image-popup-two glightbox"
                          href="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/php/php-original.svg"
                        >
                          <i className="lni lni-zoom-in"></i>
                        </a>
                      </div>
                      <div className="portfolio-text">
                        <h4 className="portfolio-title">
                          <a href="javascript:void(0)">PHP</a>
                        </h4>
                        <p className="text">
                          Developed the server-side application logic and
                          integrated external tax authority services.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                {/*                <!-- single portfolio -->
                 */}
              </div>

              <div className="col-lg-4 col-sm-6 hide" data-filter="tech">
                <div className="portfolio-style-one text-center">
                  <div className="portfolio-tech-image">
                    <img
                      src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original-wordmark.svg"
                      border="0"
                    />
                  </div>
                  <div className="portfolio-overlay d-flex align-items-center">
                    <div className="portfolio-content">
                      <div className="portfolio-icon">
                        <a
                          className="image-popup-two glightbox"
                          href="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original-wordmark.svg"
                        >
                          <i className=" lni lni-zoom-in"></i>
                        </a>
                      </div>
                      <div className="portfolio-text">
                        <h4 className="portfolio-title">
                          <a href="javascript:void(0)">MySQL</a>
                        </h4>
                        <p className="text">
                          Stored and managed business data, including products,
                          customers, sales, and inventory.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                {/*                <!-- single portfolio -->
                 */}
              </div>

              <div className="col-lg-4 col-sm-6 hide" data-filter="tech">
                <div className="portfolio-style-one text-center">
                  <div className="portfolio-tech-image">
                    <img
                      src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/bootstrap/bootstrap-original-wordmark.svg"
                      border="0"
                    />
                  </div>
                  <div className="portfolio-overlay d-flex align-items-center">
                    <div className="portfolio-content">
                      <div className="portfolio-icon">
                        <a
                          className="image-popup-two glightbox"
                          href="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/bootstrap/bootstrap-original-wordmark.svg"
                        >
                          <i className=" lni lni-zoom-in"></i>
                        </a>
                      </div>
                      <div className="portfolio-text">
                        <h4 className="portfolio-title">
                          <a href="javascript:void(0)">Bootstrap</a>
                        </h4>
                        <p className="text">
                          Created a responsive and consistent user interface
                          optimized for desktop and tablet use.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                {/*                <!-- single portfolio -->
                 */}
              </div>

              <div className="col-lg-4 col-sm-6 hide" data-filter="tech">
                <div className="portfolio-style-one text-center">
                  <div className="portfolio-tech-image">
                    <img
                      src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-plain.svg"
                      border="0"
                    />
                  </div>
                  <div className="portfolio-overlay d-flex align-items-center">
                    <div className="portfolio-content">
                      <div className="portfolio-icon">
                        <a
                          className="image-popup-two glightbox"
                          href="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-plain.svg"
                        >
                          <i className=" lni lni-zoom-in"></i>
                        </a>
                      </div>
                      <div className="portfolio-text">
                        <h4 className="portfolio-title">
                          <a href="javascript:void(0)">JavaScript</a>
                        </h4>
                        <p className="text">
                          Enhanced the user experience with dynamic forms,
                          interactive tables, and real-time validations.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                {/*                <!-- single portfolio -->
                 */}
              </div>

              <div className="col-lg-4 col-sm-6 hide" data-filter="tech">
                <div className="portfolio-style-one text-center">
                  <div className="portfolio-tech-image">
                    <img
                      src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original-wordmark.svg"
                      border="0"
                    />
                  </div>
                  <div className="portfolio-overlay d-flex align-items-center">
                    <div className="portfolio-content">
                      <div className="portfolio-icon">
                        <a
                          className="image-popup-two glightbox"
                          href="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original-wordmark.svg"
                        >
                          <i className=" lni lni-zoom-in"></i>
                        </a>
                      </div>
                      <div className="portfolio-text">
                        <h4 className="portfolio-title">
                          <a href="javascript:void(0)">Docker</a>
                        </h4>
                        <p className="text">
                          Provided a consistent local development environment
                          and hosted the electronic signature service required
                          for DTE generation.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                {/*                <!-- single portfolio -->
                 */}
              </div>

              <div className="col-lg-4 col-sm-6 hide" data-filter="tech">
                <div className="portfolio-style-one text-center">
                  <div className="portfolio-tech-image">
                    <img
                      src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/oracle/oracle-original.svg"
                      border="0"
                    />
                  </div>
                  <div className="portfolio-overlay d-flex align-items-center">
                    <div className="portfolio-content">
                      <div className="portfolio-icon">
                        <a
                          className="image-popup-two glightbox"
                          href="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/oracle/oracle-original.svg"
                        >
                          <i className=" lni lni-zoom-in"></i>
                        </a>
                      </div>
                      <div className="portfolio-text">
                        <h4 className="portfolio-title">
                          <a href="javascript:void(0)">
                            Oracle Cloud Infrastructure (OCI)
                          </a>
                        </h4>
                        <p className="text">
                          Hosted backups, reports, and cloud resources used by
                          the application.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                {/*                <!-- single portfolio -->
                 */}
              </div>

              <div className="col-lg-4 col-sm-6 hide" data-filter="tech">
                <div className="portfolio-style-one text-center">
                  <div className="portfolio-tech-image">
                    <img
                      src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/linux/linux-original.svg"
                      border="0"
                    />
                  </div>
                  <div className="portfolio-overlay d-flex align-items-center">
                    <div className="portfolio-content">
                      <div className="portfolio-icon">
                        <a
                          className="image-popup-two glightbox"
                          href="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/linux/linux-original.svg"
                        >
                          <i className=" lni lni-zoom-in"></i>
                        </a>
                      </div>
                      <div className="portfolio-text">
                        <h4 className="portfolio-title">
                          <a href="javascript:void(0)">Linux</a>
                        </h4>
                        <p className="text">
                          Deployed and maintained the production environment
                          using Apache, PHP, and scheduled background tasks.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                {/*                <!-- single portfolio -->
                 */}
              </div>

              {/*             <!-- add more cards before this line  -->
               */}
            </div>

            {/*          <!-- add more cards before this line  -->
             */}
          </div>
        </div>
      </section>
    </MainLayout>
  );
}
