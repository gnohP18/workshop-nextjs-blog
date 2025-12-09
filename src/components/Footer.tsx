export default function Footer() {
  return (
    <footer className="bg-[#151515] text-[15px] leading-[30px] text-[rgba(255,255,255,0.4)] pt-20 pb-12">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div className="footer-info">
            <h4 className="text-white text-[14px] font-bold uppercase tracking-[2px] mb-6">About Our Site</h4>
            <p>
              Lorem ipsum Ut velit dolor Ut labore id fugiat in ut fugiat nostrud qui in dolore commodo eu magna Duis cillum dolor officia esse mollit proident Excepteur exercitation nulla. Lorem ipsum In reprehenderit commodo aliqua irure labore.
            </p>
          </div>

          <div className="site-links">
            <h4 className="text-white text-[14px] font-bold uppercase tracking-[2px] mb-6">Site Links</h4>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
              <li><a href="#" className="hover:text-white transition-colors">FAQ</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
            </ul>
          </div>

          <div className="social-links">
            <h4 className="text-white text-[14px] font-bold uppercase tracking-[2px] mb-6">Social</h4>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-white transition-colors">Twitter</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Facebook</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Dribbble</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Google+</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Instagram</a></li>
            </ul>
          </div>

          <div className="footer-subscribe">
            <h4 className="text-white text-[14px] font-bold uppercase tracking-[2px] mb-6">Subscribe</h4>
            <p className="mb-6">Keep yourself updated. Subscribe to our newsletter.</p>
            <div className="subscribe-form">
              <form id="mc-form" className="group relative" noValidate>
                <input
                  type="email"
                  name="dEmail"
                  className="email w-full bg-[rgba(0,0,0,0.3)] border-none h-[48px] px-4 text-white placeholder-[rgba(255,255,255,0.2)] focus:outline-none focus:bg-black mb-2"
                  id="mc-email"
                  placeholder="Type & press enter"
                  required
                />
                <input type="submit" name="subscribe" className="hidden" />
                <label htmlFor="mc-email" className="subscribe-message"></label>
              </form>
            </div>
          </div>
        </div>

        <div className="footer-bottom border-t border-[rgba(255,255,255,0.05)] pt-12">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="copyright text-center md:text-left mb-4 md:mb-0">
              <span className="block md:inline mr-2">© Copyright Abstract 2016</span>
              <span className="block md:inline">Design by <a href="http://www.styleshout.com/" className="text-white hover:text-[#cc005f]">styleshout</a></span>
            </div>

            <div id="go-top">
              <a className="smoothscroll flex items-center justify-center w-[54px] h-[54px] bg-[rgba(0,0,0,0.3)] text-white hover:bg-[#cc005f] transition-colors" title="Back to Top" href="#top">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="18 15 12 9 6 15"></polyline></svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
