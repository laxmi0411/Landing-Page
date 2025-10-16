import React from "react";
import "./index.css"; // Tailwind CSS import

function App() {
  return (
    <div className="bg-gray-100 min-h-screen">
      {/* PRICING */}
      <section className="max-w-6xl mx-auto px-6 py-12 grid md:grid-cols-2 gap-6">
        <div className="p-6 bg-white rounded-xl shadow">
          <div className="text-sm font-semibold">Growth</div>
          <div className="text-3xl font-bold mt-2">₹999 / mo</div>
          <p className="mt-2 text-sm text-gray-600">Perfect for small sellers looking to grow.</p>
          <ul className="mt-4 space-y-2 text-sm text-gray-600">
            <li>Advanced PPC</li>
            <li>Monthly Strategy</li>
            <li>Priority Support</li>
          </ul>
          <button className="mt-6 w-full bg-blue-600 text-white py-2 rounded">Get Growth</button>
        </div>

        <div className="p-6 bg-white rounded-xl shadow">
          <div className="text-sm font-semibold">Enterprise</div>
          <div className="text-3xl font-bold mt-2">Custom</div>
          <p className="mt-2 text-sm text-gray-600">Tailored for high-volume sellers & agencies.</p>
          <ul className="mt-4 space-y-2 text-sm text-gray-600">
            <li>Dedicated Manager</li>
            <li>Full-service Operations</li>
            <li>Custom Integrations</li>
          </ul>
          <button className="mt-6 w-full border border-gray-200 py-2 rounded">Contact Sales</button>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section id="reviews" className="max-w-6xl mx-auto px-6 py-12">
        <h3 className="text-2xl font-bold">What our clients say</h3>
        <div className="mt-6 grid md:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <blockquote key={i} className="p-6 bg-white rounded-lg shadow-sm">
              <p className="text-gray-700">“Since onboarding TeqBerto, our monthly Amazon revenue increased by 2.5x and ACoS dropped by half. Their team is hands-on and data-driven.”</p>
              <footer className="mt-4 text-sm text-gray-500">— Rajesh K., CEO, HomeGoods Co.</footer>
            </blockquote>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-6xl mx-auto px-6 py-12">
        <h3 className="text-2xl font-bold">Frequently asked questions</h3>
        <div className="mt-6 grid md:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <h4 className="font-semibold">How fast will I see results?</h4>
            <p className="mt-2 text-sm text-gray-600">You will typically see improvements in listing traffic within 2–6 weeks; meaningful sales uplift depends on budget and product-market fit.</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <h4 className="font-semibold">Do you require long-term contracts?</h4>
            <p className="mt-2 text-sm text-gray-600">No — we offer monthly plans and custom enterprise agreements for larger accounts.</p>
          </div>
        </div>
      </section>

      {/* CONTACT / FOOTER */}
      <footer id="contact" className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-2 gap-8 bg-white rounded-lg p-6 shadow-sm">
          <div>
            <h3 className="text-2xl font-bold">Ready to grow on Amazon?</h3>
            <p className="mt-2 text-gray-600">Request a free audit or schedule a call — we’ll send a tailored roadmap.</p>
            <ul className="mt-4 text-sm text-gray-600 space-y-2">
              <li>📍 India-based team (remote worldwide)</li>
              <li>📞 Support: +91 99999 99999</li>
              <li>✉ hello@teqberto.com</li>
            </ul>
          </div>

          <form className="space-y-3">
            <input className="w-full border rounded px-3 py-2" placeholder="Your name" />
            <input className="w-full border rounded px-3 py-2" placeholder="Email" />
            <textarea className="w-full border rounded px-3 py-2" rows={4} placeholder="Tell us about your Amazon account or goals"></textarea>
            <div className="flex gap-2">
              <button className="flex-1 bg-blue-600 text-white py-2 rounded">Request Audit</button>
              <button className="flex-1 border border-gray-200 py-2 rounded">Schedule Call</button>
            </div>
          </form>
        </div>

        <div className="mt-6 text-center text-sm text-gray-500">© {new Date().getFullYear()} TeqBerto — Amazon Account Management. All rights reserved.</div>
      </footer>
    </div>
  );
}

export default App;

