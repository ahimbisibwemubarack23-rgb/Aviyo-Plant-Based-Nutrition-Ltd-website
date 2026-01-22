
import { SiteContent } from './types';

export const COLORS = {
  primary: '#2D5A27', // Forest Green
  secondary: '#5D4037', // Earth Brown
  accent: '#F9F6F0', // Cream/Linen
  text: '#1F2937',
};

export const INITIAL_CONTENT: SiteContent = {
  heroTitle: "Plant-Based Milk Built for Africa",
  heroSubtitle: "Aviyo is revolutionizing Ugandan food systems through sustainable, enzyme-enhanced plant-based milk alternatives for a healthier, greener future.",
  heroImage: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=2000",
  aboutMission: "To provide affordable, enzyme-enhanced plant-based milk alternatives that improve health outcomes for the young, lactose-intolerant and hypertensive patients.",
  aboutVision: "To become Africa’s leading innovator in plant-based nutrition, creating a healthier future where sustainable food systems empower communities.",
  aboutStory: "Founded by Ahimbisibwe Mubarack, Aviyo addresses the gap in affordable protein. By sourcing raw materials from Ugandan farmers, we provide a ready market while reducing food waste through shelf-life innovation. We use food-grade enzymes like proteases and amylases to transform local crops into smooth, highly digestible, and shelf-stable nutrition.",
  aboutValues: [
    { title: "Innovation", description: "Continuously refining our enzymatic processes for better nutrition." },
    { title: "Sustainability", description: "Minimizing carbon footprint through local sourcing and aseptic packaging." },
    { title: "Integrity", description: "Transparency from farm to bottle, ensuring clinical-grade standards." },
    { title: "Community", description: "Empowering smallholder farmers across Uganda's agricultural corridors." }
  ],
  impactStats: [
    { label: "Consumers Targeted", value: "100K+" },
    { label: "Farmers Trained", value: "850+" },
    { label: "Shelf Life (Mo)", value: "6-12" },
    { label: "CO2 Reduction", value: "30%" }
  ],
  products: [
    {
      id: 'p1',
      name: 'Soya Bliss Golden Milk',
      category: 'Probiotic Blend',
      description: 'A golden soy milk blend with turmeric, ginger, and spices. Fermented with probiotic cultures to enhance curcumin bioavailability and eliminate beany flavors.',
      image: 'https://images.unsplash.com/photo-1600718374662-0483d2b9d40d?auto=format&fit=crop&q=80&w=800',
      specs: ['Antioxidant Peptides', 'Zero Refined Sugar', 'Probiotic Rich']
    },
    {
      id: 'p2',
      name: 'Soy-Cassava Nova',
      category: 'Starch-Enhanced',
      description: 'A blend of cassava and soybeans where cassava starch adds creaminess. Enzymatically hydrolyzed for natural sweetness without added sugars.',
      image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=800',
      specs: ['Creamy Viscosity', 'Culturally Relevant', 'High Digestibility']
    },
    {
      id: 'p3',
      name: 'Soy-Fortified Fusion',
      category: 'Nutrition Intervention',
      description: 'Fortified with Calcium, Vitamin D, and B12. Treated with phytase to improve mineral absorption for children and vulnerable populations.',
      image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=800',
      specs: ['Malnutrition Tool', 'Phytase Treated', 'Mineral Rich']
    }
  ],
  blogPosts: [
    {
      id: 'b1',
      title: 'Managing Hypertension with Soy Protein',
      excerpt: 'How the bioactive peptides in Aviyo drinks can support cardiovascular health in Ugandan patients.',
      content: 'Full clinical analysis on hypertension and plant nutrition...',
      author: 'Akankwasa Aston',
      date: '2024-12-01',
      image: 'https://images.unsplash.com/photo-1505576399279-565b52d4ac71?auto=format&fit=crop&q=80&w=800',
      category: 'Clinical'
    }
  ],
  careers: [
    {
      id: 'c1',
      title: 'Production Specialist',
      type: 'Full-time',
      location: 'Kampala Plant',
      description: 'Manage aseptic processing units and enzymatic treatment logs.'
    }
  ],
  gallery: [
    { id: 'g1', url: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=800', caption: 'Sourcing quality soy from local farmers' }
  ],
  // Partnership Registry initial data
  partnershipHeroTitle: "Collaborating for a Healthier Africa",
  partnershipHeroSubtitle: "Join our ecosystem of NGOs, researchers, and investors to scale sustainable plant-based nutrition solutions across the continent.",
  partnershipCategories: [
    { id: 'cat1', title: 'NGOs & Outreach', description: 'Scale community-based nutrition programs and school feeding initiatives.', iconName: 'Users' },
    { id: 'cat2', title: 'Clinical Institutions', description: 'Collaborate on product efficacy trials and specialized dietetic formulations.', iconName: 'ShieldCheck' },
    { id: 'cat3', title: 'Impact Investors', description: 'Fuel the expansion of our enzyme-treatment facilities and regional supply chains.', iconName: 'TrendingUp' }
  ],
  // New Initial Data
  contactEmail: "info@aviyo.com",
  contactPhone: "+256 700 850 000",
  contactAddress: "Plot 12, Enterprise Road, Kampala, Uganda",
  footerDescription: "Scaling clinical plant-based nutrition for a healthy East Africa through enzyme-enhanced innovation."
};
