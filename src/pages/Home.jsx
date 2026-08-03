import MainLayout from "../layouts/MainLayout";

export default function Home() {
  return (
    <MainLayout>

      <section className="slider-area slider-one">
        <div className="bd-example">
          <div
            id="carouselOne"
            className="carousel slide"
            data-bs-ride="carousel"
          >
            <ol className="carousel-indicators">
              <li
                data-bs-target="#carouselOne"
                data-bs-slide-to="0"
                className="active"
              ></li>
              <li data-bs-target="#carouselOne" data-bs-slide-to="1"></li>
              <li data-bs-target="#carouselOne" data-bs-slide-to="2"></li>
            </ol>
            <div className="carousel-inner">
              <div
                className="carousel-item bg_cover active"
                style={{
                  backgroundImage:
                    "url(https://cdn.ayroui.com/1.0/images/slider/slider-one/1.jpg)",
                }}
              >
                <div className="carousel-caption">
                  <div className="container">
                    <div className="row justify-content-center">
                      <div className="col-xl-6 col-lg-7 col-sm-10">
                        <h2 className="carousel-title">
                          Specialized technical expertise.{" "}
                        </h2>
                        <p className="text">
                          Our team combines extensive industry knowledge with
                          hands-on experience to design, implement, and support
                          reliable technology solutions. We stay up to date with
                          the latest tools and best practices to help businesses
                          overcome technical challenges efficiently.
                        </p>
                        <ul className="carousel-btn rounded-buttons">
                          <li>
                            <a
                              className="btn primary-btn rounded-full"
                              href="javascript:void(0)"
                            >
                              GET STARTED
                            </a>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div
                className="carousel-item bg_cover"
                style={{
                  backgroundImage:
                    "url(https://cdn.ayroui.com/1.0/images/slider/slider-one/2.jpg)",
                }}
              >
                <div className="carousel-caption">
                  <div className="container">
                    <div className="row justify-content-center">
                      <div className="col-xl-6 col-lg-7 col-sm-10">
                        <h2 className="carousel-title">
                          Secure and scalable solutions.
                        </h2>
                        <p className="text">
                          We build solutions with security and future growth in
                          mind. Our systems are designed to protect critical
                          business data while remaining flexible enough to scale
                          as our clients' needs evolve.
                        </p>
                        <ul className="carousel-btn rounded-buttons">
                          <li>
                            <a
                              className="btn primary-btn rounded-full"
                              href="javascript:void(0)"
                            >
                              GET STARTED
                            </a>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div
                className="carousel-item bg_cover"
                style={{
                  backgroundImage:
                    "url(https://cdn.ayroui.com/1.0/images/slider/slider-one/3.jpg)",
                }}
              >
                <div className="carousel-caption">
                  <div className="container">
                    <div className="row justify-content-center">
                      <div className="col-xl-6 col-lg-7 col-sm-10">
                        <h2 className="carousel-title">
                          A strong commitment to continuous innovation.{" "}
                        </h2>
                        <p className="text">
                          Technology is constantly changing, and so are we. We
                          continuously evaluate new technologies, improve our
                          processes, and adopt innovative solutions that help
                          our clients stay competitive in an ever-evolving
                          digital landscape.
                        </p>
                        <ul className="carousel-btn rounded-buttons">
                          <li>
                            <a
                              className="btn primary-btn rounded-full"
                              href="javascript:void(0)"
                            >
                              GET STARTED
                            </a>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <a
              className="carousel-control-prev"
              href="#carouselOne"
              role="button"
              data-bs-slide="prev"
            >
              <i className="lni lni-chevron-left"></i>
            </a>
            <a
              className="carousel-control-next"
              href="#carouselOne"
              role="button"
              data-bs-slide="next"
            >
              <i className="lni lni-chevron-right"></i>
            </a>
          </div>
        </div>
      </section>
    </MainLayout>
  );
}
