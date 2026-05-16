import { Sparkles, Wrench, PlugZap, Fan, Paintbrush, ShieldCheck, Hammer, Menu, X, MessageCircle, Send, Phone, MapPin, ArrowRight, Bot, UserRound, Download, LogOut, Filter, Save, Eye, Home } from 'lucide-react';

const icons = { Sparkles, Wrench, PlugZap, Fan, Paintbrush, ShieldCheck, Hammer, Menu, X, MessageCircle, Send, Phone, MapPin, ArrowRight, Bot, UserRound, Download, LogOut, Filter, Save, Eye, Home };

export default function Icon({ name, className = 'h-5 w-5' }) {
  const Component = icons[name] || ShieldCheck;
  return <Component className={className} aria-hidden="true" />;
}
