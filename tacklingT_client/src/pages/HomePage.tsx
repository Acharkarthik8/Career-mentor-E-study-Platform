import React, { useEffect, useRef, useState } from 'react';
import { Menu, X, User, Users, Activity, BookOpen, Globe, Video } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import logo from '../../public/images/logo/logo.svg';
import Unknown from '../../public/images/teams/unknown.jpg';
import { getLanguagesList } from '../services/Services';
import { LanguageBody } from '../model/LanguageBody';
import LanguageSelector from '../components/languageSelector/languageSelector';

export default function HomePage() {
  const [activeSection, setActiveSection] = useState('home');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { isAuthenticated, loading } = useAuth();
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();
  const [languageState, getLanguage] = getLanguagesList();
  const [lanaguages, setLanguages] = useState<LanguageBody[]>([])

  const aboutRef = useRef<HTMLDivElement>(null);
  const projectRef = useRef<HTMLDivElement>(null);
  const contactRef = useRef<HTMLDivElement>(null);

  // Language toggle function
  const toggleLanguage = () => {
    const newLang = i18n.language === 'en' ? 'kn' : 'en';
    i18n.changeLanguage(newLang);
    localStorage.setItem('language', newLang);
  };

  const scrollToAbout = () => {
    aboutRef.current?.scrollIntoView({ behavior: "smooth" });
    setIsMobileMenuOpen(false);
  };

  const scrollToProject = () => {
    projectRef.current?.scrollIntoView({ behavior: "smooth" });
    setIsMobileMenuOpen(false);
  };

  const scrollToContact = () => {
    contactRef.current?.scrollIntoView({ behavior: "smooth" });
    setIsMobileMenuOpen(false);
  };
  const fetchLanguages = async () => {
    await getLanguage();
  }

  useEffect(() => {
    fetchLanguages();
  }, [])

  useEffect(() => {
    if (languageState?.data) {
      setLanguages(languageState?.data)
    }
  }, [languageState?.data])

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <Link to="/" className="block">
                {/* <img width={200} height={48} src={logo} alt="Logo" /> */}
                  <h1>
              Career Mentor – E Study Platform
            </h1>
              </Link>
            </div>
            
            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-8">
              <a href="/" className="text-gray-700 hover:text-blue-600 font-medium">
                {t('navigation.home')}
              </a>
              <a onClick={scrollToAbout} className="text-gray-700 hover:text-blue-600 font-medium cursor-pointer">
                {t('navigation.about')}
              </a>
              <a onClick={scrollToProject} className="text-gray-700 hover:text-blue-600 font-medium cursor-pointer">
                {t('navigation.team')}
              </a>
              <a onClick={scrollToContact} className="text-gray-700 hover:text-blue-600 font-medium cursor-pointer">
                {t('navigation.contact')}
              </a>

              {isAuthenticated ? (
                <a href="/dashboard" className="text-gray-700 hover:text-blue-600 font-medium">
                  {t('navigation.dashboard')}
                </a>
              ) : (
                <>
                    <a href="/signup" className="text-gray-700 hover:text-blue-600 font-medium">
                      {t('navigation.register')}
                    </a>
                    <a href="/signin" className="text-gray-700 hover:text-blue-600 font-medium">
                      {t('navigation.login')}
                    </a>
                </>
              )}

              <LanguageSelector languages={lanaguages} />
            </nav>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6 text-gray-700" />
              ) : (
                <Menu className="w-6 h-6 text-gray-700" />
              )}
            </button>
          </div>

          {/* Mobile Navigation Menu */}
          {isMobileMenuOpen && (
            <div className="md:hidden py-4 border-t border-gray-200">
              <nav className="flex flex-col space-y-3">
                <a href="/" className="text-gray-700 hover:text-blue-600 font-medium py-2 px-4 hover:bg-gray-50 rounded-lg transition-colors" onClick={() => setIsMobileMenuOpen(false)}>
                  {t('navigation.home')}
                </a>
                <a onClick={scrollToAbout} className="text-gray-700 hover:text-blue-600 font-medium py-2 px-4 hover:bg-gray-50 rounded-lg transition-colors cursor-pointer">
                  {t('navigation.about')}
                </a>
                <a onClick={scrollToProject} className="text-gray-700 hover:text-blue-600 font-medium py-2 px-4 hover:bg-gray-50 rounded-lg transition-colors cursor-pointer">
                  {t('navigation.team')}
                </a>
                <a onClick={scrollToContact} className="text-gray-700 hover:text-blue-600 font-medium py-2 px-4 hover:bg-gray-50 rounded-lg transition-colors cursor-pointer">
                  {t('navigation.contact')}
                </a>

                {/* Mobile Language Toggle */}


                {isAuthenticated ? (
                  <a href="/dashboard" className="text-gray-700 hover:text-blue-600 font-medium py-2 px-4 hover:bg-gray-50 rounded-lg transition-colors" onClick={() => setIsMobileMenuOpen(false)}>
                    {t('navigation.dashboard')}
                  </a>
                ) : (
                  <>
                      <a href="/signup" className="text-gray-700 hover:text-blue-600 font-medium py-2 px-4 hover:bg-gray-50 rounded-lg transition-colors" onClick={() => setIsMobileMenuOpen(false)}>
                        {t('navigation.register')}
                    </a>
                      <a href="/signin" className="text-gray-700 hover:text-blue-600 font-medium py-2 px-4 hover:bg-gray-50 rounded-lg transition-colors" onClick={() => setIsMobileMenuOpen(false)}>
                        {t('navigation.login')}
                    </a>
                  </>
                )}

                <LanguageSelector languages={lanaguages} />
              </nav>
            </div>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                {t('hero.title')}
              </h1>
              <p className="text-lg mb-8 text-blue-100">
                {t('hero.description')}
              </p>
              {!isAuthenticated && (
                <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
                  <button
                    className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition"
                    onClick={() => navigate('/signup', { replace: true })}
                  >
                    {t('hero.registerButton')}
                  </button>
                  <button
                    className="bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-800 transition"
                    onClick={() => navigate('/signin', { replace: true })}
                  >
                    {t('hero.loginButton')}
                  </button>
                </div>
              )}
            </div>
            <div className="bg-white/10 backdrop-blur-sm p-8 rounded-xl">
              <h3 className="text-2xl font-semibold mb-4">{t('hero.platformTitle')}</h3>
              <p className="text-blue-100">{t('hero.platformDescription')}</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 bg-gray-50" ref={aboutRef}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">
            {t('about.title')}
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-6 mx-auto">
                <Users className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold mb-4 text-center">
                {t('about.purpose.title')}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {t('about.purpose.description')}
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-6 mx-auto">
                <Activity className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold mb-4 text-center">
                {t('about.treatment.title')}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {t('about.treatment.description')}
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-6 mx-auto">
                <BookOpen className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold mb-4 text-center">
                {t('about.benefits.title')}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {t('about.benefits.description')}
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-6 mx-auto">
                <Video className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold mb-4 text-center">
                {t('about.whyChoose.title')}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {t('about.whyChoose.description')}
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-6 mx-auto">
                <Globe className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold mb-4 text-center">
                {t('about.whereStudy.title')}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {t('about.whereStudy.description')}
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-6 mx-auto">
                <Users className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold mb-4 text-center">
                {t('about.whoInvolved.title')}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {t('about.whoInvolved.description')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Eligibility Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">
            {t('eligibility.title')}
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-green-50 border-2 border-green-200 p-8 rounded-xl">
              <h3 className="text-2xl font-semibold mb-6 text-green-800">
                {t('eligibility.eligible.title')}
              </h3>
              <ul className="space-y-3">
                {t('eligibility.eligible.criteria', { returnObjects: true }).map((criterion: string, index: number) => (
                  <li key={index} className="flex items-start">
                    <span className="text-green-600 mr-2">•</span>
                    <span className="text-gray-700">{criterion}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-red-50 border-2 border-red-200 p-8 rounded-xl">
              <h3 className="text-2xl font-semibold mb-6 text-red-800">
                {t('eligibility.notEligible.title')}
              </h3>
              <ul className="space-y-3">
                {t('eligibility.notEligible.criteria', { returnObjects: true }).map((criterion: string, index: number) => (
                  <li key={index} className="flex items-start">
                    <span className="text-red-600 mr-2">•</span>
                    <span className="text-gray-700">{criterion}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 bg-gray-50" ref={projectRef}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">
            {t('team.title')}
          </h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-8">
            {t('team.members', { returnObjects: true }).map((member: any, index: number) => (
              <div key={index} className="text-center">
                <div className="w-32 h-32 bg-gray-300 rounded-lg mx-auto mb-4 flex items-center justify-center overflow-hidden">
                  <img src={Unknown} alt={member.name} className="w-full h-full object-cover" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-1 pt-2">{member.name}</h4>
                <p className="text-sm text-gray-600 mb-1">{member.role}</p>
                <p className="text-xs text-gray-500">{member.institution}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 bg-blue-600 text-white" ref={contactRef}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-6">{t('contact.title')}</h2>
          <p className="text-lg mb-4">{t('contact.description')}</p>
          <a href={`mailto:${t('contact.email')}`} className="text-xl font-semibold hover:underline">
            {t('contact.email')}
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm">{t('footer.copyright')}</p>
          <p className="text-sm mt-2">{t('footer.developedBy')}</p>
        </div>
      </footer>
    </div>
  );
}