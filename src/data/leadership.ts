/**
 * Leadership & Teaching Staff Data
 *
 * HOW TO ADD OR REORDER MEMBERS:
 * 1. Each object in `LEADERSHIP_MEMBERS` represents one slide in the pinned LeadershipStory section.
 * 2. To reorder members, simply move the object up or down in the array.
 * 3. To add a member, copy an existing object, give it a unique `id`, and fill in `role`, `name`,
 *    `quote` (max 20 words), `bio` (max 35 words), `since`, and `photo` (URL or imported image).
 * 4. For `name`, two words (First Last) render on two lines with the second line in light grey.
 * 5. Set `group: 'management'` or `group: 'teachers'` to filter when reusing `<LeadershipStory group="..." />`.
 */

export interface LeadershipMember {
  id: string;
  role: string;
  name: string;
  quote: string;
  bio: string;
  since: string;
  photo: string;
  group?: 'management' | 'teachers';
}

export interface TeachingStaffMember {
  id: string;
  name: string;
  subject: string;
  photo: string;
}

export const LEADERSHIP_MEMBERS: LeadershipMember[] = [
  {
    id: 'president',
    role: 'President / Chairperson',
    name: '[Add name]',
    quote: '[Add quote — max 20 words guiding the school’s vision and long-term stewardship.]',
    bio: '[Add bio — max 35 words describing founder-level stewardship, governance, and commitment to the school community.]',
    since: '[Add year]',
    photo: '[Add photo]',
    group: 'management',
  },
  {
    id: 'principal',
    role: 'Principal',
    name: '[Add name]',
    quote: '[Add quote — max 20 words on daily learning, care, and student growth.]',
    bio: '[Add bio — max 35 words on leading the school’s academic culture, teachers, and families.]',
    since: '[Add year]',
    photo: '[Add photo]',
    group: 'management',
  },
  {
    id: 'vice-principal',
    role: 'Vice Principal / Academic Coordinator',
    name: '[Add name]',
    quote: '[Add quote — max 20 words on curriculum coordination and classroom support.]',
    bio: '[Add bio — max 35 words on aligning lessons, schedules, and teacher collaboration across sections.]',
    since: '[Add year]',
    photo: '[Add photo]',
    group: 'management',
  },
  {
    id: 'management-1',
    role: 'Management Committee Member 1',
    name: '[Add name]',
    quote: '[Add quote — max 20 words on responsible planning and campus stewardship.]',
    bio: '[Add bio — max 35 words on supporting school administration, facilities, and community partnerships.]',
    since: '[Add year]',
    photo: '[Add photo]',
    group: 'management',
  },
  {
    id: 'management-2',
    role: 'Management Committee Member 2',
    name: '[Add name]',
    quote: '[Add quote — max 20 words on transparent governance and student wellbeing.]',
    bio: '[Add bio — max 35 words on overseeing operations, resources, and long-term school development.]',
    since: '[Add year]',
    photo: '[Add photo]',
    group: 'management',
  },
  {
    id: 'head-primary',
    role: 'Head Teacher, Primary Section',
    name: '[Add name]',
    quote: '[Add quote — max 20 words on building curiosity and strong foundational skills.]',
    bio: '[Add bio — max 35 words on guiding primary teachers and nurturing confident, curious learners.]',
    since: '[Add year]',
    photo: '[Add photo]',
    group: 'teachers',
  },
  {
    id: 'head-pre-primary',
    role: 'Head Teacher, Pre-Primary Section',
    name: '[Add name]',
    quote: '[Add quote — max 20 words on joyful early learning and gentle care.]',
    bio: '[Add bio — max 35 words on creating a warm, playful first school experience for young children.]',
    since: '[Add year]',
    photo: '[Add photo]',
    group: 'teachers',
  },
];

export const TEACHING_STAFF: TeachingStaffMember[] = [
  { id: 'teacher-1', name: '[Add name]', subject: 'Mathematics', photo: '[Add photo]' },
  { id: 'teacher-2', name: '[Add name]', subject: 'Science', photo: '[Add photo]' },
  { id: 'teacher-3', name: '[Add name]', subject: 'English', photo: '[Add photo]' },
  { id: 'teacher-4', name: '[Add name]', subject: 'Odia & Hindi', photo: '[Add photo]' },
  { id: 'teacher-5', name: '[Add name]', subject: 'Social Studies', photo: '[Add photo]' },
  { id: 'teacher-6', name: '[Add name]', subject: 'Arts & Crafts', photo: '[Add photo]' },
  { id: 'teacher-7', name: '[Add name]', subject: 'Physical Education', photo: '[Add photo]' },
];
