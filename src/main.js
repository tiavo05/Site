
import { loadConfigFromFile } from 'vite'
import './style.css'

// Sélection du conteneur principal
const app = document.querySelector('#app')

// Structure complète du site
app.innerHTML = `

    <!-- ================= NAVBAR ================= -->

    <header class="w-full bg-white border-b border-gray-100 sticky top-0 z-50">

        <nav class="max-w-7xl mx-auto px-6 py-5 flex flex-wrap items-center justify-between gap-5">

            <!-- LOGO -->
            <a href="#" class="text-2xl font-bold tracking-tight text-gray-900">
                SITE<span class="text-blue-600">.</span>
            </a>

            <!-- MENU -->
            <ul class="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600">

                <li><a href="#" class="text-blue-600">Accueil</a></li>

                <li><a href="#about" class="hover:text-blue-600 transition">À propos</a></li>

                <li><a href="#services" class="hover:text-blue-600 transition">Nos services</a></li>

                <li><a href="#lawyers" class="hover:text-blue-600 transition">Nos avocats</a></li>

                <li><a href="#contact" class="hover:text-blue-600 transition">Contact</a></li>

            </ul>

            <!-- BOUTON -->
            <a href="#contact"
                class="bg-blue-600 text-white px-5 py-3 rounded-lg text-sm font-semibold hover:bg-blue-700 transition shadow-sm">
                Prendre rendez-vous
            </a>

        </nav>

    </header>


    <!-- ================= HERO SECTION ================= -->

    <section class="bg-gray-50">

        <div class="max-w-7xl mx-auto px-6 py-24 md:py-32">

            <div class="max-w-3xl">

                <span class="inline-block bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold mb-7">
                    lorem ipsum
                </span>

                <h1 class="text-4xl md:text-6xl font-bold text-gray-900 leading-tight tracking-tight">
                    lorem ipsum lorem ipsum
                    <span class="text-blue-600">intérêts.</span>
                </h1>

                <p class="text-gray-600 text-lg leading-relaxed mt-7 max-w-2xl">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. 
                    Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                     Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
                      Excepteur sint occaecat cupidatat non proident,
                     sunt in culpa qui officia deserunt mollit anim id est laborum..
                </p>

                <div class="flex flex-wrap gap-4 mt-10">

                    <a href="#contact"
                        class="bg-blue-600 text-white px-7 py-4 rounded-lg font-semibold hover:bg-blue-700 transition">
                        Consulter
                    </a>

                    <a href="#about"
                        class="border border-gray-300 text-gray-800 px-7 py-4 rounded-lg font-semibold hover:border-blue-600 hover:text-blue-600 transition">
                        Découvrir
                    </a>

                </div>

            </div>

        </div>

    </section>


    <!-- ================= ABOUT SECTION ================= -->

    <section id="about" class="py-24 bg-white">

        <div class="max-w-7xl mx-auto px-6">

            <div class="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">

                <!-- IMAGE -->
                <div class="relative">

                    <img
                        src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=900"
                        alt="Bureau professionnel "
                        class="w-full h-[450px] object-cover rounded-2xl shadow-lg"
                    >

                    <div class="absolute -bottom-6 -right-4 md:-right-6 bg-blue-600 p-6 text-white rounded-xl shadow-lg">
                        <p class="text-2xl font-bold">Excellence</p>
                        <p class="text-sm mt-1">Au service du droit</p>
                    </div>

                </div>

                <!-- TEXTE -->
                <div>

                    <p class="text-blue-600 uppercase tracking-widest font-semibold text-sm mb-4">
                        À propos du cabinet
                    </p>

                    <h2 class="text-3xl md:text-4xl font-bold text-gray-900 leading-tight">
                        Un cabinet engagé pour défendre vos intérêts
                    </h2>

                    <p class="text-gray-600 mt-6 leading-relaxed">
                       RRRRRRRRRRRRRRRRRRRRRRR
                       RRRRRRRRRRRRRRRRRRRR
                       RRRRRRRRRRRRRRRRRRRRR.
                    </p>

                    <p class="text-gray-600 mt-4 leading-relaxed">
                        AAAAAAAAAAAAAAAAAAAAAAA
                        AAAAAAAAAAAAAAAAAAAAAA
                        AAAAAAAAAA.
                    </p>

                    <!-- VALEURS -->
                    <div class="grid grid-cols-2 gap-6 mt-8">

                        <div>
                            <h3 class="font-bold text-gray-900 text-lg">
                                Confidentialité
                            </h3>

                            <p class="text-gray-500 text-sm mt-2">
                                Respect et protection des informations.
                            </p>
                        </div>

                        <div>
                            <h3 class="font-bold text-gray-900 text-lg">
                                Professionnalisme
                            </h3>

                            <p class="text-gray-500 text-sm mt-2">
                                Rigueur et engagement au quotidien.
                            </p>
                        </div>

                    </div>

                    <a
                        href="#services"
                        class="inline-block mt-10 bg-blue-600 text-white px-8 py-4 rounded-lg hover:bg-blue-700 transition duration-300"
                    >
                        Découvrir nos services
                    </a>

                </div>

            </div>

        </div>

    </section>


    <!-- ================= SERVICES SECTION ================= -->

    <section id="services" class="py-24 bg-gray-50">

        <div class="max-w-7xl mx-auto px-6">

            <!-- TITRE -->
            <div class="text-center max-w-2xl mx-auto mb-16">

                <p class="text-blue-600 uppercase tracking-widest font-semibold text-sm mb-4">
                    Nos compétences
                </p>

                <h2 class="text-3xl md:text-4xl font-bold text-gray-900">
                    Nos domaines d'intervention
                </h2>

                <p class="text-gray-500 mt-5 leading-relaxed">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                     Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. 
                     Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                     Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident,
                     sunt in culpa qui officia deserunt mollit anim id est laborum.
                </p>

            </div>

            <!-- CARTES DES SERVICES -->
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

                <!-- SERVICE 1 -->
                <div class="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition duration-300">

                    <div class="w-14 h-14 bg-blue-50 text-blue-600 flex items-center justify-center rounded-xl text-2xl mb-6">
                        ⚖
                    </div>

                    <h3 class="text-xl font-bold text-gray-900 mb-4">
                        Droit civil
                    </h3>

                    <p class="text-gray-500 leading-relaxed">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
                    </p>

                    <a href="#contact" class="inline-block mt-6 text-blue-600 font-semibold hover:text-blue-800 transition">
                        En savoir plus →
                    </a>

                </div>

                <!-- SERVICE 2 -->
                <div class="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition duration-300">

                    <div class="w-14 h-14 bg-blue-50 text-blue-600 flex items-center justify-center rounded-xl text-2xl mb-6">
                        🏢
                    </div>

                    <h3 class="text-xl font-bold text-gray-900 mb-4">
                        Droit des affaires
                    </h3>

                    <p class="text-gray-500 leading-relaxed">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident,
                         sunt in culpa qui officia deserunt mollit anim id est laborum.
                    </p>

                    <a href="#contact" class="inline-block mt-6 text-blue-600 font-semibold hover:text-blue-800 transition">
                        En savoir plus →
                    </a>

                </div>

                <!-- SERVICE 3 -->
                <div class="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition duration-300">

                    <div class="w-14 h-14 bg-blue-50 text-blue-600 flex items-center justify-center rounded-xl text-2xl mb-6">
                        ⚖
                    </div>

                    <h3 class="text-xl font-bold text-gray-900 mb-4">
                        Droit pénal
                    </h3>

                    <p class="text-gray-500 leading-relaxed">
                       Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
                    </p>

                    <a href="#contact" class="inline-block mt-6 text-blue-600 font-semibold hover:text-blue-800 transition">
                        En savoir plus →
                    </a>

                </div>

                <!-- SERVICE 4 -->
                <div class="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition duration-300">

                    <div class="w-14 h-14 bg-blue-50 text-blue-600 flex items-center justify-center rounded-xl text-2xl mb-6">
                        👨‍👩‍👧
                    </div>

                    <h3 class="text-xl font-bold text-gray-900 mb-4">
                        Droit de la famille
                    </h3>

                    <p class="text-gray-500 leading-relaxed">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
                    </p>

                    <a href="#contact" class="inline-block mt-6 text-blue-600 font-semibold hover:text-blue-800 transition">
                        En savoir plus →
                    </a>

                </div>

                <!-- SERVICE 5 -->
                <div class="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition duration-300">

                    <div class="w-14 h-14 bg-blue-50 text-blue-600 flex items-center justify-center rounded-xl text-2xl mb-6">
                        📄
                    </div>

                    <h3 class="text-xl font-bold text-gray-900 mb-4">
                        Droit du travail
                    </h3>

                    <p class="text-gray-500 leading-relaxed">
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
                    </p>

                    <a href="#contact" class="inline-block mt-6 text-blue-600 font-semibold hover:text-blue-800 transition">
                        En savoir plus →
                    </a>

                </div>

                <!-- SERVICE 6 -->
                <div class="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition duration-300">

                    <div class="w-14 h-14 bg-blue-50 text-blue-600 flex items-center justify-center rounded-xl text-2xl mb-6">
                        🏛
                    </div>

                    <h3 class="text-xl font-bold text-gray-900 mb-4">
                        Droit administratif
                    </h3>

                    <p class="text-gray-500 leading-relaxed">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
                    </p>

                    <a href="#contact" class="inline-block mt-6 text-blue-600 font-semibold hover:text-blue-800 transition">
                        En savoir plus →
                    </a>

                </div>

            </div>

        </div>

    </section>


    <!-- ================= TEAM SECTION ================= -->

    <section id="lawyers" class="py-24 bg-white">

        <div class="max-w-7xl mx-auto px-6">

            <!-- TITRE -->
            <div class="text-center max-w-2xl mx-auto mb-16">

                <p class="text-blue-600 uppercase tracking-widest font-semibold text-sm mb-4">
                    Notre équipe
                </p>

                <h2 class="text-3xl md:text-4xl font-bold text-gray-900">
                    Des professionnels à votre écoute
                </h2>

                <p class="text-gray-500 mt-5 leading-relaxed">
                    Découvrez les professionnels qui vous accompagnent
                    et vous conseillent dans vos démarches juridiques.
                </p>

            </div>

            <!-- CARTES DE L'EQUIPE -->
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

                <!-- AVOCAT 1 -->
                <div class="group bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition duration-300">

                    <div class="h-80 overflow-hidden">

                        <img
                            src=""
                            alt="Portrait professionnel d'un avocat"
                            class="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                        >

                    </div>

                    <div class="p-7 text-center">

                        <h3 class="text-xl font-bold text-gray-900">
                            aaaaaaaaaaaaaaaaa
                        </h3>

                        <p class="text-blue-600 font-medium mt-2">
                            Avocat associé
                        </p>

                        <p class="text-gray-500 text-sm mt-4">
                            Spécialisé dans l'accompagnement juridique
                            et le conseil aux entreprises.
                        </p>

                    </div>

                </div>

                <!-- AVOCATE 2 -->
                <div class="group bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition duration-300">

                    <div class="h-80 overflow-hidden">

                        <img
                            src=""
                            alt="Portrait professionnel d'une avocate"
                            class="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                        >

                    </div>

                    <div class="p-7 text-center">

                        <h3 class="text-xl font-bold text-gray-900">
                            aaaaaaaaaaaaaaaaaaaaaaaaa
                        </h3>

                        <p class="text-blue-600 font-medium mt-2">
                            Avocate collaboratrice
                        </p>

                        <p class="text-gray-500 text-sm mt-4">
                            Accompagnement et conseil dans les affaires
                            civiles et familiales.
                        </p>

                    </div>

                </div>

                <!-- AVOCAT 3 -->
                <div class="group bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition duration-300">

                    <div class="h-80 overflow-hidden">

                        <img
                            src=""
                            alt="Portrait professionnel d'un avocat"
                            class="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                        >

                    </div>

                    <div class="p-7 text-center">

                        <h3 class="text-xl font-bold text-gray-900">
                            aaaaaaaaaaaaaaaaaaaaaaaaaa
                        </h3>

                        <p class="text-blue-600 font-medium mt-2">
                            Avocat collaborateur
                        </p>

                        <p class="text-gray-500 text-sm mt-4">
                            Conseil et assistance dans les procédures
                            juridiques et contentieuses.
                        </p>

                    </div>

                </div>

            </div>

        </div>

    </section>


    <!-- ================= CONTACT SECTION ================= -->

    <section id="contact" class="py-24 bg-gray-50">

        <div class="max-w-7xl mx-auto px-6">

            <div class="grid grid-cols-1 md:grid-cols-2 gap-16">

                <!-- INFORMATIONS -->
                <div>

                    <p class="text-blue-600 uppercase tracking-widest font-semibold text-sm mb-4">
                        Contact
                    </p>

                    <h2 class="text-3xl md:text-4xl font-bold text-gray-900 leading-tight">
                        Parlons de votre situation juridique
                    </h2>

                    <p class="text-gray-600 mt-6 leading-relaxed">
                        aaaaaaaaaaaaaaaaaaa
                        bbbbbbbbbbbbbbbbbbbbbbb
                        dddddddddddddddddddddddddddddd
                    </p>

                    <div class="mt-10 space-y-6">

                        <div class="flex items-start gap-4">
                            <div class="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center text-xl">
                                📍
                            </div>

                            <div>
                                <h3 class="font-bold text-gray-900">Adresse</h3>
                                <p class="text-gray-500 text-sm mt-1">
                                    Adresse
                                </p>
                            </div>
                        </div>

                        <div class="flex items-start gap-4">
                            <div class="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center text-xl">
                                ✉
                            </div>

                            <div>
                                <h3 class="font-bold text-gray-900">Email</h3>
                                <p class="text-gray-500 text-sm mt-1">
                                    contact@.mg
                                </p>
                            </div>
                        </div>

                        <div class="flex items-start gap-4">
                            <div class="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center text-xl">
                                ☎
                            </div>

                            <div>
                                <h3 class="font-bold text-gray-900">Téléphone</h3>
                                <p class="text-gray-500 text-sm mt-1">
                                    Numéro 
                                </p>
                            </div>
                        </div>

                    </div>

                </div>

                <!-- FORMULAIRE -->
                <div class="bg-white p-8 md:p-10 rounded-2xl border border-gray-100 shadow-sm">

                    <h3 class="text-2xl font-bold text-gray-900 mb-2">
                        Envoyez-nous un message
                    </h3>

                    <p class="text-gray-500 text-sm mb-8">
                        Remplissez les informations ci-dessous.
                    </p>

                    <form id="contact-form" class="space-y-5">

                        <div>
                            <label for="name" class="block text-sm font-medium text-gray-700 mb-2">
                                Nom complet
                            </label>

                            <input
                                type="text"
                                id="name"
                                name="name"
                                required
                                placeholder="Votre nom"
                                class="w-full px-4 py-3 border border-gray-200 rounded-lg outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100 transition"
                            >
                        </div>

                        <div>
                            <label for="email" class="block text-sm font-medium text-gray-700 mb-2">
                                Adresse email
                            </label>

                            <input
                                type="email"
                                id="email"
                                name="email"
                                required
                                placeholder="exemple@email.com"
                                class="w-full px-4 py-3 border border-gray-200 rounded-lg outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100 transition"
                            >
                        </div>

                        <div>
                            <label for="subject" class="block text-sm font-medium text-gray-700 mb-2">
                                Sujet
                            </label>

                            <input
                                type="text"
                                id="subject"
                                name="subject"
                                required
                                placeholder="Objet de votre demande"
                                class="w-full px-4 py-3 border border-gray-200 rounded-lg outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100 transition"
                            >
                        </div>

                        <div>
                            <label for="message" class="block text-sm font-medium text-gray-700 mb-2">
                                Votre message
                            </label>

                            <textarea
                                id="message"
                                name="message"
                                rows="5"
                                required
                                placeholder="Écrivez votre message..."
                                class="w-full px-4 py-3 border border-gray-200 rounded-lg outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100 transition resize-none"
                            ></textarea>
                        </div>

                        <button
                            type="submit"
                            class="w-full bg-blue-600 text-white py-4 rounded-lg font-semibold hover:bg-blue-700 transition"
                        >
                            Envoyer le message
                        </button>

                        <p id="form-message" class="text-sm text-center text-gray-600" aria-live="polite"></p>

                    </form>

                </div>

            </div>

        </div>

    </section>


    <!-- ================= FOOTER ================= -->

    <footer class="bg-gray-950 text-gray-300">

        <div class="max-w-7xl mx-auto px-6 py-14">

            <div class="grid grid-cols-1 md:grid-cols-3 gap-12">

                <!-- LOGO -->
                <div>

                    <a href="#" class="text-2xl font-bold text-white">
                        SITE<span class="text-blue-500">.</span>
                    </a>

                    <p class="text-gray-400 mt-5 leading-relaxed text-sm">
                        Un accompagnement juridique professionnel,
                        fondé sur l'écoute, la rigueur et la confiance.
                    </p>

                </div>

                <!-- LIENS -->
                <div>

                    <h3 class="text-white font-semibold mb-5">
                        Navigation
                    </h3>

                    <ul class="space-y-3 text-sm">

                        <li><a href="#" class="hover:text-blue-400 transition">Accueil</a></li>

                        <li><a href="#about" class="hover:text-blue-400 transition">À propos</a></li>

                        <li><a href="#services" class="hover:text-blue-400 transition">Nos services</a></li>

                        <li><a href="#lawyers" class="hover:text-blue-400 transition">Nos avocats</a></li>

                        <li><a href="#contact" class="hover:text-blue-400 transition">Contact</a></li>

                    </ul>

                </div>

                <!-- CONTACT -->
                <div>

                    <h3 class="text-white font-semibold mb-5">
                        Nous contacter
                    </h3>

                    <p class="text-sm text-gray-400">
                        Email : contact@.mg
                    </p>

                    <p class="text-sm text-gray-400 mt-3">
                        Téléphone :000000000
                    </p>

                    <p class="text-sm text-gray-400 mt-3">
                        Adresse : aaaaaaaaa
                    </p>

                </div>

            </div>

            <div class="border-t border-gray-800 mt-12 pt-7 text-center">

                <p class="text-sm text-gray-500">
                    © ${new Date().getFullYear()} LEGAL. Tous droits réservés.
                </p>

            </div>

        </div>

    </footer>

`

// ================= FORMULAIRE =================

const contactForm = document.querySelector('#contact-form')
const formMessage = document.querySelector('#form-message')

contactForm.addEventListener('submit', (event) => {

    event.preventDefault()

    formMessage.textContent = 'Merci ! Le formulaire est prêt, mais son envoi doit encore être configuré.'

    contactForm.reset()

})
