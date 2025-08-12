// Ahmet Burak Çiğdem - Portfolio Site

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export default function Portfolio() {
  return (
    <main className="bg-black text-white min-h-screen font-sans">
      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center py-20 px-6">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-blue-500"
        >
          Ahmet Burak Çiğdem
        </motion.h1>
        <p className="mt-4 text-lg md:text-xl text-gray-400">
          Video / Sound / Photo Editor
        </p>
        <Button className="mt-6 bg-purple-600 hover:bg-purple-700">
          Showreel İzle
        </Button>
      </section>

      {/* Portfolio Section */}
      <section className="px-4 md:px-12 py-16">
        <h2 className="text-3xl font-bold mb-8 text-center">Projeler</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              title: "Loft Coffee Bar Reels",
              type: "Kafe Tanıtım Videosu",
            },
            {
              title: "Neon Dreams Music Clip",
              type: "Müzik Videosu",
            },
            {
              title: "URBAN Short Film",
              type: "Kısa Film Kurgu + Renk",
            },
            {
              title: "Sound FX Library Setup",
              type: "Ses Tasarımı Projesi",
            },
            {
              title: "Blue Hour Street Photography",
              type: "Fotoğraf Serisi",
            },
          ].map((project, index) => (
            <Card
              key={index}
              className="bg-gray-900 hover:shadow-xl hover:scale-[1.02] transition"
            >
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold text-purple-400">
                  {project.title}
                </h3>
                <p className="text-gray-300 mt-2">{project.type}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section className="bg-gray-950 py-16 px-4 text-center">
        <h2 className="text-2xl font-bold mb-4">İletişim</h2>
        <p className="text-gray-400 mb-4">
          ahmetburakcigdem@gmail.com
        </p>
        <div className="flex justify-center gap-4">
          <Button variant="outline" className="border-purple-500 text-purple-400">
            Instagram
          </Button>
          <Button variant="outline" className="border-blue-500 text-blue-400">
            Vimeo
          </Button>
        </div>
      </section>
    </main>
  );
}
