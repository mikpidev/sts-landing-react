import MainLayout from "../layouts/MainLayout";

export default function AboutUs() {
  return (
    <MainLayout>
      <section className="about-section py-5">
        <div className="container">
          <div className="row align-items-center g-5">
            {/*             <!-- Imagen -->
             */}{" "}
            <div className="col-lg-6">
              <div className="about-image-wrapper">
                <div className="dots-pattern"></div>

                <img
                  src="{{ asset('images/about.jpg') }}"
                  className="img-fluid about-image"
                  alt="About STS"
                ></img>
              </div>
            </div>
            {/*             <!-- Contenido -->
             */}{" "}
            <div className="col-lg-6">
              <span className="section-subtitle">
                <span className="line"></span>
                OUR STORY
              </span>

              <h2 className="section-title">
                Our team comes with the experience and knowledge
              </h2>

              <div className="about-tabs">
                <ul className="nav nav-pills" id="nav-tab" role="tablist">
                  <li className="nav-item">
                    <button
                      className="nav-link active"
                      data-bs-toggle="pill"
                      data-bs-target="#who"
                    >
                      Who We Are
                    </button>
                  </li>

                  <li className="nav-item">
                    <button
                      className="nav-link"
                      data-bs-toggle="pill"
                      data-bs-target="#vision"
                    >
                      Our Vision
                    </button>
                  </li>

                  <li className="nav-item">
                    <button
                      className="nav-link"
                      data-bs-toggle="pill"
                      data-bs-target="#history"
                    >
                      Our History
                    </button>
                  </li>
                </ul>
              </div>

              <div className="tab-content mt-4">
                <div className="tab-pane fade show active" id="who">
                  <p>
                    It is a long established fact that a reader will be
                    distracted by the readable content of a page when looking at
                    its layout.
                  </p>

                  <p>
                    There are many variations of passages of Lorem Ipsum
                    available, but the majority have suffered alteration.
                  </p>
                </div>

                <div className="tab-pane fade" id="vision">
                  ...
                </div>

                <div className="tab-pane fade" id="history">
                  ...
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </MainLayout>
  );
}
