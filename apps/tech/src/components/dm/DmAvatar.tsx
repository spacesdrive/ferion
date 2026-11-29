import profile from '@/data/profile';

export interface DmAvatarProps {
  // Instagram draws a gradient ring around the picture; the other apps show it plain
  ring?: string;
  size: number;
}

export default function DmAvatar({ ring, size }: DmAvatarProps) {
  return (
    <span className="shrink-0 rounded-full p-[2px]" style={{ background: ring ?? 'transparent' }}>
      <img
        src={profile.avatar}
        alt=""
        width={size}
        height={size}
        className="block rounded-full border-2 border-white object-cover"
        style={{ width: size, height: size }}
      />
    </span>
  );
}
