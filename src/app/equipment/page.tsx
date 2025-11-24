"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

interface Equipment {
  id: number;
  name: string;
  category: string;
  description: string;
  tags: string[];
  image: string;
}

interface Facility {
  id: number;
  title: string;
  description: string;
  icon: string;
}

interface Zone {
  id: number;
  name: string;
  description: string;
  image: string;
}

const EquipmentPage = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  // Equipment categories
  const categories = [
    "All",
    "Strength",
    "Cardio",
    "Functional",
    "Mobility",
    "Free Weights",
    "Machines",
  ];

  // Equipment data with images
  const equipmentData: Equipment[] = [
    // Strength Machines
    {
      id: 1,
      name: "Squat Rack",
      category: "Strength",
      description: "Build lower body strength with heavy loads",
      tags: ["Heavy lifting", "Adjustable", "Beginner friendly"],
      image:
        "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Z3ltJTIwZXF1aXBtZW50fGVufDB8fDB8fHww",
    },
    {
      id: 2,
      name: "Bench Press",
      category: "Strength",
      description: "Develop upper body pushing strength",
      tags: ["Chest focus", "Adjustable", "Beginner friendly"],
      image:
        "https://images.unsplash.com/photo-1590487988256-9ed24133863e?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Z3ltJTIwZXF1aXBtZW50fGVufDB8fDB8fHww",
    },
    {
      id: 3,
      name: "Smith Machine",
      category: "Strength",
      description: "Controlled vertical movement for safety",
      tags: ["Beginner friendly", "Controlled", "Versatile"],
      image:
        "https://images.unsplash.com/photo-1578874691223-64558a3ca096?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8Z3ltJTIwZXF1aXBtZW50fGVufDB8fDB8fHww",
    },
    {
      id: 4,
      name: "Lat Pulldown Machine",
      category: "Strength",
      description: "Target latissimus dorsi and back muscles",
      tags: ["Back focus", "Adjustable", "Beginner friendly"],
      image:
        "https://images.unsplash.com/photo-1576678927484-cc907957088c?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8Z3ltJTIwZXF1aXBtZW50fGVufDB8fDB8fHww",
    },
    {
      id: 5,
      name: "Leg Press",
      category: "Strength",
      description: "Isolate leg muscles with controlled movement",
      tags: ["Leg focus", "Heavy lifting", "Beginner friendly"],
      image:
        "https://images.unsplash.com/photo-1637666062717-1c6bcfa4a4df?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8Z3ltJTIwZXF1aXBtZW50fGVufDB8fDB8fHww",
    },
    {
      id: 6,
      name: "Chest Press Machine",
      category: "Strength",
      description: "Target pectoral muscles with guided motion",
      tags: ["Chest focus", "Controlled", "Beginner friendly"],
      image:
        "https://images.unsplash.com/photo-1623874106686-5be2b325c8f1?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8Z3ltJTIwZXF1aXBtZW50fGVufDB8fDB8fHww",
    },

    // Free Weights
    {
      id: 7,
      name: "Dumbbells",
      category: "Free Weights",
      description: "Versatile weights for all muscle groups",
      tags: ["Adjustable", "Versatile", "Beginner friendly"],
      image:
        "https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGd5bSUyMGVxdWlwbWVudHxlbnwwfHwwfHx8MA%3D%3D",
    },
    {
      id: 8,
      name: "Barbells",
      category: "Free Weights",
      description: "Heavy lifting for compound movements",
      tags: ["Heavy lifting", "Compound", "Advanced"],
      image:
        "https://images.unsplash.com/photo-1544033527-b192daee1f5b?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fGd5bSUyMGVxdWlwbWVudHxlbnwwfHwwfHx8MA%3D%3D",
    },
    {
      id: 9,
      name: "Kettlebells",
      category: "Free Weights",
      description: "Dynamic weights for functional training",
      tags: ["Functional", "Dynamic", "Versatile"],
      image:
        "https://images.unsplash.com/photo-1544033527-b192daee1f5b?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fGd5bSUyMGVxdWlwbWVudHxlbnwwfHwwfHx8MA%3D%3D",
    },
    {
      id: 10,
      name: "Weight Plates",
      category: "Free Weights",
      description: "Standard and Olympic plates for barbells",
      tags: ["Heavy lifting", "Modular", "Professional"],
      image:
        "https://images.unsplash.com/photo-1637666218229-1fe0a9419267?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjR8fGd5bSUyMGVxdWlwbWVudHxlbnwwfHwwfHx8MA%3D%3D",
    },

    // Cardio
    {
      id: 11,
      name: "Treadmills",
      category: "Cardio",
      description: "Running and walking with incline options",
      tags: ["Beginner friendly", "Adjustable", "Cardio"],
      image:
        "https://images.unsplash.com/photo-1599058917212-d750089bc07e?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mjh8fGd5bSUyMGVxdWlwbWVudHxlbnwwfHwwfHx8MA%3D%3D",
    },
    {
      id: 12,
      name: "Rowing Machines",
      category: "Cardio",
      description: "Full-body cardiovascular workout",
      tags: ["Full body", "Low impact", "Cardio"],
      image:
        "https://images.unsplash.com/photo-1598289431512-b97b0917affc?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzJ8fGd5bSUyMGVxdWlwbWVudHxlbnwwfHwwfHx8MA%3D%3D",
    },
    {
      id: 13,
      name: "Cross Trainers",
      category: "Cardio",
      description: "Elliptical motion for low-impact cardio",
      tags: ["Low impact", "Cardio", "Beginner friendly"],
      image:
        "https://images.unsplash.com/photo-1649068618811-9f3547ef98fc?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzF8fGd5bSUyMGVxdWlwbWVudHxlbnwwfHwwfHx8MA%3D%3D",
    },
    {
      id: 14,
      name: "Air Bikes",
      category: "Cardio",
      description: "High-intensity cycling with air resistance",
      tags: ["High intensity", "Cardio", "Advanced"],
      image:
        "https://images.unsplash.com/photo-1685633224745-ebb90e6ae2fd?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzR8fGd5bSUyMGVxdWlwbWVudHxlbnwwfHwwfHx8MA%3D%3D",
    },

    // Functional Zone
    {
      id: 15,
      name: "Battle Ropes",
      category: "Functional",
      description: "High-intensity waves for conditioning",
      tags: ["High intensity", "Conditioning", "Dynamic"],
      image:
        "https://images.unsplash.com/photo-1649068610862-ed43a08442cf?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzZ8fGd5bSUyMGVxdWlwbWVudHxlbnwwfHwwfHx8MA%3D%3D",
    },
    {
      id: 16,
      name: "Plyo Box",
      category: "Functional",
      description: "Plyometric training for explosive power",
      tags: ["Explosive", "Jump training", "Functional"],
      image:
        "https://images.unsplash.com/photo-1671970922029-0430d2ae122c?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDB8fGd5bSUyMGVxdWlwbWVudHxlbnwwfHwwfHx8MA%3D%3D",
    },
    {
      id: 17,
      name: "Medicine Balls",
      category: "Functional",
      description: "Weighted balls for functional movements",
      tags: ["Functional", "Versatile", "Dynamic"],
      image:
        "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDR8fGd5bSUyMGVxdWlwbWVudHxlbnwwfHwwfHx8MA%3D%3D",
    },
    {
      id: 18,
      name: "Sled",
      category: "Functional",
      description: "Heavy pushing/pulling for strength conditioning",
      tags: ["Strength", "Conditioning", "Advanced"],
      image:
        "https://images.unsplash.com/photo-1689877020200-403d8542d95d?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NTB8fGd5bSUyMGVxdWlwbWVudHxlbnwwfHwwfHx8MA%3D%3D",
    },

    // Mobility/Recovery
    {
      id: 19,
      name: "Foam Rollers",
      category: "Mobility",
      description: "Self-myofascial release for muscle recovery",
      tags: ["Recovery", "Beginner friendly", "Essential"],
      image:
        "https://images.unsplash.com/photo-1570829460005-c840387bb1ca?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NTF8fGd5bSUyMGVxdWlwbWVudHxlbnwwfHwwfHx8MA%3D%3D",
    },
    {
      id: 20,
      name: "Resistance Bands",
      category: "Mobility",
      description: "Flexible resistance for mobility work",
      tags: ["Mobility", "Portable", "Beginner friendly"],
      image:
        "https://images.unsplash.com/photo-1580261450046-d0a30080dc9b?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NzJ8fGd5bSUyMGVxdWlwbWVudHxlbnwwfHwwfHx8MA%3D%3D",
    },
    {
      id: 21,
      name: "Massage Tools",
      category: "Mobility",
      description: "Targeted muscle recovery and relaxation",
      tags: ["Recovery", "Professional", "Advanced"],
      image:
        "https://images.unsplash.com/photo-1591940808747-05d59b31a299?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NzV8fGd5bSUyMGVxdWlwbWVudHxlbnwwfHwwfHx8MA%3D%3D",
    },
  ];

  // Facility data
  const facilities: Facility[] = [
    {
      id: 1,
      title: "Drinking Water",
      description: "Hydration stations available throughout the gym",
      icon: "💧",
    },
    {
      id: 2,
      title: "Changing Rooms",
      description: "Spacious locker rooms with secure storage",
      icon: "👕",
    },
    {
      id: 3,
      title: "Clean Washrooms",
      description: "Well-maintained and regularly sanitized facilities",
      icon: "🚻",
    },
    {
      id: 4,
      title: "Shower Area",
      description: "Hot showers with premium amenities",
      icon: "🚿",
    },
    {
      id: 5,
      title: "Personal Lockers",
      description: "Secure lockers for members' belongings",
      icon: "🔒",
    },
    {
      id: 6,
      title: "Ventilated Area",
      description: "AC controlled environment for comfort",
      icon: "❄️",
    },
    {
      id: 7,
      title: "Music System",
      description: "Energetic playlists to fuel your workouts",
      icon: "🎵",
    },
    {
      id: 8,
      title: "CCTV & Security",
      description: "24/7 surveillance for member safety",
      icon: "🛡️",
    },
    {
      id: 9,
      title: "Parking Facility",
      description: "Ample parking space for members",
      icon: "🚗",
    },
    {
      id: 10,
      title: "Free Wi-Fi",
      description: "High-speed internet throughout the facility",
      icon: "📶",
    },
    {
      id: 11,
      title: "Lounge Area",
      description: "Comfortable seating for pre/post workout",
      icon: "🛋️",
    },
    {
      id: 12,
      title: "Ladies Area",
      description: "Dedicated space for female members",
      icon: "👩",
    },
  ];

  // Special zones
  const zones: Zone[] = [
    {
      id: 1,
      name: "Strength Zone",
      description:
        "Heavy racks, platforms, and barbells for serious lifters. Equipped with safety features and spotters.",
      image:
        "https://images.unsplash.com/photo-1519505907962-0a6cb0167c73?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nzl8fGd5bSUyMGVxdWlwbWVudHxlbnwwfHwwfHx8MA%3D%3D",
    },
    {
      id: 2,
      name: "Cardio Zone",
      description:
        "State-of-the-art cardio machines including treadmills, rowers, and bikes with entertainment systems.",
      image:
        "https://images.unsplash.com/photo-1689876593463-6678f2e8d4f2?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8ODB8fGd5bSUyMGVxdWlwbWVudHxlbnwwfHwwfHx8MA%3D%3D",
    },
    {
      id: 3,
      name: "Functional Zone",
      description:
        "Battle ropes, sleds, rigs, and plyo boxes for high-intensity functional training sessions.",
      image:
        "https://images.unsplash.com/photo-1685633224706-eeec3a33346d?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8ODR8fGd5bSUyMGVxdWlwbWVudHxlbnwwfHwwfHx8MA%3D%3D",
    },
    {
      id: 4,
      name: "Studio Area",
      description:
        "Dedicated space for group classes including Zumba, HIIT, yoga, and specialized training sessions.",
      image:
        "https://images.unsplash.com/photo-1685633224870-3e4bc53c49ed?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8ODN8fGd5bSUyMGVxdWlwbWVudHxlbnwwfHwwfHx8MA%3D%3D",
    },
  ];

  // Gallery images
  const galleryImages = [
    "https://images.unsplash.com/photo-1626252346582-c7721d805e0d?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTE1fHxneW0lMjBlcXVpcG1lbnR8ZW58MHx8MHx8fDA%3D",
    "https://images.unsplash.com/photo-1685633224306-2a2b37050713?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTE2fHxneW0lMjBlcXVpcG1lbnR8ZW58MHx8MHx8fDA%3D",
    "https://images.unsplash.com/photo-1590487988274-946a8635e5d6?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTI2fHxneW0lMjBlcXVpcG1lbnR8ZW58MHx8MHx8fDA%3D",
    "https://images.unsplash.com/photo-1576678927484-cc907957088c?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8Z3ltJTIwZXF1aXBtZW50fGVufDB8fDB8fHww",
    "https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGd5bSUyMGVxdWlwbWVudHxlbnwwfHwwfHx8MA%3D%3D",
    "https://images.unsplash.com/photo-1599058917212-d750089bc07e?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mjh8fGd5bSUyMGVxdWlwbWVudHxlbnwwfHwwfHx8MA%3D%3D",
  ];

  // Filter equipment based on active category
  const filteredEquipment =
    activeCategory === "All"
      ? equipmentData
      : equipmentData.filter((item) => item.category === activeCategory);

  return (
    <div className='min-h-screen bg-black text-white'>
      <Navbar />

      {/* Hero Section */}
      <section className='pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-900 to-black relative overflow-hidden'>
        <div className='absolute inset-0'>
          <img
            src='https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1200&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Z3ltJTIwZXF1aXBtZW50fGVufDB8fDB8fHww'
            alt='Fitness Studio Equipment'
            className='w-full h-full object-cover opacity-20'
          />
        </div>
        <div className='absolute inset-0 bg-gradient-to-r from-gray-900/90 to-black/90'></div>
        <div className='max-w-7xl mx-auto relative z-10 text-center'>
          <span className='inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-gray-800 text-green-400 mb-6'>
            Inside Fitness Studio
          </span>
          <h1 className='text-4xl md:text-5xl lg:text-6xl font-bold mb-6'>
            Equipment &{" "}
            <span className='bg-gradient-to-r from-green-400 to-cyan-500 bg-clip-text text-transparent'>
              Facilities
            </span>
          </h1>
          <p className='text-xl text-gray-300 max-w-3xl mx-auto'>
            Train with professional-grade equipment in a space designed for
            performance, comfort, and safety.
          </p>
        </div>
      </section>

      {/* Equipment Categories Overview */}
      <section className='py-10 px-4 sm:px-6 lg:px-8 bg-black'>
        <div className='max-w-7xl mx-auto'>
          <h2 className='text-2xl font-bold mb-6 text-center'>
            Explore our training zones
          </h2>
          <div className='flex flex-wrap justify-center gap-3'>
            {categories.map((category) => (
              <button
                key={category}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 whitespace-nowrap ${
                  activeCategory === category
                    ? "bg-gradient-to-r from-green-500 to-cyan-500 text-black"
                    : "bg-gray-800 text-gray-300 hover:bg-gray-700"
                }`}
                onClick={() => setActiveCategory(category)}>
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Equipment Grid */}
      <section className='py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-gray-900 to-black'>
        <div className='max-w-7xl mx-auto'>
          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8'>
            {filteredEquipment.map((item) => (
              <div
                key={item.id}
                className='bg-gradient-to-br from-gray-900 to-black border border-gray-800 rounded-2xl p-6 hover:border-green-500/50 transition-all duration-300 group'>
                <div className='bg-gradient-to-r from-green-500/20 to-cyan-500/20 rounded-xl w-full h-40 flex items-center justify-center mb-4 overflow-hidden'>
                  <img
                    src={item.image}
                    alt={item.name}
                    className='w-full h-full object-cover'
                  />
                </div>
                <div className='flex justify-between items-start mb-3'>
                  <h3 className='text-xl font-bold'>{item.name}</h3>
                  <span className='px-2 py-1 bg-gray-800 text-green-400 text-xs font-medium rounded-full'>
                    {item.category}
                  </span>
                </div>
                <p className='text-gray-400 text-sm mb-4'>{item.description}</p>
                <div className='flex flex-wrap gap-2'>
                  {item.tags.map((tag, index) => (
                    <span
                      key={index}
                      className='px-2 py-1 bg-gray-800 text-gray-300 text-xs rounded-full'>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Facility & Services Section */}
      <section className='py-20 px-4 sm:px-6 lg:px-8 bg-black'>
        <div className='max-w-7xl mx-auto'>
          <div className='text-center mb-16'>
            <h2 className='text-3xl md:text-4xl font-bold mb-4'>
              Facilities &{" "}
              <span className='bg-gradient-to-r from-green-400 to-cyan-500 bg-clip-text text-transparent'>
                Member Services
              </span>
            </h2>
            <p className='text-gray-400 max-w-2xl mx-auto'>
              Everything you need for a comfortable and effective workout
              experience
            </p>
          </div>

          <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'>
            {facilities.map((facility) => (
              <div
                key={facility.id}
                className='bg-gradient-to-br from-gray-900 to-black border border-gray-800 rounded-2xl p-6 text-center hover:border-green-500/50 transition-all duration-300'>
                <div className='text-4xl mb-4'>{facility.icon}</div>
                <h3 className='text-lg font-bold mb-2'>{facility.title}</h3>
                <p className='text-gray-400 text-sm'>{facility.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Special Zones Highlight */}
      <section className='py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-gray-900 to-black'>
        <div className='max-w-7xl mx-auto'>
          <div className='text-center mb-16'>
            <h2 className='text-3xl md:text-4xl font-bold mb-4'>
              Special{" "}
              <span className='bg-gradient-to-r from-green-400 to-cyan-500 bg-clip-text text-transparent'>
                Training Zones
              </span>
            </h2>
            <p className='text-gray-400 max-w-2xl mx-auto'>
              Dedicated areas designed for specific training needs
            </p>
          </div>

          <div className='grid grid-cols-1 md:grid-cols-2 gap-8'>
            {zones.map((zone) => (
              <div
                key={zone.id}
                className='bg-gradient-to-br from-gray-900 to-black border border-gray-800 rounded-2xl overflow-hidden hover:border-green-500/50 transition-all duration-300 group'>
                <div className='relative h-60'>
                  <img
                    src={zone.image}
                    alt={zone.name}
                    className='w-full h-full object-cover group-hover:scale-105 transition-transform duration-500'
                  />
                  <div className='absolute inset-0 bg-gradient-to-t from-black/80 to-transparent'></div>
                </div>
                <div className='p-8'>
                  <h3 className='text-2xl font-bold mb-4'>{zone.name}</h3>
                  <p className='text-gray-400 mb-6'>{zone.description}</p>
                  <button className='px-6 py-3 bg-gradient-to-r from-green-500 to-cyan-500 hover:from-green-600 hover:to-cyan-600 text-black font-bold rounded-lg transition-all duration-300 transform hover:scale-[1.02]'>
                    View Programs
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Photo Gallery */}
      <section className='py-20 px-4 sm:px-6 lg:px-8 bg-black'>
        <div className='max-w-7xl mx-auto'>
          <div className='text-center mb-16'>
            <h2 className='text-3xl md:text-4xl font-bold mb-4'>
              Take a look{" "}
              <span className='bg-gradient-to-r from-green-400 to-cyan-500 bg-clip-text text-transparent'>
                inside
              </span>
            </h2>
          </div>

          <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'>
            {galleryImages.map((image, index) => (
              <div
                key={index}
                className='relative rounded-2xl overflow-hidden h-64 border border-gray-800 group'>
                <img
                  src={image}
                  alt={`Fitness Studio ${index + 1}`}
                  className='w-full h-full object-cover group-hover:scale-110 transition-transform duration-500'
                />
                <div className='absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300'></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Safety & Maintenance Strip */}
      <section className='py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-gray-900 to-black'>
        <div className='max-w-7xl mx-auto'>
          <div className='bg-gradient-to-br from-gray-900/50 to-black/50 border border-gray-800 rounded-2xl p-8'>
            <h2 className='text-2xl md:text-3xl font-bold text-center mb-12'>
              Safe, well-maintained, and regularly{" "}
              <span className='bg-gradient-to-r from-green-400 to-cyan-500 bg-clip-text text-transparent'>
                sanitized
              </span>
            </h2>
            <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
              <div className='text-center'>
                <div className='text-4xl mb-4'>🔧</div>
                <h3 className='text-xl font-bold mb-2'>
                  Regular Equipment Maintenance
                </h3>
                <p className='text-gray-400'>
                  Daily checks and professional servicing to ensure optimal
                  performance
                </p>
              </div>
              <div className='text-center'>
                <div className='text-4xl mb-4'>🛡️</div>
                <h3 className='text-xl font-bold mb-2'>
                  Floor Safety & Spotters
                </h3>
                <p className='text-gray-400'>
                  Trained staff available to assist with heavy lifts and ensure
                  safety
                </p>
              </div>
              <div className='text-center'>
                <div className='text-4xl mb-4'>🧼</div>
                <h3 className='text-xl font-bold mb-2'>
                  Hygiene & Cleaning Schedule
                </h3>
                <p className='text-gray-400'>
                  Rigorous sanitization protocols with regular cleaning
                  throughout the day
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className='py-20 px-4 sm:px-6 lg:px-8 bg-black'>
        <div className='max-w-4xl mx-auto text-center bg-gradient-to-br from-gray-900/50 to-black/50 border border-gray-800 rounded-2xl p-12'>
          <h2 className='text-3xl md:text-4xl font-bold mb-6'>
            Want to experience our setup in{" "}
            <span className='bg-gradient-to-r from-green-400 to-cyan-500 bg-clip-text text-transparent'>
              person?
            </span>
          </h2>
          <p className='text-xl text-gray-300 mb-8'>
            Book a free tour of Fitness Studio and explore all our equipment and
            facilities before you join.
          </p>
          <div className='flex flex-col sm:flex-row gap-4 justify-center'>
            <button className='px-8 py-4 bg-gradient-to-r from-green-500 to-cyan-500 hover:from-green-600 hover:to-cyan-600 text-black font-bold rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg shadow-green-500/30'>
              Book Gym Tour
            </button>
            <button className='px-8 py-4 border border-green-500 text-green-500 hover:bg-green-500/10 font-bold rounded-full transition-all duration-300'>
              Start Your 7-Day Free Trial
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default EquipmentPage;
