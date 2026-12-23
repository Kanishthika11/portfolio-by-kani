"use client";
import { getImgPath } from "@/utils/image";
import Image from "next/image";
import ScrollReveal from "@/app/components/shared/ScrollReveal";

const skillCategories = [
  {
    category: "Programming Languages",
    skills: [
      { name: "Python", icon: "/images/skills/python.svg" },
      { name: "Java", icon: "/images/skills/java.svg" },
      { name: "JavaScript", icon: "/images/skills/javascript.svg" },
      { name: "C", icon: "/images/skills/c.svg" },
      { name: "C++", icon: "/images/skills/cpp.svg" },
      { name: "SQL", icon: "/images/skills/sql.svg" },
    ],
  },
  {
    category: "Frontend Development",
    skills: [
      { name: "React.js", icon: "/images/skills/react.svg" },
      { name: "Next.js", icon: "/images/skills/nextjs.svg" },
      { name: "HTML5", icon: "/images/skills/html5.svg" },
      { name: "CSS3", icon: "/images/skills/css3.svg" },
      { name: "Tailwind CSS", icon: "/images/skills/tailwind.svg" },
    ],
  },
  {
    category: "Backend & Databases",
    skills: [
      { name: "Node.js", icon: "/images/skills/nodejs.svg" },
      { name: "Express.js", icon: "/images/skills/express.svg" },
      { name: "FastAPI", icon: "/images/skills/fastapi.svg" },
      { name: "PostgreSQL", icon: "/images/skills/postgresql.svg" },
      { name: "MySQL", icon: "/images/skills/mysql.svg" },
      { name: "MongoDB", icon: "/images/skills/mongodb.svg" },
    ],
  },
  {
    category: "AI / ML & GenAI",
    skills: [
      { name: "TensorFlow", icon: "/images/skills/tensorflow.svg" },
      { name: "PyTorch", icon: "/images/skills/pytorch.svg" },
      { name: "Scikit-learn", icon: "/images/skills/scikitlearn.svg" },
      { name: "Hugging Face", icon: "/images/skills/huggingface.svg" },
      { name: "Weights & Biases", icon: "/images/skills/wandb.svg" },
    ],
  },
  {
    category: "Data Science & Analytics",
    skills: [
      { name: "Pandas", icon: "/images/skills/pandas.svg" },
      { name: "NumPy", icon: "/images/skills/numpy.svg" },
      { name: "Tableau", icon: "/images/skills/tableau.svg" },
      { name: "Kaggle", icon: "/images/skills/kaggle.svg" },
      { name: "Jupyter Notebook", icon: "/images/skills/jupyter.svg" },
    ],
  },
  {
    category: "Developer Tools & IDEs",
    skills: [
      { name: "VS Code", icon: "/images/skills/vscode.svg" },
      { name: "Git", icon: "/images/skills/git.svg" },
      { name: "GitHub", icon: "/images/skills/github.svg" },
      { name: "GitHub Copilot", icon: "/images/skills/copilot.svg" },
      { name: "Cursor", icon: "/images/skills/cursor.svg" },
      { name: "Google Antigravity", icon: "/images/skills/antigravity.svg" },
    ],
  },
  {
    category: "DevOps & Testing",
    skills: [
      { name: "Docker", icon: "/images/skills/docker.svg" },
      { name: "GitHub Actions", icon: "/images/skills/github-actions.svg" },
      { name: "Postman", icon: "/images/skills/postman.svg" },
      { name: "Pytest", icon: "/images/skills/pytest.svg" },
    ],
  },
];

const EducationSkills = () => {
  return (
    <section id="skills">
      <div className="bg-[#021541] border-t border-[#FAF3E6]/15 overflow-hidden">
        <div className="container relative z-10">
          <div className="relative z-10 py-14 md:py-20">
            <ScrollReveal variant="clip-up">
              <div className="flex items-center justify-between gap-2 border-b border-[#FAF3E6]/40 pb-5 mb-9 md:mb-14">
                <h2 className="text-[#FAF3E6]">Technical Skills</h2>
                <p className="text-xl text-[#6EC6CF]">( 03 )</p>
              </div>
            </ScrollReveal>

            <div className="flex flex-col gap-6 md:gap-7">
              {skillCategories.map((group, groupIndex) => (
                <div
                  key={groupIndex}
                  className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-4 lg:gap-8 items-start pb-6 border-b border-[#FAF3E6]/20 last:border-b-0 last:pb-0"
                >
                  <ScrollReveal variant="slide-left" delay={groupIndex * 60}>
                    <div className="flex items-center gap-3.5 lg:pt-6">
                      <div className="no-print w-3.5 h-3.5 rounded-full border border-[#FAF3E6] bg-[#021541] flex items-center justify-center shrink-0">
                        <div className="w-1.5 h-1.5 rounded-full bg-[#FAF3E6]"></div>
                      </div>
                      <h5 className="text-lg xl:text-xl font-semibold text-[#FAF3E6] leading-snug">
                        {group.category}
                      </h5>
                    </div>
                  </ScrollReveal>

                  <div className="flex flex-wrap gap-3">
                    {group.skills.map((skill, skillIndex) => (
                      <ScrollReveal
                        key={skillIndex}
                        variant="zoom-soft"
                        delay={groupIndex * 50 + skillIndex * 45}
                      >
                        <div className="flex flex-col items-center justify-center gap-2 w-[104px] sm:w-[114px] min-h-[92px] py-3 px-2.5 bg-[#FAF3E6] border border-[#FAF3E6]/30 rounded-xl hover:border-[#6EC6CF] hover:-translate-y-0.5 hover:shadow-lg transition-all">
                          <Image
                            src={getImgPath(skill.icon)}
                            alt={skill.name}
                            width={34}
                            height={34}
                            className="w-8.5 h-8.5 object-contain"
                          />
                          <p className="text-xs font-semibold text-[#021541] text-center leading-tight">
                            {skill.name}
                          </p>
                        </div>
                      </ScrollReveal>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EducationSkills;
