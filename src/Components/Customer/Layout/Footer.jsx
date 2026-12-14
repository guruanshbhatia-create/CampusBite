import { Link } from "react-router-dom"
export default function Footer() {
    return (
        <>
        
            {/* Footer Start */}
            <div
                className="container-fluid bg-dark text-light footer my-6 mb-0 py-5 wow fadeIn"
                data-wow-delay="0.1s"
            >
                <div className="container py-5">
                    <div className="row g-5">
                        <div className="col-lg-3 col-md-6">
                            <h4 className="text-light mb-4">Office Address</h4>
                            <p className="mb-2">
                                <i className="fa fa-map-marker-alt me-3" />
                                DAVIET Jalandhar
                            </p>
                            <p className="mb-2">
                                <i className="fa fa-phone-alt me-3" />
                                019877443111
                            </p>
                            <p className="mb-2">
                                <i className="fa fa-envelope me-3" />
                                guru@gmail.com
                            </p>
                            <div className="d-flex pt-2">
                                <a
                                    className="btn btn-square btn-outline-light rounded-circle me-1"
                                    href=""
                                >
                                    <i className="fab fa-twitter" />
                                </a>
                                <a
                                    className="btn btn-square btn-outline-light rounded-circle me-1"
                                    href=""
                                >
                                    <i className="fab fa-facebook-f" />
                                </a>
                                <a
                                    className="btn btn-square btn-outline-light rounded-circle me-1"
                                    href=""
                                >
                                    <i className="fab fa-youtube" />
                                </a>
                                <a
                                    className="btn btn-square btn-outline-light rounded-circle me-0"
                                    href=""
                                >
                                    <i className="fab fa-linkedin-in" />
                                </a>
                            </div>
                        </div>
                        <div className="col-lg-3 col-md-6">
                            <h4 className="text-light mb-4">Quick Links</h4>
                            <Link className="btn btn-link" to="/">
                                About Us
                            </Link>
                            <Link className="btn btn-link" to="/">
                                Contact Us
                            </Link>
                            <Link className="btn btn-link" to="/">
                                Our Services
                            </Link>
                            <Link className="btn btn-link" to="/">
                                Terms &amp; Condition
                            </Link>
                            <Link className="btn btn-link" to="/">
                                Support
                            </Link>
                        </div>
                        <div className="col-lg-3 col-md-6">
                            <h4 className="text-light mb-4">Quick Links</h4>
                            <Link className="btn btn-link" to="/">
                                About Us
                            </Link>
                            <Link className="btn btn-link" to="/">
                                Contact Us
                            </Link>
                            <Link className="btn btn-link" to="/">
                                Our Services
                            </Link>
                            <Link className="btn btn-link" to="/">
                                Terms &amp; Condition
                            </Link>
                            <Link className="btn btn-link" to="/">
                                Support
                            </Link>
                        </div>
                        <div className="col-lg-3 col-md-6">
                            <h4 className="text-light mb-4">Photo Gallery</h4>
                            <div className="row g-2">
                                <div className="col-4">
                                    <img
                                        className="img-fluid bg-light rounded p-1"
                                        src="img/product-1.jpg"
                                        alt="Image"
                                    />
                                </div>
                                <div className="col-4">
                                    <img
                                        className="img-fluid bg-light rounded p-1"
                                        src="img/product-2.jpg"
                                        alt="Image"
                                    />
                                </div>
                                <div className="col-4">
                                    <img
                                        className="img-fluid bg-light rounded p-1"
                                        src="img/product-3.jpg"
                                        alt="Image"
                                    />
                                </div>
                                <div className="col-4">
                                    <img
                                        className="img-fluid bg-light rounded p-1"
                                        src="img/product-2.jpg"
                                        alt="Image"
                                    />
                                </div>
                                <div className="col-4">
                                    <img
                                        className="img-fluid bg-light rounded p-1"
                                        src="img/product-3.jpg"
                                        alt="Image"
                                    />
                                </div>
                                <div className="col-4">
                                    <img
                                        className="img-fluid bg-light rounded p-1"
                                        src="img/product-1.jpg"
                                        alt="Image"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* Footer End */}
            
  {/* Copyright Start */}
  <div
    className="container-fluid copyright text-light py-4 wow fadeIn"
    data-wow-delay="0.1s"
  >
    <div className="container">
      <div className="row">
        <div className="col-md-6 text-center text-md-start mb-3 mb-md-0">
          © <a href="#">Guruansh</a>, All Right Reserved.
        </div>
        <div className="col-md-6 text-center text-md-end">
          {/*/*** This template is free as long as you keep the footer author’s credit link/attribution link/backlink. If you'd like to use the template without the footer author’s credit link/attribution link/backlink, you can purchase the Credit Removal License from "https://htmlcodex.com/credit-removal". Thank you for your support. *** /*/}
          Designed By <a href="">Guruansh Bhatia</a>
          <br />
         
        </div>
      </div>
    </div>
  </div>
  {/* Copyright End */}


        </>

    )
}