"use client";

import React from "react";

interface Hackathon {
  id: string;
  name: string;
  startDate: string;
  endDate: string;
  duration: string;
  location: string;
  description: string;
  prize: string;
  registrationUrl: string;
}

const upcomingHackathons: Hackathon[] = [
  {
    id: "1",
    name: "HackCBS 2024",
    startDate: "2024-02-10",
    endDate: "2024-02-12",
    duration: "36 hours",
    location: "New Delhi, India",
    description: "Chandigarh Business School's flagship hackathon promoting innovation and entrepreneurship in India.",
    prize: "₹2,00,000+ in prizes",
    registrationUrl: "https://hackcbs.tech"
  },
  {
    id: "2",
    name: "TechGig Code Gladiators 2024",
    startDate: "2024-02-16",
    endDate: "2024-02-18",
    duration: "48 hours",
    location: "Bangalore, India",
    description: "India's largest coding competition by TechGig, bringing together developers from across the country.",
    prize: "₹5,00,000+ in prizes",
    registrationUrl: "https://www.techgig.com/codegladiators"
  },
  {
    id: "3",
    name: "HackMIT 2024",
    startDate: "2024-02-23",
    endDate: "2024-02-25",
    duration: "36 hours",
    location: "Cambridge, MA",
    description: "MIT's premier hackathon bringing together students from around the world to build innovative projects.",
    prize: "$10,000+ in prizes",
    registrationUrl: "https://hackmit.org"
  },
  {
    id: "4",
    name: "Reskilll Hackathon 2024",
    startDate: "2024-03-01",
    endDate: "2024-03-03",
    duration: "36 hours",
    location: "Mumbai, India",
    description: "Reskilll's annual hackathon focusing on skill development and technology innovation in India.",
    prize: "₹3,00,000+ in prizes",
    registrationUrl: "https://reskilll.com/hackathon"
  },
  {
    id: "5",
    name: "Analytics Vidhya Hackathon 2024",
    startDate: "2024-03-08",
    endDate: "2024-03-10",
    duration: "48 hours",
    location: "Hyderabad, India",
    description: "India's premier data science and AI hackathon by Analytics Vidhya.",
    prize: "₹4,00,000+ in prizes",
    registrationUrl: "https://datahack.analyticsvidhya.com"
  },
  {
    id: "6",
    name: "PennApps 2024",
    startDate: "2024-03-15",
    endDate: "2024-03-17",
    duration: "48 hours",
    location: "Philadelphia, PA",
    description: "University of Pennsylvania's flagship hackathon featuring cutting-edge technology and innovation.",
    prize: "$15,000+ in prizes",
    registrationUrl: "https://pennapps.com"
  },
  {
    id: "7",
    name: "ACM India Hackathon 2024",
    startDate: "2024-03-22",
    endDate: "2024-03-24",
    duration: "36 hours",
    location: "Chennai, India",
    description: "ACM India's national hackathon promoting computer science education and innovation.",
    prize: "₹2,50,000+ in prizes",
    registrationUrl: "https://acm-india.org/hackathon"
  },
  {
    id: "8",
    name: "Hack the North 2024",
    startDate: "2024-03-29",
    endDate: "2024-03-31",
    duration: "36 hours",
    location: "Waterloo, ON",
    description: "Canada's biggest hackathon at the University of Waterloo, fostering innovation and collaboration.",
    prize: "$8,000+ in prizes",
    registrationUrl: "https://hackthenorth.com"
  },
  {
    id: "9",
    name: "Unstop Hackathon 2024",
    startDate: "2024-04-05",
    endDate: "2024-04-07",
    duration: "36 hours",
    location: "Pune, India",
    description: "Unstop's flagship hackathon connecting students with top companies and mentors.",
    prize: "₹3,50,000+ in prizes",
    registrationUrl: "https://unstop.com/hackathon"
  },
  {
    id: "10",
    name: "Devfolio Hackathon 2024",
    startDate: "2024-04-12",
    endDate: "2024-04-14",
    duration: "36 hours",
    location: "Kolkata, India",
    description: "Devfolio's community hackathon fostering creativity and technological innovation in India.",
    prize: "₹2,00,000+ in prizes",
    registrationUrl: "https://devfolio.co/hackathons"
  }
];

function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', { 
    month: 'short', 
    day: 'numeric', 
    year: 'numeric' 
  });
}

function HackathonCard({ hackathon }: { hackathon: Hackathon }) {
  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 p-6 border border-violet-200 hover:border-violet-300 hover:scale-105">
      <div className="mb-4">
        <h3 className="text-xl font-bold text-black mb-2">{hackathon.name}</h3>
        <p className="text-violet-700 text-sm leading-relaxed">{hackathon.description}</p>
      </div>
      
      <div className="space-y-2 mb-4">
        <div className="flex items-center text-sm">
          <span className="font-semibold text-violet-800 w-20">Date:</span>
          <span className="text-violet-600">
            {formatDate(hackathon.startDate)} - {formatDate(hackathon.endDate)}
          </span>
        </div>
        
        <div className="flex items-center text-sm">
          <span className="font-semibold text-violet-800 w-20">Duration:</span>
          <span className="text-violet-600">{hackathon.duration}</span>
        </div>
        
        <div className="flex items-center text-sm">
          <span className="font-semibold text-violet-800 w-20">Location:</span>
          <span className="text-violet-600">{hackathon.location}</span>
        </div>
        
        <div className="flex items-center text-sm">
          <span className="font-semibold text-violet-800 w-20">Prize:</span>
          <span className="text-violet-600">{hackathon.prize}</span>
        </div>
      </div>
      
      <a
        href={hackathon.registrationUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700 text-white font-semibold py-2 px-4 rounded-lg transition-all duration-200 hover:shadow-lg hover:scale-105"
      >
        Register Now
      </a>
    </div>
  );
}

export default function HackathonsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 via-purple-50 to-indigo-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-black mb-4">
            Upcoming Hackathons
          </h1>
          <p className="text-xl text-violet-700 max-w-3xl mx-auto">
            Discover the best hackathons happening around the world. Build amazing projects, 
            learn new technologies, and connect with fellow developers.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {upcomingHackathons.map((hackathon) => (
            <HackathonCard key={hackathon.id} hackathon={hackathon} />
          ))}
        </div>
      </div>
    </div>
  );
}