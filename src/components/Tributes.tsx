import React, { useState } from 'react';
import { motion } from 'motion/react';
import { X, ZoomIn } from 'lucide-react';

const CHILD_TRIBUTES = [
  { name: 'Chinedu', message: "Fifty years of marriage is a sacred journey of love, faith, and unity. As your first son, I’ve been blessed to witness the strength of your bond and the selfless sacrifices you made to give us a better life. Dad, thank you for your wisdom and dedication. Mom, thank you for your endless, nurturing warmth. Together, you showed us the true meaning of commitment. On this Golden Anniversary, I celebrate the beautiful legacy you’ve built. May God bless you both with health, peace, and deeper love. Happy 50th Anniversary, Mom and Dad.\n\nWith love,\nChinedu" },
  { name: 'Chukwuma', message: "Dearest Mom and Dad, so much of who I am comes from the strength, faith, and love you gave us. When life gets tough, I draw on everything you taught me — to keep going, to stand with courage, and to treat people with kindness. Every good thing I carry into the world was shaped by my upbringing, and I owe that foundation to you. Thank you for being our constant example. I love you both deeply." },
  { name: 'Ijeoma', message: "Fifty years of love, faith, and unwavering devotion. As your only daughter alongside five brothers, I am forever grateful for the incredible foundation you built for our family. You taught us everything we know, guiding us with high standards, deep religious faith, and a relentless determination that continues to inspire us every day. Thank you for showing us what true commitment looks like. Happy 50th Golden Anniversary, Mom and Dad!" },
  { name: 'Kelechukwu', message: "Fifty years is a testimony. I have watched Mama and Papa teach us that marriage is not a feeling — it is a decision made fresh every morning. A decision to show up, to forgive, to laugh, to hold on. Thank you for making that decision for fifty years running. We, your children, are the living proof of your legacy." },
  { name: 'Okechukwu', message: "The thing I am most grateful for is that you gave us an example. In a world where love is treated as temporary, you showed us it can be permanent — that it deepens and shines brighter with time. Happy Golden Jubilee, my dearest Papa and Mama. You are our greatest treasure." },
  { name: 'Chukwunonso', message: "Happy Golden Jubilee, Mum and Dad.\n\n50 years of love, commitment, sacrifice and resilience. You both have been an inspiration to all of us. You’ve shown us what love, marriage, perseverance and family truly mean. Through life’s ups and downs, you have built a beautiful home, raised a family and created a legacy we will forever be proud of.\n\nMay God bless both of you with many more years of good health, happiness, togetherness and keep you long enough to continue reaping the fruit of your labour\n\n50 years down, forever to go. We love you both!" },
];
const CHILD_PHOTOS: Record<string, string> = { Chinedu: '/images/children/chinedu.png', Chukwuma: '/images/children/chukwuma.jpg', Ijeoma: '/images/children/ijeoma.jpeg', Kelechukwu: '/images/children/kelechukwu.png', Okechukwu: '/images/children/okechukwu.png', Chukwunonso: '/images/children/chukwunonso.png' };
const placeholderPhoto = (index: number) => index % 2 === 0 ? '/images/couple.jpg' : '/images/gallery/portrait.jpg';

export default function Tributes() {
  const [photo, setPhoto] = useState<string | null>(null);

  return (
    <section id="tributes" className="parchment-bg py-20 md:py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="text-center mb-12 md:mb-16">
          <span className="section-tag mb-5 block mx-auto w-fit">From Their Children</span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-[#2d1f00] mb-4">Six Voices, <span className="gold-text-static">One Legacy</span></h2>
          <div className="ornament-divider mx-auto"><span className="text-amber-600 text-base tracking-widest">✦ ❖ ✦</span></div>
          <p className="font-serif text-[#3d2800] text-lg md:text-xl italic max-w-2xl mx-auto mt-4">Six children. Six memories. One shared gratitude for the love that made their family.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
          {CHILD_TRIBUTES.map((tribute, index) => (
            <motion.article key={tribute.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: index * 0.06 }} className="gold-card rounded-2xl overflow-hidden h-[430px] md:h-[390px] flex flex-col">
              <div className="h-1 flex-shrink-0" style={{ background: 'linear-gradient(to right, #8b6914, #d4af37, #ffe082, #d4af37, #8b6914)' }} />
              <div className="p-6 md:p-8 flex flex-col min-h-0 flex-1">
                <div className="flex items-center gap-4 mb-5 flex-shrink-0">
                  <button type="button" aria-label={`Enlarge placeholder portrait for ${tribute.name}`} onClick={() => setPhoto(tribute.name)} className="relative w-14 h-14 rounded-full overflow-hidden border-2 border-[#d4af37] ring-4 ring-[#d4af37]/15 flex-shrink-0 group">
                    <img src={CHILD_PHOTOS[tribute.name] ?? placeholderPhoto(index)} alt={`${tribute.name} portrait`} className={`w-full h-full object-cover ${tribute.name === 'Kelechukwu' ? 'object-center' : 'object-top'}`} />
                    <span className="absolute inset-0 bg-black/35 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center"><ZoomIn className="w-4 h-4 text-white" /></span>
                  </button>
                  <h3 className="font-heading font-bold text-xl md:text-2xl text-[#2d1f00]">{tribute.name}</h3>
                </div>
                <div className="overflow-y-auto pr-1 scrollbar-thin">
                  <p className="font-serif text-[#3d2e00]/90 text-lg leading-relaxed italic whitespace-pre-line">“{tribute.message}”</p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {photo && <div role="dialog" aria-modal="true" className="fixed inset-0 z-[65] bg-black/85 backdrop-blur-sm flex items-center justify-center p-6" onClick={() => setPhoto(null)}><div className="relative max-w-lg w-full rounded-2xl bg-[#fdf6e3] p-3 border-2 border-[#d4af37]" onClick={event => event.stopPropagation()}><img src={CHILD_PHOTOS[photo] ?? placeholderPhoto(CHILD_TRIBUTES.findIndex(child => child.name === photo))} alt={`${photo} portrait`} className={`w-full max-h-[72vh] object-cover rounded-xl ${photo === 'Kelechukwu' ? 'object-center' : 'object-top'}`} /><p className="font-heading text-center text-[#2d1f00] text-lg mt-3">{photo}</p><button type="button" aria-label="Close portrait" onClick={() => setPhoto(null)} className="absolute top-5 right-5 w-10 h-10 rounded-full bg-[#2d1f00]/85 text-white flex items-center justify-center"><X className="w-5 h-5" /></button></div></div>}
    </section>
  );
}
