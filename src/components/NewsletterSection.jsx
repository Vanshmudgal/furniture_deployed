import React from "react";

const NewsletterSection = ({ email, setEmail, handleNewsletterSubmit }) => {
  return (
    <section className="py-20 md:py-24 bg-gradient-to-br from-amber-600 to-amber-800">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Stay Updated With Our Latest Collections
          </h2>
          <p className="text-xl text-amber-100 mb-8">
            Subscribe to our newsletter and get exclusive offers, design tips,
            and early access to new products
          </p>
          <form
            onSubmit={handleNewsletterSubmit}
            className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto"
          >
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              required
              className="flex-1 px-6 py-4 rounded-full text-gray-900 focus:outline-none focus:ring-4 focus:ring-amber-300"
            />
            <button
              type="submit"
              className="bg-white text-amber-700 px-8 py-4 rounded-full font-semibold hover:bg-neutral-100 transition-all duration-300 transform hover:scale-105 hover:shadow-xl whitespace-nowrap"
            >
              Subscribe
            </button>
          </form>
          <p className="text-amber-100 text-sm mt-6">
            We respect your privacy. Unsubscribe at any time.
          </p>
        </div>
      </div>
    </section>
  );
};

export default NewsletterSection;