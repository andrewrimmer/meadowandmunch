export interface Testimonial {
  quote: string;
  owner: string;
  pigName: string;
  location: string;
  image?: string;
}

export const testimonials: Testimonial[] = [
  {
    quote:
      "Since switching to Meadow & Munch, Biscuit's coat has never looked better. He wheeks the moment the box arrives.",
    owner: 'Sarah',
    pigName: 'Biscuit',
    location: 'London',
  },
  {
    quote:
      "I used to spend ages at the supermarket picking veg. Now Pepper and Nutmeg get better food than I do, and it arrives at my door.",
    owner: 'James',
    pigName: 'Pepper & Nutmeg',
    location: 'Bristol',
  },
  {
    quote:
      "The Meadow Harvest Bowl is Clover's absolute favourite. She does full popcorning laps of her enclosure when she smells the herbs.",
    owner: 'Emma',
    pigName: 'Clover',
    location: 'Edinburgh',
  },
  {
    quote:
      "As a first-time guinea pig owner, knowing everything is vet-approved gives me so much peace of mind. Bramble has never been healthier.",
    owner: 'Tom',
    pigName: 'Bramble',
    location: 'Manchester',
  },
  {
    quote:
      "The packaging is beautiful and completely plastic-free. It feels like a gift arriving every week — for me and for Pickle.",
    owner: 'Aisha',
    pigName: 'Pickle',
    location: 'Oxford',
  },
  {
    quote:
      "We tried three other delivery services before Meadow & Munch. Nothing else comes close. Hazel literally rumbles with excitement.",
    owner: 'Rachel',
    pigName: 'Hazel',
    location: 'Bath',
  },
];
