import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { ArrowLeft, Lock } from "lucide-react";
import { toast } from "sonner";

interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

const questions: Question[] = [
  {
    id: 1,
    question: "What information should you NEVER share on social media?",
    options: [
      "Your favorite movie",
      "Your home address and phone number",
      "Your hobby",
      "Your favorite food",
    ],
    correctAnswer: 1,
    explanation: "Personal identifying information like your address and phone number can be used by criminals to find or contact you.",
  },
  {
    id: 2,
    question: "Which privacy setting is safest for your social media posts?",
    options: [
      "Public - anyone can see",
      "Friends of friends",
      "Friends only",
      "Only me",
    ],
    correctAnswer: 2,
    explanation: "Limiting your posts to 'Friends only' ensures only people you trust can see your content.",
  },
  {
    id: 3,
    question: "What should you do before posting a photo online?",
    options: [
      "Post it immediately",
      "Check if it reveals personal information or location",
      "Add as many hashtags as possible",
      "Tag everyone you know",
    ],
    correctAnswer: 1,
    explanation: "Always check if photos contain personal information, location data, or sensitive background details.",
  },
  {
    id: 4,
    question: "Who should be able to tag you in photos?",
    options: [
      "Anyone",
      "Friends of friends",
      "Only friends, with your approval",
      "No one",
    ],
    correctAnswer: 2,
    explanation: "Requiring approval for tags gives you control over what appears on your profile.",
  },
  {
    id: 5,
    question: "What's the best way to control who can see your birthday?",
    options: [
      "Show full date to everyone",
      "Show only month and day to friends",
      "Hide it completely",
      "Show full date to friends only",
    ],
    correctAnswer: 1,
    explanation: "Showing month and day to friends allows them to celebrate, without revealing your full birthdate which can be used for identity theft.",
  },
];

const PrivacyGuardian = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [showExplanation, setShowExplanation] = useState(false);

  const handleSubmit = () => {
    if (selectedAnswer === null) {
      toast.error("Please select an answer!");
      return;
    }

    const correct = selectedAnswer === questions[currentQuestion].correctAnswer;
    
    if (correct) {
      setScore(score + 1);
      toast.success("Correct! Well done!", {
        description: "You're mastering privacy settings!",
      });
    } else {
      toast.error("Not quite right. Let's learn!", {
        description: "Check the explanation below.",
      });
    }

    setShowExplanation(true);
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setShowExplanation(false);
    } else {
      toast.success(`Quiz Complete! Final Score: ${score}/${questions.length}`, {
        description: score >= 4 ? "You're a privacy expert!" : "Keep learning!",
      });
    }
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setScore(0);
    setSelectedAnswer(null);
    setShowExplanation(false);
  };

  const currentQ = questions[currentQuestion];

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        <Link to="/">
          <Button variant="outline" className="mb-6 border-border/50">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Games
          </Button>
        </Link>

        <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
          <CardHeader className="text-center">
            <div className="w-20 h-20 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-secondary to-primary flex items-center justify-center shadow-glow-strong animate-glow-pulse">
              <Lock className="w-10 h-10 text-background" />
            </div>
            <CardTitle className="text-3xl font-bold text-foreground">Privacy Guardian</CardTitle>
            <CardDescription className="text-lg text-muted-foreground">
              Test your knowledge about privacy settings and online safety
            </CardDescription>
            <div className="mt-4 text-sm text-foreground">
              Score: {score}/{questions.length} | Question {currentQuestion + 1} of {questions.length}
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <Card className="border-border bg-background/50">
              <CardHeader>
                <CardTitle className="text-xl">{currentQ.question}</CardTitle>
              </CardHeader>
              <CardContent>
                <RadioGroup
                  value={selectedAnswer?.toString()}
                  onValueChange={(value) => setSelectedAnswer(parseInt(value))}
                  disabled={showExplanation}
                >
                  {currentQ.options.map((option, index) => (
                    <div key={index} className="flex items-center space-x-3 p-3 rounded-lg hover:bg-accent/10 transition-colors">
                      <RadioGroupItem value={index.toString()} id={`option-${index}`} />
                      <Label
                        htmlFor={`option-${index}`}
                        className="flex-1 cursor-pointer text-foreground"
                      >
                        {option}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              </CardContent>
            </Card>

            {!showExplanation ? (
              <Button onClick={handleSubmit} size="lg" className="w-full">
                Submit Answer
              </Button>
            ) : (
              <div className="space-y-4 animate-slide-up">
                <Card className="border-2 border-primary bg-primary/10">
                  <CardHeader>
                    <CardTitle className="text-lg">
                      {selectedAnswer === currentQ.correctAnswer ? '✅ Correct!' : '📚 Learning Moment'}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-foreground">{currentQ.explanation}</p>
                  </CardContent>
                </Card>

                {currentQuestion < questions.length - 1 ? (
                  <Button onClick={handleNext} size="lg" className="w-full">
                    Next Question →
                  </Button>
                ) : (
                  <Button onClick={resetQuiz} size="lg" className="w-full">
                    Take Quiz Again
                  </Button>
                )}
              </div>
            )}

            <div className="p-4 rounded-lg bg-accent/10 border border-accent/50">
              <h3 className="font-semibold text-foreground mb-2">🔒 Privacy Best Practices:</h3>
              <ul className="space-y-1 text-sm text-muted-foreground">
                <li>• Review privacy settings regularly</li>
                <li>• Limit who can see your posts</li>
                <li>• Be careful what personal info you share</li>
                <li>• Control who can tag you in photos</li>
                <li>• Think before you post</li>
                <li>• Use strong, unique passwords</li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default PrivacyGuardian;
