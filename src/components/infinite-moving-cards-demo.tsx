"use client";

import React from "react";
import { InfiniteMovingCards } from "@/components/ui/infinite-moving-cards";

export default function InfiniteMovingCardsDemo() {
  return (
    <section className='py-16 md:py-24 relative overflow-hidden'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='text-center mb-16'>
          <h2 className='text-3xl md:text-4xl font-bold bg-gradient-to-r from-green-400 to-cyan-500 bg-clip-text text-transparent mb-4'>
            What Our Members Say
          </h2>
          <p className='text-gray-400 max-w-2xl mx-auto'>
            Don't just take our word for it. Here's what our community has to
            say about their transformation journey.
          </p>
        </div>
        <div className='h-[30rem] rounded-md flex flex-col antialiased items-center justify-center relative overflow-hidden'>
          <InfiniteMovingCards
            items={testimonials}
            direction='right'
            speed='slow'
          />
        </div>
      </div>
    </section>
  );
}

const testimonials = [
  {
    quote:
      "Joining this gym transformed my life completely. The trainers are exceptional and the community is incredibly supportive. I've lost 30 pounds and gained so much confidence!",
    name: "Rahul Sharma",
    title: "Member for 2 years",
  },
  {
    quote:
      "The equipment is top-notch and always well-maintained. The variety of classes keeps me motivated, and I've made lifelong friends here. Best investment I've made in myself!",
    name: "Priya Patel",
    title: "Fitness Enthusiast",
  },
  {
    quote:
      "As a busy professional, I appreciate the flexible hours and efficient workouts. The nutrition guidance helped me achieve my body composition goals faster than I expected.",
    name: "Amit Kumar",
    title: "Corporate Member",
  },
  {
    quote:
      "The personal training sessions are worth every penny. My coach tailored a program specifically for my needs and limitations. I'm stronger than I've ever been at 50!",
    name: "Sunita Verma",
    title: "Senior Member",
  },
  {
    quote:
      "The HIIT classes are intense but fun! The instructors push you to your limits while keeping the atmosphere positive. I look forward to sweating it out every week.",
    name: "Anjali Reddy",
    title: "Group Class Regular",
  },
];
