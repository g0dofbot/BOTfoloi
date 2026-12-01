
import { SPRITES } from './sprites';

export default function PixelSprite({ name, size = 48, className = '', style }) {
  const sprite = SPRITES[name];
  if (!sprite) return null;

  const rows = sprite.rows;
  const cols = Math.max(...rows.map((r) => r.length));
  const height = Math.round((size * rows.length) / cols);

  return (
    <svg
      className={`sprite ${className}`}
      width={size}
      height={height}
      viewBox={`0 0 ${cols} ${rows.length}`}
      aria-hidden="true"
      focusable="false"
      style={style}
    >
      {rows.map((row, y) =>
        row.split('').map((ch, x) => {
          const fill = sprite.palette[ch];
          if (!fill) return null;
          return <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill={fill} />;
        })
      )}
    </svg>
  );
}
