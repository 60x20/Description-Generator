import { Sparkles, Hammer } from 'lucide-react';

const steps = [
  {
    title: 'Build your custom template',
    description:
      'Add/Edit fields storing information relating to description and title generation',
    icon: Hammer,
  },
  {
    title: 'Fill and Generate',
    description:
      'As you fill the fields a description and a title is generated',
    icon: Sparkles,
  },
];

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="flex min-h-dvh flex-col items-center gap-16 p-4 py-8"
    >
      {/* Header */}
      <div className="text-center">
        <h2 className="mb-4 text-3xl font-bold">How It Works</h2>
        <p className="text-lg text-muted-foreground">
          Speed up title and description generation in two simple steps.
        </p>
      </div>

      {/* Steps */}
      <div className="flex w-full flex-col gap-8 md:max-w-2/3">
        {steps.map((step, index) => {
          const Icon = step.icon;
          const stepNumber = String(index + 1).padStart(2, '0');
          return (
            <div
              key={stepNumber}
              className="flex flex-col items-start rounded-xl border border-border p-6 shadow-sm shadow-primary/10 transition-shadow hover:shadow-lg"
            >
              <div className="mb-6 flex w-full items-center justify-between">
                <div className="rounded-lg bg-primary/10 p-3">
                  <Icon className="h-6 w-6" />
                </div>
                <span className="text-4xl font-bold text-muted-foreground/50">
                  {stepNumber}
                </span>
              </div>
              <h3 className="mb-2 text-xl font-bold">{step.title}</h3>
              <p className="text-sm text-muted-foreground">
                {step.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
