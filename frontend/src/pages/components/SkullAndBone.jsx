import { Skull, Bone } from "lucide-react";

export function SkullAndBones() {
  return (
    <span className="inline-flex items-center gap-1">
      <Skull size={20} />
      <Bone size={20} />
    </span>
  );
}
