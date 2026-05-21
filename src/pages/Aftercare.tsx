import { motion } from 'framer-motion';
import { ShieldCheck, Droplets, Sun, Wind, Ban } from 'lucide-react';

const tattooCare = [
  { icon: ShieldCheck, title: "Curativo", text: "Mantenha o filme plástico por pelo menos 2 a 4 horas conforme orientação do artista." },
  { icon: Droplets, title: "Higienização", text: "Lave com sabonete neutro 3x ao dia. Não esfregue, apenas seque com papel toalha." },
  { icon: Wind, title: "Hidratação", text: "Aplique uma camada fina da pomada recomendada após a limpeza." },
  { icon: Ban, title: "O que evitar", text: "Não coce, não tire casquinhas e evite sol, piscina, mar e sauna por 30 dias." },
];

const piercingCare = [
  { icon: Droplets, title: "Soro Fisiológico", text: "Limpe a área com soro fisiológico e uma haste de algodão 2x ao dia." },
  { icon: Sun, title: "Não Girar", text: "Não gire ou mova a joia, isso pode causar micro-traumas e queloides." },
  { icon: ShieldCheck, title: "Mãos Limpas", text: "Nunca toque no piercing sem antes lavar bem as mãos com sabonete antisséptico." },
];

export default function Aftercare() {
  return (
    <div className="pt-32 pb-20 max-w-7xl mx-auto px-6">
      <div className="text-center mb-16">
        <h1 className="text-5xl font-serif font-bold mb-4">Cuidados</h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Sua arte precisa de atenção especial durante a cicatrização. 
          Siga nossas recomendações para garantir cores vibrantes e uma recuperação saudável.
        </p>
      </div>

      <div className="space-y-24">
        {/* Tattoo Care */}
        <section>
          <h2 className="text-3xl font-serif font-bold mb-10 flex items-center gap-4">
            <span className="bg-primary text-primary-foreground w-12 h-12 rounded-full flex items-center justify-center text-xl">1</span>
            Tatuagem
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {tattooCare.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-muted/30 p-8 rounded-3xl border border-white/5"
              >
                <item.icon className="h-8 w-8 text-primary mb-4" />
                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{item.text}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Piercing Care */}
        <section>
          <h2 className="text-3xl font-serif font-bold mb-10 flex items-center gap-4">
            <span className="bg-primary text-primary-foreground w-12 h-12 rounded-full flex items-center justify-center text-xl">2</span>
            Piercing
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {piercingCare.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-muted/30 p-8 rounded-3xl border border-white/5"
              >
                <item.icon className="h-8 w-8 text-primary mb-4" />
                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{item.text}</p>
              </motion.div>
            ))}
          </div>
        </section>
      </div>

      {/* Emergency CTA */}
      <div className="mt-24 bg-primary/10 rounded-[32px] p-12 text-center border border-primary/20">
        <h3 className="text-2xl font-serif font-bold mb-4 text-primary">Dúvida ou Emergência?</h3>
        <p className="text-muted-foreground mb-8">Notou algo estranho ou tem dúvidas sobre a cicatrização? Não hesite em nos contatar.</p>
        <a 
          href="https://wa.me/5511941457601" 
          className="bg-primary text-primary-foreground px-10 py-4 rounded-full font-bold hover:bg-primary/90 transition-all inline-block"
        >
          Suporte via WhatsApp
        </a>
      </div>
    </div>
  );
}
