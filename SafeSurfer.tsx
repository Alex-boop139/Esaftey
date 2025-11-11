import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, Globe, AlertTriangle, CheckCircle } from "lucide-react";
import { toast } from "sonner";

interface URLCheck {
  url: string;
  isSafe: boolean;
  reasons: string[];
}

const urlExamples: URLCheck[] = [
  {
    url: "https://www.google.com",
    isSafe: true,
    reasons: ["✓ HTTPS secure connection", "✓ Well-known legitimate domain", "✓ No suspicious characters"],
  },
  {
    url: "http://paypa1.com/login",
    isSafe: false,
    reasons: ["✗ HTTP instead of HTTPS", "✗ Suspicious domain (number '1' instead of 'l')", "✗ Attempts to mimic PayPal"],
  },
  {
    url: "https://amaz0n-security.net/verify",
    isSafe: false,
    reasons: ["✗ Suspicious domain name", "✗ Uses '0' instead of 'o'", "✗ Mimics Amazon", "✗ Unusual TLD (.net for Amazon)"],
  },
  {
    url: "https://www.wikipedia.org",
    isSafe: true,
    reasons: ["✓ HTTPS secure connection", "✓ Legitimate educational site", "✓ Official domain"],
  },
  {
    url: "http://bit.ly/free-prize-claim",
    isSafe: false,
    reasons: ["✗ URL shortener hides real destination", "✗ Suspicious 'free prize' claim", "✗ Could redirect anywhere"],
  },
  {
    url: "http://CUTLINK.Robloxprofile999999.com/login",
    isSafe: false,
    reasons: ["Roblox doesn't have a system named 'CutLink'", "✗ Suspicious domain name", "✗ Attempts to mimic Roblox", "✗ Unusual TLD (.com for Roblox)"],
  },
  ];

const SafeSurfer = () => {
  const [currentURL, setCurrentURL] = useState(0);
  const [userInput, setUserInput] = useState("");
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [showFeedback, setShowFeedback] = useState(false);

  const handleCheck = (userSaysSafe: boolean) => {
    const current = urlExamples[currentURL];
    const correct = userSaysSafe === current.isSafe;

    if (correct) {
      setScore(score + 1);
      toast.success("Correct! Great judgement!", {
        description: "You're becoming a safe browsing expert!",
      });
    } else {
      toast.error("Not quite right. Let's learn!", {
        description: "Check the feedback to understand why.",
      });
    }

    setAnswered(true);
    setShowFeedback(true);
  };

  const handleNext = () => {
    if (currentURL < urlExamples.length - 1) {
      setCurrentURL(currentURL + 1);
      setAnswered(false);
      setShowFeedback(false);
      setUserInput("");
    } else {
      toast.success(`Game Complete! Final Score: ${score}/${urlExamples.length}`, {
        description: score >= 4 ? "Excellent work!" : "Keep practicing!",
      });
    }
  };

  const resetGame = () => {
    setCurrentURL(0);
    setScore(0);
    setAnswered(false);
    setShowFeedback(false);
    setUserInput("");
  };

  const current = urlExamples[currentURL];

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
            <div className="w-20 h-20 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-glow-strong animate-glow-pulse">
              <Globe className="w-10 h-10 text-background" />
            </div>
            <CardTitle className="text-3xl font-bold text-foreground">Safe Surfer</CardTitle>
            <CardDescription className="text-lg text-muted-foreground">
              Learn to identify safe and suspicious URLs before clicking!
            </CardDescription>
            <div className="mt-4 text-sm text-foreground">
              Score: {score}/{urlExamples.length} | URL {currentURL + 1} of {urlExamples.length}
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <Card className="border-border bg-background/60">
              <CardHeader>
                <CardTitle className="text-sm text-muted-foreground mb-2">Examine this URL:</CardTitle>
                <div className="p-4 bg-muted/60 rounded-lg font-mono text-lg break-all text-foreground">
                  {current.url}
                </div>
              </CardHeader>
            </Card>

            {!answered && (
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  onClick={() => handleCheck(true)}
                  size="lg"
                  className="flex-1 bg-primary hover:bg-primary/90"
                >
                  <CheckCircle className="mr-2 h-6 w-6" />
                  Safe to Visit
                </Button>
                <Button
                  onClick={() => handleCheck(false)}
                  size="lg"
                  variant="destructive"
                  className="flex-1"
                >
                  <AlertTriangle className="mr-2 h-6 w-6" />
                  Suspicious/Unsafe
                </Button>
              </div>
            )}

            {showFeedback && (
              <div className="space-y-4 animate-slide-up">
                <Card className={`border-2 ${current.isSafe ? 'border-primary bg-primary/10' : 'border-destructive bg-destructive/10'}`}>
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      {current.isSafe ? (
                        <>
                          <CheckCircle className="w-6 h-6 text-primary" />
                          This URL is Safe
                        </>
                      ) : (
                        <>
                          <AlertTriangle className="w-6 h-6 text-destructive" />
                          This URL is Suspicious
                        </>
                      )}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {current.reasons.map((reason, index) => (
                        <div key={index} className="text-foreground flex items-start gap-2">
                          <span className="flex-shrink-0">•</span>
                          <span>{reason}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {currentURL < urlExamples.length - 1 ? (
                  <Button onClick={handleNext} size="lg" className="w-full">
                    Next URL →
                  </Button>
                ) : (
                  <Button onClick={resetGame} size="lg" className="w-full">
                    Play Again
                  </Button>
                )}
              </div>
            )}

            <div className="p-4 rounded-lg bg-accent/10 border border-accent/60">
              <h3 className="font-semibold text-foreground mb-2">🛡️ URL Safety Tips:</h3>
              <ul className="space-y-1 text-sm text-muted-foreground">
                <li>• Always look for HTTPS (secure connection)</li>
                <li>• Check the domain name carefully for typos</li>
                <li>• Be wary of URL shorteners hiding destinations</li>
                <li>• Watch for numbers replacing letters (paypa1.com)</li>
                <li>• Verify the domain matches the real company</li>
                <li>• Hover over links to preview the URL before clicking</li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default SafeSurfer;
