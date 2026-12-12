import { SkillChartWithTree } from './SkillChartWithTree';
import styles from './Skills.module.css';

function Skills() {
  return (
    <section id="focus-areas" className={styles.section}>
      <SkillChartWithTree />
    </section>
  );
}

export default Skills;
