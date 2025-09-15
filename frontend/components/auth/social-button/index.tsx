import { Button } from "@/components/ui/button";

export const SocialButton: React.FC<{
  label: string;
  icon: React.ReactNode;
}> = ({ label, icon }) => (
  <Button className="w-full h-12 justify-start bg-white/95 text-black rounded-lg shadow-sm">
    <span className="mr-3">{icon}</span>
    <span className="flex-1 text-left">{label}</span>
  </Button>
);
