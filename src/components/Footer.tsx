export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t">
      <div className="container mx-auto px-4 py-6 flex flex-col md:flex-row items-center justify-between text-sm text-gray-600">
        <div>© {new Date().getFullYear()} Author.</div>

        <ul className="flex space-x-4 mt-3 md:mt-0">
          <li>
            <a href="#" className="hover:underline">
              Facebook
            </a>
          </li>
          <li>
            <a href="#" className="hover:underline">
              Twitter
            </a>
          </li>
          <li>
            <a href="#" className="hover:underline">
              Instagram
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
