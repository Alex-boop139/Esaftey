import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { ArrowLeft, Shield, Check, X } from "lucide-react";

const PasswordPower = () => {
  const [password, setPassword] = useState("");
  const [strength, setStrength] = useState(0);
  const [feedback, setFeedback] = useState<string[]>([]);

  const checkPassword = (pwd: string) => {
    let score = 0;
    const checks: string[] = [];

    if (pwd.length >= 8) {
      score += 20;
      checks.push("✓ At least 8 characters");
    } else {
      checks.push("✗ Needs at least 8 characters");
    }

    if (/[A-Z]/.test(pwd)) {
      score += 20;
      checks.push("✓ Contains uppercase letters");
    } else {
      checks.push("✗ Add uppercase letters");
    }

    if (/[a-z]/.test(pwd)) {
      score += 20;
      checks.push("✓ Contains lowercase letters");
    } else {
      checks.push("✗ Add lowercase letters");
    }

    if (/[0-9]/.test(pwd)) {
      score += 20;
      checks.push("✓ Contains numbers");
    } else {
      checks.push("✗ Add numbers");
    }

    if (/[^A-Za-z0-9]/.test(pwd)) {
      score += 20;
      checks.push("✓ Contains special characters");
    } else {
      checks.push("✗ Add special characters (!@#$%)");
    }

    setStrength(score);
    setFeedback(checks);
  };

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const pwd = e.target.value;
    setPassword(pwd);
    checkPassword(pwd);
  };

  const getStrengthColor = () => {
    if (strength < 40) return "bg-destructive";
    if (strength < 60) return "bg-yellow-600";
    if (strength < 80) return "bg-blue-600";
    return "bg-primary";
  };

  const getStrengthLabel = () => {
    if (strength < 40) return "Weak";
    if (strength < 60) return "Fair";
    if (strength < 80) return "Good";
    return "Strong";
  };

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
            <div className="w-20 h-20 mx-auto mb-4 rounded-2xl bg-gradient-cyber flex items-center justify-center shadow-glow-strong animate-glow-pulse">
              <Shield className="w-10 h-10 text-background" />
            </div>
            <CardTitle className="text-3xl font-bold text-foreground">Password Power</CardTitle>
            <CardDescription className="text-lg text-muted-foreground">
              Test your password strength and learn what makes a password secure
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-4">
              <label htmlFor="password" className="text-sm font-medium text-foreground">
                Enter a password to test:
              </label>
              <Input
                id="password"
                type="text"
                value={password}
                onChange={handlePasswordChange}
                placeholder="Try creating a strong password..."
                className="bg-background/60 border-border/60 text-foreground text-lg"
              />

              {password && (
                <div className="space-y-4 animate-slide-up">
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium text-foreground">
                        Password Strength: {getStrengthLabel()}
                      </span>
                      <span className="text-sm font-medium text-foreground">{strength}%</span>
                    </div>
                    <Progress value={strength} className={`h-3 ${getStrengthColor()}`} />
                  </div>

                  <div className="space-y-2 p-4 rounded-lg bg-background/60 border border-border/60">
                    <h3 className="font-semibold text-foreground mb-3">Security Checklist:</h3>
                    {feedback.map((item, index) => (
                      <div
                        key={index}
                        className="flex items-start gap-2 text-sm text-muted-foreground"
                      >
                        {item.startsWith("✓") ? (
                          <Check className="w-4 h-4 text-primary flex-shrink-0 mt-0.6" />
                        ) : (
                          <X className="w-4 h-4 text-destructive flex-shrink-0 mt-0.6" />
                        )}
                        <span>{item.substring(2)}</span>
                      </div>
                    ))}
                  </div>

                  {strength === 100 && (
                    <div className="p-4 rounded-lg bg-primary/20 border border-primary/60 animate-glow-pulse">
                      <p className="text-center font-semibold text-primary">
                        🎉 Excellent! This is a strong password!
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="p-4 rounded-lg bg-accent/10 border border-accent/60">
              <h3 className="font-semibold text-foreground mb-2">💡 Password Tips:</h3>
              <ul className="space-y-1 text-sm text-muted-foreground">
                <li>• Use a mix of uppercase and lowercase letters</li>
                <li>• Include numbers and special characters</li>
                <li>• Make it at least 12 characters long</li>
                <li>• Avoid common words and personal information</li>
                <li>• Use a unique password for each account</li>
                <li>• Consider using a password manager</li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default PasswordPower;
