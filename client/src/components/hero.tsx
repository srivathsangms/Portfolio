import { motion } from "framer-motion";
import { Download, Mail, Github, Code } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTypingAnimation } from "@/hooks/use-typing-animation";

export default function Hero() {
  const typingText = useTypingAnimation("AI & Data Science Professional | Aspiring AI Engineer", 100);

  const handleDownloadResume = () => {
    const link = document.createElement("a");
    link.href = "/Resume.pdf"; // served from public/
    link.download = "Resume.pdf";
    link.click();
  };
  return (
    <section id="home" className="min-h-screen hero-bg flex items-center justify-center pt-16" data-testid="hero-section">
      <div className="max-w-4xl mx-auto px-2 sm:px-4 lg:px-8 text-center w-full">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          <div className="mb-8 flex justify-center">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 260, damping: 20 }}
            >
              <img
                src="avatar.jpg"
                alt="Srivathsan GMS - AI & Data Science Professional"
                className="w-40 h-40 rounded-full border-4 border-primary/20 shadow-2xl animate-glow"
                data-testid="hero-avatar"
              />
            </motion.div>
          </div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold mb-4 gradient-text"
            data-testid="hero-name"
          >
            Srivathsan GMS
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="text-xl sm:text-2xl md:text-3xl text-muted-foreground mb-6 h-8"
            data-testid="hero-typing"
          >
            {typingText}
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto px-4"
            data-testid="hero-description"
          >
            Passionate about Artificial Intelligence, Machine Learning, and Deep Learning.
            Building intelligent solutions and exploring the frontiers of data science.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.0, duration: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
          >
            <Button
              onClick={handleDownloadResume}
              size="lg"
              className="rounded-full px-8 py-6 text-lg font-semibold hover:scale-105 transition-transform duration-300 shadow-lg hover:shadow-primary/25"
              data-testid="download-resume-btn"
            >
              <Download className="mr-2 h-5 w-5" />
              Download Resume
            </Button>
            <a href="#contact">
              <Button
                variant="outline"
                size="lg"
                className="rounded-full px-8 py-6 text-lg font-semibold hover:scale-105 transition-transform duration-300 hover:bg-primary/5"
                data-testid="contact-me-btn"
              >
                <Mail className="mr-2 h-5 w-5" />
                Contact Me
              </Button>
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.6 }}
            className="flex justify-center space-x-4 sm:space-x-6 px-2"
          >
            <motion.a
              href="https://github.com/srivathsangms"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.25 }}
              className="text-xl sm:text-2xl text-muted-foreground hover:text-primary transition-all duration-300 p-2 sm:p-3 rounded-full hover:bg-primary/10"
              data-testid="social-github"
            >
              <Github size={24} />
            </motion.a>
            <motion.a
              href="https://leetcode.com/u/srivathsangms/"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.25 }}
              className="text-2xl text-muted-foreground hover:text-primary transition-all duration-300 p-3 rounded-full hover:bg-primary/10"
              data-testid="social-leetcode"
            >
              <Code size={24} />
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
