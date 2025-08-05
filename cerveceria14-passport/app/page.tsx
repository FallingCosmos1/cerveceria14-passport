"use client";

import { useState } from "react";
import { BadgeCheck, MapPin, Home } from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";

const LOCATIONS = [
  "Cerveceria14",
  "Playa14",
  "Terraza14",
  "Club14",
  "14Grados",
  "El Deposito de San Arnoldo",
  "Taproom14",
  "14Naranjo"
];

function generateRandomID() {
  return Math.floor(10000000 + Math.random() * 90000000);
}

const Card = ({ children, className = "" }) => (
  <div className={\`border rounded-lg shadow-md \${className}\`}>{children}</div>
);

const CardContent = ({ children, className = "" }) => (
  <div className={\`p-4 \${className}\`}>{children}</div>
);

const Button = ({ children, onClick, className = "", ...props }) => (
  <button
    onClick={onClick}
    className={\`px-4 py-2 bg-blue-700 text-white rounded hover:bg-blue-800 \${className}\`}
    {...props}
  >
    {children}
  </button>
);

export default function CustomerPassport() {
  const [stamps, setStamps] = useState<string[]>([]);
  const [page, setPage] = useState<'splash' | 'passportInfo' | 'stamps'>('splash');
  const [passportID] = useState(generateRandomID());
  const issueDate = new Date().toLocaleDateString();

  const handleVisit = (location: string) => {
    if (!stamps.includes(location)) {
      setStamps([...stamps, location]);
    }
  };

  if (page === 'splash') {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-blue-900 text-white text-center px-6">
        <Image
          src="/C14-passport.png"

          width={150}
          height={150}
          className="mb-6"
        />
        <h1 className="text-5xl font-bold mb-4 tracking-wide">PASSPORT</h1>
        <p className="text-xl mb-8">Issued by Cervecería 14</p>
        <Button onClick={() => setPage('passportInfo')}>
          Enter
        </Button>
      </div>
    );
  }

  if (page === 'passportInfo') {
    return (
      <div className="min-h-screen bg-[#f2efe6] text-black px-6 py-10 max-w-md mx-auto border rounded-lg shadow-lg">
        <div className="flex justify-end mb-4">
          <Button onClick={() => setPage('splash')} className="flex items-center space-x-2 text-sm">
            <Home className="w-4 h-4" /> <span>Home</span>
          </Button>
        </div>
        <h2 className="text-3xl font-bold mb-6 text-center">Passport Holder</h2>
        <div className="flex flex-col items-center">
          <Image
            src="/porter-johnson-passport.jpg"
            alt="Porter Johnson"
            width={128}
            height={160}
            className="mb-4 rounded-sm border object-cover"
          />
          <div className="text-left w-full space-y-2">
            <p><strong>ID:</strong> {passportID}</p>
            <p><strong>Date of Issue:</strong> {issueDate}</p>
            <p><strong>Place of Issue:</strong> Ciudad Vieja, Guatemala</p>
            <p><strong>Expiration:</strong> hasta la penúltima</p>
          </div>
        </div>
        <div className="mt-8 flex justify-center">
          <Button onClick={() => setPage('stamps')} className="flex items-center space-x-2">
            <Image
              src="/dc3-plane.png"
              alt="DC-3 Plane"
              width={30}
              height={30}
            />
            <span>Mis Viajes</span>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="flex justify-end mb-4">
        <Button onClick={() => setPage('splash')} className="flex items-center space-x-2 text-sm">
          <Home className="w-4 h-4" /> <span>Home</span>
        </Button>
      </div>
      <h1 className="text-4xl font-bold mb-4">Cervecería 14 Passport</h1>
      <p className="mb-6 text-lg">Get a digital stamp every time you visit one of our locations!</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {LOCATIONS.map((location) => (
          <Card key={location} className="relative">
            <CardContent>
              <div className="flex items-center justify-between">
                <div className="text-lg font-medium">
                  <MapPin className="inline-block w-5 h-5 mr-2" />
                  {location}
                </div>
                {stamps.includes(location) ? (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="text-green-600"
                  >
                    <BadgeCheck className="w-6 h-6" />
                  </motion.div>
                ) : (
                  <Button onClick={() => handleVisit(location)}>
                    Stamp
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="mt-8">
        <h2 className="text-2xl font-semibold mb-2">Stamped Locations:</h2>
        <ul className="list-disc list-inside text-lg">
          {stamps.length > 0 ? (
            stamps.map((stamp) => <li key={stamp}>{stamp}</li>)
          ) : (
            <li>No locations stamped yet. Start your journey!</li>
          )}
        </ul>
      </div>
    </div>
  );
}
