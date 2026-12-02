export type Condition =
  | "open-box"
  | "like-new"
  | "tested-return"
  | "scratch-dent";

export interface Product {
  id: string;
  title: string;
  brand: string;
  category: string;
  image: string;
  retailPrice: number;
  salePrice: number;
  condition: Condition;
  stock: number;
  slug: string;
}

export interface Category {
  name: string;
  slug: string;
  image: string;
  itemCount: number;
}

export interface Testimonial {
  name: string;
  city: string;
  rating: number;
  quote: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface TrustItem {
  icon: string;
  label: string;
}

export interface HowItWorksStep {
  step: number;
  title: string;
  description: string;
  icon: string;
}

export interface ConditionGrade {
  key: Condition;
  label: string;
  description: string;
  color: string;
  badgeClass: string;
}
