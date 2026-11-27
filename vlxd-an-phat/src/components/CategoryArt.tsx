import type { CategorySlug } from "@/data/catalog";

/**
 * Minh họa hình học cho danh mục/sản phẩm khi CHƯA có ảnh thật.
 * Thay bằng <Image src=...> khi có ảnh sản phẩm chính thức.
 */
const B6 = "#0A5CC2";
const B9 = "#072B5C";
const B1 = "#D6E5F8";
const AC = "#F28C28";
const W = "#FFFFFF";

function Art({ slug }: { slug: CategorySlug }) {
  switch (slug) {
    case "sat-thep":
      return (
        <g>
          {[0, 1, 2, 3, 4].map((i) => (
            <g key={i}>
              <rect x={26 + i * 6} y={40 + i * 9} width={108} height={7} rx={3.5} fill={i % 2 ? B6 : B9} />
              {Array.from({ length: 12 }).map((_, k) => (
                <path key={k} d={`M${34 + i * 6 + k * 8} ${40 + i * 9}l3 7`} stroke={B1} strokeWidth={1.2} />
              ))}
            </g>
          ))}
          <circle cx={140} cy={90} r={8} fill={AC} />
        </g>
      );
    case "xi-mang":
      return (
        <g>
          <path d="M48 38h64l6 64H42z" fill={B6} />
          <path d="M48 38h64l-4 10H52z" fill={B9} />
          <rect x={60} y={62} width={40} height={20} rx={3} fill={W} />
          <rect x={66} y={68} width={28} height={3} rx={1.5} fill={B6} />
          <rect x={66} y={74} width={18} height={3} rx={1.5} fill={AC} />
          <path d="M112 102h20l-4-34h-10z" fill={B1} />
        </g>
      );
    case "cat-da-soi":
      return (
        <g>
          <path d="M20 104 66 46l46 58z" fill={B1} />
          <path d="M70 104 104 60l40 44z" fill={B6} />
          {[[40, 96], [56, 90], [64, 98], [84, 92], [50, 80], [74, 84]].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={2.2} fill={B6} />
          ))}
          {[[98, 94], [112, 88], [120, 98], [130, 92], [106, 80]].map(([x, y], i) => (
            <rect key={i} x={x} y={y} width={6} height={5} rx={1.5} fill={B9} />
          ))}
          <circle cx={134} cy={44} r={9} fill={AC} />
        </g>
      );
    case "gach":
      return (
        <g>
          {[0, 1, 2, 3].map((r) =>
            [0, 1, 2, 3].map((c) => {
              const off = r % 2 ? 14 : 0;
              const x = 26 + c * 28 + off;
              if (x > 120) return null;
              return <rect key={`${r}-${c}`} x={x} y={38 + r * 17} width={26} height={14} rx={2} fill={(r + c) % 3 === 0 ? B9 : B6} />;
            }),
          )}
          <rect x={124} y={72} width={14} height={14} rx={2} fill={AC} />
        </g>
      );
    case "son-chong-tham":
      return (
        <g>
          <path d="M50 52h56v48a6 6 0 0 1-6 6H56a6 6 0 0 1-6-6z" fill={B6} />
          <rect x={46} y={46} width={64} height={10} rx={3} fill={B9} />
          <path d="M58 46c0-14 40-14 40 0" stroke={B9} strokeWidth={3} fill="none" />
          <rect x={58} y={68} width={40} height={18} rx={3} fill={W} />
          <rect x={64} y={74} width={22} height={6} rx={3} fill={AC} />
          <path d="M118 40h16v14h-16zM124 54v30" stroke={B9} strokeWidth={3} fill="none" />
        </g>
      );
    case "thiet-bi-ve-sinh":
      return (
        <g>
          <rect x={52} y={34} width={30} height={30} rx={4} fill={B9} />
          <path d="M44 64h62c0 18-12 28-30 28h-4c-16 0-28-10-28-28z" fill={B6} />
          <path d="M66 92h24l-4 14H70z" fill={B9} />
          <ellipse cx={76} cy={68} rx={22} ry={4} fill={B1} />
          <circle cx={128} cy={48} r={10} fill="none" stroke={B6} strokeWidth={3} />
          <path d="M128 58v34" stroke={B6} strokeWidth={3} />
          <circle cx={128} cy={48} r={3} fill={AC} />
        </g>
      );
    case "dien-nuoc":
      return (
        <g>
          <rect x={20} y={48} width={70} height={14} rx={7} fill={B6} />
          <rect x={86} y={44} width={16} height={22} rx={3} fill={B9} />
          <rect x={102} y={48} width={20} height={14} rx={2} fill={B6} />
          <rect x={108} y={62} width={14} height={40} rx={2} fill={B6} />
          <path d="M28 88c14-12 28 12 42 0s28 12 42 0" stroke={AC} strokeWidth={4} fill="none" strokeLinecap="round" />
          <circle cx={28} cy={88} r={4} fill={B9} />
        </g>
      );
    case "hoan-thien":
    default:
      return (
        <g>
          {[0, 1, 2, 3].map((i) => (
            <rect key={i} x={30 + i * 4} y={92 - i * 12} width={92} height={9} rx={2} fill={i % 2 ? B6 : B1} stroke={B6} strokeWidth={i % 2 ? 0 : 1} />
          ))}
          <path d="M122 38 138 54 106 86l-16 4 4-16z" fill={B9} />
          <path d="M126 42l8 8" stroke={AC} strokeWidth={4} />
        </g>
      );
  }
}

export function CategoryArt({ slug, label, className = "" }: { slug: CategorySlug; label?: string; className?: string }) {
  return (
    <svg viewBox="0 0 160 130" preserveAspectRatio="xMidYMid slice" className={className} role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
      <rect x="-80" y="-40" width="320" height="210" fill="#F5F7FA" />
      <rect x="-80" y="112" width="320" height="60" fill="#EEF4FC" />
      <Art slug={slug} />
    </svg>
  );
}
