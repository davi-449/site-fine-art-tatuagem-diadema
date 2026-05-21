import { motion } from 'framer-motion';
import { Star, CheckCircle2, Award, Users, ShieldCheck, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
};

const services = [
  {
    title: "Tatuagem Artística",
    description: "Realismo, Fine Line, Blackwork e estilos personalizados criados por artistas especializados.",
    image: "https://images.unsplash.com/photo-1590201772247-3213169a124f?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "Piercing Profissional",
    description: "Aplicação segura com joias de titânio e materiais de alta qualidade para uma cicatrização perfeita.",
    image: "https://images.unsplash.com/photo-1591147551026-66f811636233?auto=format&fit=crop&q=80&w=800"
  }
];

const stats = [
  { label: 'Avaliação Google', value: '4.9', icon: Star },
  { label: 'Clientes Satisfeitos', value: '950+', icon: Users },
  { label: 'Anos de Experiência', value: '10+', icon: Award },
  { label: 'Biossegurança', value: '100%', icon: ShieldCheck },
];

export default function Home() {
  return (
    <div className="flex flex-col gap-20 pb-20">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1598136490941-30d885318abd?auto=format&fit=crop&q=80&w=2000" 
            alt="Tattoo Studio Background" 
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
          <motion.h1 
            {...fadeIn}
            className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold tracking-tighter mb-6"
          >
            Sua Pele, <br />
            <span className="text-primary italic">Nossa Arte.</span>
          </motion.h1>
          <motion.p 
            {...fadeIn}
            transition={{ delay: 0.2 }}
            className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10"
          >
            O melhor estúdio de tatuagem e piercing em Diadema. 
            Transformamos suas ideias em obras de arte eternas com segurança e perfeição.
          </motion.p>
          <motion.div 
            {...fadeIn}
            transition={{ delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <a 
              href="https://wa.me/5511941457601" 
              className="bg-primary text-primary-foreground px-8 py-4 rounded-full font-bold text-lg hover:scale-105 transition-transform flex items-center justify-center gap-2"
            >
              Agendar Sessão
              <ChevronRight className="h-5 w-5" />
            </a>
            <Link 
              to="/portfolio" 
              className="bg-transparent border border-white/20 hover:border-primary px-8 py-4 rounded-full font-bold text-lg transition-colors flex items-center justify-center"
            >
              Ver Portfólio
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="max-w-7xl mx-auto px-6 w-full">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div 
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="flex flex-col items-center text-center p-6 rounded-2xl bg-muted/50 border border-white/5"
            >
              <stat.icon className="h-8 w-8 text-primary mb-4" />
              <span className="text-3xl font-bold mb-1">{stat.value}</span>
              <span className="text-xs uppercase tracking-widest text-muted-foreground font-semibold">{stat.label}</span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* About Section */}
      <section className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-serif font-bold mb-6">Excelência em Cada Detalhe</h2>
          <p className="text-muted-foreground mb-6 leading-relaxed">
            Localizado no coração de Diadema, o Fine Art Estúdio nasceu da paixão pela arte corporal e pelo compromisso com a satisfação total do cliente.
          </p>
          <ul className="space-y-4 mb-8">
            {[
              "Materiais 100% descartáveis e esterilizados",
              "Artistas premiados em diversas convenções",
              "Ambiente moderno, climatizado e acolhedor",
              "Atendimento personalizado para cada projeto"
            ].map((item) => (
              <li key={item} className="flex items-center gap-3">
                <CheckCircle2 className="h-5 w-5 text-primary" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <Link to="/contato" className="text-primary font-bold hover:underline flex items-center gap-2">
            Saiba mais sobre nós <ChevronRight className="h-4 w-4" />
          </Link>
        </motion.div>
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="relative aspect-square"
        >
          <img 
            src="https://images.unsplash.com/photo-1562157873-818bc0726f68?auto=format&fit=crop&q=80&w=1000" 
            alt="Interior do Estúdio" 
            className="rounded-3xl object-cover w-full h-full shadow-2xl"
          />
          <div className="absolute -bottom-6 -left-6 bg-primary p-8 rounded-2xl hidden md:block">
            <p className="text-primary-foreground font-serif text-2xl font-bold">10 Anos</p>
            <p className="text-primary-foreground/80 text-sm">Criando Histórias</p>
          </div>
        </motion.div>
      </section>

      {/* Services Section */}
      <section className="bg-muted/30 py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold mb-4">Nossos Serviços</h2>
            <p className="text-muted-foreground">Especialistas em transformar sua visão em realidade.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-12">
            {services.map((service, index) => (
              <motion.div 
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="group relative h-[400px] overflow-hidden rounded-3xl cursor-pointer"
              >
                <img 
                  src={service.image} 
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 p-10">
                  <h3 className="text-3xl font-serif font-bold mb-2">{service.title}</h3>
                  <p className="text-muted-foreground group-hover:text-foreground transition-colors">
                    {service.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Preview */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-4xl font-serif font-bold mb-4">Portfólio</h2>
            <p className="text-muted-foreground">Alguns de nossos trabalhos recentes.</p>
          </div>
          <Link to="/portfolio" className="hidden md:flex items-center gap-2 text-primary font-bold hover:underline">
            Ver galeria completa <ChevronRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            "https://images.unsplash.com/photo-1590201772247-3213169a124f",
            "https://images.unsplash.com/photo-1560707303-4e980ce876ad",
            "https://images.unsplash.com/photo-1611501275019-9b5cda994e8d",
            "https://images.unsplash.com/photo-1550537687-c91072c4792d"
          ].map((img, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="aspect-[3/4] overflow-hidden rounded-2xl"
            >
              <img 
                src={`${img}?auto=format&fit=crop&q=80&w=600`} 
                alt="Tattoo Work" 
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
              />
            </motion.div>
          ))}
        </div>
        <div className="mt-8 md:hidden text-center">
          <Link to="/portfolio" className="text-primary font-bold">Ver galeria completa</Link>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-primary/5 py-20 border-y border-primary/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold mb-4">Depoimentos</h2>
            <div className="flex justify-center gap-1 mb-4">
              {[1, 2, 3, 4, 5].map(i => <Star key={i} className="h-5 w-5 fill-primary text-primary" />)}
            </div>
            <p className="text-muted-foreground italic">"O melhor estúdio da região, sem dúvidas!"</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: "Mariana Silva", comment: "Fiz minha primeira tattoo aqui e amei! O ambiente é super limpo e o artista foi muito paciente." },
              { name: "Ricardo Santos", comment: "Trabalho impecável. Já fiz 4 tatuagens com eles e o realismo é de outro nível." },
              { name: "Juliana Lima", comment: "Coloquei um piercing no septo e a cicatrização foi perfeita. Recomendo muito!" }
            ].map((t, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="bg-muted/50 p-8 rounded-3xl border border-white/5"
              >
                <p className="text-foreground mb-6 leading-relaxed italic">"{t.comment}"</p>
                <p className="font-bold text-primary">{t.name}</p>
                <p className="text-xs text-muted-foreground uppercase tracking-widest mt-1">Cliente Verificado</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="relative overflow-hidden rounded-[40px] bg-primary px-10 py-20 text-center">
          <div className="relative z-10">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary-foreground mb-6">Pronto para sua nova arte?</h2>
            <p className="text-primary-foreground/80 text-lg mb-10 max-w-xl mx-auto">
              Agende agora uma consultoria gratuita pelo WhatsApp e tire todas as suas dúvidas.
            </p>
            <a 
              href="https://wa.me/5511941457601" 
              className="inline-flex items-center gap-3 bg-primary-foreground text-primary px-10 py-5 rounded-full font-black text-xl hover:scale-105 transition-transform"
            >
              Falar no WhatsApp
            </a>
          </div>
          <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-[500px] h-[500px] bg-white/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-white/10 rounded-full blur-3xl" />
        </div>
      </section>
    </div>
  );
}
