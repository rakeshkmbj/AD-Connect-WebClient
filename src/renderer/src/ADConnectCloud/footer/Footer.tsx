import androidApp from '../assets/logoimage/Android_(operating_system)-Logo.wine.png';
import androidTv from '../assets/logoimage/Android_TV-Logo.wine.png';
import appleTv from '../assets/logoimage/Apple_TV-Logo.wine.png';
import appleAppIos from '../assets/logoimage/IOS-Logo.wine.png';

export const Footer = () => {
  return (
    <footer className="bg-primary-footer text-gray-700" id="footer">
      {/* Main Footer */}
      <div className="container mx-auto p-8 ">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          {/* Left Section */}
          <div className="flex-1">
            <h2 className="text-lg font-semibold mb-4">About Us</h2>
            <p className="text-sm leading-relaxed text-center md:text-left">
              Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quisquam labore esse quae,
              eligendi quod quibusdam, blanditiis modi ut aut fuga provident sapiente commodi? Sint
              dolorem velit fugit, obcaecati iste consequuntur asperiores quos illo placeat voluptates!
            </p>
          </div>

          {/* Right Section */}
          <div className="flex-1">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* TV App Section */}
              <div className="flex flex-col items-center">
                <h3 className="text-lg font-semibold mb-4">TV App</h3>
                <div className="flex gap-4 items-center">
                  <img src={androidTv} alt="Android TV" className="w-20 md:w-28 h-auto" />
                  <img src={appleTv} alt="Apple TV" className="w-16 md:w-20 h-auto" />
                </div>
              </div>

              {/* Mobile App Section */}
              <div className="flex flex-col items-center">
                <h3 className="text-lg font-semibold mb-4">Mobile App</h3>
                <div className="flex gap-4 items-center">
                  <img src={androidApp} alt="Android App" className="w-20 md:w-28 h-auto" />
                  <img src={appleAppIos} alt="iOS App" className="w-16 md:w-20 h-auto" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="border-t border-gray-300">
        <div className="container mx-auto text-center py-4">
          <p className="text-sm text-gray-600">
            © {new Date().getFullYear()} All Day Connect. All rights reserved.
          </p>
        </div>
      </div>

      {/* Legal Links Section */}
      <div className="bg-black py-4">
        <ul className="container mx-auto flex flex-wrap justify-center items-center gap-6 text-gray-400">
          <li className="cursor-pointer hover:text-white transition">Privacy Policy</li>
          <li className="cursor-pointer hover:text-white transition">Terms & Conditions</li>
          <li className="cursor-pointer hover:text-white transition">Content Guidelines</li>
          <li className="cursor-pointer hover:text-white transition">Cookies</li>
          <li className="cursor-pointer hover:text-white transition">FAQ</li>
          <li className="cursor-pointer hover:text-white transition">Become Our Partner</li>
        </ul>
      </div>
    </footer>
  );
};
