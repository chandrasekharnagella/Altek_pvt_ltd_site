function Home() {
  return (
    <div className="home_container">

         <header class="header-area header-sticky">
        <div class="container">
            <div class="row">
                <div class="col-12">
                    <nav class="main-nav">
                        {/* <!-- ***** Logo Start ***** --> */}
                        <a href="index.html" class="logo">
                            <h4>Altek</h4>
                        </a>
                        {/* <!-- ***** Logo End ***** -->
                        <!-- ***** Menu Start ***** --> */}
                        <ul class="nav">
                            <li class="scroll-to-section"><a href="#top" class="active">Home</a></li>
                            {/* <li class="scroll-to-section"><a href="#about">Contact</a></li> */}
                            <li class="scroll-to-section"><a href="#services">Services</a></li>
                            {/* <li class="scroll-to-section"><a href="#portfolio">Carriers</a></li> */}
                            <li class="scroll-to-section"><a href="#blog">Carrier</a></li>
                             <li class="scroll-to-section">
                                <div class="main-red-button"><a href="#contact">Contact Now</a></div>
                            </li>
                            {/* <li class="scroll-to-section"><a href="#contact">Message Us</a></li> */}
                            <li class="scroll-to-section">
                                <div class="main-red-button"><a href="#contact">Contact Now</a></div>
                            </li>
                        </ul>
                        <a class='menu-trigger'>
                            <span>Menu</span>
                        </a>
                        {/* <!-- ***** Menu End ***** --> */}
                    </nav>
                </div>
            </div>
        </div>
    </header>

    


     
    </div>
  );
}

export default Home;