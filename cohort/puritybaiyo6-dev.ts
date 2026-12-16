
interface CohortMember {
  name: string;
  location: string;
  goals: string[];
  githubUrl?: string;
}

const member: CohortMember = {
  name: "Purity Baiyo",
  location: "Kenya",
  goals: [
    "Learn TypeScript",
    "Become a full-stack software developer",
    "Build useful digital solutions",
    "Help women and girls develop digital skills"
  ],
  githubUrl: "https://github.com/puritybaiyo6-dev"
};

function introduce(member: CohortMember): string {
  return `Hello, my name is ${member.name}. I am from ${member.location}. My goals are to ${member.goals.join(", ")}. You can find me on GitHub at ${member.githubUrl}.`;
}

console.log(introduce(member));
