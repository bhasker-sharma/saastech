import { Link } from 'react-router-dom'
import { Mail, Linkedin, Github, Twitter } from 'lucide-react'
import { NAVIGATION_LINKS, COMPANY_INFO, SOCIAL_LINKS, TECH_STACK } from '../utils/constants'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-slate-900 border-t border-slate-800">
      <div className="container-custom py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {/* Company Info */}
          <div className="space-y-3 md:space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 md:w-10 md:h-10 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg md:text-xl">S</span>
              </div>
              <span className="text-xl md:text-2xl font-display font-bold text-white">
                Systech
              </span>
            </div>
            <p className="text-slate-400 text-xs md:text-sm">
              {COMPANY_INFO.tagline}
            </p>
            <div className="flex space-x-3 md:space-x-4">
              <a href={SOCIAL_LINKS.linkedin} className="text-slate-400 hover:text-accent transition-colors">
                <Linkedin size={18} className="md:w-5 md:h-5" />
              </a>
              <a href={SOCIAL_LINKS.github} className="text-slate-400 hover:text-accent transition-colors">
                <Github size={18} className="md:w-5 md:h-5" />
              </a>
              <a href={SOCIAL_LINKS.twitter} className="text-slate-400 hover:text-accent transition-colors">
                <Twitter size={18} className="md:w-5 md:h-5" />
              </a>
              <a href={`mailto:${SOCIAL_LINKS.email}`} className="text-slate-400 hover:text-accent transition-colors">
                <Mail size={18} className="md:w-5 md:h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-3 md:mb-4 text-sm md:text-base">Quick Links</h3>
            <ul className="space-y-1.5 md:space-y-2">
              {NAVIGATION_LINKS.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-slate-400 hover:text-accent transition-colors text-xs md:text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-3 md:mb-4 text-sm md:text-base">Contact</h3>
            <ul className="space-y-1.5 md:space-y-2 text-xs md:text-sm text-slate-400">
              <li>{COMPANY_INFO.address}</li>
              <li className="hidden md:block">{COMPANY_INFO.timezone}</li>
              <li>
                <a href={`mailto:${COMPANY_INFO.email}`} className="hover:text-accent transition-colors break-all">
                  {COMPANY_INFO.email}
                </a>
              </li>
            </ul>
          </div>

          {/* Tech Stack */}
          <div className="col-span-2 md:col-span-1">
            <h3 className="text-white font-semibold mb-3 md:mb-4 text-sm md:text-base">Technologies</h3>
            <div className="flex flex-wrap gap-1.5 md:gap-2">
              {TECH_STACK.slice(0, 8).map((tech) => (
                <span
                  key={tech}
                  className="text-xs bg-slate-800 text-slate-300 px-2 py-1 rounded"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-slate-400 text-sm">
              © {currentYear} Systech. All rights reserved.
            </p>
            <Link
              to="/admin"
              className="text-slate-500 hover:text-accent transition-colors text-xs flex items-center gap-1"
            >
              <span className="opacity-50">🔐</span>
              <span>Admin</span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
