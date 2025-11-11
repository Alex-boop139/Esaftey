import { GameCard } from "@/components/GameCard";
import { Shield, Mail, Lock, Globe, Users } from "lucide-react";

const Index = () => {
  const games = [
    {
      title: "Password Power",
      description: "Learn what makes a password strong and test your password security skills",
      icon: Shield,
      path: "/password-power",
      color: "bg-gradient-cyber",
    },
    {
      title: "Phishing Detector",
      description: "Spot fake emails and learn to identify phishing attempts like a pro",
      icon: Mail,
      path: "/phishing-detector",
      color: "bg-gradient-to-br from-secondary to-accent",
    },
    {
      title: "Privacy Guardian",
      description: "Master privacy settings and learn what to share (and not share) online",
      icon: Lock,
      path: "/privacy-guardian",
      color: "bg-gradient-to-br from-secondary to-primary",
    },
    {
      title: "Safe Surfer",
      description: "Identify safe and suspicious URLs before clicking - stay safe while browsing",
      icon: Globe,
      path: "/safe-surfer",
      color: "bg-gradient-to-br from-primary to-accent",
    },
    {
      title: "Cyber Shield",
      description: "Learn how to respond to cyberbullying and protect yourself and others online",
      icon: Users,
      path: "/cyber-shield",
      color: "bg-gradient-to-br from-accent to-secondary",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 px-4 md:py-32">
        <div className="absolute inset-0 bg-gradient-glow opacity-30" />
        <div className="max-w-6xl mx-auto text-center relative z-10">
          <div className="inline-block mb-6 animate-float">
            <Shield className="w-20 h-20 md:w-24 md:h-24 text-primary animate-glow-pulse" />
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6 animate-slide-up">
            Cyber Safety Hub
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto animate-slide-up">
            Master online safety through interactive games. Learn to protect yourself and others in the digital world!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-slide-up">
            <div className="flex items-center gap-2 text-primary">
              <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="text-sm font-medium">6 Interactive Games</span>
            </div>
            <div className="hidden sm:block w-1 h-1 rounded-full bg-muted-foreground" />
            <div className="flex items-center gap-2 text-primary">
              <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="text-sm font-medium">Learn by Playing</span>
            </div>
            <div className="hidden sm:block w-1 h-1 rounded-full bg-muted-foreground" />
            <div className="flex items-center gap-2 text-primary">
              <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="text-sm font-medium">Stay Safe Online</span>
            </div>
          </div>
        </div>
      </section>

      {/* Games Grid */}
      <section className="py-16 px-4 max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-foreground mb-12">
          Choose Your Challenge
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {games.map((game, index) => (
            <div key={game.path} className="animate-slide-up" style={{ animationDelay: `${index * 0.1}s` }}>
              <GameCard {...game} />
            </div>
          ))}
        </div>
      </section>

      {/* Comprehensive Information Section */}
      <section className="py-16 px-4 max-w-6xl mx-auto">
        <div className="space-y-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Understanding Cyber Safety in the Digital Age
            </h2>
            <p className="text-xl text-muted-foreground">
              Essential knowledge for navigating the online world safely and confidently
            </p>
          </div>

          <div className="prose prose-lg max-w-none space-y-6">
            <div className="p-6 rounded-xl bg-card/60 border border-border/60 backdrop-blur-sm">
              <h3 className="text-2xl font-semibold text-foreground mb-3">The Importance of Digital Literacy</h3>
              <p className="text-muted-foreground leading-relaxed">
                In our increasingly connected world, digital literacy has become as fundamental as reading and writing. Every day, billions of people interact online through social media, email, shopping websites, and educational platforms. Understanding how to navigate these digital spaces safely is no longer optional—it's essential. Cyber safety education empowers individuals to recognize threats, protect their personal information, and make informed decisions about their online presence. Without proper knowledge, users of all ages can fall victim to scams, identity theft, cyberbullying, and other digital dangers that can have real-world consequences.
              </p>
            </div>

            <div className="p-6 rounded-xl bg-card/60 border border-border/60 backdrop-blur-sm">
              <h3 className="text-2xl font-semibold text-foreground mb-3">Password Security: Your First Line of Defense</h3>
              <p className="text-muted-foreground leading-relaxed">
                Strong passwords are the foundation of online security, yet millions of people still use weak, easily guessable passwords like "123466" or "password." A robust password should be at least 12 characters long, combining uppercase and lowercase letters, numbers, and special symbols. More importantly, each account should have a unique password—reusing passwords across multiple sites means that if one account is compromised, all your accounts become vulnerable. Password managers can help generate and store complex passwords securely, making it easier to maintain strong security across all your online accounts without having to remember dozens of different passwords.
              </p>
            </div>

            <div className="p-6 rounded-xl bg-card/60 border border-border/60 backdrop-blur-sm">
              <h3 className="text-2xl font-semibold text-foreground mb-3">Recognizing and Avoiding Phishing Attacks</h3>
              <p className="text-muted-foreground leading-relaxed">
                Phishing attacks are one of the most common cyber threats, targeting individuals through deceptive emails, text messages, and websites that appear legitimate. Cybercriminals craft these messages to create a sense of urgency, often claiming there's a problem with your account or offering an opportunity too good to miss. They may impersonate banks, government agencies, or popular companies to steal login credentials, financial information, or personal data. Learning to spot the warning signs—such as suspicious sender addresses, spelling errors, urgent language, and requests for sensitive information—can protect you from falling victim to these sophisticated scams that cost individuals and businesses billions of dollars annually.
              </p>
            </div>

            <div className="p-6 rounded-xl bg-card/60 border border-border/60 backdrop-blur-sm">
              <h3 className="text-2xl font-semibold text-foreground mb-3">Privacy in the Social Media Era</h3>
              <p className="text-muted-foreground leading-relaxed">
                Social media platforms have transformed how we communicate, share experiences, and connect with others, but they also present significant privacy challenges. Every photo, post, and comment contributes to your digital footprint—a permanent record of your online activity. Information shared publicly can be used by advertisers, employers, schools, and even malicious actors. Understanding privacy settings is crucial: knowing who can see your posts, what data apps are collecting, and how your information might be used or shared. Before posting anything online, consider whether you'd be comfortable with anyone—including future employers, family members, or strangers—seeing that content years from now.
              </p>
            </div>

            <div className="p-6 rounded-xl bg-card/60 border border-border/60 backdrop-blur-sm">
              <h3 className="text-2xl font-semibold text-foreground mb-3">Safe Browsing Practices and URL Awareness</h3>
              <p className="text-muted-foreground leading-relaxed">
                The websites we visit can either protect us or expose us to danger. Malicious websites can infect devices with malware, steal information, or trick users into downloading harmful software. Learning to identify safe URLs is essential: look for HTTPS (not just HTTP) in the address bar, check for the padlock icon indicating a secure connection, and be wary of URLs that use suspicious domain names or misspellings of popular websites. Hover over links before clicking to preview the destination, avoid downloading files from untrusted sources, and keep your browser and security software updated. These simple habits can prevent many common cyber threats.
              </p>
            </div>

            <div className="p-6 rounded-xl bg-card/60 border border-border/60 backdrop-blur-sm">
              <h3 className="text-2xl font-semibold text-foreground mb-3">Understanding and Preventing Cyberbullying</h3>
              <p className="text-muted-foreground leading-relaxed">
                Cyberbullying is a serious issue affecting millions of young people worldwide, with harmful messages, rumors, or images spreading rapidly across social platforms. Unlike traditional bullying, cyberbullying can occur 24/7, follow victims home, and reach a wide audience instantly. The psychological impact can be severe, leading to anxiety, depression, and in extreme cases, tragic consequences. It's crucial to create a culture of respect online, report abusive behavior, save evidence of harassment, and seek help from trusted adults when needed. Bystanders also play a vital role—speaking up against cyberbullying and supporting victims can make a significant difference.
              </p>
            </div>

            <div className="p-6 rounded-xl bg-card/60 border border-border/60 backdrop-blur-sm">
              <h3 className="text-2xl font-semibold text-foreground mb-3">Two-Factor Authentication and Account Security</h3>
              <p className="text-muted-foreground leading-relaxed">
                Two-factor authentication (2FA) adds an extra layer of security beyond passwords, requiring a second form of verification before granting access to your accounts. This might be a code sent to your phone, a fingerprint scan, or an authentication app. Even if someone steals your password, they can't access your account without this second factor. Enabling 2FA on email, banking, social media, and other important accounts significantly reduces the risk of unauthorized access. Many major platforms now offer 2FA options, and taking a few minutes to enable this feature can prevent hours of dealing with a compromised account.
              </p>
            </div>

            <div className="p-6 rounded-xl bg-card/60 border border-border/60 backdrop-blur-sm">
              <h3 className="text-2xl font-semibold text-foreground mb-3">Personal Information and Identity Protection</h3>
              <p className="text-muted-foreground leading-relaxed">
                Your personal information—including your full name, address, phone number, date of birth, and social security number—is valuable to identity thieves who can use it to open fraudulent accounts, make purchases, or commit crimes in your name. Be extremely cautious about sharing such information online, even in seemingly harmless contexts like quizzes or surveys. Legitimate organizations rarely ask for sensitive information via email or text. Monitor your financial statements regularly for suspicious activity, check your credit report annually, and consider using identity theft protection services. Once identity theft occurs, it can take months or years to fully resolve, making prevention far more effective than dealing with the aftermath.
              </p>
            </div>

            <div className="p-6 rounded-xl bg-card/60 border border-border/60 backdrop-blur-sm">
              <h3 className="text-2xl font-semibold text-foreground mb-3">Safe Online Shopping and Financial Transactions</h3>
              <p className="text-muted-foreground leading-relaxed">
                Online shopping offers convenience but also presents risks if proper precautions aren't taken. Always shop from reputable websites with secure payment systems, looking for HTTPS and trust badges. Use credit cards rather than debit cards when possible, as they offer better fraud protection. Be skeptical of deals that seem too good to be true—they often are scams designed to steal your financial information. Avoid making purchases on public Wi-Fi networks where data can be intercepted. Keep records of transactions, review credit card statements regularly, and immediately report any suspicious charges. Consider using virtual credit card numbers or payment services like PayPal that add an extra layer of protection between merchants and your actual financial accounts.
              </p>
            </div>

            <div className="p-6 rounded-xl bg-card/60 border border-border/60 backdrop-blur-sm">
              <h3 className="text-2xl font-semibold text-foreground mb-3">Mobile Device Security</h3>
              <p className="text-muted-foreground leading-relaxed">
                Smartphones and tablets have become extensions of ourselves, storing vast amounts of personal information, photos, emails, and financial data. Securing these devices is just as important as securing computers. Use strong passcodes or biometric authentication, enable device encryption, and install security apps. Be cautious when downloading apps—stick to official app stores and check reviews and permissions before installing. Keep your operating system and apps updated to patch security vulnerabilities. Enable remote tracking and wiping capabilities so you can locate or erase your device if it's lost or stolen. Public Wi-Fi networks are convenient but risky; use a VPN when accessing sensitive information on public networks to encrypt your data.
              </p>
            </div>

            <div className="p-6 rounded-xl bg-card/60 border border-border/60 backdrop-blur-sm">
              <h3 className="text-2xl font-semibold text-foreground mb-3">Digital Footprint and Online Reputation</h3>
              <p className="text-muted-foreground leading-relaxed">
                Everything you do online creates a digital footprint—a trail of data that can persist indefinitely and be viewed by anyone. Employers, universities, and others increasingly check social media profiles and online presence when making decisions. A single inappropriate post, photo, or comment can have lasting consequences for your education, career, and relationships. Regularly audit your online presence by searching for your name and reviewing your social media profiles. Adjust privacy settings, untag yourself from questionable photos, and think carefully before posting. Remember that even "deleted" content may still exist in backups, screenshots, or archives. Building a positive digital footprint through professional profiles, meaningful contributions, and respectful interactions can open doors rather than close them.
              </p>
            </div>

            <div className="p-6 rounded-xl bg-card/60 border border-border/60 backdrop-blur-sm">
              <h3 className="text-2xl font-semibold text-foreground mb-3">Teaching Cyber Safety to Others</h3>
              <p className="text-muted-foreground leading-relaxed">
                Once you've developed cyber safety knowledge, sharing it with family, friends, and community members multiplies its impact. Parents, grandparents, and younger siblings may not be aware of current threats or best practices. Start conversations about online safety, share resources, and lead by example with your own secure online behavior. Encourage critical thinking about online content and interactions. Create a culture where people feel comfortable asking questions and reporting suspicious activity without fear of judgment. Remember that cyber threats constantly evolve, so ongoing education is essential. By working together and staying informed, we can create a safer digital environment for everyone. These interactive games are designed to make learning these crucial skills engaging and memorable, but real safety comes from applying these lessons in everyday online activities.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer Info */}
      <section className="py-16 px-4 max-w-4xl mx-auto">
        <div className="p-8 rounded-2xl bg-card/60 border border-border/60 backdrop-blur-sm">
          <h3 className="text-2xl font-bold text-foreground mb-4 text-center">
            Why Cyber Safety Matters
          </h3>
          <p className="text-muted-foreground text-center mb-6">
            In today's digital world, knowing how to stay safe online is essential. These games teach real skills you can use every day!
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div className="p-4 rounded-lg bg-background/60">
              <h4 className="font-semibold text-foreground mb-2">🎮 Learn Through Play</h4>
              <p className="text-muted-foreground">Interactive challenges make learning fun and memorable</p>
            </div>
            <div className="p-4 rounded-lg bg-background/60">
              <h4 className="font-semibold text-foreground mb-2">🛡️ Real-World Skills</h4>
              <p className="text-muted-foreground">Apply what you learn to protect yourself online</p>
            </div>
            <div className="p-4 rounded-lg bg-background/60">
              <h4 className="font-semibold text-foreground mb-2">👥 Help Others</h4>
              <p className="text-muted-foreground">Share your knowledge and stand up against cyberbullying</p>
            </div>
            <div className="p-4 rounded-lg bg-background/60">
              <h4 className="font-semibold text-foreground mb-2">🔒 Stay Protected</h4>
              <p className="text-muted-foreground">Build good habits that last a lifetime</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
