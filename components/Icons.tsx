type P = { size?: number };
const base = (size: number) => ({ width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true });

export const Chevron = ({ size = 18 }: P) => <svg {...base(size)}><path d="m6 9 6 6 6-6" /></svg>;
export const Check = ({ size = 16 }: P) => <svg {...base(size)}><path d="m5 12 5 5 9-10" /></svg>;
export const Arrow = ({ size = 18 }: P) => <svg {...base(size)}><path d="M5 12h14M13 6l6 6-6 6" /></svg>;
export const ArrowUR = ({ size = 18 }: P) => <svg {...base(size)}><path d="M7 17 17 7M8 7h9v9" /></svg>;
export const Left = ({ size = 20 }: P) => <svg {...base(size)}><path d="M19 12H5M11 6l-6 6 6 6" /></svg>;
export const Flute = ({ size = 34 }: P) => <svg {...base(size)}><path d="M3 18 18 4l2 2L6 20Z" /><circle cx="9" cy="14" r=".6" /><circle cx="11.5" cy="11.5" r=".6" /><circle cx="14" cy="9" r=".6" /><path d="M5 19l-1 3" /></svg>;
export const Pot = ({ size = 34 }: P) => <svg {...base(size)}><path d="M8 5h8M9 5c0 2-4 3-4 8a7 7 0 0 0 14 0c0-5-4-6-4-8" /><path d="M6 11h12" /><path d="M12 2v3" /></svg>;
export const Mountain = ({ size = 34 }: P) => <svg {...base(size)}><path d="M2 20 9 7l4 7 3-4 6 10Z" /><path d="M9 7v-3l2 1" /><path d="M7 20c2-2 4-2 6 0" /></svg>;
export const Circle = ({ size = 34 }: P) => <svg {...base(size)}><circle cx="12" cy="12" r="8" /><circle cx="12" cy="12" r="3" />{[0, 60, 120, 180, 240, 300].map((a) => <circle key={a} cx={12 + 8 * Math.cos((a * Math.PI) / 180)} cy={12 + 8 * Math.sin((a * Math.PI) / 180)} r="1.4" />)}</svg>;
export const Phone = ({ size = 18 }: P) => <svg {...base(size)}><path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2" /></svg>;
