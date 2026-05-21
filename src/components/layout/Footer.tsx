import { Link } from 'react-router-dom';
import { Instagram, Facebook, MapPin, Phone, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#0a0a0a] border-t border-white/10">
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <div className="xl:grid xl:grid-cols-3 xl:gap-8">
          <div className="space-y-8">
            <span className="text-2xl font-serif font-bold text-primary">FINE ART</span>
            <p className="text-sm leading-6 text-muted-foreground">
              Excelência em tatuagem e piercing em Diadema. 
              Ambiente seguro, artistas premiados e arte de verdade.
            </p>
            <div className="flex gap-x-6">
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Instagram className="h-6 w-6" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Facebook className="h-6 w-6" />
              </a>
            </div>
          </div>
          <div className="mt-16 grid grid-cols-2 gap-8 xl:col-span-2 xl:mt-0">
            <div className="md:grid md:grid-cols-2 md:gap-8">
              <div>
                <h3 className="text-sm font-bold leading-6 text-foreground uppercase tracking-widest">Estúdio</h3>
                <ul role="list" className="mt-6 space-y-4">
                  <li>
                    <Link to="/" className="text-sm leading-6 text-muted-foreground hover:text-primary">Início</Link>
                  </li>
                  <li>
                    <Link to="/portfolio" className="text-sm leading-6 text-muted-foreground hover:text-primary">Portfólio</Link>
                  </li>
                  <li>
                    <Link to="/artists" className="text-sm leading-6 text-muted-foreground hover:text-primary">Artistas</Link>
                  </li>
                </ul>
              </div>
              <div className="mt-10 md:mt-0">
                <h3 className="text-sm font-bold leading-6 text-foreground uppercase tracking-widest">Suporte</h3>
                <ul role="list" className="mt-6 space-y-4">
                  <li>
                    <Link to="/cuidados" className="text-sm leading-6 text-muted-foreground hover:text-primary">Cuidados</Link>
                  </li>
                  <li>
                    <Link to="/contato" className="text-sm leading-6 text-muted-foreground hover:text-primary">Contato</Link>
                  </li>
                </ul>
              </div>
            </div>
            <div className="md:grid md:grid-cols-1">
              <div>
                <h3 className="text-sm font-bold leading-6 text-foreground uppercase tracking-widest">Localização</h3>
                <ul role="list" className="mt-6 space-y-4">
                  <li className="flex items-start gap-3 text-sm text-muted-foreground">
                    <MapPin className="h-5 w-5 text-primary shrink-0" />
                    <span>Rua Exemplo, 123 - Centro, Diadema - SP, 09910-000</span>
                  </li>
                  <li className="flex items-center gap-3 text-sm text-muted-foreground">
                    <Phone className="h-5 w-5 text-primary shrink-0" />
                    <span>(11) 94145-7601</span>
                  </li>
                  <li className="flex items-center gap-3 text-sm text-muted-foreground">
                    <Mail className="h-5 w-5 text-primary shrink-0" />
                    <span>contato@fineartestudio.com.br</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-16 border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs leading-5 text-muted-foreground">
            &copy; {new Date().getFullYear()} Fine Art Estúdio. Todos os direitos reservados.
          </p>
          <p className="text-xs leading-5 text-muted-foreground">
            Desenvolvido por <a href="https://davicode.me" className="text-primary hover:underline">David Code</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
