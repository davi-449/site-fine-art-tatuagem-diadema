import { motion } from 'framer-motion';

const portfolioItems = [
  { id: 1, category: 'Tatuagem', image: 'https://images.unsplash.com/photo-1590201772247-3213169a124f?auto=format&fit=crop&q=80&w=800' },
  { id: 2, category: 'Tatuagem', image: 'https://images.unsplash.com/photo-1560707303-4e980ce876ad?auto=format&fit=crop&q=80&w=800' },
  { id: 3, category: 'Piercing', image: 'https://images.unsplash.com/photo-1591147551026-66f811636233?auto=format&fit=crop&q=80&w=800' },
  { id: 4, category: 'Tatuagem', image: 'https://images.unsplash.com/photo-1611501275019-9b5cda994e8d?auto=format&fit=crop&q=80&w=800' },
  { id: 5, category: 'Tatuagem', image: 'https://images.unsplash.com/photo-1550537687-c91072c4792d?auto=format&fit=crop&q=80&w=800' },
  { id: 6, category: 'Piercing', image: 'https://images.unsplash.com/photo-1583005825000-8802996e38b0?auto=format&fit=crop&q=80&w=800' },
  { id: 7, category: 'Tatuagem', image: 'https://images.unsplash.com/photo-1562157873-818bc0726f68?auto=format&fit=crop&q=80&w=800' },
  { id: 8, category: 'Tatuagem', image: 'https://images.unsplash.com/photo-1598136490941-30d885318abd?auto=format&fit=crop&q=80&w=800' },
];

export default function Portfolio() {
  return (
    <div className="pt-32 pb-20 max-w-7xl mx-auto px-6">
      <div className="text-center mb-16">
        <h1 className="text-5xl font-serif font-bold mb-4">Nosso Portfólio</h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Explore uma seleção dos nossos melhores trabalhos em tatuagem e piercing. 
          Cada peça é única e desenvolvida com foco na anatomia e desejo do cliente.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {portfolioItems.map((item, i) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            className="group relative aspect-[3/4] overflow-hidden rounded-2xl bg-muted"
          >
            <img 
              src={item.image} 
              alt={`Trabalho de ${item.category}`}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
              <span className="bg-primary text-primary-foreground text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full">
                {item.category}
              </span>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-20 text-center">
        <p className="text-lg mb-8">Quer uma arte exclusiva assim?</p>
        <a 
          href="https://wa.me/5511941457601" 
          className="bg-primary text-primary-foreground px-10 py-4 rounded-full font-bold text-lg hover:bg-primary/90 transition-all inline-block"
        >
          Iniciar Meu Projeto
        </a>
      </div>
    </div>
  );
}
