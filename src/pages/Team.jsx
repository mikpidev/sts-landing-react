/* <!--======
https://i.ibb.co/FkdpqrkM/pineda.jpg
https://i.ibb.co/W4sYXwbH/magana.jpg
https://i.ibb.co/8LrHsm3V/monge.jpg
======--> */
import MainLayout from "../layouts/MainLayout";

export default function Team() {
  return (
    <MainLayout>
      <section className="team-area">
        <div className="container">
          <div className="row">
            <div className="col-lg-3 col-md-6">
              <div className="single-team text-center team-style-one">
                <div className="team-image">
                  <img
                    src="https://i.ibb.co/FkdpqrkM/pineda.jpg"
                    alt="Team"
                  ></img>
                </div>
                <div className="team-content">
                  <h4 className="name">Miguel Pineda</h4>
                  <span className="sub-title">
                    Software Developer / Backend Developer
                  </span>
                  <ul className="social">
                    {/* <!--                      <li>
                        <a href="javascript:void(0)">
                        <i className="lni lni-facebook-filled"></i>
                        </a>
                     </li>
                     <li>
                        <a href="javascript:void(0)">
                        <i className="lni lni-twitter-original"></i>
                        </a>
                     </li> --> */}
                    <li>
                      <a href="https://www.linkedin.com/in/miguel-pineda-637a1326b/">
                        <i className="lni lni-linkedin-original"></i>
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
              {/*             <!-- single team -->
               */}{" "}
            </div>
            <div className="col-lg-3 col-md-6">
              <div className="single-team text-center team-style-one">
                <div className="team-image">
                  <img
                    src="https://i.ibb.co/jv4zjJVc/magana.jpg"
                    alt="Team"
                  ></img>
                </div>
                <div className="team-content">
                  <h4 className="name">Christian Magana</h4>
                  <span className="sub-title">
                    Infrastructure Engineer / Cloud Engineer
                  </span>
                  <ul className="social">
                    {/* <!--                      <li>
                        <a href="javascript:void(0)">
                        <i className="lni lni-facebook-filled"></i>
                        </a>
                     </li>
                     <li>
                        <a href="javascript:void(0)">
                        <i className="lni lni-twitter-original"></i>
                        </a>
                     </li> --> */}
                    <li>
                      <a href="https://www.linkedin.com/in/christian-chacon-77474423b/">
                        <i className="lni lni-linkedin-original"></i>
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
              {/*             <!-- single team -->
               */}{" "}
            </div>
            <div className="col-lg-3 col-md-6">
              <div className="single-team text-center team-style-one">
                <div className="team-image">
                  <img
                    src="https://i.ibb.co/8LrHsm3V/monge.jpg"
                    alt="Team"
                  ></img>
                </div>
                <div className="team-content">
                  <h4 className="name">Luis Monge</h4>
                  <span className="sub-title">
                    DevOps Engineer / Systems Engineer
                  </span>
                  <br></br>
                  <ul className="social">
                    {/* <!--                      <li>
                        <a href="javascript:void(0)">
                        <i className="lni lni-facebook-filled"></i>
                        </a>
                     </li>
                     <li>
                        <a href="javascript:void(0)">
                        <i className="lni lni-twitter-original"></i>
                        </a>
                     </li> --> */}
                    <li>
                      <a href="https://www.linkedin.com/in/luis-jose-monge-avila-a7a488267?utm_source=share_via&utm_content=profile&utm_medium=member_android">
                        <i className="lni lni-linkedin-original"></i>
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
              {/*             <!-- single team -->
               */}{" "}
            </div>
            {/*       <!-- row -->
             */}{" "}
          </div>
        </div>
        {/*    <!-- container -->
         */}
      </section>

    </MainLayout>
  );
}
