export default function Footer() {
  return (
    <footer className="bg-gray-100 text-gray-700 py-4 mt-10">
      <div className="container mx-auto px-6 text-center">
        <p className="text-sm">
          © {new Date().getFullYear()} Finance Tracker. All rights reserved.
        </p>
        <p className="text-xs mt-1">
          Made by Hansa | Powered by Next.js & Tailwind CSS
        </p>
      </div>
    </footer>
  );
}