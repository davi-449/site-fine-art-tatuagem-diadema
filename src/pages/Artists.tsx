import { motion } from 'framer-motion';
import { Instagram, Star } from 'lucide-react';

const artists = [
  {
    name: "Marco 'Ink' Silva",
    specialty: "Realismo & Preto e Cinza",
    bio: "Com mais de 12 anos de estrada, Marco é especialista em retratos e texturas hiper-realistas.",
    image: "https://images.unsplash.com/photo-1580129924223-747683404c27?auto=format&fit=crop&q=80&w=800",
    instagram: "@marcoink"
  },
  {
    name: "Ana Clara",
    specialty: "Fine Line & Botânico",
    bio: "Ana traz delicadeza e precisão em traços finos e composições inspiradas na natureza.",
    image: "https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?auto=format&fit=crop&q=80&w=800",
    instagram: "@anaclara.tattoo"
  },
  {
    name: "Bruno G.",
    specialty: "Traditional & Blackwork",
    bio: "Amante do clássico, Bruno domina o estilo tradicional americano com cores sólidas e traços marcantes.",
    image: "https://images.unsplash.com/photo-1544168190-79c17527004f?auto=format&fit=crop&q=80&w=800",
    instagram: "@brunog.bodyart"
  },
  {
    name: "Leticia Piercer",
    specialty: "Body Piercing & Microdermal",
    bio: "Especialista em perfuração corporal segura e visagismo de orelha, garantindo estilo e saúde.",
    image: "https://images.unsplash.com/photo-1554151228-14d9def656e4?auto=format&fit=crop&q=80&w=800",
    instagram: "@leticia.piercer"
  }
];

export default function Artists() {
  return (
    <div className="pt-32 pb-20 max-w-7xl mx-auto px-6">
      <div className="text-center mb-16">
        <h1 className="text-5xl font-serif font-bold mb-4">Nossos Artistas</h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Uma equipe multidisciplinar de artistas apaixonados pelo que fazem. 
          Conheça o talento por trás de cada obra do Fine Art Estúdio.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {artists.map((artist, i) => (
          <motion.div
            key={artist.name}
            initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col md:flex-row gap-8 bg-muted/30 p-8 rounded-[32px] border border-white/5 items-center"
          >
            <div className="w-48 h-48 shrink-0 overflow-hidden rounded-2xl grayscale hover:grayscale-0 transition-all duration-500">
              <img 
                src={artist.image} 
                alt={artist.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-grow">
              <div className="flex items-center gap-2 mb-2">
                <h2 className="text-2xl font-serif font-bold text-primary">{artist.name}</h2>
                <div className="flex gap-0.5">
                  <Star className="h-4 w-4 fill-primary text-primary" />
                  <Star className="h-4 w-4 fill-primary text-primary" />
                  <Star className="h-4 w-4 fill-primary text-primary" />
                </div>
              </div>
              <p className="text-sm font-bold uppercase tracking-widest text-foreground/70 mb-4">{artist.specialty}</p>
              <p className="text-muted-foreground mb-6 leading-relaxed">{artist.bio}</p>
              <div className="flex items-center justify-between">
                <a 
                  href={`https://instagram.com/${artist.instagram.replace('@', '')}`} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm font-semibold hover:text-primary transition-colors"
                >
                  <Instagram className="h-5 w-5" />
                  {artist.instagram}
                </a>
                <a 
                  href="https://wa.me/5511941457601" 
                  className="text-xs font-black uppercase tracking-tighter bg-foreground text-background px-4 py-2 rounded-full hover:bg-primary transition-colors"
                >
                  Agendar com {artist.name.split(' ')[0]}
                </a>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
