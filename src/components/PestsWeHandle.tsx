import { Bug } from "lucide-react";

const pests = [
  { name: "Cockroaches", emoji: "🪳" },
  { name: "Bedbugs", emoji: "🐛" },
  { name: "Mosquitoes", emoji: "🦟" },
  { name: "Termites", emoji: "🪳" },
  { name: "Spiders", emoji: "🕷️" },
  { name: "Rodents", emoji: "🐀" },
  { name: "Ants", emoji: "🐜" },
  { name: "Flies", emoji: "🪰" },
];

export const PestsWeHandle = () => {
  return (
    <section className="py-20 bg-secondary text-secondary-foreground">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Pests We Handle</h2>
          <p className="text-xl opacity-90 max-w-2xl mx-auto">
            From common household pests to specialized infestations, we tackle them all with expert precision.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {pests.map((pest, index) => (
            <div
              key={pest.name}
              className="bg-background/10 backdrop-blur-sm rounded-lg p-6 text-center hover:bg-background/20 transition-all duration-300 hover:scale-110 border border-background/20 animate-scale-in"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <div className="text-5xl mb-3 animate-bounce-slow">{pest.emoji}</div>
              <h3 className="font-semibold text-lg">{pest.name}</h3>
            </div>
          ))}
        </div>

        <div className="text-center mt-12 animate-fade-in">
          <div className="inline-flex items-center gap-2 bg-background/10 backdrop-blur-sm px-6 py-3 rounded-full border border-background/20 hover:bg-background/20 transition-all duration-300 hover:scale-105">
            <Bug className="h-5 w-5" />
            <span className="font-semibold">And many more!</span>
          </div>
        </div>
      </div>
    </section>
  );
};
