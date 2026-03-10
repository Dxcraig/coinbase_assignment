import NavBar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import CryptoTable from "../components/CryptoTable";

const Explore = () => {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      <header>
        <NavBar />
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 md:px-8 py-8">
        <div className="mb-6">
          <h1 className="text-2xl sm:text-3xl font-serif font-bold">Explore</h1>
          <p className="text-gray-600 mt-2">
            Browse assets, markets, and discover opportunities.
          </p>
        </div>

        <CryptoTable />
      </main>

      <Footer />
    </div>
  );
};

export default Explore;
