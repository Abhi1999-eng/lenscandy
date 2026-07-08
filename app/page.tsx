/* eslint-disable @next/next/no-img-element */
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import CartSidebar from "../components/layout/CartSidebar";

export default function Home() {
  return (
    <>
       <div id="smooth-wrapper">
        <div id="smooth-content">
            <main className="pt-0">
<Header />

<section className="hero-section two position-relative z--1 overflow-hidden">
    <div className="container-fluid">
        <div className="row">
            <div className="col-lg-12">
                <div className="d-flex justify-content-between gap--32 w--100">
                    <div className="left-content--wrap flex-shrink-0 position-relative">
                        <div className="row">
                            <div className="col-md-6">
                                <div className="hero-content--wrap">
                                    <p className="heading fs--20 fw--500">Best starting price $18.00</p>
                                    <h1 className="title text-uppercase position-relative" data-text="smart
                                        audio">smart
                                        audio</h1>
                                    <p className="description fw--400 fs--18 w--70">Crafted for comfort and clarity, these
                                        smart
                                        headphones
                                        deliver deep bass, balanced audio</p>
                                    <a className='btn btn--secondary btn--lg radius--8' href='all-product.html'>View
                                        Collection</a>
                                </div>
                            </div>
                        </div>

                        <div className="hero--thumb position-absolute">
                            <img src="assets/images/hero/hero-l2-1.png" alt="..."/>
                        </div>
                    </div>

                    <div className="right-content--wrap flex-shrink-0 position-relative h-100">
                        <div className="thumb d-flex justify-content-center align-items-center">
                            <img src="assets/images/hero/hero-l2-2.png" alt="..."/>
                        </div>
                    </div>
                </div>

            </div>


        </div>
    </div>
</section>

<section className="hight-quality-product--section position-relative">

    <a className='hight-quality--product one position-absolute' href='product-details.html'>
        <img src="assets/images/product/l2-2.png" alt="..."/>
    </a>
    <a className='hight-quality--product two position-absolute' href='product-details.html'>
        <img src="assets/images/product/l2-3.png" alt="..."/>
    </a>
    <a className='hight-quality--product three position-absolute' href='product-details.html'>
        <img src="assets/images/product/l2-10.png" alt="..."/>
    </a>
    <a className='hight-quality--product four position-absolute' href='product-details.html'>
        <img src="assets/images/product/l2-5.png" alt="..."/>
    </a>
    <a className='hight-quality--product five position-absolute' href='product-details.html'>
        <img src="assets/images/product/l2-6.png" alt="..."/>
    </a>


    <div className="container four position-relative">
        <div className="row justify-content-center">
            <div className="col-lg-6">
                <div
                    className="section-content--wrap d-flex flex-column justify-content-center align-items-center gap--32">
                    <h6 className="section--title fs--60 fw--700 text-center mb-0">High-Quality Products Selection</h6>
                    <p className="text-center text-color--lt w--90">Shop our curated selection of premium products, designed
                        to elevate your
                        everyday experiences</p>

                    <div className="btn--wrap d-flex gap--32">
                        <a className='btn btn--secondary btn--lg radius--4' href='all-product.html'>
                            View Product
                        </a>

                        <a className='btn btn--dark btn--lg radius--4' href='about.html'>
                            ABOUT US
                        </a>
                    </div>
                </div>
            </div>
        </div>
    </div>

</section>

<section className="latest--product two section-bg--two py-100">
    <div className="container-fluid">
        <div className="row justify-content-center">
            <div className="col-lg-4">
                <div
                    className="section-content--wrap mb-60 d-flex flex-column justify-content-center align-items-center gap--20">
                    <p className="heading fs--18 fw--500 text--secondary text--underline text-capitalize">Most Popular Picks
                    </p>
                    <h6 className="section--title fs--42 fw--700 text-center text-capitalize mb-0">Customer Favorites</h6>
                </div>
            </div>
        </div>

        <div
            className="row gy-4 row-cols-xxxl-5 row-cols-xxl-4 row-cols-xl-3 row-cols-lg-4 row-cols-md-3 row-cols-sm-2 row-cols-1  justify-content-center">
            <div className="col">
                <div className="product--card style--two bg--white">
                    <div
                        className="thumb--wrap d-flex justify-content-center align-items-center position-relative w--100 overflow-hidden">
                        <div
                            className="product-status d-flex justify-content-between align-items-center position-absolute w--100">
                            <div className="badge--wrap">
                                <span className="badge fs--14 text--black fw--500">Sale</span>
                            </div>
                        </div>

                        <div className="product--cta d-flex flex-column position-absolute">
                            <div className="cta-btn--wrap position-relative">
                                <button
                                    className="cta--btn bg--white d-flex justify-content-center align-items-center radius--50 text--black fav--btn p-0">
                                    <i className="fa-regular fa-heart"></i>
                                </button>
                                <span className="cta-btn--text position-absolute">Add Wishlist</span>
                            </div>
                            <div className="cta-btn--wrap position-relative">
                                <a className='cta--btn bg--white d-flex justify-content-center align-items-center radius--50 text--black fav--btn p-0 position-relative' href='product-details.html'>
                                    {/* <svg className="view" width="18" height="12" viewBox="0 0 18 12" fill="none"
                                        xmlns="http://www.w3.org/2000/svg">
                                        <path
                                            d="M17.9483 5.757C17.922 5.69775 17.2868 4.2885 15.8745 2.87625C13.9928 0.9945 11.616 0 9 0C6.384 0 4.00725 0.9945 2.12549 2.87625C0.713243 4.2885 0.0749929 5.7 0.0517429 5.757C0.0176277 5.83373 0 5.91677 0 6.00075C0 6.08472 0.0176277 6.16777 0.0517429 6.2445C0.0779929 6.30375 0.713243 7.71225 2.12549 9.1245C4.00725 11.0055 6.384 12 9 12C11.616 12 13.9928 11.0055 15.8745 9.1245C17.2868 7.71225 17.922 6.30375 17.9483 6.2445C17.9824 6.16777 18 6.08472 18 6.00075C18 5.91677 17.9824 5.83373 17.9483 5.757ZM9 10.8C6.6915 10.8 4.67475 9.96075 3.00525 8.30625C2.32023 7.62502 1.73743 6.84822 1.27499 6C1.73731 5.1517 2.32012 4.37488 3.00525 3.69375C4.67475 2.03925 6.6915 1.2 9 1.2C11.3085 1.2 13.3253 2.03925 14.9948 3.69375C15.6811 4.37472 16.2652 5.15154 16.7288 6C16.188 7.0095 13.8323 10.8 9 10.8ZM9 2.4C8.28799 2.4 7.59196 2.61114 6.99995 3.00671C6.40793 3.40228 5.94651 3.96453 5.67403 4.62234C5.40156 5.28015 5.33026 6.00399 5.46917 6.70232C5.60808 7.40066 5.95094 8.04212 6.45441 8.54558C6.95788 9.04905 7.59934 9.39192 8.29768 9.53083C8.99601 9.66973 9.71985 9.59844 10.3777 9.32597C11.0355 9.05349 11.5977 8.59207 11.9933 8.00005C12.3889 7.40804 12.6 6.71201 12.6 6C12.599 5.04553 12.2194 4.13043 11.5445 3.45551C10.8696 2.7806 9.95448 2.40099 9 2.4ZM9 8.4C8.52532 8.4 8.06131 8.25924 7.66663 7.99553C7.27195 7.73181 6.96434 7.35698 6.78269 6.91844C6.60104 6.4799 6.55351 5.99734 6.64611 5.53178C6.73872 5.06623 6.9673 4.63859 7.30294 4.30294C7.63859 3.9673 8.06623 3.73872 8.53178 3.64612C8.99734 3.55351 9.4799 3.60104 9.91844 3.78269C10.357 3.96434 10.7318 4.27195 10.9955 4.66663C11.2592 5.06131 11.4 5.52532 11.4 6C11.4 6.63652 11.1471 7.24697 10.6971 7.69706C10.247 8.14714 9.63652 8.4 9 8.4Z"
                                            fill="black" />
                                    </svg> */}
                                </a>
                                <span className="cta-btn--text position-absolute">Quick View</span>
                            </div>
                            <div className="cta-btn--wrap position-relative">
                                <button
                                    className="cta--btn bg--white d-flex justify-content-center align-items-center radius--50 text--black fav--btn p-0 position-relative">
                                    <svg className="compare" width="17" height="14" viewBox="0 0 17 14" fill="none"
                                        xmlns="http://www.w3.org/2000/svg">
                                        <path
                                            d="M12.537 0.514893L15.2961 3.43629C15.5972 3.75515 15.3712 4.2796 14.9326 4.2796H0.0925293"
                                            stroke="black" stroke-width="1.5" />
                                        <path
                                            d="M3.64808 12.7502L0.888991 9.82885C0.587839 9.50998 0.813898 8.98554 1.2525 8.98554H16.0925"
                                            stroke="black" stroke-width="1.5" />
                                    </svg>
                                </button>
                                <span className="cta-btn--text position-absolute">Compare</span>
                            </div>
                        </div>

                        <div className="thumb">
                            <img src="assets/images/product/l2-1.png" alt="..."/>
                        </div>
                    </div>

                    <div className="content--wrap d-flex gap--8 flex-column justify-content-center align-items-center">
                        <div className="review--wrap d-flex justify-content-center align-items-center gap--12">
                            <ul className="star-list--wrap d-flex align-items-center gap--4">
                                <li className="star--list"><i className="fa-solid fa-star"></i></li>
                                <li className="star--list"><i className="fa-solid fa-star"></i></li>
                                <li className="star--list"><i className="fa-solid fa-star"></i></li>
                                <li className="star--list"><i className="fa-solid fa-star"></i></li>
                                <li className="star--list"><i className="fa-regular fa-star"></i></li>
                            </ul>
                            <p className="avg--review fs--14 fw--400">( 02 review )</p>
                        </div>
                        <a className='hover--underline text--black' href='product-details.html'>
                            <h6 className="title fs--18 text-center mb-0 fw--600">Headphone 21-Bass</h6>
                        </a>
                        <p className="price fs--20 fw--400 text--secondary">$26.00</p>
                        <button className="btn btn--secondary btn--md">ADD TO CART</button>
                    </div>
                </div>
            </div>
            <div className="col">
                <div className="product--card style--two bg--white">
                    <div
                        className="thumb--wrap d-flex justify-content-center align-items-center position-relative w--100 overflow-hidden">
                        <div
                            className="product-status d-flex justify-content-between align-items-center position-absolute w--100">
                            <div className="badge--wrap">
                                <span className="badge fs--14 text--black fw--500">Sale</span>
                            </div>
                        </div>
                        <div className="product--cta d-flex flex-column position-absolute">
                            <div className="cta-btn--wrap position-relative">
                                <button
                                    className="cta--btn bg--white d-flex justify-content-center align-items-center radius--50 text--black fav--btn p-0">
                                    <i className="fa-regular fa-heart"></i>
                                </button>
                                <span className="cta-btn--text position-absolute">Add Wishlist</span>
                            </div>
                            <div className="cta-btn--wrap position-relative">
                                <a className='cta--btn bg--white d-flex justify-content-center align-items-center radius--50 text--black fav--btn p-0 position-relative' href='product-details.html'>
                                    <svg className="view" width="18" height="12" viewBox="0 0 18 12" fill="none"
                                        xmlns="http://www.w3.org/2000/svg">
                                        <path
                                            d="M17.9483 5.757C17.922 5.69775 17.2868 4.2885 15.8745 2.87625C13.9928 0.9945 11.616 0 9 0C6.384 0 4.00725 0.9945 2.12549 2.87625C0.713243 4.2885 0.0749929 5.7 0.0517429 5.757C0.0176277 5.83373 0 5.91677 0 6.00075C0 6.08472 0.0176277 6.16777 0.0517429 6.2445C0.0779929 6.30375 0.713243 7.71225 2.12549 9.1245C4.00725 11.0055 6.384 12 9 12C11.616 12 13.9928 11.0055 15.8745 9.1245C17.2868 7.71225 17.922 6.30375 17.9483 6.2445C17.9824 6.16777 18 6.08472 18 6.00075C18 5.91677 17.9824 5.83373 17.9483 5.757ZM9 10.8C6.6915 10.8 4.67475 9.96075 3.00525 8.30625C2.32023 7.62502 1.73743 6.84822 1.27499 6C1.73731 5.1517 2.32012 4.37488 3.00525 3.69375C4.67475 2.03925 6.6915 1.2 9 1.2C11.3085 1.2 13.3253 2.03925 14.9948 3.69375C15.6811 4.37472 16.2652 5.15154 16.7288 6C16.188 7.0095 13.8323 10.8 9 10.8ZM9 2.4C8.28799 2.4 7.59196 2.61114 6.99995 3.00671C6.40793 3.40228 5.94651 3.96453 5.67403 4.62234C5.40156 5.28015 5.33026 6.00399 5.46917 6.70232C5.60808 7.40066 5.95094 8.04212 6.45441 8.54558C6.95788 9.04905 7.59934 9.39192 8.29768 9.53083C8.99601 9.66973 9.71985 9.59844 10.3777 9.32597C11.0355 9.05349 11.5977 8.59207 11.9933 8.00005C12.3889 7.40804 12.6 6.71201 12.6 6C12.599 5.04553 12.2194 4.13043 11.5445 3.45551C10.8696 2.7806 9.95448 2.40099 9 2.4ZM9 8.4C8.52532 8.4 8.06131 8.25924 7.66663 7.99553C7.27195 7.73181 6.96434 7.35698 6.78269 6.91844C6.60104 6.4799 6.55351 5.99734 6.64611 5.53178C6.73872 5.06623 6.9673 4.63859 7.30294 4.30294C7.63859 3.9673 8.06623 3.73872 8.53178 3.64612C8.99734 3.55351 9.4799 3.60104 9.91844 3.78269C10.357 3.96434 10.7318 4.27195 10.9955 4.66663C11.2592 5.06131 11.4 5.52532 11.4 6C11.4 6.63652 11.1471 7.24697 10.6971 7.69706C10.247 8.14714 9.63652 8.4 9 8.4Z"
                                            fill="black" />
                                    </svg>
                                </a>
                                <span className="cta-btn--text position-absolute">Quick View</span>
                            </div>
                            <div className="cta-btn--wrap position-relative">
                                <button
                                    className="cta--btn bg--white d-flex justify-content-center align-items-center radius--50 text--black fav--btn p-0 position-relative">
                                    <svg className="compare" width="17" height="14" viewBox="0 0 17 14" fill="none"
                                        xmlns="http://www.w3.org/2000/svg">
                                        <path
                                            d="M12.537 0.514893L15.2961 3.43629C15.5972 3.75515 15.3712 4.2796 14.9326 4.2796H0.0925293"
                                            stroke="black" stroke-width="1.5" />
                                        <path
                                            d="M3.64808 12.7502L0.888991 9.82885C0.587839 9.50998 0.813898 8.98554 1.2525 8.98554H16.0925"
                                            stroke="black" stroke-width="1.5" />
                                    </svg>
                                </button>
                                <span className="cta-btn--text position-absolute">Compare</span>
                            </div>
                        </div>

                        <div className="thumb">
                            <img src="assets/images/product/l2-2.png" alt="..."/>
                        </div>
                    </div>

                    <div className="content--wrap d-flex gap--8 flex-column justify-content-center align-items-center">
                        <div className="review--wrap d-flex justify-content-center align-items-center gap--12">
                            <ul className="star-list--wrap d-flex align-items-center gap--4">
                                <li className="star--list"><i className="fa-solid fa-star"></i></li>
                                <li className="star--list"><i className="fa-solid fa-star"></i></li>
                                <li className="star--list"><i className="fa-solid fa-star"></i></li>
                                <li className="star--list"><i className="fa-solid fa-star"></i></li>
                                <li className="star--list"><i className="fa-regular fa-star"></i></li>
                            </ul>
                            <p className="avg--review fs--14 fw--400">( 15 review )</p>
                        </div>
                        <a className='hover--underline text--black' href='product-details.html'>
                            <h6 className="title fs--18 text-center mb-0 fw--600">Smart Bluetooth Watch</h6>
                        </a>
                        <p className="price fs--20 fw--400 text--secondary">$31.00</p>
                        <button className="btn btn--secondary btn--md">ADD TO CART</button>
                    </div>
                </div>
            </div>
            <div className="col">
                <div className="product--card style--two bg--white">
                    <div
                        className="thumb--wrap d-flex justify-content-center align-items-center position-relative w--100 overflow-hidden">
                        <div
                            className="product-status d-flex justify-content-between align-items-center position-absolute w--100">
                            <div className="badge--wrap">
                                <span className="badge fs--14 text--black fw--500">Sale</span>
                            </div>
                        </div>

                        <div className="product--cta d-flex flex-column position-absolute">
                            <div className="cta-btn--wrap position-relative">
                                <button
                                    className="cta--btn bg--white d-flex justify-content-center align-items-center radius--50 text--black fav--btn p-0">
                                    <i className="fa-regular fa-heart"></i>
                                </button>
                                <span className="cta-btn--text position-absolute">Add Wishlist</span>
                            </div>
                            <div className="cta-btn--wrap position-relative">
                                <a className='cta--btn bg--white d-flex justify-content-center align-items-center radius--50 text--black fav--btn p-0 position-relative' href='product-details.html'>
                                    <svg className="view" width="18" height="12" viewBox="0 0 18 12" fill="none"
                                        xmlns="http://www.w3.org/2000/svg">
                                        <path
                                            d="M17.9483 5.757C17.922 5.69775 17.2868 4.2885 15.8745 2.87625C13.9928 0.9945 11.616 0 9 0C6.384 0 4.00725 0.9945 2.12549 2.87625C0.713243 4.2885 0.0749929 5.7 0.0517429 5.757C0.0176277 5.83373 0 5.91677 0 6.00075C0 6.08472 0.0176277 6.16777 0.0517429 6.2445C0.0779929 6.30375 0.713243 7.71225 2.12549 9.1245C4.00725 11.0055 6.384 12 9 12C11.616 12 13.9928 11.0055 15.8745 9.1245C17.2868 7.71225 17.922 6.30375 17.9483 6.2445C17.9824 6.16777 18 6.08472 18 6.00075C18 5.91677 17.9824 5.83373 17.9483 5.757ZM9 10.8C6.6915 10.8 4.67475 9.96075 3.00525 8.30625C2.32023 7.62502 1.73743 6.84822 1.27499 6C1.73731 5.1517 2.32012 4.37488 3.00525 3.69375C4.67475 2.03925 6.6915 1.2 9 1.2C11.3085 1.2 13.3253 2.03925 14.9948 3.69375C15.6811 4.37472 16.2652 5.15154 16.7288 6C16.188 7.0095 13.8323 10.8 9 10.8ZM9 2.4C8.28799 2.4 7.59196 2.61114 6.99995 3.00671C6.40793 3.40228 5.94651 3.96453 5.67403 4.62234C5.40156 5.28015 5.33026 6.00399 5.46917 6.70232C5.60808 7.40066 5.95094 8.04212 6.45441 8.54558C6.95788 9.04905 7.59934 9.39192 8.29768 9.53083C8.99601 9.66973 9.71985 9.59844 10.3777 9.32597C11.0355 9.05349 11.5977 8.59207 11.9933 8.00005C12.3889 7.40804 12.6 6.71201 12.6 6C12.599 5.04553 12.2194 4.13043 11.5445 3.45551C10.8696 2.7806 9.95448 2.40099 9 2.4ZM9 8.4C8.52532 8.4 8.06131 8.25924 7.66663 7.99553C7.27195 7.73181 6.96434 7.35698 6.78269 6.91844C6.60104 6.4799 6.55351 5.99734 6.64611 5.53178C6.73872 5.06623 6.9673 4.63859 7.30294 4.30294C7.63859 3.9673 8.06623 3.73872 8.53178 3.64612C8.99734 3.55351 9.4799 3.60104 9.91844 3.78269C10.357 3.96434 10.7318 4.27195 10.9955 4.66663C11.2592 5.06131 11.4 5.52532 11.4 6C11.4 6.63652 11.1471 7.24697 10.6971 7.69706C10.247 8.14714 9.63652 8.4 9 8.4Z"
                                            fill="black" />
                                    </svg>
                                </a>
                                <span className="cta-btn--text position-absolute">Quick View</span>
                            </div>
                            <div className="cta-btn--wrap position-relative">
                                <button
                                    className="cta--btn bg--white d-flex justify-content-center align-items-center radius--50 text--black fav--btn p-0 position-relative">
                                    <svg className="compare" width="17" height="14" viewBox="0 0 17 14" fill="none"
                                        xmlns="http://www.w3.org/2000/svg">
                                        <path
                                            d="M12.537 0.514893L15.2961 3.43629C15.5972 3.75515 15.3712 4.2796 14.9326 4.2796H0.0925293"
                                            stroke="black" stroke-width="1.5" />
                                        <path
                                            d="M3.64808 12.7502L0.888991 9.82885C0.587839 9.50998 0.813898 8.98554 1.2525 8.98554H16.0925"
                                            stroke="black" stroke-width="1.5" />
                                    </svg>
                                </button>
                                <span className="cta-btn--text position-absolute">Compare</span>
                            </div>
                        </div>

                        <div className="thumb">
                            <img src="assets/images/product/l2-3.png" alt="..."/>
                        </div>
                    </div>

                    <div className="content--wrap d-flex gap--8 flex-column justify-content-center align-items-center">
                        <div className="review--wrap d-flex justify-content-center align-items-center gap--12">
                            <ul className="star-list--wrap d-flex align-items-center gap--4">
                                <li className="star--list"><i className="fa-solid fa-star"></i></li>
                                <li className="star--list"><i className="fa-solid fa-star"></i></li>
                                <li className="star--list"><i className="fa-solid fa-star"></i></li>
                                <li className="star--list"><i className="fa-solid fa-star"></i></li>
                                <li className="star--list"><i className="fa-regular fa-star"></i></li>
                            </ul>
                            <p className="avg--review fs--14 fw--400">( 51 review )</p>
                        </div>
                        <a className='hover--underline text--black' href='product-details.html'>
                            <h6 className="title fs--18 text-center mb-0 fw--600">Foldable Headphones</h6>
                        </a>
                        <p className="price fs--20 fw--400 text--secondary">$56.00</p>
                        <button className="btn btn--secondary btn--md">ADD TO CART</button>
                    </div>
                </div>
            </div>
            <div className="col">
                <div className="product--card style--two bg--white">
                    <div
                        className="thumb--wrap d-flex justify-content-center align-items-center position-relative w--100 overflow-hidden">
                        <div
                            className="product-status d-flex justify-content-between align-items-center position-absolute w--100">
                            <div className="badge--wrap">
                                <span className="badge fs--14 text--black fw--500">Sale</span>
                            </div>
                        </div>

                        <div className="product--cta d-flex flex-column position-absolute">
                            <div className="cta-btn--wrap position-relative">
                                <button
                                    className="cta--btn bg--white d-flex justify-content-center align-items-center radius--50 text--black fav--btn p-0">
                                    <i className="fa-regular fa-heart"></i>
                                </button>
                                <span className="cta-btn--text position-absolute">Add Wishlist</span>
                            </div>
                            <div className="cta-btn--wrap position-relative">
                                <a className='cta--btn bg--white d-flex justify-content-center align-items-center radius--50 text--black fav--btn p-0 position-relative' href='product-details.html'>
                                    <svg className="view" width="18" height="12" viewBox="0 0 18 12" fill="none"
                                        xmlns="http://www.w3.org/2000/svg">
                                        <path
                                            d="M17.9483 5.757C17.922 5.69775 17.2868 4.2885 15.8745 2.87625C13.9928 0.9945 11.616 0 9 0C6.384 0 4.00725 0.9945 2.12549 2.87625C0.713243 4.2885 0.0749929 5.7 0.0517429 5.757C0.0176277 5.83373 0 5.91677 0 6.00075C0 6.08472 0.0176277 6.16777 0.0517429 6.2445C0.0779929 6.30375 0.713243 7.71225 2.12549 9.1245C4.00725 11.0055 6.384 12 9 12C11.616 12 13.9928 11.0055 15.8745 9.1245C17.2868 7.71225 17.922 6.30375 17.9483 6.2445C17.9824 6.16777 18 6.08472 18 6.00075C18 5.91677 17.9824 5.83373 17.9483 5.757ZM9 10.8C6.6915 10.8 4.67475 9.96075 3.00525 8.30625C2.32023 7.62502 1.73743 6.84822 1.27499 6C1.73731 5.1517 2.32012 4.37488 3.00525 3.69375C4.67475 2.03925 6.6915 1.2 9 1.2C11.3085 1.2 13.3253 2.03925 14.9948 3.69375C15.6811 4.37472 16.2652 5.15154 16.7288 6C16.188 7.0095 13.8323 10.8 9 10.8ZM9 2.4C8.28799 2.4 7.59196 2.61114 6.99995 3.00671C6.40793 3.40228 5.94651 3.96453 5.67403 4.62234C5.40156 5.28015 5.33026 6.00399 5.46917 6.70232C5.60808 7.40066 5.95094 8.04212 6.45441 8.54558C6.95788 9.04905 7.59934 9.39192 8.29768 9.53083C8.99601 9.66973 9.71985 9.59844 10.3777 9.32597C11.0355 9.05349 11.5977 8.59207 11.9933 8.00005C12.3889 7.40804 12.6 6.71201 12.6 6C12.599 5.04553 12.2194 4.13043 11.5445 3.45551C10.8696 2.7806 9.95448 2.40099 9 2.4ZM9 8.4C8.52532 8.4 8.06131 8.25924 7.66663 7.99553C7.27195 7.73181 6.96434 7.35698 6.78269 6.91844C6.60104 6.4799 6.55351 5.99734 6.64611 5.53178C6.73872 5.06623 6.9673 4.63859 7.30294 4.30294C7.63859 3.9673 8.06623 3.73872 8.53178 3.64612C8.99734 3.55351 9.4799 3.60104 9.91844 3.78269C10.357 3.96434 10.7318 4.27195 10.9955 4.66663C11.2592 5.06131 11.4 5.52532 11.4 6C11.4 6.63652 11.1471 7.24697 10.6971 7.69706C10.247 8.14714 9.63652 8.4 9 8.4Z"
                                            fill="black" />
                                    </svg>
                                </a>
                                <span className="cta-btn--text position-absolute">Quick View</span>
                            </div>
                            <div className="cta-btn--wrap position-relative">
                                <button
                                    className="cta--btn bg--white d-flex justify-content-center align-items-center radius--50 text--black fav--btn p-0 position-relative">
                                    <svg className="compare" width="17" height="14" viewBox="0 0 17 14" fill="none"
                                        xmlns="http://www.w3.org/2000/svg">
                                        <path
                                            d="M12.537 0.514893L15.2961 3.43629C15.5972 3.75515 15.3712 4.2796 14.9326 4.2796H0.0925293"
                                            stroke="black" stroke-width="1.5" />
                                        <path
                                            d="M3.64808 12.7502L0.888991 9.82885C0.587839 9.50998 0.813898 8.98554 1.2525 8.98554H16.0925"
                                            stroke="black" stroke-width="1.5" />
                                    </svg>
                                </button>
                                <span className="cta-btn--text position-absolute">Compare</span>
                            </div>
                        </div>

                        <div className="thumb">
                            <img src="assets/images/product/l2-4.png" alt="..."/>
                        </div>
                    </div>

                    <div className="content--wrap d-flex gap--8 flex-column justify-content-center align-items-center">
                        <div className="review--wrap d-flex justify-content-center align-items-center gap--12">
                            <ul className="star-list--wrap d-flex align-items-center gap--4">
                                <li className="star--list"><i className="fa-solid fa-star"></i></li>
                                <li className="star--list"><i className="fa-solid fa-star"></i></li>
                                <li className="star--list"><i className="fa-solid fa-star"></i></li>
                                <li className="star--list"><i className="fa-solid fa-star"></i></li>
                                <li className="star--list"><i className="fa-regular fa-star"></i></li>
                            </ul>
                            <p className="avg--review fs--14 fw--400">( 18 review )</p>
                        </div>
                        <a className='hover--underline text--black' href='product-details.html'>
                            <h6 className="title fs--18 text-center mb-0 fw--600">Watch Screen Protector</h6>
                        </a>
                        <p className="price fs--20 fw--400 text--secondary">$19.00</p>
                        <button className="btn btn--secondary btn--md">ADD TO CART</button>
                    </div>
                </div>
            </div>
            <div className="col">
                <div className="product--card style--two bg--white">
                    <div
                        className="thumb--wrap d-flex justify-content-center align-items-center position-relative w--100 overflow-hidden">
                        <div
                            className="product-status d-flex justify-content-between align-items-center position-absolute w--100">
                            <div className="badge--wrap">
                                <span className="badge fs--14 text--black fw--500">Sale</span>
                            </div>
                        </div>

                        <div className="product--cta d-flex flex-column position-absolute">
                            <div className="cta-btn--wrap position-relative">
                                <button
                                    className="cta--btn bg--white d-flex justify-content-center align-items-center radius--50 text--black fav--btn p-0">
                                    <i className="fa-regular fa-heart"></i>
                                </button>
                                <span className="cta-btn--text position-absolute">Add Wishlist</span>
                            </div>
                            <div className="cta-btn--wrap position-relative">
                                <a className='cta--btn bg--white d-flex justify-content-center align-items-center radius--50 text--black fav--btn p-0 position-relative' href='product-details.html'>
                                    <svg className="view" width="18" height="12" viewBox="0 0 18 12" fill="none"
                                        xmlns="http://www.w3.org/2000/svg">
                                        <path
                                            d="M17.9483 5.757C17.922 5.69775 17.2868 4.2885 15.8745 2.87625C13.9928 0.9945 11.616 0 9 0C6.384 0 4.00725 0.9945 2.12549 2.87625C0.713243 4.2885 0.0749929 5.7 0.0517429 5.757C0.0176277 5.83373 0 5.91677 0 6.00075C0 6.08472 0.0176277 6.16777 0.0517429 6.2445C0.0779929 6.30375 0.713243 7.71225 2.12549 9.1245C4.00725 11.0055 6.384 12 9 12C11.616 12 13.9928 11.0055 15.8745 9.1245C17.2868 7.71225 17.922 6.30375 17.9483 6.2445C17.9824 6.16777 18 6.08472 18 6.00075C18 5.91677 17.9824 5.83373 17.9483 5.757ZM9 10.8C6.6915 10.8 4.67475 9.96075 3.00525 8.30625C2.32023 7.62502 1.73743 6.84822 1.27499 6C1.73731 5.1517 2.32012 4.37488 3.00525 3.69375C4.67475 2.03925 6.6915 1.2 9 1.2C11.3085 1.2 13.3253 2.03925 14.9948 3.69375C15.6811 4.37472 16.2652 5.15154 16.7288 6C16.188 7.0095 13.8323 10.8 9 10.8ZM9 2.4C8.28799 2.4 7.59196 2.61114 6.99995 3.00671C6.40793 3.40228 5.94651 3.96453 5.67403 4.62234C5.40156 5.28015 5.33026 6.00399 5.46917 6.70232C5.60808 7.40066 5.95094 8.04212 6.45441 8.54558C6.95788 9.04905 7.59934 9.39192 8.29768 9.53083C8.99601 9.66973 9.71985 9.59844 10.3777 9.32597C11.0355 9.05349 11.5977 8.59207 11.9933 8.00005C12.3889 7.40804 12.6 6.71201 12.6 6C12.599 5.04553 12.2194 4.13043 11.5445 3.45551C10.8696 2.7806 9.95448 2.40099 9 2.4ZM9 8.4C8.52532 8.4 8.06131 8.25924 7.66663 7.99553C7.27195 7.73181 6.96434 7.35698 6.78269 6.91844C6.60104 6.4799 6.55351 5.99734 6.64611 5.53178C6.73872 5.06623 6.9673 4.63859 7.30294 4.30294C7.63859 3.9673 8.06623 3.73872 8.53178 3.64612C8.99734 3.55351 9.4799 3.60104 9.91844 3.78269C10.357 3.96434 10.7318 4.27195 10.9955 4.66663C11.2592 5.06131 11.4 5.52532 11.4 6C11.4 6.63652 11.1471 7.24697 10.6971 7.69706C10.247 8.14714 9.63652 8.4 9 8.4Z"
                                            fill="black" />
                                    </svg>
                                </a>
                                <span className="cta-btn--text position-absolute">Quick View</span>
                            </div>
                            <div className="cta-btn--wrap position-relative">
                                <button
                                    className="cta--btn bg--white d-flex justify-content-center align-items-center radius--50 text--black fav--btn p-0 position-relative">
                                    <svg className="compare" width="17" height="14" viewBox="0 0 17 14" fill="none"
                                        xmlns="http://www.w3.org/2000/svg">
                                        <path
                                            d="M12.537 0.514893L15.2961 3.43629C15.5972 3.75515 15.3712 4.2796 14.9326 4.2796H0.0925293"
                                            stroke="black" stroke-width="1.5" />
                                        <path
                                            d="M3.64808 12.7502L0.888991 9.82885C0.587839 9.50998 0.813898 8.98554 1.2525 8.98554H16.0925"
                                            stroke="black" stroke-width="1.5" />
                                    </svg>
                                </button>
                                <span className="cta-btn--text position-absolute">Compare</span>
                            </div>
                        </div>

                        <div className="thumb">
                            <img src="assets/images/product/l2-5.png" alt="..."/>
                        </div>
                    </div>

                    <div className="content--wrap d-flex gap--8 flex-column justify-content-center align-items-center">
                        <div className="review--wrap d-flex justify-content-center align-items-center gap--12">
                            <ul className="star-list--wrap d-flex align-items-center gap--4">
                                <li className="star--list"><i className="fa-solid fa-star"></i></li>
                                <li className="star--list"><i className="fa-solid fa-star"></i></li>
                                <li className="star--list"><i className="fa-solid fa-star"></i></li>
                                <li className="star--list"><i className="fa-solid fa-star"></i></li>
                                <li className="star--list"><i className="fa-regular fa-star"></i></li>
                            </ul>
                            <p className="avg--review fs--14 fw--400">( 13 review )</p>
                        </div>
                        <a className='hover--underline text--black' href='product-details.html'>
                            <h6 className="title fs--18 text-center mb-0 fw--600">Wireless Over Headphones</h6>
                        </a>
                        <p className="price fs--20 fw--400 text--secondary">$39.00</p>
                        <button className="btn btn--secondary btn--md">ADD TO CART</button>
                    </div>
                </div>
            </div>
            <div className="col">
                <div className="product--card style--two bg--white">
                    <div
                        className="thumb--wrap d-flex justify-content-center align-items-center position-relative w--100 overflow-hidden">
                        <div
                            className="product-status d-flex justify-content-between align-items-center position-absolute w--100">
                            <div className="badge--wrap">
                                <span className="badge fs--14 text--black fw--500">Sale</span>
                            </div>
                        </div>

                        <div className="product--cta d-flex flex-column position-absolute">
                            <div className="cta-btn--wrap position-relative">
                                <button
                                    className="cta--btn bg--white d-flex justify-content-center align-items-center radius--50 text--black fav--btn p-0">
                                    <i className="fa-regular fa-heart"></i>
                                </button>
                                <span className="cta-btn--text position-absolute">Add Wishlist</span>
                            </div>
                            <div className="cta-btn--wrap position-relative">
                                <a className='cta--btn bg--white d-flex justify-content-center align-items-center radius--50 text--black fav--btn p-0 position-relative' href='product-details.html'>
                                    <svg className="view" width="18" height="12" viewBox="0 0 18 12" fill="none"
                                        xmlns="http://www.w3.org/2000/svg">
                                        <path
                                            d="M17.9483 5.757C17.922 5.69775 17.2868 4.2885 15.8745 2.87625C13.9928 0.9945 11.616 0 9 0C6.384 0 4.00725 0.9945 2.12549 2.87625C0.713243 4.2885 0.0749929 5.7 0.0517429 5.757C0.0176277 5.83373 0 5.91677 0 6.00075C0 6.08472 0.0176277 6.16777 0.0517429 6.2445C0.0779929 6.30375 0.713243 7.71225 2.12549 9.1245C4.00725 11.0055 6.384 12 9 12C11.616 12 13.9928 11.0055 15.8745 9.1245C17.2868 7.71225 17.922 6.30375 17.9483 6.2445C17.9824 6.16777 18 6.08472 18 6.00075C18 5.91677 17.9824 5.83373 17.9483 5.757ZM9 10.8C6.6915 10.8 4.67475 9.96075 3.00525 8.30625C2.32023 7.62502 1.73743 6.84822 1.27499 6C1.73731 5.1517 2.32012 4.37488 3.00525 3.69375C4.67475 2.03925 6.6915 1.2 9 1.2C11.3085 1.2 13.3253 2.03925 14.9948 3.69375C15.6811 4.37472 16.2652 5.15154 16.7288 6C16.188 7.0095 13.8323 10.8 9 10.8ZM9 2.4C8.28799 2.4 7.59196 2.61114 6.99995 3.00671C6.40793 3.40228 5.94651 3.96453 5.67403 4.62234C5.40156 5.28015 5.33026 6.00399 5.46917 6.70232C5.60808 7.40066 5.95094 8.04212 6.45441 8.54558C6.95788 9.04905 7.59934 9.39192 8.29768 9.53083C8.99601 9.66973 9.71985 9.59844 10.3777 9.32597C11.0355 9.05349 11.5977 8.59207 11.9933 8.00005C12.3889 7.40804 12.6 6.71201 12.6 6C12.599 5.04553 12.2194 4.13043 11.5445 3.45551C10.8696 2.7806 9.95448 2.40099 9 2.4ZM9 8.4C8.52532 8.4 8.06131 8.25924 7.66663 7.99553C7.27195 7.73181 6.96434 7.35698 6.78269 6.91844C6.60104 6.4799 6.55351 5.99734 6.64611 5.53178C6.73872 5.06623 6.9673 4.63859 7.30294 4.30294C7.63859 3.9673 8.06623 3.73872 8.53178 3.64612C8.99734 3.55351 9.4799 3.60104 9.91844 3.78269C10.357 3.96434 10.7318 4.27195 10.9955 4.66663C11.2592 5.06131 11.4 5.52532 11.4 6C11.4 6.63652 11.1471 7.24697 10.6971 7.69706C10.247 8.14714 9.63652 8.4 9 8.4Z"
                                            fill="black" />
                                    </svg>
                                </a>
                                <span className="cta-btn--text position-absolute">Quick View</span>
                            </div>
                            <div className="cta-btn--wrap position-relative">
                                <button
                                    className="cta--btn bg--white d-flex justify-content-center align-items-center radius--50 text--black fav--btn p-0 position-relative">
                                    <svg className="compare" width="17" height="14" viewBox="0 0 17 14" fill="none"
                                        xmlns="http://www.w3.org/2000/svg">
                                        <path
                                            d="M12.537 0.514893L15.2961 3.43629C15.5972 3.75515 15.3712 4.2796 14.9326 4.2796H0.0925293"
                                            stroke="black" stroke-width="1.5" />
                                        <path
                                            d="M3.64808 12.7502L0.888991 9.82885C0.587839 9.50998 0.813898 8.98554 1.2525 8.98554H16.0925"
                                            stroke="black" stroke-width="1.5" />
                                    </svg>
                                </button>
                                <span className="cta-btn--text position-absolute">Compare</span>
                            </div>
                        </div>

                        <div className="thumb">
                            <img src="assets/images/product/l2-6.png" alt="..."/>
                        </div>
                    </div>

                    <div className="content--wrap d-flex gap--8 flex-column justify-content-center align-items-center">
                        <div className="review--wrap d-flex justify-content-center align-items-center gap--12">
                            <ul className="star-list--wrap d-flex align-items-center gap--4">
                                <li className="star--list"><i className="fa-solid fa-star"></i></li>
                                <li className="star--list"><i className="fa-solid fa-star"></i></li>
                                <li className="star--list"><i className="fa-solid fa-star"></i></li>
                                <li className="star--list"><i className="fa-solid fa-star"></i></li>
                                <li className="star--list"><i className="fa-regular fa-star"></i></li>
                            </ul>
                            <p className="avg--review fs--14 fw--400">( 16 review )</p>
                        </div>
                        <a className='hover--underline text--black' href='product-details.html'>
                            <h6 className="title fs--18 text-center mb-0 fw--600">Smart Black Watch</h6>
                        </a>
                        <p className="price fs--20 fw--400 text--secondary">$76.00</p>
                        <button className="btn btn--secondary btn--md">ADD TO CART</button>
                    </div>
                </div>
            </div>
            <div className="col">
                <div className="product--card style--two bg--white">
                    <div
                        className="thumb--wrap d-flex justify-content-center align-items-center position-relative w--100 overflow-hidden">
                        <div
                            className="product-status d-flex justify-content-between align-items-center position-absolute w--100">
                            <div className="badge--wrap">
                                <span className="badge fs--14 text--black fw--500">Sale</span>
                            </div>
                        </div>

                        <div className="product--cta d-flex flex-column position-absolute">
                            <div className="cta-btn--wrap position-relative">
                                <button
                                    className="cta--btn bg--white d-flex justify-content-center align-items-center radius--50 text--black fav--btn p-0">
                                    <i className="fa-regular fa-heart"></i>
                                </button>
                                <span className="cta-btn--text position-absolute">Add Wishlist</span>
                            </div>
                            <div className="cta-btn--wrap position-relative">
                                <a className='cta--btn bg--white d-flex justify-content-center align-items-center radius--50 text--black fav--btn p-0 position-relative' href='product-details.html'>
                                    <svg className="view" width="18" height="12" viewBox="0 0 18 12" fill="none"
                                        xmlns="http://www.w3.org/2000/svg">
                                        <path
                                            d="M17.9483 5.757C17.922 5.69775 17.2868 4.2885 15.8745 2.87625C13.9928 0.9945 11.616 0 9 0C6.384 0 4.00725 0.9945 2.12549 2.87625C0.713243 4.2885 0.0749929 5.7 0.0517429 5.757C0.0176277 5.83373 0 5.91677 0 6.00075C0 6.08472 0.0176277 6.16777 0.0517429 6.2445C0.0779929 6.30375 0.713243 7.71225 2.12549 9.1245C4.00725 11.0055 6.384 12 9 12C11.616 12 13.9928 11.0055 15.8745 9.1245C17.2868 7.71225 17.922 6.30375 17.9483 6.2445C17.9824 6.16777 18 6.08472 18 6.00075C18 5.91677 17.9824 5.83373 17.9483 5.757ZM9 10.8C6.6915 10.8 4.67475 9.96075 3.00525 8.30625C2.32023 7.62502 1.73743 6.84822 1.27499 6C1.73731 5.1517 2.32012 4.37488 3.00525 3.69375C4.67475 2.03925 6.6915 1.2 9 1.2C11.3085 1.2 13.3253 2.03925 14.9948 3.69375C15.6811 4.37472 16.2652 5.15154 16.7288 6C16.188 7.0095 13.8323 10.8 9 10.8ZM9 2.4C8.28799 2.4 7.59196 2.61114 6.99995 3.00671C6.40793 3.40228 5.94651 3.96453 5.67403 4.62234C5.40156 5.28015 5.33026 6.00399 5.46917 6.70232C5.60808 7.40066 5.95094 8.04212 6.45441 8.54558C6.95788 9.04905 7.59934 9.39192 8.29768 9.53083C8.99601 9.66973 9.71985 9.59844 10.3777 9.32597C11.0355 9.05349 11.5977 8.59207 11.9933 8.00005C12.3889 7.40804 12.6 6.71201 12.6 6C12.599 5.04553 12.2194 4.13043 11.5445 3.45551C10.8696 2.7806 9.95448 2.40099 9 2.4ZM9 8.4C8.52532 8.4 8.06131 8.25924 7.66663 7.99553C7.27195 7.73181 6.96434 7.35698 6.78269 6.91844C6.60104 6.4799 6.55351 5.99734 6.64611 5.53178C6.73872 5.06623 6.9673 4.63859 7.30294 4.30294C7.63859 3.9673 8.06623 3.73872 8.53178 3.64612C8.99734 3.55351 9.4799 3.60104 9.91844 3.78269C10.357 3.96434 10.7318 4.27195 10.9955 4.66663C11.2592 5.06131 11.4 5.52532 11.4 6C11.4 6.63652 11.1471 7.24697 10.6971 7.69706C10.247 8.14714 9.63652 8.4 9 8.4Z"
                                            fill="black" />
                                    </svg>
                                </a>
                                <span className="cta-btn--text position-absolute">Quick View</span>
                            </div>
                            <div className="cta-btn--wrap position-relative">
                                <button
                                    className="cta--btn bg--white d-flex justify-content-center align-items-center radius--50 text--black fav--btn p-0 position-relative">
                                    <svg className="compare" width="17" height="14" viewBox="0 0 17 14" fill="none"
                                        xmlns="http://www.w3.org/2000/svg">
                                        <path
                                            d="M12.537 0.514893L15.2961 3.43629C15.5972 3.75515 15.3712 4.2796 14.9326 4.2796H0.0925293"
                                            stroke="black" stroke-width="1.5" />
                                        <path
                                            d="M3.64808 12.7502L0.888991 9.82885C0.587839 9.50998 0.813898 8.98554 1.2525 8.98554H16.0925"
                                            stroke="black" stroke-width="1.5" />
                                    </svg>
                                </button>
                                <span className="cta-btn--text position-absolute">Compare</span>
                            </div>
                        </div>

                        <div className="thumb">
                            <img src="assets/images/product/l2-7.png" alt="..."/>
                        </div>
                    </div>

                    <div className="content--wrap d-flex gap--8 flex-column justify-content-center align-items-center">
                        <div className="review--wrap d-flex justify-content-center align-items-center gap--12">
                            <ul className="star-list--wrap d-flex align-items-center gap--4">
                                <li className="star--list"><i className="fa-solid fa-star"></i></li>
                                <li className="star--list"><i className="fa-solid fa-star"></i></li>
                                <li className="star--list"><i className="fa-solid fa-star"></i></li>
                                <li className="star--list"><i className="fa-solid fa-star"></i></li>
                                <li className="star--list"><i className="fa-regular fa-star"></i></li>
                            </ul>
                            <p className="avg--review fs--14 fw--400">( 50 review )</p>
                        </div>
                        <a className='hover--underline text--black' href='product-details.html'>
                            <h6 className="title fs--18 text-center mb-0 fw--600">Futuristic Headset Design</h6>
                        </a>
                        <p className="price fs--20 fw--400 text--secondary">$15.00</p>
                        <button className="btn btn--secondary btn--md">ADD TO CART</button>
                    </div>
                </div>
            </div>
            <div className="col">
                <div className="product--card style--two bg--white">
                    <div
                        className="thumb--wrap d-flex justify-content-center align-items-center position-relative w--100 overflow-hidden">
                        <div
                            className="product-status d-flex justify-content-between align-items-center position-absolute w--100">
                            <div className="badge--wrap">
                                <span className="badge fs--14 text--black fw--500">Sale</span>
                            </div>
                        </div>

                        <div className="product--cta d-flex flex-column position-absolute">
                            <div className="cta-btn--wrap position-relative">
                                <button
                                    className="cta--btn bg--white d-flex justify-content-center align-items-center radius--50 text--black fav--btn p-0">
                                    <i className="fa-regular fa-heart"></i>
                                </button>
                                <span className="cta-btn--text position-absolute">Add Wishlist</span>
                            </div>
                            <div className="cta-btn--wrap position-relative">
                                <a className='cta--btn bg--white d-flex justify-content-center align-items-center radius--50 text--black fav--btn p-0 position-relative' href='product-details.html'>
                                    <svg className="view" width="18" height="12" viewBox="0 0 18 12" fill="none"
                                        xmlns="http://www.w3.org/2000/svg">
                                        <path
                                            d="M17.9483 5.757C17.922 5.69775 17.2868 4.2885 15.8745 2.87625C13.9928 0.9945 11.616 0 9 0C6.384 0 4.00725 0.9945 2.12549 2.87625C0.713243 4.2885 0.0749929 5.7 0.0517429 5.757C0.0176277 5.83373 0 5.91677 0 6.00075C0 6.08472 0.0176277 6.16777 0.0517429 6.2445C0.0779929 6.30375 0.713243 7.71225 2.12549 9.1245C4.00725 11.0055 6.384 12 9 12C11.616 12 13.9928 11.0055 15.8745 9.1245C17.2868 7.71225 17.922 6.30375 17.9483 6.2445C17.9824 6.16777 18 6.08472 18 6.00075C18 5.91677 17.9824 5.83373 17.9483 5.757ZM9 10.8C6.6915 10.8 4.67475 9.96075 3.00525 8.30625C2.32023 7.62502 1.73743 6.84822 1.27499 6C1.73731 5.1517 2.32012 4.37488 3.00525 3.69375C4.67475 2.03925 6.6915 1.2 9 1.2C11.3085 1.2 13.3253 2.03925 14.9948 3.69375C15.6811 4.37472 16.2652 5.15154 16.7288 6C16.188 7.0095 13.8323 10.8 9 10.8ZM9 2.4C8.28799 2.4 7.59196 2.61114 6.99995 3.00671C6.40793 3.40228 5.94651 3.96453 5.67403 4.62234C5.40156 5.28015 5.33026 6.00399 5.46917 6.70232C5.60808 7.40066 5.95094 8.04212 6.45441 8.54558C6.95788 9.04905 7.59934 9.39192 8.29768 9.53083C8.99601 9.66973 9.71985 9.59844 10.3777 9.32597C11.0355 9.05349 11.5977 8.59207 11.9933 8.00005C12.3889 7.40804 12.6 6.71201 12.6 6C12.599 5.04553 12.2194 4.13043 11.5445 3.45551C10.8696 2.7806 9.95448 2.40099 9 2.4ZM9 8.4C8.52532 8.4 8.06131 8.25924 7.66663 7.99553C7.27195 7.73181 6.96434 7.35698 6.78269 6.91844C6.60104 6.4799 6.55351 5.99734 6.64611 5.53178C6.73872 5.06623 6.9673 4.63859 7.30294 4.30294C7.63859 3.9673 8.06623 3.73872 8.53178 3.64612C8.99734 3.55351 9.4799 3.60104 9.91844 3.78269C10.357 3.96434 10.7318 4.27195 10.9955 4.66663C11.2592 5.06131 11.4 5.52532 11.4 6C11.4 6.63652 11.1471 7.24697 10.6971 7.69706C10.247 8.14714 9.63652 8.4 9 8.4Z"
                                            fill="black" />
                                    </svg>
                                </a>
                                <span className="cta-btn--text position-absolute">Quick View</span>
                            </div>
                            <div className="cta-btn--wrap position-relative">
                                <button
                                    className="cta--btn bg--white d-flex justify-content-center align-items-center radius--50 text--black fav--btn p-0 position-relative">
                                    <svg className="compare" width="17" height="14" viewBox="0 0 17 14" fill="none"
                                        xmlns="http://www.w3.org/2000/svg">
                                        <path
                                            d="M12.537 0.514893L15.2961 3.43629C15.5972 3.75515 15.3712 4.2796 14.9326 4.2796H0.0925293"
                                            stroke="black" stroke-width="1.5" />
                                        <path
                                            d="M3.64808 12.7502L0.888991 9.82885C0.587839 9.50998 0.813898 8.98554 1.2525 8.98554H16.0925"
                                            stroke="black" stroke-width="1.5" />
                                    </svg>
                                </button>
                                <span className="cta-btn--text position-absolute">Compare</span>
                            </div>
                        </div>

                        <div className="thumb">
                            <img src="assets/images/product/l2-8.png" alt="..."/>
                        </div>
                    </div>

                    <div className="content--wrap d-flex gap--8 flex-column justify-content-center align-items-center">
                        <div className="review--wrap d-flex justify-content-center align-items-center gap--12">
                            <ul className="star-list--wrap d-flex align-items-center gap--4">
                                <li className="star--list"><i className="fa-solid fa-star"></i></li>
                                <li className="star--list"><i className="fa-solid fa-star"></i></li>
                                <li className="star--list"><i className="fa-solid fa-star"></i></li>
                                <li className="star--list"><i className="fa-solid fa-star"></i></li>
                                <li className="star--list"><i className="fa-regular fa-star"></i></li>
                            </ul>
                            <p className="avg--review fs--14 fw--400">( 21 review )</p>
                        </div>
                        <a className='hover--underline text--black' href='product-details.html'>
                            <h6 className="title fs--18 text-center mb-0 fw--600">Fitness Trackers</h6>
                        </a>
                        <p className="price fs--20 fw--400 text--secondary">$89.00</p>
                        <button className="btn btn--secondary btn--md">ADD TO CART</button>
                    </div>
                </div>
            </div>
            <div className="col">
                <div className="product--card style--two bg--white">
                    <div
                        className="thumb--wrap d-flex justify-content-center align-items-center position-relative w--100 overflow-hidden">
                        <div
                            className="product-status d-flex justify-content-between align-items-center position-absolute w--100">
                            <div className="badge--wrap">
                                <span className="badge fs--14 text--black fw--500">Sale</span>
                            </div>
                        </div>
                        <div className="product--cta d-flex flex-column position-absolute">
                            <div className="cta-btn--wrap position-relative">
                                <button
                                    className="cta--btn bg--white d-flex justify-content-center align-items-center radius--50 text--black fav--btn p-0">
                                    <i className="fa-regular fa-heart"></i>
                                </button>
                                <span className="cta-btn--text position-absolute">Add Wishlist</span>
                            </div>
                            <div className="cta-btn--wrap position-relative">
                                <a className='cta--btn bg--white d-flex justify-content-center align-items-center radius--50 text--black fav--btn p-0 position-relative' href='product-details.html'>
                                    <svg className="view" width="18" height="12" viewBox="0 0 18 12" fill="none"
                                        xmlns="http://www.w3.org/2000/svg">
                                        <path
                                            d="M17.9483 5.757C17.922 5.69775 17.2868 4.2885 15.8745 2.87625C13.9928 0.9945 11.616 0 9 0C6.384 0 4.00725 0.9945 2.12549 2.87625C0.713243 4.2885 0.0749929 5.7 0.0517429 5.757C0.0176277 5.83373 0 5.91677 0 6.00075C0 6.08472 0.0176277 6.16777 0.0517429 6.2445C0.0779929 6.30375 0.713243 7.71225 2.12549 9.1245C4.00725 11.0055 6.384 12 9 12C11.616 12 13.9928 11.0055 15.8745 9.1245C17.2868 7.71225 17.922 6.30375 17.9483 6.2445C17.9824 6.16777 18 6.08472 18 6.00075C18 5.91677 17.9824 5.83373 17.9483 5.757ZM9 10.8C6.6915 10.8 4.67475 9.96075 3.00525 8.30625C2.32023 7.62502 1.73743 6.84822 1.27499 6C1.73731 5.1517 2.32012 4.37488 3.00525 3.69375C4.67475 2.03925 6.6915 1.2 9 1.2C11.3085 1.2 13.3253 2.03925 14.9948 3.69375C15.6811 4.37472 16.2652 5.15154 16.7288 6C16.188 7.0095 13.8323 10.8 9 10.8ZM9 2.4C8.28799 2.4 7.59196 2.61114 6.99995 3.00671C6.40793 3.40228 5.94651 3.96453 5.67403 4.62234C5.40156 5.28015 5.33026 6.00399 5.46917 6.70232C5.60808 7.40066 5.95094 8.04212 6.45441 8.54558C6.95788 9.04905 7.59934 9.39192 8.29768 9.53083C8.99601 9.66973 9.71985 9.59844 10.3777 9.32597C11.0355 9.05349 11.5977 8.59207 11.9933 8.00005C12.3889 7.40804 12.6 6.71201 12.6 6C12.599 5.04553 12.2194 4.13043 11.5445 3.45551C10.8696 2.7806 9.95448 2.40099 9 2.4ZM9 8.4C8.52532 8.4 8.06131 8.25924 7.66663 7.99553C7.27195 7.73181 6.96434 7.35698 6.78269 6.91844C6.60104 6.4799 6.55351 5.99734 6.64611 5.53178C6.73872 5.06623 6.9673 4.63859 7.30294 4.30294C7.63859 3.9673 8.06623 3.73872 8.53178 3.64612C8.99734 3.55351 9.4799 3.60104 9.91844 3.78269C10.357 3.96434 10.7318 4.27195 10.9955 4.66663C11.2592 5.06131 11.4 5.52532 11.4 6C11.4 6.63652 11.1471 7.24697 10.6971 7.69706C10.247 8.14714 9.63652 8.4 9 8.4Z"
                                            fill="black" />
                                    </svg>
                                </a>
                                <span className="cta-btn--text position-absolute">Quick View</span>
                            </div>
                            <div className="cta-btn--wrap position-relative">
                                <button
                                    className="cta--btn bg--white d-flex justify-content-center align-items-center radius--50 text--black fav--btn p-0 position-relative">
                                    <svg className="compare" width="17" height="14" viewBox="0 0 17 14" fill="none"
                                        xmlns="http://www.w3.org/2000/svg">
                                        <path
                                            d="M12.537 0.514893L15.2961 3.43629C15.5972 3.75515 15.3712 4.2796 14.9326 4.2796H0.0925293"
                                            stroke="black" stroke-width="1.5" />
                                        <path
                                            d="M3.64808 12.7502L0.888991 9.82885C0.587839 9.50998 0.813898 8.98554 1.2525 8.98554H16.0925"
                                            stroke="black" stroke-width="1.5" />
                                    </svg>
                                </button>
                                <span className="cta-btn--text position-absolute">Compare</span>
                            </div>
                        </div>
                        <div className="thumb">
                            <img src="assets/images/product/l2-9.png" alt="..."/>
                        </div>
                    </div>
                    <div className="content--wrap d-flex gap--8 flex-column justify-content-center align-items-center">
                        <div className="review--wrap d-flex justify-content-center align-items-center gap--12">
                            <ul className="star-list--wrap d-flex align-items-center gap--4">
                                <li className="star--list"><i className="fa-solid fa-star"></i></li>
                                <li className="star--list"><i className="fa-solid fa-star"></i></li>
                                <li className="star--list"><i className="fa-solid fa-star"></i></li>
                                <li className="star--list"><i className="fa-solid fa-star"></i></li>
                                <li className="star--list"><i className="fa-regular fa-star"></i></li>
                            </ul>
                            <p className="avg--review fs--14 fw--400">( 81 review )</p>
                        </div>
                        <a className='hover--underline text--black' href='product-details.html'>
                            <h6 className="title fs--18 text-center mb-0 fw--600">Extra Bass Speaker</h6>
                        </a>
                        <p className="price fs--20 fw--400 text--secondary">$59.00</p>
                        <button className="btn btn--secondary btn--md">ADD TO CART</button>
                    </div>
                </div>
            </div>
            <div className="col">
                <div className="product--card style--two bg--white">
                    <div
                        className="thumb--wrap d-flex justify-content-center align-items-center position-relative w--100 overflow-hidden">
                        <div
                            className="product-status d-flex justify-content-between align-items-center position-absolute w--100">
                            <div className="badge--wrap">
                                <span className="badge fs--14 text--black fw--500">Sale</span>
                            </div>
                        </div>
                        <div className="product--cta d-flex flex-column position-absolute">
                            <div className="cta-btn--wrap position-relative">
                                <button
                                    className="cta--btn bg--white d-flex justify-content-center align-items-center radius--50 text--black fav--btn p-0">
                                    <i className="fa-regular fa-heart"></i>
                                </button>
                                <span className="cta-btn--text position-absolute">Add Wishlist</span>
                            </div>
                            <div className="cta-btn--wrap position-relative">
                                <a className='cta--btn bg--white d-flex justify-content-center align-items-center radius--50 text--black fav--btn p-0 position-relative' href='product-details.html'>
                                    <svg className="view" width="18" height="12" viewBox="0 0 18 12" fill="none"
                                        xmlns="http://www.w3.org/2000/svg">
                                        <path
                                            d="M17.9483 5.757C17.922 5.69775 17.2868 4.2885 15.8745 2.87625C13.9928 0.9945 11.616 0 9 0C6.384 0 4.00725 0.9945 2.12549 2.87625C0.713243 4.2885 0.0749929 5.7 0.0517429 5.757C0.0176277 5.83373 0 5.91677 0 6.00075C0 6.08472 0.0176277 6.16777 0.0517429 6.2445C0.0779929 6.30375 0.713243 7.71225 2.12549 9.1245C4.00725 11.0055 6.384 12 9 12C11.616 12 13.9928 11.0055 15.8745 9.1245C17.2868 7.71225 17.922 6.30375 17.9483 6.2445C17.9824 6.16777 18 6.08472 18 6.00075C18 5.91677 17.9824 5.83373 17.9483 5.757ZM9 10.8C6.6915 10.8 4.67475 9.96075 3.00525 8.30625C2.32023 7.62502 1.73743 6.84822 1.27499 6C1.73731 5.1517 2.32012 4.37488 3.00525 3.69375C4.67475 2.03925 6.6915 1.2 9 1.2C11.3085 1.2 13.3253 2.03925 14.9948 3.69375C15.6811 4.37472 16.2652 5.15154 16.7288 6C16.188 7.0095 13.8323 10.8 9 10.8ZM9 2.4C8.28799 2.4 7.59196 2.61114 6.99995 3.00671C6.40793 3.40228 5.94651 3.96453 5.67403 4.62234C5.40156 5.28015 5.33026 6.00399 5.46917 6.70232C5.60808 7.40066 5.95094 8.04212 6.45441 8.54558C6.95788 9.04905 7.59934 9.39192 8.29768 9.53083C8.99601 9.66973 9.71985 9.59844 10.3777 9.32597C11.0355 9.05349 11.5977 8.59207 11.9933 8.00005C12.3889 7.40804 12.6 6.71201 12.6 6C12.599 5.04553 12.2194 4.13043 11.5445 3.45551C10.8696 2.7806 9.95448 2.40099 9 2.4ZM9 8.4C8.52532 8.4 8.06131 8.25924 7.66663 7.99553C7.27195 7.73181 6.96434 7.35698 6.78269 6.91844C6.60104 6.4799 6.55351 5.99734 6.64611 5.53178C6.73872 5.06623 6.9673 4.63859 7.30294 4.30294C7.63859 3.9673 8.06623 3.73872 8.53178 3.64612C8.99734 3.55351 9.4799 3.60104 9.91844 3.78269C10.357 3.96434 10.7318 4.27195 10.9955 4.66663C11.2592 5.06131 11.4 5.52532 11.4 6C11.4 6.63652 11.1471 7.24697 10.6971 7.69706C10.247 8.14714 9.63652 8.4 9 8.4Z"
                                            fill="black" />
                                    </svg>
                                </a>
                                <span className="cta-btn--text position-absolute">Quick View</span>
                            </div>
                            <div className="cta-btn--wrap position-relative">
                                <button
                                    className="cta--btn bg--white d-flex justify-content-center align-items-center radius--50 text--black fav--btn p-0 position-relative">
                                    <svg className="compare" width="17" height="14" viewBox="0 0 17 14" fill="none"
                                        xmlns="http://www.w3.org/2000/svg">
                                        <path
                                            d="M12.537 0.514893L15.2961 3.43629C15.5972 3.75515 15.3712 4.2796 14.9326 4.2796H0.0925293"
                                            stroke="black" stroke-width="1.5" />
                                        <path
                                            d="M3.64808 12.7502L0.888991 9.82885C0.587839 9.50998 0.813898 8.98554 1.2525 8.98554H16.0925"
                                            stroke="black" stroke-width="1.5" />
                                    </svg>
                                </button>
                                <span className="cta-btn--text position-absolute">Compare</span>
                            </div>
                        </div>
                        <div className="thumb">
                            <img src="assets/images/product/l2-10.png" alt="..."/>
                        </div>
                    </div>
                    <div className="content--wrap d-flex gap--8 flex-column justify-content-center align-items-center">
                        <div className="review--wrap d-flex justify-content-center align-items-center gap--12">
                            <ul className="star-list--wrap d-flex align-items-center gap--4">
                                <li className="star--list"><i className="fa-solid fa-star"></i></li>
                                <li className="star--list"><i className="fa-solid fa-star"></i></li>
                                <li className="star--list"><i className="fa-solid fa-star"></i></li>
                                <li className="star--list"><i className="fa-solid fa-star"></i></li>
                                <li className="star--list"><i className="fa-regular fa-star"></i></li>
                            </ul>
                            <p className="avg--review fs--14 fw--400">( 31 review )</p>
                        </div>
                        <a className='hover--underline text--black' href='product-details.html'>
                            <h6 className="title fs--18 text-center mb-0 fw--600">Premium Earbuds</h6>
                        </a>
                        <p className="price fs--20 fw--400 text--secondary">$39.00</p>
                        <button className="btn btn--secondary btn--md">ADD TO CART</button>
                    </div>
                </div>
            </div>
        </div>
    </div>
</section>

<section className="discount--section bg--img fit-bg--img position-relative overflow-hidden" data-bg-img="assets/images/promo/promo12.png">


    <div className="product-element--wrap position-absolute">


        <div className="product--element one position-absolute d-flex align-items-center gap--32">
            <div
                className="dot--lg position-relative radius--50 d-flex justify-content-center align-items-center flex-shrink-0">
                <div className="icon--wrap bg--white d-flex justify-content-center align-items-center radius--50">
                    <i className="fa-solid fa-plus"></i>
                </div>
            </div>
            <div className="content--wrap d-flex flex-column align-items-center gap--16 bg--white position-relative">
                <img src="assets/images/product/l2-1.png" alt="..."/>
                <div className="d-flex flex-column justify-content-center align-items-center">
                    <p className="fw--500">Foldable</p>
                    <span className="fs--14 body-font--two">$65.00%</span>
                </div>
            </div>
        </div>


        <div className="product--element three position-absolute d-flex align-items-center gap--32">
            <div
                className="dot--lg position-relative radius--50 d-flex justify-content-center align-items-center flex-shrink-0">
                <div className="icon--wrap bg--white d-flex justify-content-center align-items-center radius--50">
                    <i className="fa-solid fa-plus"></i>
                </div>
            </div>
            <div className="content--wrap d-flex flex-column align-items-center gap--16 bg--white position-relative">
                <img src="assets/images/product/l2-3.png" alt="..."/>
                <div className="d-flex flex-column justify-content-center align-items-center">
                    <p className="fw--500">21-Bass</p>
                    <span className="fs--14 body-font--two">$65.00%</span>
                </div>
            </div>
        </div>
    </div>


    <div className="container-fluid four">
        <div className="row justify-content-start">
            <div className="col-xxl-5 col-xl-6 col-lg-7 col-md-8">
                <div className="subscribe--box bg--white">
                    <p className="mb-20">👉 SIGN UP FOR EMAILS</p>
                    <h6 className="fs--60 mb-20 fw--600">Get 20% off shipped
                        to your inbox</h6>
                    <p className="mb-30">Subscribe to our newsletter and we will ship 20% discount code today</p>

                    <form action="#" className="position-relative mb-30">
                        <input className="form--control" type="email" placeholder="Enter Your Email"/>
                        <button className="btn position-absolute text--white text-uppercase">subscribe</button>
                    </form>

                    <p className="fs--16 fw--600 ">No, Thanks.</p>
                </div>
            </div>
        </div>
    </div>
</section>

<section className="best-sell--section py-100 section-bg--two">
    <div className="container-fluid">
        <div className="row justify-content-center">
            <div className="col-lg-4">
                <div
                    className="section-content--wrap mb-60 d-flex flex-column justify-content-center align-items-center gap--20">
                    <p className="heading fs--18 fw--500 text--secondary text--underline text-capitalize">Customer Favorites
                    </p>
                    <h6 className="section--title fs--42 fw--700 text-center text-capitalize mb-0">Best Selling Product</h6>
                </div>
            </div>
        </div>

        <div className="swiper best-sell-product-slider--one">

            <div className="swiper-wrapper pb-3 mb-60">
                <div className="swiper-slide">
                    <div className="product--card style--two bg--white">
                        <div
                            className="thumb--wrap d-flex justify-content-center align-items-center position-relative w--100 overflow-hidden">
                            <div
                                className="product-status d-flex justify-content-between align-items-center position-absolute w--100">
                                <div className="badge--wrap">
                                    <span className="badge fs--14 text--black fw--500">Sale</span>
                                </div>
                            </div>

                            <div className="product--cta d-flex flex-column position-absolute">
                                <div className="cta-btn--wrap position-relative">
                                    <button
                                        className="cta--btn bg--white d-flex justify-content-center align-items-center radius--50 text--black fav--btn p-0">
                                        <i className="fa-regular fa-heart"></i>
                                    </button>
                                    <span className="cta-btn--text position-absolute">Add Wishlist</span>
                                </div>
                                <div className="cta-btn--wrap position-relative">
                                    <a className='cta--btn bg--white d-flex justify-content-center align-items-center radius--50 text--black fav--btn p-0 position-relative' href='product-details.html'>
                                        <svg className="view" width="18" height="12" viewBox="0 0 18 12" fill="none"
                                            xmlns="http://www.w3.org/2000/svg">
                                            <path
                                                d="M17.9483 5.757C17.922 5.69775 17.2868 4.2885 15.8745 2.87625C13.9928 0.9945 11.616 0 9 0C6.384 0 4.00725 0.9945 2.12549 2.87625C0.713243 4.2885 0.0749929 5.7 0.0517429 5.757C0.0176277 5.83373 0 5.91677 0 6.00075C0 6.08472 0.0176277 6.16777 0.0517429 6.2445C0.0779929 6.30375 0.713243 7.71225 2.12549 9.1245C4.00725 11.0055 6.384 12 9 12C11.616 12 13.9928 11.0055 15.8745 9.1245C17.2868 7.71225 17.922 6.30375 17.9483 6.2445C17.9824 6.16777 18 6.08472 18 6.00075C18 5.91677 17.9824 5.83373 17.9483 5.757ZM9 10.8C6.6915 10.8 4.67475 9.96075 3.00525 8.30625C2.32023 7.62502 1.73743 6.84822 1.27499 6C1.73731 5.1517 2.32012 4.37488 3.00525 3.69375C4.67475 2.03925 6.6915 1.2 9 1.2C11.3085 1.2 13.3253 2.03925 14.9948 3.69375C15.6811 4.37472 16.2652 5.15154 16.7288 6C16.188 7.0095 13.8323 10.8 9 10.8ZM9 2.4C8.28799 2.4 7.59196 2.61114 6.99995 3.00671C6.40793 3.40228 5.94651 3.96453 5.67403 4.62234C5.40156 5.28015 5.33026 6.00399 5.46917 6.70232C5.60808 7.40066 5.95094 8.04212 6.45441 8.54558C6.95788 9.04905 7.59934 9.39192 8.29768 9.53083C8.99601 9.66973 9.71985 9.59844 10.3777 9.32597C11.0355 9.05349 11.5977 8.59207 11.9933 8.00005C12.3889 7.40804 12.6 6.71201 12.6 6C12.599 5.04553 12.2194 4.13043 11.5445 3.45551C10.8696 2.7806 9.95448 2.40099 9 2.4ZM9 8.4C8.52532 8.4 8.06131 8.25924 7.66663 7.99553C7.27195 7.73181 6.96434 7.35698 6.78269 6.91844C6.60104 6.4799 6.55351 5.99734 6.64611 5.53178C6.73872 5.06623 6.9673 4.63859 7.30294 4.30294C7.63859 3.9673 8.06623 3.73872 8.53178 3.64612C8.99734 3.55351 9.4799 3.60104 9.91844 3.78269C10.357 3.96434 10.7318 4.27195 10.9955 4.66663C11.2592 5.06131 11.4 5.52532 11.4 6C11.4 6.63652 11.1471 7.24697 10.6971 7.69706C10.247 8.14714 9.63652 8.4 9 8.4Z"
                                                fill="black" />
                                        </svg>
                                    </a>
                                    <span className="cta-btn--text position-absolute">Quick View</span>
                                </div>
                                <div className="cta-btn--wrap position-relative">
                                    <button
                                        className="cta--btn bg--white d-flex justify-content-center align-items-center radius--50 text--black fav--btn p-0 position-relative">
                                        <svg className="compare" width="17" height="14" viewBox="0 0 17 14" fill="none"
                                            xmlns="http://www.w3.org/2000/svg">
                                            <path
                                                d="M12.537 0.514893L15.2961 3.43629C15.5972 3.75515 15.3712 4.2796 14.9326 4.2796H0.0925293"
                                                stroke="black" stroke-width="1.5" />
                                            <path
                                                d="M3.64808 12.7502L0.888991 9.82885C0.587839 9.50998 0.813898 8.98554 1.2525 8.98554H16.0925"
                                                stroke="black" stroke-width="1.5" />
                                        </svg>
                                    </button>
                                    <span className="cta-btn--text position-absolute">Compare</span>
                                </div>
                            </div>

                            <div className="thumb">
                                <img src="assets/images/product/l2-1.png" alt="..."/>
                            </div>
                        </div>

                        <div className="content--wrap d-flex gap--8 flex-column justify-content-center align-items-center">
                            <div className="review--wrap d-flex justify-content-center align-items-center gap--12">
                                <ul className="star-list--wrap d-flex align-items-center gap--4">
                                    <li className="star--list"><i className="fa-solid fa-star"></i></li>
                                    <li className="star--list"><i className="fa-solid fa-star"></i></li>
                                    <li className="star--list"><i className="fa-solid fa-star"></i></li>
                                    <li className="star--list"><i className="fa-solid fa-star"></i></li>
                                    <li className="star--list"><i className="fa-regular fa-star"></i></li>
                                </ul>
                                <p className="avg--review fs--14 fw--400">( 02 review )</p>
                            </div>
                             <a className='hover--underline text--black' href='product-details.html'>
                                 <h6 className="title fs--18 text-center mb-0 fw--600">Headphone 21-Bass</h6>
                             </a>
                            <p className="price fs--20 fw--400 text--secondary">$26.00</p>
                            <button className="btn btn--secondary btn--md">ADD TO CART</button>
                        </div>
                    </div>
                </div>

                <div className="swiper-slide">
                    <div className="product--card style--two bg--white">
                        <div
                            className="thumb--wrap d-flex justify-content-center align-items-center position-relative w--100 overflow-hidden">
                            <div
                                className="product-status d-flex justify-content-between align-items-center position-absolute w--100">
                                <div className="badge--wrap">
                                    <span className="badge fs--14 text--black fw--500">Sale</span>
                                </div>
                            </div>

                            <div className="product--cta d-flex flex-column position-absolute">
                                <div className="cta-btn--wrap position-relative">
                                    <button
                                        className="cta--btn bg--white d-flex justify-content-center align-items-center radius--50 text--black fav--btn p-0">
                                        <i className="fa-regular fa-heart"></i>
                                    </button>
                                    <span className="cta-btn--text position-absolute">Add Wishlist</span>
                                </div>
                                <div className="cta-btn--wrap position-relative">
                                    <a className='cta--btn bg--white d-flex justify-content-center align-items-center radius--50 text--black fav--btn p-0 position-relative' href='product-details.html'>
                                        <svg className="view" width="18" height="12" viewBox="0 0 18 12" fill="none"
                                            xmlns="http://www.w3.org/2000/svg">
                                            <path
                                                d="M17.9483 5.757C17.922 5.69775 17.2868 4.2885 15.8745 2.87625C13.9928 0.9945 11.616 0 9 0C6.384 0 4.00725 0.9945 2.12549 2.87625C0.713243 4.2885 0.0749929 5.7 0.0517429 5.757C0.0176277 5.83373 0 5.91677 0 6.00075C0 6.08472 0.0176277 6.16777 0.0517429 6.2445C0.0779929 6.30375 0.713243 7.71225 2.12549 9.1245C4.00725 11.0055 6.384 12 9 12C11.616 12 13.9928 11.0055 15.8745 9.1245C17.2868 7.71225 17.922 6.30375 17.9483 6.2445C17.9824 6.16777 18 6.08472 18 6.00075C18 5.91677 17.9824 5.83373 17.9483 5.757ZM9 10.8C6.6915 10.8 4.67475 9.96075 3.00525 8.30625C2.32023 7.62502 1.73743 6.84822 1.27499 6C1.73731 5.1517 2.32012 4.37488 3.00525 3.69375C4.67475 2.03925 6.6915 1.2 9 1.2C11.3085 1.2 13.3253 2.03925 14.9948 3.69375C15.6811 4.37472 16.2652 5.15154 16.7288 6C16.188 7.0095 13.8323 10.8 9 10.8ZM9 2.4C8.28799 2.4 7.59196 2.61114 6.99995 3.00671C6.40793 3.40228 5.94651 3.96453 5.67403 4.62234C5.40156 5.28015 5.33026 6.00399 5.46917 6.70232C5.60808 7.40066 5.95094 8.04212 6.45441 8.54558C6.95788 9.04905 7.59934 9.39192 8.29768 9.53083C8.99601 9.66973 9.71985 9.59844 10.3777 9.32597C11.0355 9.05349 11.5977 8.59207 11.9933 8.00005C12.3889 7.40804 12.6 6.71201 12.6 6C12.599 5.04553 12.2194 4.13043 11.5445 3.45551C10.8696 2.7806 9.95448 2.40099 9 2.4ZM9 8.4C8.52532 8.4 8.06131 8.25924 7.66663 7.99553C7.27195 7.73181 6.96434 7.35698 6.78269 6.91844C6.60104 6.4799 6.55351 5.99734 6.64611 5.53178C6.73872 5.06623 6.9673 4.63859 7.30294 4.30294C7.63859 3.9673 8.06623 3.73872 8.53178 3.64612C8.99734 3.55351 9.4799 3.60104 9.91844 3.78269C10.357 3.96434 10.7318 4.27195 10.9955 4.66663C11.2592 5.06131 11.4 5.52532 11.4 6C11.4 6.63652 11.1471 7.24697 10.6971 7.69706C10.247 8.14714 9.63652 8.4 9 8.4Z"
                                                fill="black" />
                                        </svg>
                                    </a>
                                    <span className="cta-btn--text position-absolute">Quick View</span>
                                </div>
                                <div className="cta-btn--wrap position-relative">
                                    <button
                                        className="cta--btn bg--white d-flex justify-content-center align-items-center radius--50 text--black fav--btn p-0 position-relative">
                                        <svg className="compare" width="17" height="14" viewBox="0 0 17 14" fill="none"
                                            xmlns="http://www.w3.org/2000/svg">
                                            <path
                                                d="M12.537 0.514893L15.2961 3.43629C15.5972 3.75515 15.3712 4.2796 14.9326 4.2796H0.0925293"
                                                stroke="black" stroke-width="1.5" />
                                            <path
                                                d="M3.64808 12.7502L0.888991 9.82885C0.587839 9.50998 0.813898 8.98554 1.2525 8.98554H16.0925"
                                                stroke="black" stroke-width="1.5" />
                                        </svg>
                                    </button>
                                    <span className="cta-btn--text position-absolute">Compare</span>
                                </div>
                            </div>

                            <div className="thumb">
                                <img src="assets/images/product/l2-2.png" alt="..."/>
                            </div>
                        </div>

                        <div className="content--wrap d-flex gap--8 flex-column justify-content-center align-items-center">
                            <div className="review--wrap d-flex justify-content-center align-items-center gap--12">
                                <ul className="star-list--wrap d-flex align-items-center gap--4">
                                    <li className="star--list"><i className="fa-solid fa-star"></i></li>
                                    <li className="star--list"><i className="fa-solid fa-star"></i></li>
                                    <li className="star--list"><i className="fa-solid fa-star"></i></li>
                                    <li className="star--list"><i className="fa-solid fa-star"></i></li>
                                    <li className="star--list"><i className="fa-regular fa-star"></i></li>
                                </ul>
                                <p className="avg--review fs--14 fw--400">( 15 review )</p>
                            </div>
                             <a className='hover--underline text--black' href='product-details.html'>
                                 <h6 className="title fs--18 text-center mb-0 fw--600">Smart Bluetooth Watch</h6>
                             </a>
                            <p className="price fs--20 fw--400 text--secondary">$31.00</p>

                            <button className="btn btn--secondary btn--md">ADD TO CART</button>

                        </div>
                    </div>
                </div>

                <div className="swiper-slide">
                    <div className="product--card style--two bg--white">
                        <div
                            className="thumb--wrap d-flex justify-content-center align-items-center position-relative w--100 overflow-hidden">
                            <div
                                className="product-status d-flex justify-content-between align-items-center position-absolute w--100">
                                <div className="badge--wrap">
                                    <span className="badge fs--14 text--black fw--500">Sale</span>
                                </div>
                            </div>

                            <div className="product--cta d-flex flex-column position-absolute">
                                <div className="cta-btn--wrap position-relative">
                                    <button
                                        className="cta--btn bg--white d-flex justify-content-center align-items-center radius--50 text--black fav--btn p-0">
                                        <i className="fa-regular fa-heart"></i>
                                    </button>
                                    <span className="cta-btn--text position-absolute">Add Wishlist</span>
                                </div>
                                <div className="cta-btn--wrap position-relative">
                                    <a className='cta--btn bg--white d-flex justify-content-center align-items-center radius--50 text--black fav--btn p-0 position-relative' href='product-details.html'>
                                        <svg className="view" width="18" height="12" viewBox="0 0 18 12" fill="none"
                                            xmlns="http://www.w3.org/2000/svg">
                                            <path
                                                d="M17.9483 5.757C17.922 5.69775 17.2868 4.2885 15.8745 2.87625C13.9928 0.9945 11.616 0 9 0C6.384 0 4.00725 0.9945 2.12549 2.87625C0.713243 4.2885 0.0749929 5.7 0.0517429 5.757C0.0176277 5.83373 0 5.91677 0 6.00075C0 6.08472 0.0176277 6.16777 0.0517429 6.2445C0.0779929 6.30375 0.713243 7.71225 2.12549 9.1245C4.00725 11.0055 6.384 12 9 12C11.616 12 13.9928 11.0055 15.8745 9.1245C17.2868 7.71225 17.922 6.30375 17.9483 6.2445C17.9824 6.16777 18 6.08472 18 6.00075C18 5.91677 17.9824 5.83373 17.9483 5.757ZM9 10.8C6.6915 10.8 4.67475 9.96075 3.00525 8.30625C2.32023 7.62502 1.73743 6.84822 1.27499 6C1.73731 5.1517 2.32012 4.37488 3.00525 3.69375C4.67475 2.03925 6.6915 1.2 9 1.2C11.3085 1.2 13.3253 2.03925 14.9948 3.69375C15.6811 4.37472 16.2652 5.15154 16.7288 6C16.188 7.0095 13.8323 10.8 9 10.8ZM9 2.4C8.28799 2.4 7.59196 2.61114 6.99995 3.00671C6.40793 3.40228 5.94651 3.96453 5.67403 4.62234C5.40156 5.28015 5.33026 6.00399 5.46917 6.70232C5.60808 7.40066 5.95094 8.04212 6.45441 8.54558C6.95788 9.04905 7.59934 9.39192 8.29768 9.53083C8.99601 9.66973 9.71985 9.59844 10.3777 9.32597C11.0355 9.05349 11.5977 8.59207 11.9933 8.00005C12.3889 7.40804 12.6 6.71201 12.6 6C12.599 5.04553 12.2194 4.13043 11.5445 3.45551C10.8696 2.7806 9.95448 2.40099 9 2.4ZM9 8.4C8.52532 8.4 8.06131 8.25924 7.66663 7.99553C7.27195 7.73181 6.96434 7.35698 6.78269 6.91844C6.60104 6.4799 6.55351 5.99734 6.64611 5.53178C6.73872 5.06623 6.9673 4.63859 7.30294 4.30294C7.63859 3.9673 8.06623 3.73872 8.53178 3.64612C8.99734 3.55351 9.4799 3.60104 9.91844 3.78269C10.357 3.96434 10.7318 4.27195 10.9955 4.66663C11.2592 5.06131 11.4 5.52532 11.4 6C11.4 6.63652 11.1471 7.24697 10.6971 7.69706C10.247 8.14714 9.63652 8.4 9 8.4Z"
                                                fill="black" />
                                        </svg>
                                    </a>
                                    <span className="cta-btn--text position-absolute">Quick View</span>
                                </div>
                                <div className="cta-btn--wrap position-relative">
                                    <button
                                        className="cta--btn bg--white d-flex justify-content-center align-items-center radius--50 text--black fav--btn p-0 position-relative">
                                        <svg className="compare" width="17" height="14" viewBox="0 0 17 14" fill="none"
                                            xmlns="http://www.w3.org/2000/svg">
                                            <path
                                                d="M12.537 0.514893L15.2961 3.43629C15.5972 3.75515 15.3712 4.2796 14.9326 4.2796H0.0925293"
                                                stroke="black" stroke-width="1.5" />
                                            <path
                                                d="M3.64808 12.7502L0.888991 9.82885C0.587839 9.50998 0.813898 8.98554 1.2525 8.98554H16.0925"
                                                stroke="black" stroke-width="1.5" />
                                        </svg>
                                    </button>
                                    <span className="cta-btn--text position-absolute">Compare</span>
                                </div>
                            </div>
                            <div className="thumb">
                                <img src="assets/images/product/l2-3.png" alt="..."/>
                            </div>
                        </div>
                        <div className="content--wrap d-flex gap--8 flex-column justify-content-center align-items-center">
                            <div className="review--wrap d-flex justify-content-center align-items-center gap--12">
                                <ul className="star-list--wrap d-flex align-items-center gap--4">
                                    <li className="star--list"><i className="fa-solid fa-star"></i></li>
                                    <li className="star--list"><i className="fa-solid fa-star"></i></li>
                                    <li className="star--list"><i className="fa-solid fa-star"></i></li>
                                    <li className="star--list"><i className="fa-solid fa-star"></i></li>
                                    <li className="star--list"><i className="fa-regular fa-star"></i></li>
                                </ul>
                                <p className="avg--review fs--14 fw--400">( 51 review )</p>
                            </div>
                             <a className='hover--underline text--black' href='product-details.html'>
                                 <h6 className="title fs--18 text-center mb-0 fw--600">Foldable Headphones</h6>
                             </a>
                            <p className="price fs--20 fw--400 text--secondary">$56.00</p>
                            <button className="btn btn--secondary btn--md">ADD TO CART</button>
                        </div>
                    </div>
                </div>

                <div className="swiper-slide">
                    <div className="product--card style--two bg--white">
                        <div
                            className="thumb--wrap d-flex justify-content-center align-items-center position-relative w--100 overflow-hidden">
                            <div
                                className="product-status d-flex justify-content-between align-items-center position-absolute w--100">
                                <div className="badge--wrap">
                                    <span className="badge fs--14 text--black fw--500">Sale</span>
                                </div>
                            </div>

                            <div className="product--cta d-flex flex-column position-absolute">
                                <div className="cta-btn--wrap position-relative">
                                    <button
                                        className="cta--btn bg--white d-flex justify-content-center align-items-center radius--50 text--black fav--btn p-0">
                                        <i className="fa-regular fa-heart"></i>
                                    </button>
                                    <span className="cta-btn--text position-absolute">Add Wishlist</span>
                                </div>
                                <div className="cta-btn--wrap position-relative">
                                    <a className='cta--btn bg--white d-flex justify-content-center align-items-center radius--50 text--black fav--btn p-0 position-relative' href='product-details.html'>
                                        <svg className="view" width="18" height="12" viewBox="0 0 18 12" fill="none"
                                            xmlns="http://www.w3.org/2000/svg">
                                            <path
                                                d="M17.9483 5.757C17.922 5.69775 17.2868 4.2885 15.8745 2.87625C13.9928 0.9945 11.616 0 9 0C6.384 0 4.00725 0.9945 2.12549 2.87625C0.713243 4.2885 0.0749929 5.7 0.0517429 5.757C0.0176277 5.83373 0 5.91677 0 6.00075C0 6.08472 0.0176277 6.16777 0.0517429 6.2445C0.0779929 6.30375 0.713243 7.71225 2.12549 9.1245C4.00725 11.0055 6.384 12 9 12C11.616 12 13.9928 11.0055 15.8745 9.1245C17.2868 7.71225 17.922 6.30375 17.9483 6.2445C17.9824 6.16777 18 6.08472 18 6.00075C18 5.91677 17.9824 5.83373 17.9483 5.757ZM9 10.8C6.6915 10.8 4.67475 9.96075 3.00525 8.30625C2.32023 7.62502 1.73743 6.84822 1.27499 6C1.73731 5.1517 2.32012 4.37488 3.00525 3.69375C4.67475 2.03925 6.6915 1.2 9 1.2C11.3085 1.2 13.3253 2.03925 14.9948 3.69375C15.6811 4.37472 16.2652 5.15154 16.7288 6C16.188 7.0095 13.8323 10.8 9 10.8ZM9 2.4C8.28799 2.4 7.59196 2.61114 6.99995 3.00671C6.40793 3.40228 5.94651 3.96453 5.67403 4.62234C5.40156 5.28015 5.33026 6.00399 5.46917 6.70232C5.60808 7.40066 5.95094 8.04212 6.45441 8.54558C6.95788 9.04905 7.59934 9.39192 8.29768 9.53083C8.99601 9.66973 9.71985 9.59844 10.3777 9.32597C11.0355 9.05349 11.5977 8.59207 11.9933 8.00005C12.3889 7.40804 12.6 6.71201 12.6 6C12.599 5.04553 12.2194 4.13043 11.5445 3.45551C10.8696 2.7806 9.95448 2.40099 9 2.4ZM9 8.4C8.52532 8.4 8.06131 8.25924 7.66663 7.99553C7.27195 7.73181 6.96434 7.35698 6.78269 6.91844C6.60104 6.4799 6.55351 5.99734 6.64611 5.53178C6.73872 5.06623 6.9673 4.63859 7.30294 4.30294C7.63859 3.9673 8.06623 3.73872 8.53178 3.64612C8.99734 3.55351 9.4799 3.60104 9.91844 3.78269C10.357 3.96434 10.7318 4.27195 10.9955 4.66663C11.2592 5.06131 11.4 5.52532 11.4 6C11.4 6.63652 11.1471 7.24697 10.6971 7.69706C10.247 8.14714 9.63652 8.4 9 8.4Z"
                                                fill="black" />
                                        </svg>
                                    </a>
                                    <span className="cta-btn--text position-absolute">Quick View</span>
                                </div>
                                <div className="cta-btn--wrap position-relative">
                                    <button
                                        className="cta--btn bg--white d-flex justify-content-center align-items-center radius--50 text--black fav--btn p-0 position-relative">
                                        <svg className="compare" width="17" height="14" viewBox="0 0 17 14" fill="none"
                                            xmlns="http://www.w3.org/2000/svg">
                                            <path
                                                d="M12.537 0.514893L15.2961 3.43629C15.5972 3.75515 15.3712 4.2796 14.9326 4.2796H0.0925293"
                                                stroke="black" stroke-width="1.5" />
                                            <path
                                                d="M3.64808 12.7502L0.888991 9.82885C0.587839 9.50998 0.813898 8.98554 1.2525 8.98554H16.0925"
                                                stroke="black" stroke-width="1.5" />
                                        </svg>
                                    </button>
                                    <span className="cta-btn--text position-absolute">Compare</span>
                                </div>
                            </div>

                            <div className="thumb">
                                <img src="assets/images/product/l2-4.png" alt="..."/>
                            </div>
                        </div>

                        <div className="content--wrap d-flex gap--8 flex-column justify-content-center align-items-center">
                            <div className="review--wrap d-flex justify-content-center align-items-center gap--12">
                                <ul className="star-list--wrap d-flex align-items-center gap--4">
                                    <li className="star--list"><i className="fa-solid fa-star"></i></li>
                                    <li className="star--list"><i className="fa-solid fa-star"></i></li>
                                    <li className="star--list"><i className="fa-solid fa-star"></i></li>
                                    <li className="star--list"><i className="fa-solid fa-star"></i></li>
                                    <li className="star--list"><i className="fa-regular fa-star"></i></li>
                                </ul>
                                <p className="avg--review fs--14 fw--400">( 18 review )</p>
                            </div>
                             <a className='hover--underline text--black' href='product-details.html'>
                                 <h6 className="title fs--18 text-center mb-0 fw--600">Watch Screen Protector</h6>
                             </a>
                            <p className="price fs--20 fw--400 text--secondary">$19.00</p>
                            <button className="btn btn--secondary btn--md">ADD TO CART</button>
                        </div>
                    </div>
                </div>

                <div className="swiper-slide">
                    <div className="product--card style--two bg--white">
                        <div
                            className="thumb--wrap d-flex justify-content-center align-items-center position-relative w--100 overflow-hidden">
                            <div
                                className="product-status d-flex justify-content-between align-items-center position-absolute w--100">
                                <div className="badge--wrap">
                                    <span className="badge fs--14 text--black fw--500">Sale</span>
                                </div>
                            </div>

                            <div className="product--cta d-flex flex-column position-absolute">
                                <div className="cta-btn--wrap position-relative">
                                    <button
                                        className="cta--btn bg--white d-flex justify-content-center align-items-center radius--50 text--black fav--btn p-0">
                                        <i className="fa-regular fa-heart"></i>
                                    </button>
                                    <span className="cta-btn--text position-absolute">Add Wishlist</span>
                                </div>
                                <div className="cta-btn--wrap position-relative">
                                    <a className='cta--btn bg--white d-flex justify-content-center align-items-center radius--50 text--black fav--btn p-0 position-relative' href='product-details.html'>
                                        <svg className="view" width="18" height="12" viewBox="0 0 18 12" fill="none"
                                            xmlns="http://www.w3.org/2000/svg">
                                            <path
                                                d="M17.9483 5.757C17.922 5.69775 17.2868 4.2885 15.8745 2.87625C13.9928 0.9945 11.616 0 9 0C6.384 0 4.00725 0.9945 2.12549 2.87625C0.713243 4.2885 0.0749929 5.7 0.0517429 5.757C0.0176277 5.83373 0 5.91677 0 6.00075C0 6.08472 0.0176277 6.16777 0.0517429 6.2445C0.0779929 6.30375 0.713243 7.71225 2.12549 9.1245C4.00725 11.0055 6.384 12 9 12C11.616 12 13.9928 11.0055 15.8745 9.1245C17.2868 7.71225 17.922 6.30375 17.9483 6.2445C17.9824 6.16777 18 6.08472 18 6.00075C18 5.91677 17.9824 5.83373 17.9483 5.757ZM9 10.8C6.6915 10.8 4.67475 9.96075 3.00525 8.30625C2.32023 7.62502 1.73743 6.84822 1.27499 6C1.73731 5.1517 2.32012 4.37488 3.00525 3.69375C4.67475 2.03925 6.6915 1.2 9 1.2C11.3085 1.2 13.3253 2.03925 14.9948 3.69375C15.6811 4.37472 16.2652 5.15154 16.7288 6C16.188 7.0095 13.8323 10.8 9 10.8ZM9 2.4C8.28799 2.4 7.59196 2.61114 6.99995 3.00671C6.40793 3.40228 5.94651 3.96453 5.67403 4.62234C5.40156 5.28015 5.33026 6.00399 5.46917 6.70232C5.60808 7.40066 5.95094 8.04212 6.45441 8.54558C6.95788 9.04905 7.59934 9.39192 8.29768 9.53083C8.99601 9.66973 9.71985 9.59844 10.3777 9.32597C11.0355 9.05349 11.5977 8.59207 11.9933 8.00005C12.3889 7.40804 12.6 6.71201 12.6 6C12.599 5.04553 12.2194 4.13043 11.5445 3.45551C10.8696 2.7806 9.95448 2.40099 9 2.4ZM9 8.4C8.52532 8.4 8.06131 8.25924 7.66663 7.99553C7.27195 7.73181 6.96434 7.35698 6.78269 6.91844C6.60104 6.4799 6.55351 5.99734 6.64611 5.53178C6.73872 5.06623 6.9673 4.63859 7.30294 4.30294C7.63859 3.9673 8.06623 3.73872 8.53178 3.64612C8.99734 3.55351 9.4799 3.60104 9.91844 3.78269C10.357 3.96434 10.7318 4.27195 10.9955 4.66663C11.2592 5.06131 11.4 5.52532 11.4 6C11.4 6.63652 11.1471 7.24697 10.6971 7.69706C10.247 8.14714 9.63652 8.4 9 8.4Z"
                                                fill="black" />
                                        </svg>
                                    </a>
                                    <span className="cta-btn--text position-absolute">Quick View</span>
                                </div>
                                <div className="cta-btn--wrap position-relative">
                                    <button
                                        className="cta--btn bg--white d-flex justify-content-center align-items-center radius--50 text--black fav--btn p-0 position-relative">
                                        <svg className="compare" width="17" height="14" viewBox="0 0 17 14" fill="none"
                                            xmlns="http://www.w3.org/2000/svg">
                                            <path
                                                d="M12.537 0.514893L15.2961 3.43629C15.5972 3.75515 15.3712 4.2796 14.9326 4.2796H0.0925293"
                                                stroke="black" stroke-width="1.5" />
                                            <path
                                                d="M3.64808 12.7502L0.888991 9.82885C0.587839 9.50998 0.813898 8.98554 1.2525 8.98554H16.0925"
                                                stroke="black" stroke-width="1.5" />
                                        </svg>
                                    </button>
                                    <span className="cta-btn--text position-absolute">Compare</span>
                                </div>
                            </div>

                            <div className="thumb">
                                <img src="assets/images/product/l2-5.png" alt="..."/>
                            </div>
                        </div>

                        <div className="content--wrap d-flex gap--8 flex-column justify-content-center align-items-center">
                            <div className="review--wrap d-flex justify-content-center align-items-center gap--12">
                                <ul className="star-list--wrap d-flex align-items-center gap--4">
                                    <li className="star--list"><i className="fa-solid fa-star"></i></li>
                                    <li className="star--list"><i className="fa-solid fa-star"></i></li>
                                    <li className="star--list"><i className="fa-solid fa-star"></i></li>
                                    <li className="star--list"><i className="fa-solid fa-star"></i></li>
                                    <li className="star--list"><i className="fa-regular fa-star"></i></li>
                                </ul>
                                <p className="avg--review fs--14 fw--400">( 13 review )</p>
                            </div>
                             <a className='hover--underline text--black' href='product-details.html'>
                                 <h6 className="title fs--18 text-center mb-0 fw--600">Wireless Over Headphones</h6>
                             </a>
                            <p className="price fs--20 fw--400 text--secondary">$39.00</p>
                            <button className="btn btn--secondary btn--md">ADD TO CART</button>
                        </div>
                    </div>
                </div>

                <div className="swiper-slide">
                    <div className="product--card style--two bg--white">
                        <div
                            className="thumb--wrap d-flex justify-content-center align-items-center position-relative w--100 overflow-hidden">
                            <div
                                className="product-status d-flex justify-content-between align-items-center position-absolute w--100">
                                <div className="badge--wrap">
                                    <span className="badge fs--14 text--black fw--500">Sale</span>
                                </div>
                            </div>

                            <div className="product--cta d-flex flex-column position-absolute">
                                <div className="cta-btn--wrap position-relative">
                                    <button
                                        className="cta--btn bg--white d-flex justify-content-center align-items-center radius--50 text--black fav--btn p-0">
                                        <i className="fa-regular fa-heart"></i>
                                    </button>
                                    <span className="cta-btn--text position-absolute">Add Wishlist</span>
                                </div>
                                <div className="cta-btn--wrap position-relative">
                                    <a className='cta--btn bg--white d-flex justify-content-center align-items-center radius--50 text--black fav--btn p-0 position-relative' href='product-details.html'>
                                        <svg className="view" width="18" height="12" viewBox="0 0 18 12" fill="none"
                                            xmlns="http://www.w3.org/2000/svg">
                                            <path
                                                d="M17.9483 5.757C17.922 5.69775 17.2868 4.2885 15.8745 2.87625C13.9928 0.9945 11.616 0 9 0C6.384 0 4.00725 0.9945 2.12549 2.87625C0.713243 4.2885 0.0749929 5.7 0.0517429 5.757C0.0176277 5.83373 0 5.91677 0 6.00075C0 6.08472 0.0176277 6.16777 0.0517429 6.2445C0.0779929 6.30375 0.713243 7.71225 2.12549 9.1245C4.00725 11.0055 6.384 12 9 12C11.616 12 13.9928 11.0055 15.8745 9.1245C17.2868 7.71225 17.922 6.30375 17.9483 6.2445C17.9824 6.16777 18 6.08472 18 6.00075C18 5.91677 17.9824 5.83373 17.9483 5.757ZM9 10.8C6.6915 10.8 4.67475 9.96075 3.00525 8.30625C2.32023 7.62502 1.73743 6.84822 1.27499 6C1.73731 5.1517 2.32012 4.37488 3.00525 3.69375C4.67475 2.03925 6.6915 1.2 9 1.2C11.3085 1.2 13.3253 2.03925 14.9948 3.69375C15.6811 4.37472 16.2652 5.15154 16.7288 6C16.188 7.0095 13.8323 10.8 9 10.8ZM9 2.4C8.28799 2.4 7.59196 2.61114 6.99995 3.00671C6.40793 3.40228 5.94651 3.96453 5.67403 4.62234C5.40156 5.28015 5.33026 6.00399 5.46917 6.70232C5.60808 7.40066 5.95094 8.04212 6.45441 8.54558C6.95788 9.04905 7.59934 9.39192 8.29768 9.53083C8.99601 9.66973 9.71985 9.59844 10.3777 9.32597C11.0355 9.05349 11.5977 8.59207 11.9933 8.00005C12.3889 7.40804 12.6 6.71201 12.6 6C12.599 5.04553 12.2194 4.13043 11.5445 3.45551C10.8696 2.7806 9.95448 2.40099 9 2.4ZM9 8.4C8.52532 8.4 8.06131 8.25924 7.66663 7.99553C7.27195 7.73181 6.96434 7.35698 6.78269 6.91844C6.60104 6.4799 6.55351 5.99734 6.64611 5.53178C6.73872 5.06623 6.9673 4.63859 7.30294 4.30294C7.63859 3.9673 8.06623 3.73872 8.53178 3.64612C8.99734 3.55351 9.4799 3.60104 9.91844 3.78269C10.357 3.96434 10.7318 4.27195 10.9955 4.66663C11.2592 5.06131 11.4 5.52532 11.4 6C11.4 6.63652 11.1471 7.24697 10.6971 7.69706C10.247 8.14714 9.63652 8.4 9 8.4Z"
                                                fill="black" />
                                        </svg>
                                    </a>
                                    <span className="cta-btn--text position-absolute">Quick View</span>
                                </div>
                                <div className="cta-btn--wrap position-relative">
                                    <button
                                        className="cta--btn bg--white d-flex justify-content-center align-items-center radius--50 text--black fav--btn p-0 position-relative">
                                        <svg className="compare" width="17" height="14" viewBox="0 0 17 14" fill="none"
                                            xmlns="http://www.w3.org/2000/svg">
                                            <path
                                                d="M12.537 0.514893L15.2961 3.43629C15.5972 3.75515 15.3712 4.2796 14.9326 4.2796H0.0925293"
                                                stroke="black" stroke-width="1.5" />
                                            <path
                                                d="M3.64808 12.7502L0.888991 9.82885C0.587839 9.50998 0.813898 8.98554 1.2525 8.98554H16.0925"
                                                stroke="black" stroke-width="1.5" />
                                        </svg>
                                    </button>
                                    <span className="cta-btn--text position-absolute">Compare</span>
                                </div>
                            </div>

                            <div className="thumb">
                                <img src="assets/images/product/l2-6.png" alt="..."/>
                            </div>
                        </div>

                        <div className="content--wrap d-flex gap--8 flex-column justify-content-center align-items-center">
                            <div className="review--wrap d-flex justify-content-center align-items-center gap--12">
                                <ul className="star-list--wrap d-flex align-items-center gap--4">
                                    <li className="star--list"><i className="fa-solid fa-star"></i></li>
                                    <li className="star--list"><i className="fa-solid fa-star"></i></li>
                                    <li className="star--list"><i className="fa-solid fa-star"></i></li>
                                    <li className="star--list"><i className="fa-solid fa-star"></i></li>
                                    <li className="star--list"><i className="fa-regular fa-star"></i></li>
                                </ul>
                                <p className="avg--review fs--14 fw--400">( 16 review )</p>
                            </div>
                             <a className='hover--underline text--black' href='product-details.html'>
                                 <h6 className="title fs--18 text-center mb-0 fw--600">Smart Black Watch</h6>
                             </a>
                            <p className="price fs--20 fw--400 text--secondary">$76.00</p>
                            <button className="btn btn--secondary btn--md">ADD TO CART</button>
                        </div>
                    </div>
                </div>

                <div className="swiper-slide">
                    <div className="product--card style--two bg--white">
                        <div
                            className="thumb--wrap d-flex justify-content-center align-items-center position-relative w--100 overflow-hidden">
                            <div
                                className="product-status d-flex justify-content-between align-items-center position-absolute w--100">
                                <div className="badge--wrap">
                                    <span className="badge fs--14 text--black fw--500">Sale</span>
                                </div>
                            </div>

                            <div className="product--cta d-flex flex-column position-absolute">
                                <div className="cta-btn--wrap position-relative">
                                    <button
                                        className="cta--btn bg--white d-flex justify-content-center align-items-center radius--50 text--black fav--btn p-0">
                                        <i className="fa-regular fa-heart"></i>
                                    </button>
                                    <span className="cta-btn--text position-absolute">Add Wishlist</span>
                                </div>
                                <div className="cta-btn--wrap position-relative">
                                    <a className='cta--btn bg--white d-flex justify-content-center align-items-center radius--50 text--black fav--btn p-0 position-relative' href='product-details.html'>
                                        <svg className="view" width="18" height="12" viewBox="0 0 18 12" fill="none"
                                            xmlns="http://www.w3.org/2000/svg">
                                            <path
                                                d="M17.9483 5.757C17.922 5.69775 17.2868 4.2885 15.8745 2.87625C13.9928 0.9945 11.616 0 9 0C6.384 0 4.00725 0.9945 2.12549 2.87625C0.713243 4.2885 0.0749929 5.7 0.0517429 5.757C0.0176277 5.83373 0 5.91677 0 6.00075C0 6.08472 0.0176277 6.16777 0.0517429 6.2445C0.0779929 6.30375 0.713243 7.71225 2.12549 9.1245C4.00725 11.0055 6.384 12 9 12C11.616 12 13.9928 11.0055 15.8745 9.1245C17.2868 7.71225 17.922 6.30375 17.9483 6.2445C17.9824 6.16777 18 6.08472 18 6.00075C18 5.91677 17.9824 5.83373 17.9483 5.757ZM9 10.8C6.6915 10.8 4.67475 9.96075 3.00525 8.30625C2.32023 7.62502 1.73743 6.84822 1.27499 6C1.73731 5.1517 2.32012 4.37488 3.00525 3.69375C4.67475 2.03925 6.6915 1.2 9 1.2C11.3085 1.2 13.3253 2.03925 14.9948 3.69375C15.6811 4.37472 16.2652 5.15154 16.7288 6C16.188 7.0095 13.8323 10.8 9 10.8ZM9 2.4C8.28799 2.4 7.59196 2.61114 6.99995 3.00671C6.40793 3.40228 5.94651 3.96453 5.67403 4.62234C5.40156 5.28015 5.33026 6.00399 5.46917 6.70232C5.60808 7.40066 5.95094 8.04212 6.45441 8.54558C6.95788 9.04905 7.59934 9.39192 8.29768 9.53083C8.99601 9.66973 9.71985 9.59844 10.3777 9.32597C11.0355 9.05349 11.5977 8.59207 11.9933 8.00005C12.3889 7.40804 12.6 6.71201 12.6 6C12.599 5.04553 12.2194 4.13043 11.5445 3.45551C10.8696 2.7806 9.95448 2.40099 9 2.4ZM9 8.4C8.52532 8.4 8.06131 8.25924 7.66663 7.99553C7.27195 7.73181 6.96434 7.35698 6.78269 6.91844C6.60104 6.4799 6.55351 5.99734 6.64611 5.53178C6.73872 5.06623 6.9673 4.63859 7.30294 4.30294C7.63859 3.9673 8.06623 3.73872 8.53178 3.64612C8.99734 3.55351 9.4799 3.60104 9.91844 3.78269C10.357 3.96434 10.7318 4.27195 10.9955 4.66663C11.2592 5.06131 11.4 5.52532 11.4 6C11.4 6.63652 11.1471 7.24697 10.6971 7.69706C10.247 8.14714 9.63652 8.4 9 8.4Z"
                                                fill="black" />
                                        </svg>
                                    </a>
                                    <span className="cta-btn--text position-absolute">Quick View</span>
                                </div>
                                <div className="cta-btn--wrap position-relative">
                                    <button
                                        className="cta--btn bg--white d-flex justify-content-center align-items-center radius--50 text--black fav--btn p-0 position-relative">
                                        <svg className="compare" width="17" height="14" viewBox="0 0 17 14" fill="none"
                                            xmlns="http://www.w3.org/2000/svg">
                                            <path
                                                d="M12.537 0.514893L15.2961 3.43629C15.5972 3.75515 15.3712 4.2796 14.9326 4.2796H0.0925293"
                                                stroke="black" stroke-width="1.5" />
                                            <path
                                                d="M3.64808 12.7502L0.888991 9.82885C0.587839 9.50998 0.813898 8.98554 1.2525 8.98554H16.0925"
                                                stroke="black" stroke-width="1.5" />
                                        </svg>
                                    </button>
                                    <span className="cta-btn--text position-absolute">Compare</span>
                                </div>
                            </div>

                            <div className="thumb">
                                <img src="assets/images/product/l2-7.png" alt="..."/>
                            </div>
                        </div>

                        <div className="content--wrap d-flex gap--8 flex-column justify-content-center align-items-center">
                            <div className="review--wrap d-flex justify-content-center align-items-center gap--12">
                                <ul className="star-list--wrap d-flex align-items-center gap--4">
                                    <li className="star--list"><i className="fa-solid fa-star"></i></li>
                                    <li className="star--list"><i className="fa-solid fa-star"></i></li>
                                    <li className="star--list"><i className="fa-solid fa-star"></i></li>
                                    <li className="star--list"><i className="fa-solid fa-star"></i></li>
                                    <li className="star--list"><i className="fa-regular fa-star"></i></li>
                                </ul>
                                <p className="avg--review fs--14 fw--400">( 50 review )</p>
                            </div>
                            <a className='hover--underline text--black' href='product-details.html'>
                                <h6 className="title fs--18 text-center mb-0 fw--600">Futuristic Headset Design</h6>
                            </a>
                            <p className="price fs--20 fw--400 text--secondary">$15.00</p>
                            <button className="btn btn--secondary btn--md">ADD TO CART</button>
                        </div>
                    </div>
                </div>

                <div className="swiper-slide">
                    <div className="product--card style--two bg--white">
                        <div
                            className="thumb--wrap d-flex justify-content-center align-items-center position-relative w--100 overflow-hidden">
                            <div
                                className="product-status d-flex justify-content-between align-items-center position-absolute w--100">
                                <div className="badge--wrap">
                                    <span className="badge fs--14 text--black fw--500">Sale</span>
                                </div>
                            </div>
                            <div className="product--cta d-flex flex-column position-absolute">
                                <div className="cta-btn--wrap position-relative">
                                    <button
                                        className="cta--btn bg--white d-flex justify-content-center align-items-center radius--50 text--black fav--btn p-0">
                                        <i className="fa-regular fa-heart"></i>
                                    </button>
                                    <span className="cta-btn--text position-absolute">Add Wishlist</span>
                                </div>
                                <div className="cta-btn--wrap position-relative">
                                    <a className='cta--btn bg--white d-flex justify-content-center align-items-center radius--50 text--black fav--btn p-0 position-relative' href='product-details.html'>
                                        <svg className="view" width="18" height="12" viewBox="0 0 18 12" fill="none"
                                            xmlns="http://www.w3.org/2000/svg">
                                            <path
                                                d="M17.9483 5.757C17.922 5.69775 17.2868 4.2885 15.8745 2.87625C13.9928 0.9945 11.616 0 9 0C6.384 0 4.00725 0.9945 2.12549 2.87625C0.713243 4.2885 0.0749929 5.7 0.0517429 5.757C0.0176277 5.83373 0 5.91677 0 6.00075C0 6.08472 0.0176277 6.16777 0.0517429 6.2445C0.0779929 6.30375 0.713243 7.71225 2.12549 9.1245C4.00725 11.0055 6.384 12 9 12C11.616 12 13.9928 11.0055 15.8745 9.1245C17.2868 7.71225 17.922 6.30375 17.9483 6.2445C17.9824 6.16777 18 6.08472 18 6.00075C18 5.91677 17.9824 5.83373 17.9483 5.757ZM9 10.8C6.6915 10.8 4.67475 9.96075 3.00525 8.30625C2.32023 7.62502 1.73743 6.84822 1.27499 6C1.73731 5.1517 2.32012 4.37488 3.00525 3.69375C4.67475 2.03925 6.6915 1.2 9 1.2C11.3085 1.2 13.3253 2.03925 14.9948 3.69375C15.6811 4.37472 16.2652 5.15154 16.7288 6C16.188 7.0095 13.8323 10.8 9 10.8ZM9 2.4C8.28799 2.4 7.59196 2.61114 6.99995 3.00671C6.40793 3.40228 5.94651 3.96453 5.67403 4.62234C5.40156 5.28015 5.33026 6.00399 5.46917 6.70232C5.60808 7.40066 5.95094 8.04212 6.45441 8.54558C6.95788 9.04905 7.59934 9.39192 8.29768 9.53083C8.99601 9.66973 9.71985 9.59844 10.3777 9.32597C11.0355 9.05349 11.5977 8.59207 11.9933 8.00005C12.3889 7.40804 12.6 6.71201 12.6 6C12.599 5.04553 12.2194 4.13043 11.5445 3.45551C10.8696 2.7806 9.95448 2.40099 9 2.4ZM9 8.4C8.52532 8.4 8.06131 8.25924 7.66663 7.99553C7.27195 7.73181 6.96434 7.35698 6.78269 6.91844C6.60104 6.4799 6.55351 5.99734 6.64611 5.53178C6.73872 5.06623 6.9673 4.63859 7.30294 4.30294C7.63859 3.9673 8.06623 3.73872 8.53178 3.64612C8.99734 3.55351 9.4799 3.60104 9.91844 3.78269C10.357 3.96434 10.7318 4.27195 10.9955 4.66663C11.2592 5.06131 11.4 5.52532 11.4 6C11.4 6.63652 11.1471 7.24697 10.6971 7.69706C10.247 8.14714 9.63652 8.4 9 8.4Z"
                                                fill="black" />
                                        </svg>
                                    </a>
                                    <span className="cta-btn--text position-absolute">Quick View</span>
                                </div>
                                <div className="cta-btn--wrap position-relative">
                                    <button
                                        className="cta--btn bg--white d-flex justify-content-center align-items-center radius--50 text--black fav--btn p-0 position-relative">
                                        <svg className="compare" width="17" height="14" viewBox="0 0 17 14" fill="none"
                                            xmlns="http://www.w3.org/2000/svg">
                                            <path
                                                d="M12.537 0.514893L15.2961 3.43629C15.5972 3.75515 15.3712 4.2796 14.9326 4.2796H0.0925293"
                                                stroke="black" stroke-width="1.5" />
                                            <path
                                                d="M3.64808 12.7502L0.888991 9.82885C0.587839 9.50998 0.813898 8.98554 1.2525 8.98554H16.0925"
                                                stroke="black" stroke-width="1.5" />
                                        </svg>
                                    </button>
                                    <span className="cta-btn--text position-absolute">Compare</span>
                                </div>
                            </div>
                            <div className="thumb">
                                <img src="assets/images/product/l2-8.png" alt="..."/>
                            </div>
                        </div>

                        <div className="content--wrap d-flex gap--8 flex-column justify-content-center align-items-center">
                            <div className="review--wrap d-flex justify-content-center align-items-center gap--12">
                                <ul className="star-list--wrap d-flex align-items-center gap--4">
                                    <li className="star--list"><i className="fa-solid fa-star"></i></li>
                                    <li className="star--list"><i className="fa-solid fa-star"></i></li>
                                    <li className="star--list"><i className="fa-solid fa-star"></i></li>
                                    <li className="star--list"><i className="fa-solid fa-star"></i></li>
                                    <li className="star--list"><i className="fa-regular fa-star"></i></li>
                                </ul>
                                <p className="avg--review fs--14 fw--400">( 21 review )</p>
                            </div>
                            <a className='hover--underline text--black' href='product-details.html'>
                                <h6 className="title fs--18 text-center mb-0 fw--600">Fitness Trackers</h6>
                            </a>
                            <p className="price fs--20 fw--400 text--secondary">$89.00</p>
                            <button className="btn btn--secondary btn--md">ADD TO CART</button>
                        </div>
                    </div>
                </div>

                <div className="swiper-slide">
                    <div className="product--card style--two bg--white">
                        <div
                            className="thumb--wrap d-flex justify-content-center align-items-center position-relative w--100 overflow-hidden">
                            <div
                                className="product-status d-flex justify-content-between align-items-center position-absolute w--100">
                                <div className="badge--wrap">
                                    <span className="badge fs--14 text--black fw--500">Sale</span>
                                </div>
                            </div>

                            <div className="product--cta d-flex flex-column position-absolute">
                                <div className="cta-btn--wrap position-relative">
                                    <button
                                        className="cta--btn bg--white d-flex justify-content-center align-items-center radius--50 text--black fav--btn p-0">
                                        <i className="fa-regular fa-heart"></i>
                                    </button>
                                    <span className="cta-btn--text position-absolute">Add Wishlist</span>
                                </div>
                                <div className="cta-btn--wrap position-relative">
                                    <a className='cta--btn bg--white d-flex justify-content-center align-items-center radius--50 text--black fav--btn p-0 position-relative' href='product-details.html'>
                                        <svg className="view" width="18" height="12" viewBox="0 0 18 12" fill="none"
                                            xmlns="http://www.w3.org/2000/svg">
                                            <path
                                                d="M17.9483 5.757C17.922 5.69775 17.2868 4.2885 15.8745 2.87625C13.9928 0.9945 11.616 0 9 0C6.384 0 4.00725 0.9945 2.12549 2.87625C0.713243 4.2885 0.0749929 5.7 0.0517429 5.757C0.0176277 5.83373 0 5.91677 0 6.00075C0 6.08472 0.0176277 6.16777 0.0517429 6.2445C0.0779929 6.30375 0.713243 7.71225 2.12549 9.1245C4.00725 11.0055 6.384 12 9 12C11.616 12 13.9928 11.0055 15.8745 9.1245C17.2868 7.71225 17.922 6.30375 17.9483 6.2445C17.9824 6.16777 18 6.08472 18 6.00075C18 5.91677 17.9824 5.83373 17.9483 5.757ZM9 10.8C6.6915 10.8 4.67475 9.96075 3.00525 8.30625C2.32023 7.62502 1.73743 6.84822 1.27499 6C1.73731 5.1517 2.32012 4.37488 3.00525 3.69375C4.67475 2.03925 6.6915 1.2 9 1.2C11.3085 1.2 13.3253 2.03925 14.9948 3.69375C15.6811 4.37472 16.2652 5.15154 16.7288 6C16.188 7.0095 13.8323 10.8 9 10.8ZM9 2.4C8.28799 2.4 7.59196 2.61114 6.99995 3.00671C6.40793 3.40228 5.94651 3.96453 5.67403 4.62234C5.40156 5.28015 5.33026 6.00399 5.46917 6.70232C5.60808 7.40066 5.95094 8.04212 6.45441 8.54558C6.95788 9.04905 7.59934 9.39192 8.29768 9.53083C8.99601 9.66973 9.71985 9.59844 10.3777 9.32597C11.0355 9.05349 11.5977 8.59207 11.9933 8.00005C12.3889 7.40804 12.6 6.71201 12.6 6C12.599 5.04553 12.2194 4.13043 11.5445 3.45551C10.8696 2.7806 9.95448 2.40099 9 2.4ZM9 8.4C8.52532 8.4 8.06131 8.25924 7.66663 7.99553C7.27195 7.73181 6.96434 7.35698 6.78269 6.91844C6.60104 6.4799 6.55351 5.99734 6.64611 5.53178C6.73872 5.06623 6.9673 4.63859 7.30294 4.30294C7.63859 3.9673 8.06623 3.73872 8.53178 3.64612C8.99734 3.55351 9.4799 3.60104 9.91844 3.78269C10.357 3.96434 10.7318 4.27195 10.9955 4.66663C11.2592 5.06131 11.4 5.52532 11.4 6C11.4 6.63652 11.1471 7.24697 10.6971 7.69706C10.247 8.14714 9.63652 8.4 9 8.4Z"
                                                fill="black" />
                                        </svg>
                                    </a>
                                    <span className="cta-btn--text position-absolute">Quick View</span>
                                </div>
                                <div className="cta-btn--wrap position-relative">
                                    <button
                                        className="cta--btn bg--white d-flex justify-content-center align-items-center radius--50 text--black fav--btn p-0 position-relative">
                                        <svg className="compare" width="17" height="14" viewBox="0 0 17 14" fill="none"
                                            xmlns="http://www.w3.org/2000/svg">
                                            <path
                                                d="M12.537 0.514893L15.2961 3.43629C15.5972 3.75515 15.3712 4.2796 14.9326 4.2796H0.0925293"
                                                stroke="black" stroke-width="1.5" />
                                            <path
                                                d="M3.64808 12.7502L0.888991 9.82885C0.587839 9.50998 0.813898 8.98554 1.2525 8.98554H16.0925"
                                                stroke="black" stroke-width="1.5" />
                                        </svg>
                                    </button>
                                    <span className="cta-btn--text position-absolute">Compare</span>
                                </div>
                            </div>

                            <div className="thumb">
                                <img src="assets/images/product/l2-9.png" alt="..."/>
                            </div>
                        </div>

                        <div className="content--wrap d-flex gap--8 flex-column justify-content-center align-items-center">
                            <div className="review--wrap d-flex justify-content-center align-items-center gap--12">
                                <ul className="star-list--wrap d-flex align-items-center gap--4">
                                    <li className="star--list"><i className="fa-solid fa-star"></i></li>
                                    <li className="star--list"><i className="fa-solid fa-star"></i></li>
                                    <li className="star--list"><i className="fa-solid fa-star"></i></li>
                                    <li className="star--list"><i className="fa-solid fa-star"></i></li>
                                    <li className="star--list"><i className="fa-regular fa-star"></i></li>
                                </ul>
                                <p className="avg--review fs--14 fw--400">( 81 review )</p>
                            </div>
                            <a className='hover--underline text--black' href='product-details.html'>
                                <h6 className="title fs--18 text-center mb-0 fw--600">Extra Bass Bluetooth Speaker</h6>
                            </a>
                            <p className="price fs--20 fw--400 text--secondary">$59.00</p>
                            <button className="btn btn--secondary btn--md">ADD TO CART</button>
                        </div>
                    </div>
                </div>

                <div className="swiper-slide">
                    <div className="product--card style--two bg--white">
                        <div
                            className="thumb--wrap d-flex justify-content-center align-items-center position-relative w--100 overflow-hidden">
                            <div
                                className="product-status d-flex justify-content-between align-items-center position-absolute w--100">
                                <div className="badge--wrap">
                                    <span className="badge fs--14 text--black fw--500">Sale</span>
                                </div>
                            </div>

                            <div className="product--cta d-flex flex-column position-absolute">
                                <div className="cta-btn--wrap position-relative">
                                    <button
                                        className="cta--btn bg--white d-flex justify-content-center align-items-center radius--50 text--black fav--btn p-0">
                                        <i className="fa-regular fa-heart"></i>
                                    </button>
                                    <span className="cta-btn--text position-absolute">Add Wishlist</span>
                                </div>
                                <div className="cta-btn--wrap position-relative">
                                    <a className='cta--btn bg--white d-flex justify-content-center align-items-center radius--50 text--black fav--btn p-0 position-relative' href='product-details.html'>
                                        <svg className="view" width="18" height="12" viewBox="0 0 18 12" fill="none"
                                            xmlns="http://www.w3.org/2000/svg">
                                            <path
                                                d="M17.9483 5.757C17.922 5.69775 17.2868 4.2885 15.8745 2.87625C13.9928 0.9945 11.616 0 9 0C6.384 0 4.00725 0.9945 2.12549 2.87625C0.713243 4.2885 0.0749929 5.7 0.0517429 5.757C0.0176277 5.83373 0 5.91677 0 6.00075C0 6.08472 0.0176277 6.16777 0.0517429 6.2445C0.0779929 6.30375 0.713243 7.71225 2.12549 9.1245C4.00725 11.0055 6.384 12 9 12C11.616 12 13.9928 11.0055 15.8745 9.1245C17.2868 7.71225 17.922 6.30375 17.9483 6.2445C17.9824 6.16777 18 6.08472 18 6.00075C18 5.91677 17.9824 5.83373 17.9483 5.757ZM9 10.8C6.6915 10.8 4.67475 9.96075 3.00525 8.30625C2.32023 7.62502 1.73743 6.84822 1.27499 6C1.73731 5.1517 2.32012 4.37488 3.00525 3.69375C4.67475 2.03925 6.6915 1.2 9 1.2C11.3085 1.2 13.3253 2.03925 14.9948 3.69375C15.6811 4.37472 16.2652 5.15154 16.7288 6C16.188 7.0095 13.8323 10.8 9 10.8ZM9 2.4C8.28799 2.4 7.59196 2.61114 6.99995 3.00671C6.40793 3.40228 5.94651 3.96453 5.67403 4.62234C5.40156 5.28015 5.33026 6.00399 5.46917 6.70232C5.60808 7.40066 5.95094 8.04212 6.45441 8.54558C6.95788 9.04905 7.59934 9.39192 8.29768 9.53083C8.99601 9.66973 9.71985 9.59844 10.3777 9.32597C11.0355 9.05349 11.5977 8.59207 11.9933 8.00005C12.3889 7.40804 12.6 6.71201 12.6 6C12.599 5.04553 12.2194 4.13043 11.5445 3.45551C10.8696 2.7806 9.95448 2.40099 9 2.4ZM9 8.4C8.52532 8.4 8.06131 8.25924 7.66663 7.99553C7.27195 7.73181 6.96434 7.35698 6.78269 6.91844C6.60104 6.4799 6.55351 5.99734 6.64611 5.53178C6.73872 5.06623 6.9673 4.63859 7.30294 4.30294C7.63859 3.9673 8.06623 3.73872 8.53178 3.64612C8.99734 3.55351 9.4799 3.60104 9.91844 3.78269C10.357 3.96434 10.7318 4.27195 10.9955 4.66663C11.2592 5.06131 11.4 5.52532 11.4 6C11.4 6.63652 11.1471 7.24697 10.6971 7.69706C10.247 8.14714 9.63652 8.4 9 8.4Z"
                                                fill="black" />
                                        </svg>
                                    </a>
                                    <span className="cta-btn--text position-absolute">Quick View</span>
                                </div>
                                <div className="cta-btn--wrap position-relative">
                                    <button
                                        className="cta--btn bg--white d-flex justify-content-center align-items-center radius--50 text--black fav--btn p-0 position-relative">
                                        <svg className="compare" width="17" height="14" viewBox="0 0 17 14" fill="none"
                                            xmlns="http://www.w3.org/2000/svg">
                                            <path
                                                d="M12.537 0.514893L15.2961 3.43629C15.5972 3.75515 15.3712 4.2796 14.9326 4.2796H0.0925293"
                                                stroke="black" stroke-width="1.5" />
                                            <path
                                                d="M3.64808 12.7502L0.888991 9.82885C0.587839 9.50998 0.813898 8.98554 1.2525 8.98554H16.0925"
                                                stroke="black" stroke-width="1.5" />
                                        </svg>
                                    </button>
                                    <span className="cta-btn--text position-absolute">Compare</span>
                                </div>
                            </div>

                            <div className="thumb">
                                <img src="assets/images/product/l2-10.png" alt="..."/>
                            </div>
                        </div>

                        <div className="content--wrap d-flex gap--8 flex-column justify-content-center align-items-center">
                            <div className="review--wrap d-flex justify-content-center align-items-center gap--12">
                                <ul className="star-list--wrap d-flex align-items-center gap--4">
                                    <li className="star--list"><i className="fa-solid fa-star"></i></li>
                                    <li className="star--list"><i className="fa-solid fa-star"></i></li>
                                    <li className="star--list"><i className="fa-solid fa-star"></i></li>
                                    <li className="star--list"><i className="fa-solid fa-star"></i></li>
                                    <li className="star--list"><i className="fa-regular fa-star"></i></li>
                                </ul>
                                <p className="avg--review fs--14 fw--400">( 31 review )</p>
                            </div>
                            <a className='hover--underline text--black' href='product-details.html'>
                                <h6 className="title fs--18 text-center mb-0 fw--600">Premium Earbuds</h6>
                            </a>
                            <p className="price fs--20 fw--400 text--secondary">$39.00</p>

                            <button className="btn btn--secondary btn--md">ADD TO CART</button>
                        </div>
                    </div>
                </div>
            </div>


            <div className="swiper-btn--wrap d-flex justify-content-center position-relative">
                <div className="section-bg--two px-3 d-inline-flex justify-content-center align-items-center gap--10">

                    <div className="best-sell-product-prev">
                        <i className="fa-solid fa-chevron-left"></i>
                    </div>

                    <div className="best-sell-product-next">
                        <i className="fa-solid fa-chevron-right"></i>
                    </div>
                </div>
            </div>

        </div>
    </div>
</section>

<section className="headphone-slider--section py-100 bg--white">

    <div className="swiper headphone-slider--one position-relative">

        <div className="swiper-wrapper">

            <div className="swiper-slide">
                <div className="headphone-slider--card position-relative">
                    <div className="thumb--wrap">
                        <img src="assets/images/common/h-s5.png" alt="..."/>
                    </div>
                    <div
                        className="content--wrap d-flex flex-column justify-content-center align-items-center position-absolute">
                        <p className="text--underline text--white">Lifestyle</p>
                        <h6 className="text--white fs--30 fw--700 text-center">Made for Motion, Tuned for Maximum Comfort
                        </h6>
                        <a className='btn btn--secondary btn--lg text-uppercase radius--4' href='product-details.html'>Shop
                            Now</a>
                    </div>
                </div>
            </div>

            <div className="swiper-slide">
                <div className="headphone-slider--card position-relative">
                    <div className="thumb--wrap">
                        <img src="assets/images/common/h-s2.png" alt="..."/>
                    </div>
                    <div
                        className="content--wrap d-flex flex-column justify-content-center align-items-center position-absolute">
                        <p className="text--underline text--white">Lifestyle</p>
                        <h6 className="text--white fs--30 fw--700 text-center">Made for Motion, Tuned for Maximum Comfort
                        </h6>
                        <a className='btn btn--secondary btn--lg text-uppercase radius--4' href='product-details.html'>Shop
                            Now</a>
                    </div>
                </div>
            </div>

            <div className="swiper-slide">
                <div className="headphone-slider--card position-relative">
                    <div className="thumb--wrap">
                        <img src="assets/images/common/h-s3.png" alt="..."/>
                    </div>
                    <div
                        className="content--wrap d-flex flex-column justify-content-center align-items-center position-absolute">
                        <p className="text--underline text--white">Lifestyle</p>
                        <h6 className="text--white fs--30 fw--700 text-center">Made for Motion, Tuned for Maximum Comfort
                        </h6>
                        <a className='btn btn--secondary btn--lg text-uppercase radius--4' href='product-details.html'>Shop
                            Now</a>
                    </div>
                </div>
            </div>

            <div className="swiper-slide">
                <div className="headphone-slider--card position-relative">
                    <div className="thumb--wrap">
                        <img src="assets/images/common/h-s4.png" alt="..."/>
                    </div>
                    <div
                        className="content--wrap d-flex flex-column justify-content-center align-items-center position-absolute">
                        <p className="text--underline text--white">Lifestyle</p>
                        <h6 className="text--white fs--30 fw--700 text-center">Made for Motion, Tuned for Maximum Comfort
                        </h6>
                        <a className='btn btn--secondary btn--lg text-uppercase radius--4' href='product-details.html'>Shop
                            Now</a>
                    </div>
                </div>
            </div>

            <div className="swiper-slide">
                <div className="headphone-slider--card position-relative">
                    <div className="thumb--wrap">
                        <img src="assets/images/common/h-s6.png" alt="..."/>
                    </div>
                    <div
                        className="content--wrap d-flex flex-column justify-content-center align-items-center position-absolute">
                        <p className="text--underline text--white">Lifestyle</p>
                        <h6 className="text--white fs--30 fw--700 text-center">Made for Motion, Tuned for Maximum Comfort
                        </h6>
                        <a className='btn btn--secondary btn--lg text-uppercase radius--4' href='product-details.html'>Shop
                            Now</a>
                    </div>
                </div>
            </div>

            <div className="swiper-slide">
                <div className="headphone-slider--card position-relative">
                    <div className="thumb--wrap">
                        <img src="assets/images/common/h-s7.png" alt="..."/>
                    </div>
                    <div
                        className="content--wrap d-flex flex-column justify-content-center align-items-center position-absolute">
                        <p className="text--underline text--white">Lifestyle</p>
                        <h6 className="text--white fs--30 fw--700 text-center">Made for Motion, Tuned for Maximum Comfort
                        </h6>
                        <a className='btn btn--secondary btn--lg text-uppercase radius--4' href='product-details.html'>Shop
                            Now</a>
                    </div>
                </div>
            </div>

            <div className="swiper-slide">
                <div className="headphone-slider--card position-relative">
                    <div className="thumb--wrap">
                        <img src="assets/images/common/h-s8.png" alt="..."/>
                    </div>
                    <div
                        className="content--wrap d-flex flex-column justify-content-center align-items-center position-absolute">
                        <p className="text--underline text--white">Lifestyle</p>
                        <h6 className="text--white fs--30 fw--700 text-center">Made for Motion, Tuned for Maximum Comfort
                        </h6>
                        <a className='btn btn--secondary btn--lg text-uppercase radius--4' href='product-details.html'>Shop
                            Now</a>
                    </div>
                </div>
            </div>

            <div className="swiper-slide">
                <div className="headphone-slider--card position-relative">
                    <div className="thumb--wrap">
                        <img src="assets/images/common/h-s3.png" alt="..."/>
                    </div>
                    <div
                        className="content--wrap d-flex flex-column justify-content-center align-items-center position-absolute">
                        <p className="text--underline text--white">Lifestyle</p>
                        <h6 className="text--white fs--30 fw--700 text-center">Made for Motion, Tuned for Maximum Comfort
                        </h6>
                        <a className='btn btn--secondary btn--lg text-uppercase radius--4' href='product-details.html'>Shop
                            Now</a>
                    </div>
                </div>
            </div>

            <div className="swiper-slide">
                <div className="headphone-slider--card position-relative">
                    <div className="thumb--wrap">
                        <img src="assets/images/common/h-s1.png" alt="..."/>
                    </div>
                    <div
                        className="content--wrap d-flex flex-column justify-content-center align-items-center position-absolute">
                        <p className="text--underline text--white">Lifestyle</p>
                        <h6 className="text--white fs--30 fw--700 text-center">Made for Motion, Tuned for Maximum Comfort
                        </h6>
                        <a className='btn btn--secondary btn--lg text-uppercase radius--4' href='product-details.html'>Shop
                            Now</a>
                    </div>
                </div>
            </div>



        </div>


        <div className="swiper-btn--wrap d-flex justify-content-center position-absolute">
            <div className="best-sell-product-prev">
                <i className="fa-solid fa-chevron-left"></i>
            </div>
            <div className="best-sell-product-next">
                <i className="fa-solid fa-chevron-right"></i>
            </div>
        </div>

    </div>

</section>

<section className="testimonial--section two section-bg--two py-100">
    <div className="container-fluid four">
        <div className="row justify-content-center">
            <div className="col-lg-6">
                <div
                    className="section-content--wrap mb-60 d-flex flex-column justify-content-center align-items-center gap--20">
                    <p className="heading fs--18 fw--500 text--secondary text--underline text-capitalize">Customer Feedback
                    </p>
                    <h6 className="section--title fs--42 fw--700 text-center text-capitalize mb-0">Client testimonials &
                        results that
                        inspire success</h6>
                </div>
            </div>
        </div>

        <div className="swiper testimonial-slider--two">

            <div className="swiper-wrapper">
                <div className="swiper-slide">
                    <div className="testimonial--card style--two bg--white">
                        <div className="content--wrap d-flex flex-column gap--32">
                            <ul className="star--wrap d-flex align-items-center">
                                <li className="star"><i className="fa-solid fa-star"></i></li>
                                <li className="star"><i className="fa-solid fa-star"></i></li>
                                <li className="star"><i className="fa-solid fa-star"></i></li>
                                <li className="star"><i className="fa-solid fa-star"></i></li>
                                <li className="star"><i className="fa-solid fa-star"></i></li>
                            </ul>
                            <p className="description fs--20">
                                Working with this team was an amazing experience. Their
                                creative ideas and dedication helped our business grow
                                faster than expected, delivering quality beyond every
                                single expectation we had.
                            </p>
                        </div>
                        <div className="author--wrap d-inline-flex align-items-center gap--20">
                            <div className="thumb">
                                <img className="fit--img" src="assets/images/user/img11.png" alt="..."/>
                            </div>
                            <div className="author--meta d-flex flex-column gap--8">
                                <h6 className="name fs--20 fw--500 mb-0">Ethan Carter</h6>
                                <p className="text-color--lt fs--16">Marketing Manager</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="swiper-slide">
                    <div className="testimonial--card style--two bg--white">
                        <div className="content--wrap d-flex flex-column gap--32">
                            <ul className="star--wrap d-flex align-items-center">
                                <li className="star"><i className="fa-solid fa-star"></i></li>
                                <li className="star"><i className="fa-solid fa-star"></i></li>
                                <li className="star"><i className="fa-solid fa-star"></i></li>
                                <li className="star"><i className="fa-solid fa-star"></i></li>
                                <li className="star"><i className="fa-solid fa-star"></i></li>
                            </ul>
                            <p className="description fs--20">
                                The entire process felt smooth and professional. Every
                                detail was handled carefully, making our project launch
                                successful while keeping communication simple and
                                completely transparent throughout.
                            </p>
                        </div>
                        <div className="author--wrap d-inline-flex align-items-center gap--20">
                            <div className="thumb">
                                <img className="fit--img" src="assets/images/user/img2.png" alt="..."/>
                            </div>
                            <div className="author--meta d-flex flex-column gap--8">
                                <h6 className="name fs--20 fw--500 mb-0">Olivia Bennett</h6>
                                <p className="text-color--lt fs--16">UI/UX Designer</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="swiper-slide">
                    <div className="testimonial--card style--two bg--white">
                        <div className="content--wrap d-flex flex-column gap--32">
                            <ul className="star--wrap d-flex align-items-center">
                                <li className="star"><i className="fa-solid fa-star"></i></li>
                                <li className="star"><i className="fa-solid fa-star"></i></li>
                                <li className="star"><i className="fa-solid fa-star"></i></li>
                                <li className="star"><i className="fa-solid fa-star"></i></li>
                                <li className="star"><i className="fa-solid fa-star"></i></li>
                            </ul>
                            <p className="description fs--20">
                                Their innovative solutions transformed our outdated
                                platform into something modern and reliable. The final
                                result exceeded expectations and created a better
                                experience for our customers.
                            </p>
                        </div>
                        <div className="author--wrap d-inline-flex align-items-center gap--20">
                            <div className="thumb">
                                <img className="fit--img" src="assets/images/user/img3.png" alt="..."/>
                            </div>
                            <div className="author--meta d-flex flex-column gap--8">
                                <h6 className="name fs--20 fw--500 mb-0">Lucas Mitchell</h6>
                                <p className="text-color--lt fs--16">Software Engineer</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="swiper-slide">
                    <div className="testimonial--card style--two bg--white">
                        <div className="content--wrap d-flex flex-column gap--32">
                            <ul className="star--wrap d-flex align-items-center">
                                <li className="star"><i className="fa-solid fa-star"></i></li>
                                <li className="star"><i className="fa-solid fa-star"></i></li>
                                <li className="star"><i className="fa-solid fa-star"></i></li>
                                <li className="star"><i className="fa-solid fa-star"></i></li>
                                <li className="star"><i className="fa-solid fa-star"></i></li>
                            </ul>
                            <p className="description fs--20">
                                I appreciated the attention to detail and commitment
                                shown from start to finish. Their expertise helped solve
                                complex challenges while maintaining outstanding project
                                quality standards.
                            </p>
                        </div>
                        <div className="author--wrap d-inline-flex align-items-center gap--20">
                            <div className="thumb">
                                <img className="fit--img" src="assets/images/user/img4.png" alt="..."/>
                            </div>
                            <div className="author--meta d-flex flex-column gap--8">
                                <h6 className="name fs--20 fw--500 mb-0">Sophia Anderson</h6>
                                <p className="text-color--lt fs--16">Product Designer</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="swiper-slide">
                    <div className="testimonial--card style--two bg--white">
                        <div className="content--wrap d-flex flex-column gap--32">
                            <ul className="star--wrap d-flex align-items-center">
                                <li className="star"><i className="fa-solid fa-star"></i></li>
                                <li className="star"><i className="fa-solid fa-star"></i></li>
                                <li className="star"><i className="fa-solid fa-star"></i></li>
                                <li className="star"><i className="fa-solid fa-star"></i></li>
                                <li className="star"><i className="fa-solid fa-star"></i></li>
                            </ul>
                            <p className="description fs--20">
                                Excellent collaboration and strong technical knowledge
                                made every stage enjoyable. The team understood our
                                vision perfectly and delivered a polished product before
                                the planned deadline.
                            </p>
                        </div>
                        <div className="author--wrap d-inline-flex align-items-center gap--20">
                            <div className="thumb">
                                <img className="fit--img" src="assets/images/user/img5.png" alt="..."/>
                            </div>
                            <div className="author--meta d-flex flex-column gap--8">
                                <h6 className="name fs--20 fw--500 mb-0">Mason Walker</h6>
                                <p className="text-color--lt fs--16">Business Analyst</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="swiper-slide">
                    <div className="testimonial--card style--two bg--white">
                        <div className="content--wrap d-flex flex-column gap--32">
                            <ul className="star--wrap d-flex align-items-center">
                                <li className="star"><i className="fa-solid fa-star"></i></li>
                                <li className="star"><i className="fa-solid fa-star"></i></li>
                                <li className="star"><i className="fa-solid fa-star"></i></li>
                                <li className="star"><i className="fa-solid fa-star"></i></li>
                                <li className="star"><i className="fa-solid fa-star"></i></li>
                            </ul>
                            <p className="description fs--20">
                                Professional service and clear communication allowed us
                                to move confidently through development. Their support
                                and creativity added real value to our growing brand
                                identity.
                            </p>
                        </div>
                        <div className="author--wrap d-inline-flex align-items-center gap--20">
                            <div className="thumb">
                                <img className="fit--img" src="assets/images/user/img6.png" alt="..."/>
                            </div>
                            <div className="author--meta d-flex flex-column gap--8">
                                <h6 className="name fs--20 fw--500 mb-0">Charlotte Reed</h6>
                                <p className="text-color--lt fs--16">Creative Director</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="swiper-slide">
                    <div className="testimonial--card style--two bg--white">
                        <div className="content--wrap d-flex flex-column gap--32">
                            <ul className="star--wrap d-flex align-items-center">
                                <li className="star"><i className="fa-solid fa-star"></i></li>
                                <li className="star"><i className="fa-solid fa-star"></i></li>
                                <li className="star"><i className="fa-solid fa-star"></i></li>
                                <li className="star"><i className="fa-solid fa-star"></i></li>
                                <li className="star"><i className="fa-solid fa-star"></i></li>
                            </ul>
                            <p className="description fs--20">
                                From planning to execution, everything was organized
                                exceptionally well. The final outcome reflected careful
                                craftsmanship and a genuine passion for delivering
                                excellent digital experiences.
                            </p>
                        </div>
                        <div className="author--wrap d-inline-flex align-items-center gap--20">
                            <div className="thumb">
                                <img className="fit--img" src="assets/images/user/img7.png" alt="..."/>
                            </div>
                            <div className="author--meta d-flex flex-column gap--8">
                                <h6 className="name fs--20 fw--500 mb-0">Benjamin Clark</h6>
                                <p className="text-color--lt fs--16">Project Manager</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="swiper-slide">
                    <div className="testimonial--card style--two bg--white">
                        <div className="content--wrap d-flex flex-column gap--32">
                            <ul className="star--wrap d-flex align-items-center">
                                <li className="star"><i className="fa-solid fa-star"></i></li>
                                <li className="star"><i className="fa-solid fa-star"></i></li>
                                <li className="star"><i className="fa-solid fa-star"></i></li>
                                <li className="star"><i className="fa-solid fa-star"></i></li>
                                <li className="star"><i className="fa-solid fa-star"></i></li>
                            </ul>
                            <p className="description fs--20">
                                The quality of work and fast response times impressed us
                                from day one. Every challenge was handled efficiently,
                                creating trust and confidence throughout the entire
                                partnership.
                            </p>
                        </div>
                        <div className="author--wrap d-inline-flex align-items-center gap--20">
                            <div className="thumb">
                                <img className="fit--img" src="assets/images/user/img8.png" alt="..."/>
                            </div>
                            <div className="author--meta d-flex flex-column gap--8">
                                <h6 className="name fs--20 fw--500 mb-0">Amelia Hughes</h6>
                                <p className="text-color--lt fs--16">Brand Strategist</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="swiper-slide">
                    <div className="testimonial--card style--two bg--white">
                        <div className="content--wrap d-flex flex-column gap--32">
                            <ul className="star--wrap d-flex align-items-center">
                                <li className="star"><i className="fa-solid fa-star"></i></li>
                                <li className="star"><i className="fa-solid fa-star"></i></li>
                                <li className="star"><i className="fa-solid fa-star"></i></li>
                                <li className="star"><i className="fa-solid fa-star"></i></li>
                                <li className="star"><i className="fa-solid fa-star"></i></li>
                            </ul>
                            <p className="description fs--20">
                                Their ability to understand our goals and transform
                                ideas into reality was remarkable. The completed project
                                strengthened our online presence and customer engagement
                                significantly.
                            </p>
                        </div>
                        <div className="author--wrap d-inline-flex align-items-center gap--20">
                            <div className="thumb">
                                <img className="fit--img" src="assets/images/user/img9.png" alt="..."/>
                            </div>
                            <div className="author--meta d-flex flex-column gap--8">
                                <h6 className="name fs--20 fw--500 mb-0">Henry Collins</h6>
                                <p className="text-color--lt fs--16">Digital Consultant</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="swiper-slide">
                    <div className="testimonial--card style--two bg--white">
                        <div className="content--wrap d-flex flex-column gap--32">
                            <ul className="star--wrap d-flex align-items-center">
                                <li className="star"><i className="fa-solid fa-star"></i></li>
                                <li className="star"><i className="fa-solid fa-star"></i></li>
                                <li className="star"><i className="fa-solid fa-star"></i></li>
                                <li className="star"><i className="fa-solid fa-star"></i></li>
                                <li className="star"><i className="fa-solid fa-star"></i></li>
                            </ul>
                            <p className="description fs--20">
                                Outstanding dedication and creative thinking helped us
                                achieve better results than imagined. The experience was
                                smooth, productive, and left a lasting positive
                                impression overall.
                            </p>
                        </div>
                        <div className="author--wrap d-inline-flex align-items-center gap--20">
                            <div className="thumb">
                                <img className="fit--img" src="assets/images/user/img10.png" alt="..."/>
                            </div>
                            <div className="author--meta d-flex flex-column gap--8">
                                <h6 className="name fs--20 fw--500 mb-0">Grace Turner</h6>
                                <p className="text-color--lt fs--16">Content Manager</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    </div>
</section>

<section className="insta-gallery two py-100 position-relative">
    <div className="container-fluid four">
        <div className="row justify-content-start">
            <div className="col-lg-6">
                <div className="section-content--wrap mb-60">
                    <h6 className="section--title fs--42 fw--700 text-start text-capitalize mb-0">Instagram posts</h6>
                </div>
            </div>
        </div>


        <div className="row gy-4 justify-content-center">
            <div className="col-lg-2 col-md-3">
                <div className="insta-gallery--card position-relative">
                    <div className="thumb--wrap overflow-hidden w--100">
                        <img className="fit--img" src="assets/images/insta/in-1.png" alt="..."/>
                    </div>
                    <a href="https://instagram.com/"
                        className="button--wrap bg--white radius--50 position-absolute d-flex justify-content-center align-items-center fs--36">
                        <i className="fa-brands fa-instagram"></i>
                    </a>
                </div>
            </div>
            <div className="col-lg-2 col-md-3">
                <div className="insta-gallery--card position-relative">
                    <div className="thumb--wrap overflow-hidden w--100">
                        <img className="fit--img" src="assets/images/insta/in-2.png" alt="..."/>
                    </div>
                    <a href="https://instagram.com/"
                        className="button--wrap bg--white radius--50 position-absolute d-flex justify-content-center align-items-center fs--36">
                        <i className="fa-brands fa-instagram"></i>
                    </a>
                </div>
            </div>
            <div className="col-lg-2 col-md-3">
                <div className="insta-gallery--card position-relative">
                    <div className="thumb--wrap overflow-hidden w--100">
                        <img className="fit--img" src="assets/images/insta/in-3.png" alt="..."/>
                    </div>
                    <a href="https://instagram.com/"
                        className="button--wrap bg--white radius--50 position-absolute d-flex justify-content-center align-items-center fs--36">
                        <i className="fa-brands fa-instagram"></i>
                    </a>
                </div>
            </div>
            <div className="col-lg-2 col-md-3">
                <div className="insta-gallery--card position-relative">
                    <div className="thumb--wrap overflow-hidden w--100">
                        <img className="fit--img" src="assets/images/insta/in-4.png" alt="..."/>
                    </div>
                    <a href="https://instagram.com/"
                        className="button--wrap bg--white radius--50 position-absolute d-flex justify-content-center align-items-center fs--36">
                        <i className="fa-brands fa-instagram"></i>
                    </a>
                </div>
            </div>
            <div className="col-lg-2 col-md-3">
                <div className="insta-gallery--card position-relative">
                    <div className="thumb--wrap overflow-hidden w--100">
                        <img className="fit--img" src="assets/images/insta/in-5.png" alt="..."/>
                    </div>
                    <a href="https://instagram.com/"
                        className="button--wrap bg--white radius--50 position-absolute d-flex justify-content-center align-items-center fs--36">
                        <i className="fa-brands fa-instagram"></i>
                    </a>
                </div>
            </div>
            <div className="col-lg-2 col-md-3">
                <div className="insta-gallery--card position-relative">
                    <div className="thumb--wrap overflow-hidden w--100">
                        <img className="fit--img" src="assets/images/insta/in-6.png" alt="..."/>
                    </div>
                    <a href="https://instagram.com/"
                        className="button--wrap bg--white radius--50 position-absolute d-flex justify-content-center align-items-center fs--36">
                        <i className="fa-brands fa-instagram"></i>
                    </a>
                </div>
            </div>
        </div>
    </div>
</section>

<section className="platform--meta section-bg--two py-100 position-relative">


    <div className="element position-absolute">
        <img src="assets/images/common/devider.png" alt="..."/>
    </div>

    <div className="container-fluid four">
        <div className="row gy-4 justify-content-center">
            <div className="col-xl-3 col-lg-4 col-md-6">
                <div
                    className="platform--policy__card two bg--white d-flex  justify-content-center align-items-center gap--20">
                    <div className="icon--wrap radius--50 d-flex justify-content-center align-items-center">
                        <img src="assets/images/icon/icon4.png" alt="..."/>
                    </div>
                    <div className="content--wrap d-flex flex-column justify-content-center align-items-start gap--8">
                        <h6 className="mb-0 fs--24 fw--600">Free Shipping</h6>
                        <p className="description text-color--lt">You will love at great low prices</p>
                    </div>
                </div>
            </div>
            <div className="col-xl-3 col-lg-4 col-md-6">
                <div
                    className="platform--policy__card two bg--white d-flex  justify-content-center align-items-center gap--20">
                    <div className="icon--wrap radius--50 d-flex justify-content-center align-items-center">
                        <img src="assets/images/icon/icon1.png" alt="..."/>
                    </div>
                    <div className="content--wrap d-flex flex-column justify-content-center align-items-start gap--8">
                        <h6 className="mb-0 fs--24 fw--600">14 Day Returns</h6>
                        <p className="description text-color--lt">Within 30 days for an exchange.</p>
                    </div>
                </div>
            </div>
            <div className="col-xl-3 col-lg-4 col-md-6">
                <div
                    className="platform--policy__card two bg--white d-flex  justify-content-center align-items-center gap--20">
                    <div className="icon--wrap radius--50 d-flex justify-content-center align-items-center">
                        <img src="assets/images/icon/icon3.png" alt="..."/>
                    </div>
                    <div className="content--wrap d-flex flex-column justify-content-center align-items-start gap--8">
                        <h6 className="mb-0 fs--24 fw--600">Flexible Payment</h6>
                        <p className="description text-color--lt">Pay with Multiple Credit Cards</p>
                    </div>
                </div>
            </div>
            <div className="col-xl-3 col-lg-4 col-md-6">
                <div
                    className="platform--policy__card two bg--white d-flex justify-content-center align-items-center gap--20">
                    <div className="icon--wrap radius--50 d-flex justify-content-center align-items-center">
                        <img src="assets/images/icon/icon2.png" alt="..."/>
                    </div>
                    <div className="content--wrap d-flex flex-column justify-content-center align-items-start gap--8">
                        <h6 className="mb-0 fs--24 fw--600">Online Support</h6>
                        <p className="description text-color--lt">24 hours a day, 7 days a week</p>
                    </div>
                </div>
            </div>
        </div>
    </div>
</section>

<Footer />

</main>
</div>
</div>




<CartSidebar />

</>
  );
}
