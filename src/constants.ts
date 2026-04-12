export type Question = {
  id: string;
  text: string;
  category: 
    | 'Growth Mindset'
    | 'Achievement Motivation'
    | 'Emotional Intelligence'
    | 'Logical Thinking'
    | 'Learning Agility'
    | 'Stress Management'
    | 'Adaptability'
    | 'Collaboration & Teamwork'
    | 'Responsibility & Discipline'
    | 'Risk Orientation';
};

export const QUESTIONS: Question[] = [
  // Growth Mindset
  { id: 'gm1', text: 'I believe that my intelligence and abilities can be developed through effort.', category: 'Growth Mindset' },
  { id: 'gm2', text: 'I see challenges as opportunities to learn rather than obstacles.', category: 'Growth Mindset' },
  { id: 'gm3', text: 'I am not afraid to fail because I know I can learn from my mistakes.', category: 'Growth Mindset' },
  { id: 'gm4', text: 'I actively seek out feedback to improve my performance.', category: 'Growth Mindset' },
  { id: 'gm5', text: 'I am inspired by the success of others and try to learn from them.', category: 'Growth Mindset' },

  // Achievement Motivation
  { id: 'am1', text: 'I set high standards for myself and strive to meet them.', category: 'Achievement Motivation' },
  { id: 'am2', text: 'I am driven by a strong desire to succeed in my chosen field.', category: 'Achievement Motivation' },
  { id: 'am3', text: 'I am willing to put in extra hours to achieve my goals.', category: 'Achievement Motivation' },
  { id: 'am4', text: 'I feel a great sense of accomplishment when I complete a difficult task.', category: 'Achievement Motivation' },
  { id: 'am5', text: 'I am constantly looking for ways to improve my skills and knowledge.', category: 'Achievement Motivation' },

  // Emotional Intelligence
  { id: 'ei1', text: 'I am aware of my own emotions and how they affect my behavior.', category: 'Emotional Intelligence' },
  { id: 'ei2', text: 'I can easily recognize the emotions of others.', category: 'Emotional Intelligence' },
  { id: 'ei3', text: 'I am able to manage my emotions effectively, even in stressful situations.', category: 'Emotional Intelligence' },
  { id: 'ei4', text: 'I show empathy towards others and try to understand their perspective.', category: 'Emotional Intelligence' },
  { id: 'ei5', text: 'I am good at building and maintaining positive relationships.', category: 'Emotional Intelligence' },

  // Logical Thinking
  { id: 'lt1', text: 'I prefer to make decisions based on facts and data rather than intuition.', category: 'Logical Thinking' },
  { id: 'lt2', text: 'I am good at identifying patterns and logical connections.', category: 'Logical Thinking' },
  { id: 'lt3', text: 'I enjoy solving puzzles and complex problems.', category: 'Logical Thinking' },
  { id: 'lt4', text: 'I approach problems in a systematic and organized way.', category: 'Logical Thinking' },
  { id: 'lt5', text: 'I am able to evaluate arguments objectively and identify flaws in reasoning.', category: 'Logical Thinking' },

  // Learning Agility
  { id: 'la1', text: 'I am quick to learn new concepts and skills.', category: 'Learning Agility' },
  { id: 'la2', text: 'I enjoy exploring new ideas and perspectives.', category: 'Learning Agility' },
  { id: 'la3', text: 'I am able to adapt my thinking when presented with new information.', category: 'Learning Agility' },
  { id: 'la4', text: 'I am comfortable working in unfamiliar or ambiguous situations.', category: 'Learning Agility' },
  { id: 'la5', text: 'I am always looking for new ways to do things more effectively.', category: 'Learning Agility' },

  // Stress Management
  { id: 'sm1', text: 'I am able to stay calm and focused under pressure.', category: 'Stress Management' },
  { id: 'sm2', text: 'I have effective strategies for coping with stress.', category: 'Stress Management' },
  { id: 'sm3', text: 'I am able to maintain a positive outlook even when things are difficult.', category: 'Stress Management' },
  { id: 'sm4', text: 'I do not let stress interfere with my work or personal life.', category: 'Stress Management' },
  { id: 'sm5', text: 'I am able to relax and recharge after a stressful day.', category: 'Stress Management' },

  // Adaptability
  { id: 'ad1', text: 'I am comfortable with change and can easily adjust to new situations.', category: 'Adaptability' },
  { id: 'ad2', text: 'I am open to new ideas and ways of doing things.', category: 'Adaptability' },
  { id: 'ad3', text: 'I am able to work effectively with people from diverse backgrounds.', category: 'Adaptability' },
  { id: 'ad4', text: 'I am flexible and can change my plans when necessary.', category: 'Adaptability' },
  { id: 'ad5', text: 'I am able to thrive in a fast-paced and ever-changing environment.', category: 'Adaptability' },

  // Collaboration & Teamwork
  { id: 'ct1', text: 'I enjoy working with others to achieve a common goal.', category: 'Collaboration & Teamwork' },
  { id: 'ct2', text: 'I am a good listener and value the input of my team members.', category: 'Collaboration & Teamwork' },
  { id: 'ct3', text: 'I am willing to share my knowledge and skills with others.', category: 'Collaboration & Teamwork' },
  { id: 'ct4', text: 'I am able to resolve conflicts within a team effectively.', category: 'Collaboration & Teamwork' },
  { id: 'ct5', text: 'I am committed to the success of the team as a whole.', category: 'Collaboration & Teamwork' },

  // Responsibility & Discipline
  { id: 'rd1', text: 'I take full responsibility for my actions and their consequences.', category: 'Responsibility & Discipline' },
  { id: 'rd2', text: 'I am reliable and always meet my deadlines.', category: 'Responsibility & Discipline' },
  { id: 'rd3', text: 'I am disciplined and can stay focused on my tasks.', category: 'Responsibility & Discipline' },
  { id: 'rd4', text: 'I am organized and manage my time effectively.', category: 'Responsibility & Discipline' },
  { id: 'rd5', text: 'I am committed to doing my best in everything I do.', category: 'Responsibility & Discipline' },

  // Risk Orientation
  { id: 'ro1', text: 'I am willing to take calculated risks to achieve my goals.', category: 'Risk Orientation' },
  { id: 'ro2', text: 'I am not afraid to step outside of my comfort zone.', category: 'Risk Orientation' },
  { id: 'ro3', text: 'I see risk as an opportunity for growth and learning.', category: 'Risk Orientation' },
  { id: 'ro4', text: 'I am able to evaluate risks objectively and make informed decisions.', category: 'Risk Orientation' },
  { id: 'ro5', text: 'I am comfortable with uncertainty and can manage the risks involved.', category: 'Risk Orientation' },
];
