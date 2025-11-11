import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, Mail, ThumbsUp, ThumbsDown } from "lucide-react";
import { toast } from "sonner";

interface Email {
  id: number;
  from: string;
  subject: string;
  body: string;
  isPhishing: boolean;
  explanation: string;
}

const emails: Email[] = [
  {
    id: 1,
    from: "security@paypal-verify.net",
    subject: "URGENT: Verify your account now!",
    body: "Your PayPal account has been limited. Click here immediately to verify your information or your account will be suspended within 24 hours!",
    isPhishing: true,
    explanation: "Red flags: Suspicious domain, urgent language, threatening tone, and requesting immediate action.",
  },
  {
    id: 2,
    from: "notifications@github.com",
    subject: "Security alert: New sign-in from Chrome on Windows",
    body: "We noticed a new sign-in to your GitHub account. If this was you, you can safely ignore this email. Otherwise, please review your account security settings.",
    isPhishing: false,
    explanation: "Legitimate: Official domain, informative tone, no urgent demands, provides context.",
  },
  {
    id: 3,
    from: "prize-department@winner-2024.com",
    subject: "Congratulations! You've won $10,000!",
    body: "You've been selected as our lucky winner! To claim your prize, please provide your bank details and social security number.",
    isPhishing: true,
    explanation: "Red flags: Too good to be true, suspicious domain, requests sensitive personal information.",
  },
  {
    id: 4,
    from: "support@school-district.edu",
    subject: "Upcoming Parent-Teacher Conference Schedule",
    body: "Dear Parents, Please find attached the schedule for next week's parent-teacher conferences. You can book your slot through our official portal.",
    isPhishing: false,
    explanation: "Legitimate: Official education domain, appropriate content, no suspicious requests.",
  },
  {
    id: 6,
    from: "admin@amazn-security.com",
    subject: "Your order could not be delivered",
    body: "We attempted to deliver your package but failed. Click this link to update your delivery address and payment method.",
    isPhishing: true,
    explanation: "Red flags: Misspelled domain (amazn instead of amazon), unexpected delivery notice, requests payment info.",
  },
];

const PhishingDetector = () => {
  const [currentEmail, setCurrentEmail] = useState(0);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [showExplanation, setShowExplanation] = useState(false);

  const handleAnswer = (userSaysPhishing: boolean) => {
    const correct = userSaysPhishing === emails[currentEmail].isPhishing;
    
    if (correct) {
      setScore(score + 1);
      toast.success("Correct! Great job spotting that!", {
        description: "You're becoming a phishing detection expert!",
      });
    } else {
      toast.error("Not quite right. Let's learn from this!", {
        description: "Check the explanation to understand why.",
      });
    }

    setAnswered(true);
    setShowExplanation(true);
  };

  const handleNext = () => {
    if (currentEmail < emails.length - 1) {
      setCurrentEmail(currentEmail + 1);
      setAnswered(false);
      setShowExplanation(false);
    } else {
      toast.success(`Game Complete! Final Score: ${score}/${emails.length}`, {
        description: score >= 4 ? "Excellent work!" : "Keep practicing!",
      });
    }
  };

  const resetGame = () => {
    setCurrentEmail(0);
    setScore(0);
    setAnswered(false);
    setShowExplanation(false);
  };

  const currentEmailData = emails[currentEmail];

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        <Link to="/">
          <Button variant="outline" className="mb-6 border-border/60">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Games
          </Button>
        </Link>

        <Card className="border-border/60 bg-card/60 backdrop-blur-sm">
          <CardHeader className="text-center">
            <div className="w-20 h-20 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-secondary to-accent flex items-center justify-center shadow-glow-strong animate-glow-pulse">
              <Mail className="w-10 h-10 text-background" />
            </div>
            <CardTitle className="text-3xl font-bold text-foreground">Phishing Detector</CardTitle>
            <CardDescription className="text-lg text-muted-foreground">
              Can you spot the fake emails? Learn to identify phishing attempts!
            </CardDescription>
            <div className="mt-4 text-sm text-foreground">
              Score: {score}/{emails.length} | Email {currentEmail + 1} of {emails.length}
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <Card className="border-border bg-background/60">
              <CardHeader>
                <div className="space-y-1">
                  <div className="text-sm text-muted-foreground">From: {currentEmailData.from}</div>
                  <CardTitle className="text-xl">{currentEmailData.subject}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-foreground">{currentEmailData.body}</p>
              </CardContent>
            </Card>

            {!answered && (
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  onClick={() => handleAnswer(false)}
                  size="lg"
                  className="flex-1 bg-primary hover:bg-primary/90"
                >
                  <ThumbsUp className="mr-2 h-6 w-6" />
                  Legitimate Email
                </Button>
                <Button
                  onClick={() => handleAnswer(true)}
                  size="lg"
                  variant="destructive"
                  className="flex-1"
                >
                  <ThumbsDown className="mr-2 h-6 w-6" />
                  Phishing Attempt
                </Button>
              </div>
            )}

            {showExplanation && (
              <div className="space-y-4 animate-slide-up">
                <Card className={`border-2 ${currentEmailData.isPhishing ? 'border-destructive bg-destructive/10' : 'border-primary bg-primary/10'}`}>
                  <CardHeader>
                    <CardTitle className="text-lg">
                      {currentEmailData.isPhishing ? '⚠️ This is a Phishing Email' : '✅ This is a Legitimate Email'}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-foreground">{currentEmailData.explanation}</p>
                  </CardContent>
                </Card>

                {currentEmail < emails.length - 1 ? (
                  <Button onClick={handleNext} size="lg" className="w-full">
                    Next Email →
                  </Button>
                ) : (
                  <Button onClick={resetGame} size="lg" className="w-full">
                    Play Again
                  </Button>
                )}
              </div>
            )}

            <div className="p-4 rounded-lg bg-accent/10 border border-accent/60">
              <h3 className="font-semibold text-foreground mb-2">🎯 Phishing Red Flags:</h3>
              <ul className="space-y-1 text-sm text-muted-foreground">
                <li>• Suspicious sender email addresses</li>
                <li>• Urgent or threatening language</li>
                <li>• Requests for personal/financial information</li>
                <li>• Poor spelling and grammar</li>
                <li>• Too-good-to-be-true offers</li>
                <li>• Mismatched or suspicious links</li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default PhishingDetector;
