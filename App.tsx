
import React, { useState, useEffect } from 'react';

const App: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showFullLetter, setShowFullLetter] = useState(false);
  const [elements, setElements] = useState<{ leaves: any[], drops: any[] }>({ leaves: [], drops: [] });

  useEffect(() => {
    // Generar hojas secas
    const leafColors = ['#8b4513', '#a0522d', '#6b4226', '#d2691e', '#556b2f'];
    const newLeaves = Array.from({ length: 18 }).map((_, i) => ({
      id: i,
      left: Math.random() * 100 + '%',
      size: Math.random() * 10 + 10 + 'px',
      duration: Math.random() * 12 + 8 + 's',
      delay: Math.random() * 8 + 's',
      color: leafColors[Math.floor(Math.random() * leafColors.length)],
      rotate: Math.random() * 360 + 'deg'
    }));

    // Generar gotas de lluvia
    const newDrops = Array.from({ length: 40 }).map((_, i) => ({
      id: i,
      left: Math.random() * 100 + '%',
      duration: Math.random() * 0.5 + 0.5 + 's',
      delay: Math.random() * 2 + 's',
      opacity: Math.random() * 0.3 + 0.1
    }));

    setElements({ leaves: newLeaves, drops: newDrops });
  }, []);

  const handleOpenEnvelope = () => {
    setIsOpen(true);
    setTimeout(() => {
      setShowFullLetter(true);
    }, 1200);
  };

  const handleCloseLetter = () => {
    setShowFullLetter(false);
    setTimeout(() => {
      setIsOpen(false);
    }, 600);
  };

  return (
    <div className="relative w-full h-screen overflow-hidden flex items-center justify-center p-4">
      {/* Lluvia de fondo */}
      {elements.drops.map((d) => (
        <div
          key={`drop-${d.id}`}
          className="rain-drop"
          style={{
            left: d.left,
            animationDuration: d.duration,
            animationDelay: d.delay,
            opacity: d.opacity
          }}
        />
      ))}

      {/* Hojas secas */}
      {elements.leaves.map((l) => (
        <div
          key={`leaf-${l.id}`}
          className="leaf"
          style={{
            left: l.left,
            width: l.size,
            height: l.size,
            backgroundColor: l.color,
            animationDuration: l.duration,
            animationDelay: l.delay,
            transform: `rotate(${l.rotate})`
          }}
        />
      ))}

      {/* Hero Section (Sin títulos) */}
      {!showFullLetter && (
        <div className="animate-fadeIn">
          <div 
            className={`envelope-wrapper ${isOpen ? 'open' : ''}`}
            onClick={handleOpenEnvelope}
          >
            <div className={`envelope ${isOpen ? 'open' : ''}`}>
              <div className="flap"></div>
              <div className="letter-mini flex flex-col items-center justify-center">
                 <div className="w-16 h-[0.5px] bg-stone-300 mb-1.5"></div>
                 <div className="w-20 h-[0.5px] bg-stone-300 mb-1.5"></div>
                 <div className="w-12 h-[0.5px] bg-stone-300"></div>
              </div>
              
              {!isOpen && (
                <div className="wax-seal">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="rgba(255,255,255,0.3)" className="w-6 h-6">
                    <path d="M11.645 20.91l-.007-.003c-.125-.063-2.396-1.215-4.704-2.731C4.426 16.513 2 13.913 2 10.125 2 7.847 3.71 6 5.82 6c1.11 0 2.112.454 2.82 1.183C9.35 6.454 10.352 6 11.462 6c2.11 0 3.82 1.847 3.82 4.125 0 3.788-2.426 6.388-4.934 8.051-2.308 1.516-4.579 2.668-4.704 2.73l-.007.004z" />
                  </svg>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Full Letter Modal */}
      {showFullLetter && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 bg-stone-900/50 backdrop-blur-[3px] animate-fadeIn">
          <div className="max-w-2xl w-full h-[85vh] paper-texture shadow-[0_25px_70px_-15px_rgba(0,0,0,0.6)] rounded-sm p-8 md:p-14 overflow-y-auto relative border border-stone-400 flex flex-col">
            
            <button 
              onClick={handleCloseLetter}
              className="absolute top-6 right-8 text-stone-400 hover:text-stone-800 transition-colors z-50"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1} stroke="currentColor" className="w-8 h-8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <div className="flex-1 space-y-10">
              <div className="text-right italic font-serif-elegant text-stone-500 text-sm tracking-widest opacity-60">
                14 de febrero
              </div>

              <div className="font-handwritten text-xl md:text-2xl leading-[1.7] text-stone-800 antialiased">
                <p className="mb-8">Hola,</p>
                <p className="mb-6">
                  Quería desearte un feliz san Valentín, espero estés pasando un día agradable y tranquilo (y si tejiste mucho ojalá puedas descansar un ratito).
                </p>
                <p className="mb-6">
                  Estoy escribiendo esta carta porque acabo de cruzar caminando el lugar donde tuvimos nuestro primer picnic, de repente estábamos mirando el cielo acostados y en un segundo pasaron ya casi 5 años, toda las cosas que hemos vivido juntos quedaron marcadas en mi, nuestros momentos de actuar de manera más “tonta” o simplemente un silencio por la noche antes de quedarnos dormidos, todo a quedado grabado en mi mente y son muchos dulces recuerdos que atesoraré, gracias por darme recuerdos tan puros.
                </p>
                <p className="mb-6">
                  He sentido como tu amor atravesó mi mundo y estúpidamente nunca me hizo sentir cómodo estar tan expuesto a vos y no por vos, por mi. Lamento haberte amado con miedo, he sentido que nunca pude devolverte realmente el amor que me brindaste. 
                </p>
                <p className="mb-6">
                  Mentiría si no te dijera que me gustaría escuchar tu voz o ver tu rostro, Pero sé que te perdí y que no supe apreciar el cariño que me diste, es inevitable para mí ver algo y no desear que estés conmigo viéndolo también, demuestra que soy egoísta por querer disfrutar de tu compañía, ni siquiera debería estar escribiéndote esto la verdad, pero ver ese lugar me movilizó.
                </p>
                <p className="mb-6">
                  No quiero que esta carta sea tome como algún tipo de chantaje emocional, quiero agradecerte por permitirme pasar todos estos años a tu lado y por dejarme mostrar lados de mí que nunca había visto nadie, muchas gracias y espero seas feliz con quien sea pero que estés feliz y tranquila.
                </p>
                
                <div className="mt-16 pt-8 border-t border-stone-200">
                  <p className="italic text-stone-600 font-medium">
                    PD: La verdad nunca podría ser solo tu amigo, ya probé lo que es amarte y no puedo borrar eso, perdón.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-12 flex justify-center opacity-20 grayscale select-none">
              <div className="w-20 h-20 border border-stone-400 rounded-full flex items-center justify-center -rotate-12">
                <span className="font-serif-elegant text-[10px] text-stone-600 font-bold uppercase tracking-widest">Memoria</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
