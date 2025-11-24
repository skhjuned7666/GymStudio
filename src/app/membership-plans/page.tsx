"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const MembershipPlansPage = () => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  const plans = [
    {
      name: "Basic",
      price: "₹999",
      period: "/month",
      description: "Perfect for beginners starting their fitness journey",
      features: ["Gym Access", "Group Classes (5/month)", "Progress Tracking"],
      recommended: false,
      image:
        "https://images.unsplash.com/photo-1581009137042-c552e485697a?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NzF8fGJvZHlidWlsZGluZ3xlbnwwfHwwfHx8MA%3D%3D",
    },
    {
      name: "Standard",
      price: "₹1,699",
      period: "/month",
      description: "Ideal for regular gym-goers seeking personalized guidance",
      features: [
        "Everything in Basic",
        "Unlimited Group Classes",
        "Personalized Workout Plan",
        "Nutrition Guidance",
      ],
      recommended: true,
      image:
        "https://images.unsplash.com/photo-1683509602596-f04aca698097?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NzJ8fGJvZHlidWlsZGluZ3xlbnwwfHwwfHx8MA%3D%3D",
    },
    {
      name: "Premium",
      price: "₹2,499",
      period: "/month",
      description: "For dedicated athletes seeking elite-level support",
      features: [
        "Everything in Standard",
        "Personal Coach (4 sessions/month)",
        "Priority Support",
        "Access to Special Workshops",
      ],
      recommended: false,
      image:
        "https://images.unsplash.com/photo-1704223523508-b0d42b9b7722?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTgzfHxib2R5YnVpbGRpbmd8ZW58MHx8MHx8fDA%3D",
    },
  ];

  const faqs = [
    {
      question: "Can I switch between plans later?",
      answer:
        "Yes, you can upgrade, downgrade, or cancel your membership at any time. Changes take effect at the start of your next billing cycle.",
    },
    {
      question: "Are there any sign-up fees?",
      answer:
        "No, we don't charge any sign-up or activation fees. You only pay the monthly subscription fee for your chosen plan.",
    },
    {
      question: "What payment methods do you accept?",
      answer:
        "We accept all major credit cards, debit cards, UPI, and popular digital wallets. All payments are securely processed.",
    },
    {
      question: "Is there a minimum commitment period?",
      answer:
        "No, our memberships are month-to-month. You can cancel anytime without any cancellation fees.",
    },
    {
      question: "Can I freeze my membership?",
      answer:
        "Yes, you can pause your membership for up to 3 months per year. A small fee may apply for extended freezes.",
    },
    {
      question: "Do unused group classes roll over?",
      answer:
        "Unused group classes do not roll over to the next month. However, our Standard and Premium plans include unlimited group classes.",
    },
  ];

  return (
    <div className='min-h-screen bg-black text-white'>
      <Navbar />

      {/* Header Section */}
      <section className='pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-900 to-black relative overflow-hidden'>
        <div className='max-w-7xl mx-auto relative z-10 text-center'>
          <h1 className='text-4xl md:text-5xl lg:text-6xl font-bold mb-6'>
            Choose Your{" "}
            <span className='bg-gradient-to-r from-green-400 to-cyan-500 bg-clip-text text-transparent'>
              Membership Plan
            </span>
          </h1>
          <p className='text-xl text-gray-300 max-w-3xl mx-auto'>
            Select a plan that fits your fitness journey — upgrade or cancel
            anytime.
          </p>
        </div>
      </section>

      {/* Pricing Cards Section */}
      <section className='py-20 px-4 sm:px-6 lg:px-8 bg-black'>
        <div className='max-w-7xl mx-auto'>
          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>
            {plans.map((plan, index) => (
              <div
                key={index}
                className={`relative rounded-2xl border transition-all duration-300 overflow-hidden ${
                  plan.recommended
                    ? "border-green-500 bg-gradient-to-br from-gray-900 to-black scale-105 shadow-xl shadow-green-500/20"
                    : "border-gray-800 bg-gradient-to-br from-gray-900/50 to-black/50 hover:border-green-500"
                }`}>
                {plan.recommended && (
                  <div className='absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2'>
                    <span className='bg-gradient-to-r from-green-500 to-cyan-500 text-black px-4 py-1 rounded-full text-sm font-bold'>
                      RECOMMENDED
                    </span>
                  </div>
                )}

                <div className='p-8'>
                  <div className='mb-4'>
                    <img
                      src={plan.image}
                      alt={plan.name}
                      className='w-full h-48 object-cover rounded-lg mb-4'
                    />
                  </div>
                  <h2 className='text-2xl font-bold mb-2'>{plan.name}</h2>
                  <div className='mb-4'>
                    <span className='text-4xl font-bold'>{plan.price}</span>
                    <span className='text-gray-400'>{plan.period}</span>
                  </div>
                  <p className='text-gray-400 mb-6'>{plan.description}</p>

                  <ul className='space-y-3 mb-8'>
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className='flex items-start'>
                        <svg
                          className='w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0'
                          fill='none'
                          stroke='currentColor'
                          viewBox='0 0 24 24'
                          xmlns='http://www.w3.org/2000/svg'>
                          <path
                            strokeLinecap='round'
                            strokeLinejoin='round'
                            strokeWidth='2'
                            d='M5 13l4 4L19 7'></path>
                        </svg>
                        <span className='text-gray-300'>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    className={`w-full py-3 rounded-lg font-bold transition-all duration-300 ${
                      plan.recommended
                        ? "bg-gradient-to-r from-green-500 to-cyan-500 text-black hover:from-green-600 hover:to-cyan-600 transform hover:scale-[1.02]"
                        : "bg-gray-800 text-white hover:bg-gray-700"
                    }`}>
                    Start Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className='py-20 px-4 sm:px-6 lg:px-8 bg-gray-900'>
        <div className='max-w-4xl mx-auto'>
          <div className='text-center mb-16'>
            <h2 className='text-3xl md:text-4xl font-bold mb-6'>
              Frequently Asked Questions
            </h2>
          </div>

          <div className='space-y-4'>
            {faqs.map((faq, index) => (
              <div
                key={index}
                className='bg-gray-800/30 backdrop-blur-sm border border-gray-700 rounded-2xl overflow-hidden'>
                <button
                  className='flex justify-between items-center w-full p-6 text-left'
                  onClick={() => toggleFaq(index)}>
                  <h3 className='text-lg font-medium text-white'>
                    {faq.question}
                  </h3>
                  <svg
                    className={`w-5 h-5 text-gray-400 transition-transform duration-300 ${
                      openFaqIndex === index ? "transform rotate-180" : ""
                    }`}
                    fill='none'
                    stroke='currentColor'
                    viewBox='0 0 24 24'
                    xmlns='http://www.w3.org/2000/svg'>
                    <path
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      strokeWidth='2'
                      d='M19 9l-7 7-7-7'></path>
                  </svg>
                </button>

                {openFaqIndex === index && (
                  <div className='px-6 pb-6'>
                    <p className='text-gray-400'>{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className='py-20 px-4 sm:px-6 lg:px-8 bg-black'>
        <div className='max-w-4xl mx-auto text-center'>
          <h2 className='text-3xl md:text-4xl font-bold mb-6'>
            Not sure which plan suits you?
          </h2>
          <p className='text-xl text-gray-300 mb-8 max-w-2xl mx-auto'>
            Book a free consultation with our coaches to understand what works
            best for your fitness goals.
          </p>
          <div className='flex flex-col sm:flex-row gap-4 justify-center items-center'>
            <button className='px-8 py-4 bg-gradient-to-r from-green-500 to-cyan-500 hover:from-green-600 hover:to-cyan-600 text-black font-bold rounded-full transition-all duration-300 transform hover:scale-105'>
              Book Free Consultation
            </button>
            <div className='text-gray-400'>
              Or chat with us on WhatsApp:{" "}
              <a
                href='https://wa.me/86600000889'
                className='text-green-400 hover:text-green-300'
                target='_blank'
                rel='noopener noreferrer'>
                8600000889
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default MembershipPlansPage;
