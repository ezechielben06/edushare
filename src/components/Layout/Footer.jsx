import { Link } from 'react-router-dom';
import { 
  BookOpen, Facebook, Twitter, Instagram, Linkedin, 
  Mail, MapPin, Phone, Heart, Send 
} from 'lucide-react';

const Footer = () => {
  const links = {
    'Ressources': [
      { label: 'Explorer', href: '/browse' },
      { label: 'Tendances', href: '/browse?sort=trending' },
      { label: 'Nouveautés', href: '/browse?sort=recent' },
      { label: 'Catégories', href: '/browse?categories' },
    ],
    'Communauté': [
      { label: 'Contribuer', href: '/upload' },
      { label: 'Classement', href: '/leaderboard' },
      { label: 'Événements', href: '/events' },
      { label: 'Forum', href: '/forum' },
    ],
    'Support': [
      { label: 'Centre d\'aide', href: '/help' },
      { label: 'FAQ', href: '/faq' },
      { label: 'Nous contacter', href: '/contact' },
      { label: 'Signalement', href: '/report' },
    ],
    'Légal': [
      { label: 'Conditions d\'utilisation', href: '/terms' },
      { label: 'Politique de confidentialité', href: '/privacy' },
      { label: 'Cookies', href: '/cookies' },
      { label: 'Accessibilité', href: '/accessibility' },
    ],
  };

  const socials = [
    { icon: <Facebook size={20} />, href: '#', label: 'Facebook' },
    { icon: <Twitter size={20} />, href: '#', label: 'Twitter' },
    { icon: <Instagram size={20} />, href: '#', label: 'Instagram' },
    { icon: <Linkedin size={20} />, href: '#', label: 'LinkedIn' },
  ];

  return (
    <footer className="bg-gradient-to-b from-gray-900 to-gray-950 text-white">
      {/* Newsletter */}
      <div className="border-b border-white/10">
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-4xl mx-auto">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
              <div className="lg:w-1/2">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full text-sm mb-4">
                  <Mail size={16} />
                  Restez informé
                </div>
                <h3 className="text-3xl font-bold mb-4">
                  Ne manquez pas les nouvelles ressources
                </h3>
                <p className="text-gray-400">
                  Inscrivez-vous à notre newsletter pour recevoir les dernières ressources et annonces.
                </p>
              </div>
              
              <div className="lg:w-1/2">
                <form className="flex flex-col sm:flex-row gap-3">
                  <div className="flex-1">
                    <input
                      type="email"
                      placeholder="votre@email.com"
                      className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-primary-500 placeholder:text-gray-500"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-8 py-4 bg-gradient-to-r from-primary-500 to-accent-500 text-white font-medium rounded-xl hover:shadow-lg hover:shadow-primary-500/25 transition-all flex items-center justify-center gap-2"
                  >
                    <Send size={20} />
                    S'inscrire
                  </button>
                </form>
                <p className="text-sm text-gray-500 mt-3">
                  Nous ne partagerons jamais votre email. Désinscription à tout moment.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="size-12 bg-gradient-to-br from-primary-500 to-accent-500 rounded-xl flex items-center justify-center">
                <BookOpen className="size-6 text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-bold">EduShare</h2>
                <p className="text-sm text-gray-400">Université de Parakou</p>
              </div>
            </div>
            <p className="text-gray-400 mb-6">
              La plateforme collaborative de partage de ressources académiques pour les étudiants de l'Université de Parakou.
            </p>
            
            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-gray-400">
                <MapPin size={18} />
                <span>Université de Parakou, Bénin</span>
              </div>
              <div className="flex items-center gap-3 text-gray-400">
                <Phone size={18} />
                <span>+229 XX XX XX XX</span>
              </div>
              <div className="flex items-center gap-3 text-gray-400">
                <Mail size={18} />
                <span>contact@edushare-up.bj</span>
              </div>
            </div>
          </div>

          {/* Links */}
          {Object.entries(links).map(([category, items]) => (
            <div key={category}>
              <h3 className="text-lg font-semibold mb-6">{category}</h3>
              <ul className="space-y-3">
                {items.map((item) => (
                  <li key={item.label}>
                    <Link
                      to={item.href}
                      className="text-gray-400 hover:text-white transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Social & Copyright */}
        <div className="border-t border-white/10 mt-12 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-6">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="size-10 flex items-center justify-center bg-white/5 rounded-lg hover:bg-white/10 transition-colors"
                  aria-label={social.label}
                >
                  {social.icon}
                </a>
              ))}
            </div>
            
            <div className="text-center md:text-right">
              <p className="text-gray-400">
                © {new Date().getFullYear()} EduShare. Tous droits réservés.
              </p>
              <p className="text-gray-500 text-sm mt-2">
                Développé avec <Heart className="inline size-4 text-red-500" /> par les étudiants
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;