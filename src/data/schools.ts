// Single source of truth for the Yodokan schools.
// Used by the Schools section on the site AND by the build (vite.config.ts),
// which writes the locations into index.html as structured data for search
// engines and AI crawlers. Keep the structured fields (locality, region,
// postcode, day, opens, closes) in step with the display text when editing.
// Note: this file is imported by vite.config.ts, so use relative imports only (no "@/").

export type Day = 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday';

export interface School {
  name: string;
  instructor: string;
  /** Address as displayed on the site. */
  address: string;
  /** Schedule as displayed on the site. */
  schedule: string;
  /** Structured fields for search engines / AI assistants. */
  streetAddress: string;
  locality: string;
  /** County / region, e.g. "South London", "West Sussex", "Kent", "Herefordshire". */
  region: string;
  postcode: string;
  /** Nearby places people might search for (e.g. borough, nearest large town). */
  areaServed: string[];
  day: Day;
  opens: string;
  closes?: string;
  /** ISO date when classes start, for schools that have not opened yet. */
  startsOn?: string;
}

export const schools: School[] = [
  {
    name: 'Tsunami Yodokan',
    instructor: 'Shihan Mike Selvey 8th Dan Kyoshi',
    address: '12, Beynon Road, Carshalton, Surrey SM5 3RL',
    schedule: 'Tuesdays 20:30 - 22:00',
    streetAddress: '12 Beynon Road',
    locality: 'Carshalton',
    region: 'South London',
    postcode: 'SM5 3RL',
    areaServed: ['Carshalton', 'Sutton', 'Wallington', 'Surrey'],
    day: 'Tuesday',
    opens: '20:30',
    closes: '22:00',
  },
  {
    name: 'Kyushin Yodokan',
    instructor: 'Geoff Murray 6th Dan Kyoshi',
    address: 'Cowfold Village Hall RH13 8AA',
    schedule: 'Thursdays 19:00 - 20:30',
    streetAddress: 'Cowfold Village Hall',
    locality: 'Cowfold',
    region: 'West Sussex',
    postcode: 'RH13 8AA',
    areaServed: ['Cowfold', 'Horsham', 'Haywards Heath', 'Burgess Hill', 'Crawley', 'West Sussex'],
    day: 'Thursday',
    opens: '19:00',
    closes: '20:30',
  },
  {
    name: 'Tengu Yodokan',
    instructor: 'Richard Jones 4th Dan Renshi',
    address: '5A The Southend, Ledbury HR8 2EY',
    schedule: 'Wednesdays 19:00',
    streetAddress: '5A The Southend',
    locality: 'Ledbury',
    region: 'Herefordshire',
    postcode: 'HR8 2EY',
    areaServed: ['Ledbury', 'Hereford', 'Malvern', 'Herefordshire'],
    day: 'Wednesday',
    opens: '19:00',
  },
  {
    name: 'Tonbo Yodokan',
    instructor: 'Renshi Deniss Nikandrovs 4th Dan',
    address: '12, Beynon Road, Carshalton, Surrey SM5 3RL',
    schedule: 'Tuesdays 19:00 - 20:30',
    streetAddress: '12 Beynon Road',
    locality: 'Carshalton',
    region: 'South London',
    postcode: 'SM5 3RL',
    areaServed: ['Carshalton', 'Sutton', 'Wallington', 'Surrey'],
    day: 'Tuesday',
    opens: '19:00',
    closes: '20:30',
  },
  {
    name: 'Fudoshin Yodokan',
    instructor: 'Sensei Sofia Demetri 3rd Dan',
    address: 'Charles Major Centre, Duppas Hill Terrace, CR0 4BA',
    schedule: 'Thursdays 19:30 - 21:30',
    streetAddress: 'Charles Major Centre, Duppas Hill Terrace',
    locality: 'Croydon',
    region: 'South London',
    postcode: 'CR0 4BA',
    areaServed: ['Croydon', 'Purley', 'Thornton Heath'],
    day: 'Thursday',
    opens: '19:30',
    closes: '21:30',
  },
  {
    name: 'Yabane Yodokan',
    instructor: 'Sensei Crusoe Robinson 3rd Dan',
    address: 'Emmanuel United Reform Church, West Wickham, BR4 9JS',
    schedule: 'Wednesdays 20:00 - 22:00',
    streetAddress: 'Emmanuel United Reform Church',
    locality: 'West Wickham',
    region: 'South London',
    postcode: 'BR4 9JS',
    areaServed: ['West Wickham', 'Bromley', 'Beckenham', 'Hayes'],
    day: 'Wednesday',
    opens: '20:00',
    closes: '22:00',
  },
  {
    name: 'Myoga Yodokan',
    instructor: 'Sensei Danny Udvarlaky 2nd Dan',
    address: 'The Youth Centre, Bromley Parish Church, Church Road, Bromley BR2 0EG',
    schedule: 'Thursdays 20:00 - 21:30',
    streetAddress: 'The Youth Centre, Bromley Parish Church, Church Road',
    locality: 'Bromley',
    region: 'South London',
    postcode: 'BR2 0EG',
    areaServed: ['Bromley', 'Beckenham', 'Orpington', 'Chislehurst'],
    day: 'Thursday',
    opens: '20:00',
    closes: '21:30',
  },
  {
    name: 'Kensho Yodokan',
    instructor: 'Sensei Adam Bigden 2nd Dan',
    address: 'Hempstead Village Hall (behind All Saints Church), 169 Hempstead Road, Hempstead, Gillingham, Kent ME7 3QG',
    schedule: 'Thursdays 19:30 - 20:30 - then half hour extra from Jan 2027!',
    streetAddress: 'Hempstead Village Hall, 169 Hempstead Road, Hempstead',
    locality: 'Gillingham',
    region: 'Kent',
    postcode: 'ME7 3QG',
    areaServed: ['Gillingham', 'Medway', 'Chatham', 'Rochester', 'Rainham', 'Maidstone', 'Kent'],
    day: 'Thursday',
    opens: '19:30',
    closes: '20:30',
  },
  {
    name: 'Kaizen Yodokan',
    instructor: 'Sensei Dietrich Nanton 2nd Dan',
    address: 'Shirley Community Library, 326 Wickham Road, Croydon CR0 8BH',
    schedule: 'Mondays 19:30 - 21:00 - starting from 18th January 2027',
    streetAddress: 'Shirley Community Library, 326 Wickham Road',
    locality: 'Croydon',
    region: 'South London',
    postcode: 'CR0 8BH',
    areaServed: ['Shirley', 'Croydon', 'Addiscombe', 'Addington'],
    day: 'Monday',
    opens: '19:30',
    closes: '21:00',
    startsOn: '2027-01-18',
  },
];
