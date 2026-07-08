import Image from "next/image";
import Link from "next/link";
import logo from "../../app/assets/images/logo/logo.png";

export default function Header() {
  return (
    <>
{/* <!-- header -->
<!-- Header Start --> */}

<div className="header-main-area header--two">
  <div className="header--top">
    <div className="container-fluid h-100">
      <div className="d-flex justify-content-between align-items-center h--100">
        <div className="d-flex align-items-center gap--8 text--white">
          <p className="text--white">Email Now : <a href="#"
              className="text--white">Lenslandy.com</a> </p>
        </div>
        <a className='text--white' href='all-product.html'>Free shipping for order above ₹100. Shop now !</a>
        <a className='text--white' href='product-details.html'>Track My Order</a>
      </div>
    </div>
  </div>
  <div className="header" id="header">
    <div className="container-fluid position-relative">
      <div className="header-wrapper">
        {/* <!-- ham menu --> */}
        <i className="fa-sharp fa-solid fa-bars-staggered ham__menu" data-bs-toggle="offcanvas"
          data-bs-target="#offcanvasExample" aria-controls="offcanvasExample"></i>

        {/* <!-- logo --> */}
        <div className="header-menu-wrapper align-items-center d-flex gap--32">
          <div className="logo-wrapper">
            <Link className='normal-logo' href='/' id='normal-logo'> 
             <Image
      src={logo}
      alt="Logo"
      width={150}
      height={50}
    />

            </Link>
          </div>
        </div>
        {/* <!-- / logo --> */}


        <div className="menu--wrap d-flex align-items-center">
          <div className="menu-list-wrapper d-flex align-items-center ">
            <ul className="main-menu gap--40">
              <li className="menu-link--wrap  d-flex align-items-center position-relative">
                <a className="text--black  text-uppercase" href="javascript:void(0)">
                 sALE <i className="fa-solid fa-chevron-down"></i>
                </a>
              </li>
              <li className="menu-link--wrap  d-flex align-items-center position-relative">
                <Link className='text--black  text-uppercase' href='/all-product'>
                 Eyeglasses
                </Link>
              </li>
              <li className="menu-link--wrap  d-flex align-items-center position-relative">
                <a className='text--black  text-uppercase' href='contact.html'>
                 Lenses
                </a>
              </li>
              <li className="menu-link--wrap  d-flex align-items-center position-relative">
                <a className='text--black  text-uppercase' href='blog.html'>
                 Sunglasses
                </a>
              </li>
              <li className="menu-link--wrap  d-flex align-items-center position-relative">
                <a className="text--black  text-uppercase" href="javascript:void(0)">
                  Contact Glasses <i className="fa-solid fa-chevron-down"></i>
                </a>
                <div className="menu--dropdown position-absolute">
                  <ul className="d-flex flex-column gap--4">
                    <li><a href='about.html'>Color Lesnses</a></li>
                    
                  </ul>
                </div>
              </li>
            </ul>
          </div>
        </div>


        <div className="d-flex align-items-center gap--32">
          {/* <div className="d-none d-xl-flex align-items-center gap--10 flex-fill">
            <select className="header--select form-select form--select form--control flex-shrink-0">
              <option value="1" selected>USD</option>
              <option value="1">BDT</option>
              <option value="1">EURO</option>
              <option value="1">RS</option>
            </select>
            <select className="header--select form-select form--select form--control flex-shrink-0">
              <option value="1" selected>English</option>
              <option value="1">Bangla</option>
              <option value="1">Russia</option>
              <option value="1">German</option>
            </select>
          </div> */}


          <ul className="user--cta d-flex align-items-center gap--32">
            <li><a href="javascript:void(0)" className=" text-uppercase">
                <svg width="18" height="20" viewBox="0 0 18 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M17 19C17 16.2386 13.4183 14 9 14C4.58172 14 1 16.2386 1 19M9 11C6.23858 11 4 8.76142 4 6C4 3.23858 6.23858 1 9 1C11.7614 1 14 3.23858 14 6C14 8.76142 11.7614 11 9 11Z"
                    stroke="black" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
              </a>
            </li>
            <li><a className=' text-uppercase' href='wishlist.html'>
                <svg width="20" height="18" viewBox="0 0 20 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M17.7198 2.2834C19.3696 3.93724 19.4327 6.59845 17.8633 8.32908L9.99947 17L2.13666 8.32906C0.567246 6.59842 0.63045 3.93718 2.28021 2.28334C4.12225 0.436734 7.15598 0.605473 8.78334 2.64471L10 4.16875L11.2156 2.64454C12.843 0.6053 15.8778 0.436793 17.7198 2.2834Z"
                    stroke="black" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
              </a>
            </li>
            <li className="d-block d-lg-none">
              <button className="text-uppercase position-relative cart-icon--wrap p-0" data-bs-toggle="offcanvas"
                data-bs-target="#cartoffcanvasExample" aria-controls="cartoffcanvasExample">
                <svg width="21" height="20" viewBox="0 0 21 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M5.98635 5.4H4.63721C3.20314 5.4 2.48671 5.4 1.97665 5.69829C1.52906 5.96004 1.185 6.37352 1.00533 6.86668C0.800726 7.4283 0.9185 8.14875 1.15396 9.58913L1.15446 9.59184L2.18434 15.8918C2.35905 16.9606 2.44697 17.4951 2.70852 17.8961C2.93908 18.2496 3.26271 18.529 3.6426 18.7028C4.07356 18.8999 4.60468 18.9 5.66738 18.9H15.1332C16.1959 18.9 16.7266 18.8999 17.1576 18.7028C17.5375 18.529 17.8614 18.2496 18.0919 17.8961C18.3535 17.4951 18.4409 16.9605 18.6156 15.8918L19.6455 9.59184L19.6465 9.58745C19.8818 8.14819 19.9995 7.42809 19.795 6.86668C19.6153 6.37352 19.2721 5.96004 18.8245 5.69829C18.3144 5.4 17.5968 5.4 16.1628 5.4H14.8139M5.98635 5.4H14.8139M5.98635 5.4C5.98635 2.91472 7.96246 0.900002 10.4001 0.900002C12.8378 0.900002 14.8139 2.91472 14.8139 5.4"
                    stroke="black" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
                <span>03</span>
              </button>
            </li>
            <li className="d-none d-lg-block">
              <button className="text-uppercase d-flex align-items-center gap--4" data-bs-toggle="offcanvas"
                data-bs-target="#cartoffcanvasExample" aria-controls="cartoffcanvasExample">
                <svg width="21" height="20" viewBox="0 0 21 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M5.98635 5.4H4.63721C3.20314 5.4 2.48671 5.4 1.97665 5.69829C1.52906 5.96004 1.185 6.37352 1.00533 6.86668C0.800726 7.4283 0.9185 8.14875 1.15396 9.58913L1.15446 9.59184L2.18434 15.8918C2.35905 16.9606 2.44697 17.4951 2.70852 17.8961C2.93908 18.2496 3.26271 18.529 3.6426 18.7028C4.07356 18.8999 4.60468 18.9 5.66738 18.9H15.1332C16.1959 18.9 16.7266 18.8999 17.1576 18.7028C17.5375 18.529 17.8614 18.2496 18.0919 17.8961C18.3535 17.4951 18.4409 16.9605 18.6156 15.8918L19.6455 9.59184L19.6465 9.58745C19.8818 8.14819 19.9995 7.42809 19.795 6.86668C19.6153 6.37352 19.2721 5.96004 18.8245 5.69829C18.3144 5.4 17.5968 5.4 16.1628 5.4H14.8139M5.98635 5.4H14.8139M5.98635 5.4C5.98635 2.91472 7.96246 0.900002 10.4001 0.900002C12.8378 0.900002 14.8139 2.91472 14.8139 5.4"
                    stroke="black" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
                <span>0 / $0.00</span>
              </button>
            </li>
          </ul>
        </div>


      </div>
    </div>
  </div>
</div>
{/* <!-- Header section End --> */}

{/* <!-- Sidebar mobile menu wrap Start--> */}
<div className="header-side--bar offcanvas offcanvas-start"  id="offcanvasExample">
  <div className="offcanvas-header">
    <div className="logo">
      <div className="align-items-center d-flex">
        <div className="logo-wrapper">
          <Link className='normal-logo' href='/' id='offcanvas-logo-normal'>
            <Image src={logo} alt="Lenscandy" width={150} height={50} />
          </Link>
        </div>
      </div>
    </div>
    <button type="button" className="btn-close btn-close-black" data-bs-dismiss="offcanvas" aria-label="Close"></button>
  </div>
  <div className="offcanvas-body">
    <ul className="sidebar-menu-list">

    </ul>
  </div>
</div>
{/* <!-- Sidebar mobile menu wrap End --> */}
    </>
  );
}
