/**
 * Activities page content, from the official bhaktivedantaeducation.com
 * Activities section and the photo archives supplied by the school.
 */

export type ActivityGroup = {
  id: string
  title: string
  text: string
  images: { src: string; alt: string }[]
}

export const activityGroups: ActivityGroup[] = [
  {
    id: 'adventure',
    title: 'Trekking & Adventure',
    text: 'Regular treks to the Sahyadri hills — including the Dhavaleshwar trek — build endurance, courage and camaraderie. Students learn to read nature, carry their own gear and look out for one another on the trail.',
    images: [
      { src: '/img/activities/trekking.jpg', alt: 'Gurukula students together on a hilltop during a trek' },
      { src: '/img/sports/dhavaleshwar-trek.jpg', alt: 'Students climbing towards Dhavaleshwar temple' },
      { src: '/img/sports/dhavaleshwar-trek-1.jpg', alt: 'Trekkers resting on the Dhavaleshwar trail' },
      { src: '/img/sports/dhavaleshwar-trek-2.jpg', alt: 'Students on the ridge during the Dhavaleshwar trek' },
      { src: '/img/sports/dhavaleshwar-trek-3.jpg', alt: 'Group of students at the Dhavaleshwar summit' },
      { src: '/img/activities/trek-hill.jpg', alt: 'Students in white clambering over boulders on a hillside trek' },
    ],
  },
  {
    id: 'sports-yoga',
    title: 'Sports & Yoga',
    text: 'Daily physical culture keeps the body strong and the mind fresh. Students practise yoga asanas in the morning and enjoy games on the campus sports ground in the evening.',
    images: [
      { src: '/img/sports/yoga.jpg', alt: 'Students practising yoga asanas together' },
      { src: '/img/campus/sports-ground/sports.jpg', alt: 'Students playing on the Gurukula sports ground' },
      { src: '/img/campus-life/morning-assembly-1.jpg', alt: 'Students in white lined up in rows for morning exercise under the palms' },
      { src: '/img/campus-life/morning-assembly-2.jpg', alt: 'The whole Gurukula practising together on the campus ground' },
    ],
  },
  {
    id: 'arts',
    title: 'Drama, Music & Talent Shows',
    text: 'From mridanga and kirtan to theatrical productions of the great epics, students perform regularly. Talent shows give every child a stage to discover and present their gifts.',
    images: [
      { src: '/img/talentshow/talent-show1.jpg', alt: 'Students performing at the Gurukula talent show' },
      { src: '/img/talentshow/drama2.jpg', alt: 'Students in costume during a drama performance' },
      { src: '/img/talentshow/drama3.jpg', alt: 'A scene from the students’ theatrical production' },
      { src: '/img/talentshow/student-playing-mridanga.jpg', alt: 'A student playing mridanga' },
      { src: '/img/talentshow/student-presentations.jpg', alt: 'Students giving presentations on stage' },
      { src: '/img/talentshow/drama.jpg', alt: 'A student in a dramatic role in front of an attentive audience' },
      { src: '/img/talentshow/drama-1.jpg', alt: 'Students performing a musical scene with a veena' },
      { src: '/img/talentshow/krishna-costume.jpg', alt: 'A young student dressed as Krishna in a crown and garlands' },
      { src: '/img/education/kirtan-learning.jpg', alt: 'A teacher and student practising kirtan with a harmonium' },
      { src: '/img/education/debates.jpg', alt: 'Students taking part in a debate session on mats' },
    ],
  },
  {
    id: 'festivals',
    title: 'Festivals & Deity Worship',
    text: 'The festival calendar — Janmashtami, Jhulan Yatra, Gaura Purnima and more — fills the year with colour and devotion. Students take part in deity worship, decoration, cooking and kirtan.',
    images: [
      { src: '/img/festivals/festival1.jpg', alt: 'Students celebrating a festival at the Gurukula' },
      { src: '/img/festivals/festival2.jpg', alt: 'Festival celebrations with the students' },
      { src: '/img/festivals/jhulan-1.jpg', alt: 'Jhulan Yatra swing festival celebration' },
      { src: '/img/festivals/deity-worship.jpg', alt: 'Students engaged in deity worship' },
      { src: '/img/festivals/deity-worship-2.jpg', alt: 'Offering worship to the deities' },
      { src: '/img/festivals/deity-worship-3.jpg', alt: 'Deity worship ceremony at the Gurukula' },
      { src: '/img/festivals/deity-worship-5.jpg', alt: 'Students during a worship ceremony' },
      { src: '/img/festivals/deity-photo-2.jpg', alt: 'The presiding deities of the Gurukula' },
      { src: '/img/festivals/flower-festival-1.jpg', alt: 'Students celebrating with a shower of flower petals' },
      { src: '/img/festivals/flower-festival-2.jpg', alt: 'Children laughing as petals fall around them' },
      { src: '/img/festivals/flower-festival-3.jpg', alt: 'A student with a garland of flowers and a basket of petals' },
      { src: '/img/festivals/flower-festival-5.jpg', alt: 'A smiling student with a basket of marigold petals' },
      { src: '/img/festivals/altar-marigold-1.jpg', alt: 'The altar decorated with marigold garlands and festival offerings' },
      { src: '/img/festivals/altar-marigold-2.jpg', alt: 'The deities in a marigold-garlanded shrine' },
      { src: '/img/festivals/deity-swing.jpg', alt: 'The deities on a decorated swing beside the water' },
      { src: '/img/festivals/jhulan-2.jpg', alt: 'Jhulan Yatra celebration with the swing in the temple courtyard' },
      { src: '/img/festivals/ratha-yatra-1.jpg', alt: 'The decorated Ratha Yatra chariot on the street' },
      { src: '/img/festivals/ratha-yatra-chariot.jpg', alt: 'Silver-clad chariot wheels and horses at Ratha Yatra' },
      { src: '/img/festivals/ratha-yatra-procession.jpg', alt: 'Devotees dancing before the chariot during Ratha Yatra' },
      { src: '/img/festivals/kirtan-procession.jpg', alt: 'A student playing mridanga in the sankirtan procession' },
      { src: '/img/festivals/diya-art.jpg', alt: 'Hand-painted diyas laid out for Diwali' },
    ],
  },
  {
    id: 'yajna',
    title: 'Yajna & Vedic Rituals',
    text: 'Students learn to prepare and perform yajnas — the ancient fire sacrifices of the Vedic tradition — understanding both the procedure and the meaning behind it.',
    images: [
      { src: '/img/vedic-study/yajna-3.jpg', alt: 'Students performing a yajna fire ceremony' },
      { src: '/img/vedic-study/yajna-preparation.jpg', alt: 'Preparing offerings for the yajna' },
      { src: '/img/vedic-study/yajna-fire.jpg', alt: 'A priest offering ghee into the sacred yajna fire' },
      { src: '/img/vedic-study/yajna-priests.jpg', alt: 'Teacher and student performing a yajna together' },
      { src: '/img/vedic-study/yajna-setup.jpg', alt: 'The yajna arena laid out with copper vessels and offerings' },
      { src: '/img/samskaras/ritual-3.jpg', alt: 'Teachers and students arranging offerings for a ritual' },
    ],
  },
  {
    id: 'goshala',
    title: 'Goshala & Cow Care',
    text: 'The campus goshala teaches students go-seva — the care of cows — a cornerstone of Vedic agrarian life. Feeding, grooming and caring for the cows nurtures gentleness and responsibility.',
    images: [
      { src: '/img/campus/goshala/whatsapp-image-2025-02-05-at-3.46.54-am.jpg', alt: 'Cows at the Gurukula goshala' },
      { src: '/img/campus/goshala/go-puja-1.jpg', alt: 'A teacher offering worship to the cows during go-puja' },
      { src: '/img/campus/goshala/go-puja-2.jpg', alt: 'Garlanding a cow at the goshala' },
      { src: '/img/campus/goshala/cow-care.jpg', alt: 'Students tending the cows in the shed' },
      { src: '/img/campus/goshala/calf.jpg', alt: 'A calf feeding beside its mother in the evening light' },
    ],
  },
  {
    id: 'skills',
    title: 'Hands-on Skills & Crafts',
    text: 'Learning is not only from books. Students cook and bake, garden, work with wood and tools, build science models and make crafts and malas — skills of head, heart and hands.',
    images: [
      { src: '/img/skills/woodwork.jpg', alt: 'A student working with wood and hand tools' },
      { src: '/img/skills/workshop-tools.jpg', alt: 'Students using tools at an outdoor workshop' },
      { src: '/img/skills/tinkering.jpg', alt: 'A teacher guiding students as they tinker with a project' },
      { src: '/img/skills/science-stall.jpg', alt: 'Students at a hands-on science and engineering stall' },
      { src: '/img/skills/cooking.jpg', alt: 'A student cooking in the kitchen' },
      { src: '/img/skills/baking.jpg', alt: 'A student preparing baked snacks' },
      { src: '/img/skills/snacks.jpg', alt: 'A tray of freshly made snacks prepared by the students' },
      { src: '/img/skills/gardening.jpg', alt: 'Students and volunteers planting in the campus garden' },
      { src: '/img/skills/plant-sapling.jpg', alt: 'A smiling child holding a potted sapling' },
      { src: '/img/skills/mala-making.jpg', alt: 'Students and a teacher making tulasi malas together' },
      { src: '/img/skills/craft-circle.jpg', alt: 'Students absorbed in a craft session on the floor' },
      { src: '/img/skills/crafts-display.jpg', alt: 'Student-made crafts displayed on tables' },
    ],
  },
  {
    id: 'community',
    title: 'Community, Trips & Learning Together',
    text: 'Field trips, science centre visits, pilgrimages and celebrations with parents and teachers remind every child that they belong to a larger family — and that learning continues well beyond the classroom.',
    images: [
      { src: '/img/campus-life/gurukula-family.jpg', alt: 'The Gurukula family — students, teachers and parents — gathered with mridangas' },
      { src: '/img/campus-life/gurukula-family-wide.jpg', alt: 'A wide view of the whole community in prayer' },
      { src: '/img/activities/science-centre.jpg', alt: 'Students with their teachers outside the Science and Innovation Activity Centre in Baramati' },
      { src: '/img/activities/vineyard-visit.jpg', alt: 'Students among the vines on a farm visit' },
      { src: '/img/education/ujjain-yatra.jpg', alt: 'Students and teachers gathered on the steps of a temple during the Ujjain yatra' },
      { src: '/img/education/group-work.jpg', alt: 'Students doing group work together on the floor' },
      { src: '/img/education/happy-souls.jpg', alt: 'A group of happy students beaming at the camera' },
      { src: '/img/education/prasadam.jpg', alt: 'A festival prasadam feast laid out for the community' },
    ],
  },
]