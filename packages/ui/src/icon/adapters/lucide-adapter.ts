import {
  House,
  Utensils,
  Coffee,
  ShoppingBag,
  CarFront,
  HeartPulse,
  GraduationCap,
  Gamepad2,
  Wallet,
  Banknote,
  ArrowLeft,
  ArrowRight,
  Mail,
  Phone,
  EyeOff,
  Eye,
} from 'lucide-react';
import type { IconComponent, IconName } from '../icon-types';

export const lucideIcons = {
  back: ArrowLeft,
  forward: ArrowRight,
  food: Utensils,
  drink: Coffee,
  shopping: ShoppingBag,
  transport: CarFront,
  health: HeartPulse,
  education: GraduationCap,
  entertainment: Gamepad2,
  housing: House,
  salary: Banknote,
  wallet: Wallet,

  email: Mail,
  phone: Phone,
  'eye-off': EyeOff,
  eye: Eye,
} satisfies Record<IconName, IconComponent>;
