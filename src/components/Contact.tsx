
import { SectionTitle } from './ui/SectionTitle';
import { SectionBackground } from './ui/SectionBackground';
import { ContactForm } from './ui/ContactForm';
import { Github, Linkedin, Mail } from 'lucide-react';

export function Contact() {
  return (
    <SectionBackground tone="sunset">
      <section id="contact">
        <div className="container mx-auto px-4">
          <SectionTitle subtitle="Got a project, want to collaborate, or looking for talent? Let’s connect!">Get In Touch</SectionTitle>

          <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12">
            {/* Left Column: Contact Info */}
            <div className="glass-card border border-white dark:border-0 bg-white dark:bg-gray-900 p-8 rounded-lg shadow-glass dark:shadow-lg">
              <h3 className="text-2xl font-semibold mb-6 text-ink dark:text-gray-100">Let's Connect</h3>
              <p className="text-ink-soft dark:text-gray-300 mb-8">
  Passionate about Artificial Intelligence and emerging AI technologies? 🚀
  If you're interested in collaborating on AI projects, building intelligent
  systems, exploring research ideas, or contributing to open-source AI, I'd
  love to connect. I'm always open to internships, research collaborations,
  full-time opportunities, and meaningful discussions in AI. Let's build
  innovative AI solutions that create real-world impact. Feel free to reach
  out—I'll be happy to connect!
</p>


              <div className="space-y-4">
                <a
                  href="mailto:arunchinthalapally@gmail.com"
                  className="flex items-center gap-3 text-ink-soft dark:text-gray-300 hover:text-violet-700 dark:hover:text-blue-400"
                >
                  <Mail className="w-6 h-6" />
                  <span>arunchinthalapally@gmail.com</span>
                </a>
                <a
                  href="https://github.com/arun-248"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-ink-soft dark:text-gray-300 hover:text-violet-700 dark:hover:text-blue-400"
                >
                  <Github className="w-6 h-6" />
                  <span>github.com/arun-248</span>
                </a>
                <a
                  href="https://www.linkedin.com/in/arun-chinthalapally-7a254b256"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-ink-soft dark:text-gray-300 hover:text-violet-700 dark:hover:text-blue-400"
                >
                  <Linkedin className="w-6 h-6" />
                  <span>linkedin.com/in/arun-chinthalapally</span>
                </a>
              </div>
            </div>

            {/* Right Column: Contact Form */}
            <div className="glass-card border border-white dark:border-0 bg-white dark:bg-gray-900 p-8 rounded-lg shadow-glass dark:shadow-lg">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </SectionBackground>
  );
}

