import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';

export default function Contact() {
  return (
    <div className="pt-32 pb-20 max-w-7xl mx-auto px-6">
      <div className="text-center mb-16">
        <h1 className="text-5xl font-serif font-bold mb-4">Contato</h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Estamos prontos para tirar sua ideia do papel. 
          Visite nosso estúdio ou mande uma mensagem agora mesmo.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-16">
        {/* Info Column */}
        <div className="space-y-12">
          <div className="grid sm:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h3 className="text-primary font-bold uppercase tracking-widest text-sm">Onde Estamos</h3>
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-primary shrink-0" />
                <p className="text-muted-foreground">Rua Exemplo, 123<br />Centro, Diadema - SP<br />CEP 09910-000</p>
              </div>
            </div>
            <div className="space-y-4">
              <h3 className="text-primary font-bold uppercase tracking-widest text-sm">Fale Conosco</h3>
              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-primary shrink-0" />
                <p className="text-muted-foreground">(11) 94145-7601</p>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-primary shrink-0" />
                <p className="text-muted-foreground">contato@fineart.com.br</p>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-primary font-bold uppercase tracking-widest text-sm">Horário de Funcionamento</h3>
            <div className="flex items-start gap-3">
              <Clock className="h-5 w-5 text-primary shrink-0" />
              <div className="text-muted-foreground">
                <p>Segunda a Sexta: 10h às 20h</p>
                <p>Sábado: 09h às 18h</p>
                <p>Domingo: Fechado</p>
              </div>
            </div>
          </div>

          {/* Google Maps Embed Placeholder */}
          <div className="aspect-video bg-muted rounded-3xl overflow-hidden grayscale hover:grayscale-0 transition-all border border-white/5">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d58461.644955376194!2d-46.66224422636719!3d-23.68114669999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce446059b008d5%3A0x9d27f8845e69123!2sDiadema%20-%20Centro%2C%20Diadema%20-%20SP!5e0!3m2!1spt-BR!2sbr!4v1716300000000!5m2!1spt-BR!2sbr" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>

        {/* Form Column */}
        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-muted/30 p-10 rounded-[40px] border border-white/5"
        >
          <h2 className="text-3xl font-serif font-bold mb-8">Envie uma mensagem</h2>
          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="grid sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground ml-1">Nome Completo</label>
                <input 
                  type="text" 
                  placeholder="Seu nome"
                  className="w-full bg-background border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-primary transition-colors"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground ml-1">WhatsApp</label>
                <input 
                  type="tel" 
                  placeholder="(11) 99999-9999"
                  className="w-full bg-background border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-primary transition-colors"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground ml-1">Assunto</label>
              <select className="w-full bg-background border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-primary transition-colors appearance-none">
                <option>Orçamento de Tatuagem</option>
                <option>Aplicação de Piercing</option>
                <option>Dúvidas em Geral</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground ml-1">Mensagem</label>
              <textarea 
                rows={5} 
                placeholder="Conte-nos sua ideia..."
                className="w-full bg-background border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-primary transition-colors resize-none"
              ></textarea>
            </div>
            <button className="w-full bg-primary text-primary-foreground font-black py-5 rounded-2xl hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-3">
              <Send className="h-5 w-5" />
              Enviar Mensagem
            </button>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
