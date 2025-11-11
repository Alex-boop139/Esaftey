import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { ArrowLeft, Shield } from "lucide-react";
import { toast } from "sonner";

interface Scenario {
  id: number;
  situation: string;
  responses: string[];
  bestResponse: number;
  explanation: string;
}

const scenarios: Scenario[] = [
  {
    id: 1,
    situation: "Someone you don't know sends you a mean message online calling you names.",
    responses: [
      "Reply with equally mean messages",
      "Block them, don't reply, and tell a trusted adult",
      "Share their message with everyone to embarrass them",
      "Keep it to yourself and feel upset",
    ],
    bestResponse: 1,
    explanation: "The best response is to block them, not engage, and tell a trusted adult. Don't respond to bullies - it often makes things worse. Getting help from adults is important.",
  },
  {
    id: 2,
    situation: "You see someone posting embarrassing photos of your classmate without their permission.",
    responses: [
      "Like and share the photos",
      "Ignore it - it's not your problem",
      "Report the post and tell the classmate privately",
      "Comment and make jokes about it",
    ],
    bestResponse: 2,
    explanation: "Report the post and privately tell your classmate. Standing up for others is important. Sharing or commenting makes the situation worse.",
  },
  {
    id: 3,
    situation: "A group chat you're in starts making fun of someone who isn't there.",
    responses: [
      "Join in to fit in with the group",
      "Leave the chat and tell the person being bullied",
      "Stay silent and do nothing",
      "Share screenshots in other chats",
    ],
    bestResponse: 1,
    explanation: "The brave thing is to leave the chat and let the person know what's happening. Silence can make you part of the problem. Stand up for what's right.",
  },
  {
    id: 4,
    situation: "Someone creates a fake account pretending to be you and posts mean things.",
    responses: [
      "Create a fake account about them too",
      "Report the fake account and tell parents/teachers immediately",
      "Try to handle it yourself without telling anyone",
      "Delete all your social media",
    ],
    bestResponse: 1,
    explanation: "Report the impersonation to the platform and tell parents/teachers immediately. This is serious and adults need to help you handle it properly.",
  },
  {
    id: 6,
    situation: "A friend shares personal information about you online that you asked them to keep private.",
    responses: [
      "Share their secrets too to get back at them",
      "Talk to them privately about how it made you feel",
      "Stop being their friend without explanation",
      "Post publicly about what a bad friend they are",
    ],
    bestResponse: 1,
    explanation: "Talk to them privately first. They may not have realized it would hurt you. Communication is key in friendships. If it continues, involve a trusted adult.",
  },
];

const scenarios: Scenario[] = [
  
    {
    id: 6,
    situation: "Your bestfriend blocks you on a social media app without explanation."
    responses: [
      "Find another way to contact them and ask why",
      "Give up and stop trying to reach out.",
      "Explain the situation to your mutual friends to find out why",
      "Keep it to yourself and feel upset",
    ],
    bestResponse: 3,
    explanation: "Your friend might be going through something. Try to reach out through another way or mutual friends to understand the situation. Communication is important in friendships.",
  },
];


const CyberShield = () => {
  const [currentScenario, setCurrentScenario] = useState(0);
  const [selectedResponse, setSelectedResponse] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [showExplanation, setShowExplanation] = useState(false);

  const handleSubmit = () => {
    if (selectedResponse === null) {
      toast.error("You haven't selected a response! Please select a response!");
      return;
    }

    const correct = selectedResponse === scenarios[currentScenario].bestResponse;
    
    if (correct) {
      setScore(score + 1);
      toast.success("Great choice! Well done!", {
        description: "You showed good judgment!",
      });
    } else {
      toast.error("Let's think about this situation.", {
        description: "Read the explanation to learn more.",
      });
    }

    setShowExplanation(true);
  };

  const handleNext = () => {
    if (currentScenario < scenarios.length - 1) {
      setCurrentScenario(currentScenario + 1);
      setSelectedResponse(null);
      setShowExplanation(false);
    } else {
      toast.success(`Scenarios Complete! Final Score: ${score}/${scenarios.length}`, {
        description: score >= 4 ? "You're a cyber safety hero!" : "Keep learning!",
      });
    }
  };

  const resetGame = () => {
    setCurrentScenario(0);
    setScore(0);
    setSelectedResponse(null);
    setShowExplanation(false);
  };

  const current = scenarios[currentScenario];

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
            <div className="w-20 h-20 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-accent to-secondary flex items-center justify-center shadow-glow-strong animate-glow-pulse">
              <Shield className="w-10 h-10 text-background" />
            </div>
            <CardTitle className="text-3xl font-bold text-foreground">Cyber Shield</CardTitle>
            <CardDescription className="text-lg text-muted-foreground">
              Learn how to respond to cyberbullying and online harassment
            </CardDescription>
            <div className="mt-4 text-sm text-foreground">
              Score: {score}/{scenarios.length} | Scenario {currentScenario + 1} of {scenarios.length}
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <Card className="border-border bg-background/60">
              <CardHeader>
                <CardTitle className="text-lg mb-4">What would you do?</CardTitle>
                <p className="text-foreground leading-relaxed">{current.situation}</p>
              </CardHeader>
              <CardContent>
                <RadioGroup
                  value={selectedResponse?.toString()}
                  onValueChange={(value) => setSelectedResponse(parseInt(value))}
                  disabled={showExplanation}
                >
                  {current.responses.map((response, index) => (
                    <div key={index} className="flex items-start space-x-3 p-4 rounded-lg hover:bg-accent/10 transition-colors border border-border/30">
                      <RadioGroupItem value={index.toString()} id={`response-${index}`} className="mt-1" />
                      <Label
                        htmlFor={`response-${index}`}
                        className="flex-1 cursor-pointer text-foreground leading-relaxed"
                      >
                        {response}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              </CardContent>
            </Card>

            {!showExplanation ? (
              <Button onClick={handleSubmit} size="lg" className="w-full">
                Submit Response
              </Button>
            ) : (
              <div className="space-y-4 animate-slide-up">
                <Card className="border-2 border-primary bg-primary/10">
                  <CardHeader>
                    <CardTitle className="text-lg">
                      {selectedResponse === current.bestResponse ? '✅ Excellent Choice!' : '💭 Better Approach'}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-foreground leading-relaxed">{current.explanation}</p>
                  </CardContent>
                </Card>

                {currentScenario < scenarios.length - 1 ? (
                  <Button onClick={handleNext} size="lg" className="w-full">
                    Next Scenario →
                  </Button>
                ) : (
                  <Button onClick={resetGame} size="lg" className="w-full">
                    Review Scenarios Again
                  </Button>
                )}
              </div>
            )}

            <div className="p-4 rounded-lg bg-accent/10 border border-accent/60">
              <h3 className="font-semibold text-foreground mb-2">🛡️ Remember:</h3>
              <ul className="space-y-1 text-sm text-muted-foreground">
                <li>• Never respond to bullies - it gives them what they want</li>
                <li>• Block, report, and tell a trusted adult</li>
                <li>• Stand up for others being bullied</li>
                <li>• Save evidence (screenshots) before reporting</li>
                <li>• You don't have to deal with this alone</li>
                <li>• Being kind online makes everyone safer</li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default CyberShield;
