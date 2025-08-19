import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CreditCard, Smartphone, Banknote, Globe } from "lucide-react";

export default function EverythingPK() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 text-gray-900">
      {/* Navbar */}
      <nav className="flex justify-between items-center px-6 py-4 shadow-md bg-white sticky top-0 z-50">
        <h1 className="text-2xl font-bold text-blue-600">Everything.pk</h1>
        <div className="hidden md:flex space-x-6">
          <a href="#services" className="hover:text-blue-500">Services</a>
          <a href="#payments" className="hover:text-blue-500">Payments</a>
          <a href="#about" className="hover:text-blue-500">About</a>
        </div>
        <Button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden">Menu</Button>
      </nav>

      {/* Hero */}
      <section className="flex flex-col items-center text-center py-20 bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
        <motion.h2 initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="text-4xl md:text-6xl font-bold mb-6">
          Welcome to Everything.pk
        </motion.h2>
        <p className="text-lg md:text-xl mb-6 max-w-2xl">
          Your one-stop solution for shopping, payments, and services across Pakistan.
        </p>
        <Button className="bg-white text-blue-600 font-semibold px-6 py-3 rounded-2xl shadow-lg hover:bg-gray-100">Get Started</Button>
      </section>

      {/* Services */}
      <section id="services" className="py-16 px-6 grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {[
          { title: "Online Shopping", desc: "Shop everything from electronics to fashion.", icon: Globe },
          { title: "Mobile Payments", desc: "Pay easily with JazzCash, Easypaisa, and more.", icon: Smartphone },
          { title: "Banking", desc: "Secure transactions with all major banks.", icon: CreditCard }
        ].map((service, i) => (
          <Card key={i} className="rounded-2xl shadow-lg hover:shadow-xl">
            <CardContent className="flex flex-col items-center p-6 text-center">
              <service.icon className="w-12 h-12 text-blue-600 mb-4" />
              <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
              <p className="text-gray-600">{service.desc}</p>
            </CardContent>
          </Card>
        ))}
      </section>

      {/* Payments */}
      <section id="payments" className="py-20 bg-gray-100 text-center">
        <h2 className="text-3xl font-bold mb-10">Payment Options</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
          <Card className="p-6 flex flex-col items-center rounded-2xl shadow-md">
            <Smartphone className="w-10 h-10 text-green-500 mb-2" />
            <p>JazzCash</p>
          </Card>
          <Card className="p-6 flex flex-col items-center rounded-2xl shadow-md">
            <Smartphone className="w-10 h-10 text-orange-500 mb-2" />
            <p>Easypaisa</p>
          </Card>
          <Card className="p-6 flex flex-col items-center rounded-2xl shadow-md">
            <Globe className="w-10 h-10 text-blue-500 mb-2" />
            <p>PayPal</p>
          </Card>
          <Card className="p-6 flex flex-col items-center rounded-2xl shadow-md">
            <Banknote className="w-10 h-10 text-purple-500 mb-2" />
            <p>All Pakistani Banks</p>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer id="about" className="bg-blue-600 text-white py-6 text-center">
        <p>&copy; {new Date().getFullYear()} Everything.pk | Made with ❤️ in Pakistan</p>
      </footer>
    </div>
  );
}
