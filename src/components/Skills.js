import { motion } from "framer-motion";
import { skillsData } from "../data/resumeData";

const Skills = () => {
  const codingSkills = skillsData?.coding || [];
  const professionalSkills = skillsData?.professional || [];

  const SkillItem = ({ skill, index }) => (
    <motion.div
      className="mb-5"
      initial={{ opacity: 0, x: -10 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
    >
      <div className="flex justify-between mb-1 sm:mb-2 items-center">
        <span className="text-sm font-semibold text-gray-900 dark:text-white leading-relaxed">{skill.name}</span>
      </div>
    </motion.div>
  );

  return (
    <section id="skills" className="relative py-20 bg-transparent">
      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <motion.div
          className="mb-10 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-xs font-semibold uppercase tracking-widest mb-2 text-gray-500 dark:text-gray-400">Development Toolkit</p>
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white tracking-tight font-display">
            My Skills
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-6">
          {/* Coding Skills */}
          <motion.div
            className="bg-white dark:bg-dark-card border border-black/5 dark:border-white/5 p-3 sm:p-8 rounded-2xl sm:rounded-3xl shadow-sm"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-[11px] sm:text-lg font-bold text-gray-900 dark:text-white mb-3 sm:mb-6 tracking-tight">Frontend & Mobile</h3>
            {codingSkills.map((skill, index) => (
              <SkillItem key={skill.name} skill={skill} index={index} />
            ))}
          </motion.div>

          {/* Professional Skills */}
          <motion.div
            className="bg-white dark:bg-dark-card border border-black/5 dark:border-white/5 p-3 sm:p-8 rounded-2xl sm:rounded-3xl shadow-sm"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h3 className="text-[11px] sm:text-lg font-bold text-gray-900 dark:text-white mb-3 sm:mb-6 tracking-tight">Backend & Tools</h3>
            {professionalSkills.map((skill, index) => (
              <SkillItem key={skill.name} skill={skill} index={index} />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
