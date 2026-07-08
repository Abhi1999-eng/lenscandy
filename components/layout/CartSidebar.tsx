/* eslint-disable @next/next/no-img-element */

export default function CartSidebar() {
  return (
<div className="offcanvas offcanvas-end bg--white cart-side--bar" role="dialog" aria-modal="false"
    id="cartoffcanvasExample">
    <div className="offcanvas-header">
        <div className="title--wrap">
            <h6 className="mb-0">Your Cart Item</h6>
        </div>
        <button type="button" className="btn-close btn-close-black" data-bs-dismiss="offcanvas" aria-label="Close"></button>
    </div>
    <div className="offcanvas-body">
        <div className="row gy-4">
          
            <div className="col-lg-12">
                <div className="cart--item d-flex gap--32">

                    <div className="thumb--wrap radius--8 flex-shrink-0 position-relative">
                        <img className="fit--img radius--8" src="/assets/images/product/l3-1.png" alt="..."/>
                    </div>
                    <div className="content--wrap d-flex justify-content-between align-items-center w--100">
                        <div className="d-flex flex-column">
                            <div className="title--wrap">
                                <h6 className="fs--18 fw--500">Kitchen Cleaner</h6>
                            </div>
                            <div className="price--wrap d-flex justify-content-between align-items-center gap--12">
                                <div
                                    className="quantity_box three border--base d-flex justify-content-between align-items-center">
                                    <button type="button" className="add"><i className="fa fa-plus"></i></button>
                                    <input className="count-input" type="number"  defaultValue="1"/>
                                    <button type="button" className="sub"><i className="fa fa-minus"></i></button>
                                </div>
                                <h6 className="mb-0 fs--16">$95.00</h6>
                            </div>
                        </div>
                        <button className="remove--item d-flex justify-content-center align-items-center text--danger">
                            <i className="fa-solid fa-xmark"></i>
                        </button>
                    </div>
                </div>
            </div>

            <div className="col-lg-12">
                <div className="cart--item d-flex gap--32">
                    <div className="thumb--wrap radius--8 flex-shrink-0 position-relative">
                        <img className="fit--img radius--8" src="/assets/images/product/l3-2.png" alt="..."/>

                    </div>
                    <div className="content--wrap d-flex justify-content-between align-items-center w--100">
                        <div className="d-flex flex-column">
                            <div className="title--wrap">
                                <h6 className="fs--18 fw--500">Yoga Mat Cleaner</h6>
                            </div>
                            <div className="price--wrap d-flex justify-content-between align-items-center gap--12">
                                <div
                                    className="quantity_box three border--base d-flex justify-content-between align-items-center">
                                    <button type="button" className="add"><i className="fa fa-plus"></i></button>
                                    <input className="count-input" type="number"  defaultValue="2"/>
                                    <button type="button" className="sub"><i className="fa fa-minus"></i></button>
                                </div>
                                <h6 className="mb-0 fs--16">$95.00</h6>
                            </div>
                        </div>
                        <button className="remove--item d-flex justify-content-center align-items-center text--danger">
                            <i className="fa-solid fa-xmark"></i>
                        </button>
                    </div>
                </div>
            </div>

            <div className="col-lg-12">
                <div className="cart--item d-flex gap--32">
                    <div className="thumb--wrap radius--8 flex-shrink-0 position-relative">
                        <img className="fit--img radius--8" src="/assets/images/product/l3-3.png" alt="..."/>
                    </div>
                    <div className="content--wrap d-flex justify-content-between align-items-center w--100">
                        <div className="d-flex flex-column">
                            <div className="title--wrap">
                                <h6 className="fs--18 fw--500">Dish Soap Refill</h6>
                            </div>
                            <div className="price--wrap d-flex justify-content-between align-items-center gap--12">
                                <div
                                    className="quantity_box three border--base d-flex justify-content-between align-items-center">
                                    <button type="button" className="add"><i className="fa fa-plus"></i></button>
                                    <input className="count-input" type="number"  defaultValue="3"/>
                                    <button type="button" className="sub"><i className="fa fa-minus"></i></button>
                                </div>
                                <h6 className="mb-0 fs--16">$95.00</h6>
                            </div>
                        </div>

                        <button className="remove--item d-flex justify-content-center align-items-center text--danger">
                            <i className="fa-solid fa-xmark"></i>
                        </button>
                    </div>
                </div>
            </div>
           
            <div className="col-lg-12">
                <div className="price-calculate--box">
                    <ul className="d-flex flex-column gap--16">
                        <li className="d-flex justify-content-between">
                            <p>Subtotal</p>
                            <p className="text--black fw--500">$95.00</p>
                        </li>
                        <li className="d-flex justify-content-between">
                            <p>Shipping Fee</p>
                            <p className="text--black fw--500">$1.25</p>
                        </li>
                        <li className="d-flex justify-content-between">
                            <p>Total</p>
                            <p className="text--black fw--500">$96.25</p>
                        </li>
                    </ul>
                </div>
            </div>
            {/* <!-- price info --> */}

            <div className="col-lg-12 d-flex flex-column gap--10">
                <div className="btn--wrap">
                    <a className='btn btn--secondary btn--lg w--100 radius--4 text-uppercase' href='/cart.html'>View All
                        Cart</a>
                </div>
                <div className="btn--wrap">
                    <a className='btn btn--dark btn--lg w--100 radius--4 text-uppercase' href='/checkout.html'>View
                        Checkout</a>
                </div>
            </div>

        </div>
    </div>
</div>
  );
}
