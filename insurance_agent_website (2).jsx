import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export default function InsuranceWebsite() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      {/* Hero Section */}
      <div className="bg-blue-600 text-white py-20 px-6 text-center">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold mb-4"
        >
          Bijendra Sharma - Your Trusted Insurance Partner
        </motion.h1>
        <p className="text-lg opacity-90">
          Health • Car • Commercial Vehicle • School Bus • Term • Family Protection Plans
        </p>
        <Button className="mt-6 bg-white text-blue-600 font-semibold px-6 py-3 rounded-2xl shadow-md">
          Get Free Quote
        </Button>
      </div>

      {/* Services Section */}
      <div className="max-w-6xl mx-auto py-16 px-6 grid md:grid-cols-3 gap-8">
        {[
          {
            title: "Health Insurance",
            desc: "Cashless treatment at 10,000+ hospitals. Protect your family from rising medical costs.",
          },
          {
            title: "Car Insurance",
            desc: "Zero Dep, Fast Claim support & best renewal rates with hassle-free processing.",
          },
          {
            title: "Commercial & School Bus Insurance",
            desc: "Protect your commercial vehicles and school buses with comprehensive coverage, liability protection & fast claim support.",
          },
          {
            title: "Term Insurance",
            desc: "High coverage at low premium. Secure your family’s future with guaranteed protection.",
          },
        ].map((service, index) => (
          <Card key={index} className="rounded-2xl shadow-lg p-4 bg-white">
            <CardContent>
              <h2 className="text-xl font-bold mb-2">{service.title}</h2>
              <p className="text-gray-600 text-sm">{service.desc}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Contact Section */}
      <div className="bg-white py-16 px-6 border-t">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Contact Bijendra Sharma</h2>
          <p className="text-gray-600 mb-6">
            For quotes, claim support or policy comparison, feel free to connect.
          </p>
          <div className="space-y-2 text-lg">
            <p><strong>Phone:</strong> +91-8920069686</p>
            <p><strong>Email:</strong> yourmail@example.com</p>
            <p>
              <strong>WhatsApp:</strong> <a href="https://wa.me/918920069686" className="text-blue-600 underline">Click to Chat</a>
            </p>
          </div>

          {/* Inquiry Form */}
          <form className="mt-8 max-w-md mx-auto space-y-4 bg-gray-100 p-6 rounded-2xl shadow-md">
            <h3 className="text-xl font-bold">Get a Free Quote</h3>
            <input type="text" placeholder="Your Name" className="w-full p-2 rounded border" required />
            <input type="email" placeholder="Email" className="w-full p-2 rounded border" required />
            <input type="tel" placeholder="Phone Number" className="w-full p-2 rounded border" required />
            <select className="w-full p-2 rounded border" required>
              <option value="">Select Insurance Type</option>
              <option value="health">Health Insurance</option>
              <option value="car">Car Insurance</option>
              <option value="commercial">Commercial Vehicle Insurance</option>
              <option value="schoolbus">School Bus Insurance</option>
              <option value="term">Term Insurance</option>
            </select>
            <textarea placeholder="Message" className="w-full p-2 rounded border"></textarea>
            <Button type="submit" className="w-full bg-blue-600 text-white font-semibold px-6 py-3 rounded-2xl shadow-md">Submit</Button>
          </form>
        </div>
      </div>

      {/* Footer */}
      <footer className="text-center py-6 bg-gray-100 text-gray-500 text-sm">
        © {new Date().getFullYear()} Bijendra Sharma Insurance Agency. All Rights Reserved.
      </footer>
    </div>
  );
}
