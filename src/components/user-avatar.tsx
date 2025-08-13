'use client';

import Image from 'next/image';
import { cn } from '@/lib/utils';
import { memo } from 'react';

type UserAvatarProps = {
  userId: string;
  nickname: string | null;
  photoURL: string | null;
  className?: string;
};

// Simple hashing function to get a number from a string
const simpleHash = (str: string) => {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash |= 0; // Convert to 32bit integer
  }
  return Math.abs(hash);
};

const colors = [
  '#FFC107', '#FF5722', '#F44336', '#E91E63',
  '#9C27B0', '#673AB7', '#3F51B5', '#2196F3',
  '#03A9F4', '#00BCD4', '#009688', '#4CAF50',
  '#8BC34A', '#CDDC39', '#FFEB3B', '#795548',
];

const generateAvatar = (userId: string) => {
  const hash = simpleHash(userId);
  const backgroundColor = colors[hash % colors.length];
  
  const shapes = [];
  const shapeCount = 3;
  let currentHash = hash;

  for (let i = 0; i < shapeCount; i++) {
    const shapeType = currentHash % 3;
    const color = colors[(currentHash >> (5 * i)) % colors.length];
    const x = (currentHash >> (2 * i)) % 80 + 10;
    const y = (currentHash >> (3 * i)) % 80 + 10;
    const size = (currentHash >> (4 * i)) % 20 + 10;
    const rotation = (currentHash >> (i + 1)) % 360;
    
    switch (shapeType) {
      case 0: // Circle
        shapes.push(
          <circle key={i} cx={x} cy={y} r={size / 2} fill={color} opacity="0.7" />
        );
        break;
      case 1: // Rectangle
        shapes.push(
          <rect
            key={i}
            x={x - size / 2}
            y={y - size / 2}
            width={size}
            height={size}
            fill={color}
            opacity="0.7"
            transform={`rotate(${rotation} ${x} ${y})`}
          />
        );
        break;
      case 2: // Triangle
        shapes.push(
          <polygon
            key={i}
            points={`${x},${y - size / 2} ${x - size / 2},${y + size / 2} ${x + size / 2},${y + size / 2}`}
            fill={color}
            opacity="0.7"
            transform={`rotate(${rotation} ${x} ${y})`}
          />
        );
        break;
    }
    currentHash = simpleHash(currentHash.toString());
  }

  return (
    <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <rect width="100" height="100" fill={backgroundColor} />
      {shapes}
    </svg>
  );
};


const UserAvatar = memo(({ userId, nickname, photoURL, className }: UserAvatarProps) => {
  if (photoURL) {
    return (
      <Image
        src={photoURL}
        alt={nickname || 'User Avatar'}
        width={64}
        height={64}
        className={cn('rounded-full', className)}
      />
    );
  }

  if (userId) {
    return (
        <div className={cn('rounded-full overflow-hidden', className)}>
            {generateAvatar(userId)}
        </div>
    );
  }

  // Fallback for when there's no photo and no user ID (e.g., during loading)
  return (
    <div
      className={cn(
        'flex items-center justify-center rounded-full bg-muted text-muted-foreground',
        className
      )}
    >
      <span className="text-xl font-semibold">{nickname ? nickname.charAt(0).toUpperCase() : '?'}</span>
    </div>
  );
});

UserAvatar.displayName = 'UserAvatar';

export default UserAvatar;
