import Navbar from "../components/navbar";
import Footer from "../components/footer";
import ContactUs from "../components/contact-us";

export default function MainLayout({ children }) {
  return (
    <>
      <header>
        <Navbar />
      </header>

      <main>
        <div className="flex-grow-1">{children}</div>
      </main>

      <footer>
        <section id="contact-us">
          <ContactUs />
        </section>
        <section id="footer">
          <Footer />
        </section>
      </footer>
    </>
  );
}
