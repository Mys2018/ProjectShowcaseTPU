import styles from './SkillPicker.module.css'
import type { Skill } from '../../model/types';

type SkillPickerProps = {
  skills: Skill[];
  onSelect: (skill: Skill) => void;
  onClose: () => void;
};

export const SkillPicker = ({ skills, onSelect, onClose }: SkillPickerProps) => {
  return (
    <div className={styles.modalBody}>
      <div className={styles.skillsList}>
        {skills.map((skill) => (
          <button type="button" key={skill.id} className={styles.skill} onClick={() => onSelect(skill)}>
            {skill.name}
          </button>
        ))}

        {
          skills.length === 0 && (
            <p className={styles.allSelected}>
              Все навыки выбраны
            </p>
          )
        }
      </div>

      <button
        type="button"
        className={styles.closeButton}
        onClick={onClose}
      >
        свернуть
      </button>
    </div>
  );
};
