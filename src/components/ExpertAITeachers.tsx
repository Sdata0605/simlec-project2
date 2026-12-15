import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

// Dynamic imports for lazy loading - paths resolved by Vite at build time
const aiTeacher1 = new URL("@/assets/ai-teacher-1.webp", import.meta.url).href;
const aiTeacher2 = new URL("@/assets/ai-teacher-2.webp", import.meta.url).href;
const aiTeacher3 = new URL("@/assets/ai-teacher-3.webp", import.meta.url).href;

const teachers = [
  {
    name: "Arjun Sharma",
    specialization: "All subjects",
    bio: "Breaks board exam problems for Class 10 and PUC into simple steps.",
    image: aiTeacher1,
  },
  {
    name: "Vikram Patel",
    specialization: "All subjects",
    bio: "Explains NEET and JEE concepts with worked examples and diagrams.",
    image: aiTeacher2,
  },
  {
    name: "Rohit Mehta",
    specialization: "All subjects",
    bio: "Answers questions across subjects, from Social Science to Biology.",
    image: aiTeacher3,
  },
];

export const ExpertAITeachers = () => {
  return (
    <section className="py-14 md:py-20 bg-background">
      <div className="container mx-auto max-w-6xl px-4 md:px-6">
        <div className="mx-auto text-center mb-8 md:mb-10 max-w-2xl space-y-2">
          <Badge className="rounded-full bg-accent/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-accent border-0 hover:bg-accent/10">AI Teacher</Badge>
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-foreground">
            Meet the <span className="text-primary">AI teachers</span>
          </h2>
          <p className="text-base text-muted-foreground">
            Three AI teacher voices that explain lessons and answer doubts, any time of day.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {teachers.map((teacher) => (
            <Card
              key={teacher.name}
              className="rounded-2xl border border-border bg-card shadow-soft transition-shadow hover:shadow-hover group overflow-hidden text-left"
            >
              <div className="aspect-[4/3] overflow-hidden bg-muted">
                <img
                  src={teacher.image}
                  alt={teacher.name}
                  width={400}
                  height={256}
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <CardContent className="p-5 md:p-6 space-y-3">
                <Badge variant="secondary" className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground">
                  {teacher.specialization}
                </Badge>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {teacher.bio}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
