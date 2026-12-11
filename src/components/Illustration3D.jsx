import Tilt3D from "./Tilt3D";

export default function Illustration3D({ variant, className = "w-28 h-28" }) {
  return (
    <Tilt3D maxTilt={7} className={className}>
      <div className="w-full h-full rounded-2xl overflow-hidden border border-[var(--border-main)] bg-[var(--bg-elevated)] shadow-xs">
        {variant === "projects" && <Projects3D />}
        {variant === "experience" && <Experience3D />}
        {variant === "skills" && <Skills3D />}
        {variant === "education" && <Education3D />}
        {variant === "contact" && <Contact3D />}
      </div>
    </Tilt3D>
  );
}

function Projects3D() {
  return (
    <svg viewBox="0 0 220 220" className="w-full h-full block" fill="none">
      <defs>
        <linearGradient id="projBg" x1="0" y1="0" x2="220" y2="220" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F3F8F5" />
          <stop offset="100%" stopColor="#E4F0E9" />
        </linearGradient>
        <radialGradient id="projShadow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#2F6657" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#2F6657" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="ceramicCard" x1="35" y1="45" x2="180" y2="165" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="65%" stopColor="#F6F7F6" />
          <stop offset="100%" stopColor="#E2E6E4" />
        </linearGradient>
        <linearGradient id="blueBlock" x1="60" y1="60" x2="150" y2="130" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#4A8A77" />
          <stop offset="55%" stopColor="#2F6657" />
          <stop offset="100%" stopColor="#214B40" />
        </linearGradient>
        <radialGradient id="violetOrb" cx="32%" cy="28%" r="72%">
          <stop offset="0%" stopColor="#859691" />
          <stop offset="55%" stopColor="#4A5552" />
          <stop offset="100%" stopColor="#2F3735" />
        </radialGradient>
      </defs>

      <rect width="220" height="220" fill="url(#projBg)" className="dark:hidden" />
      <rect width="220" height="220" className="hidden dark:block fill-[#131419]" />
      <ellipse cx="110" cy="182" rx="68" ry="15" fill="url(#projShadow)" />

      <g transform="translate(8, -10) rotate(-6 110 110)">
        <rect x="44" y="54" width="128" height="96" rx="22" fill="#D5DDF0" />
        <rect x="42" y="50" width="128" height="96" rx="22" fill="url(#ceramicCard)" stroke="#FFFFFF" strokeWidth="1.5" />
      </g>

      <g>
        <rect x="40" y="68" width="136" height="100" rx="24" fill="#C7D2E8" />
        <rect x="38" y="62" width="136" height="100" rx="24" fill="url(#ceramicCard)" stroke="#FFFFFF" strokeWidth="2" />

        <circle cx="58" cy="80" r="4.5" fill="url(#violetOrb)" />
        <circle cx="72" cy="80" r="4.5" fill="url(#blueBlock)" />
        <rect x="86" y="76" width="66" height="8" rx="4" fill="#E3E7F2" />

        <rect x="54" y="98" width="58" height="24" rx="8" fill="#1D4ED8" opacity="0.2" transform="translate(0, 3)" />
        <rect x="54" y="98" width="58" height="24" rx="8" fill="url(#blueBlock)" />

        <rect x="120" y="98" width="38" height="46" rx="10" fill="#D8DFEE" transform="translate(0, 3)" />
        <rect x="120" y="98" width="38" height="46" rx="10" fill="#F8FAFF" stroke="#FFFFFF" strokeWidth="1.2" />

        <rect x="54" y="129" width="26" height="15" rx="6" fill="#E2E6F2" />
        <rect x="86" y="129" width="26" height="15" rx="6" fill="#E2E6F2" />
      </g>

      <circle cx="164" cy="146" r="24" fill="#3730A3" opacity="0.22" transform="translate(0, 4)" />
      <circle cx="164" cy="144" r="23" fill="url(#violetOrb)" />
      <path d="M158 136.5L173 144L158 151.5V136.5Z" fill="#FFFFFF" />
    </svg>
  );
}

function Experience3D() {
  return (
    <svg viewBox="0 0 220 220" className="w-full h-full block" fill="none">
      <defs>
        <linearGradient id="expBg" x1="0" y1="0" x2="220" y2="220" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F5F3FF" />
          <stop offset="100%" stopColor="#E9E5FF" />
        </linearGradient>
        <radialGradient id="expShadow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#4F46E5" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#4F46E5" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="caseBody" x1="40" y1="72" x2="176" y2="174" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#60A5FA" />
          <stop offset="55%" stopColor="#2563EB" />
          <stop offset="100%" stopColor="#1E40AF" />
        </linearGradient>
        <linearGradient id="caseFlap" x1="42" y1="74" x2="176" y2="132" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#93C5FD" />
          <stop offset="100%" stopColor="#3B82F6" />
        </linearGradient>
        <radialGradient id="claspViolet" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#C7D2FE" />
          <stop offset="55%" stopColor="#6366F1" />
          <stop offset="100%" stopColor="#4338CA" />
        </radialGradient>
        <linearGradient id="ceramicHandle" x1="84" y1="48" x2="136" y2="78" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#DCE2F0" />
        </linearGradient>
      </defs>

      <rect width="220" height="220" fill="url(#expBg)" className="dark:hidden" />
      <rect width="220" height="220" className="hidden dark:block fill-[#15141A]" />
      <ellipse cx="110" cy="184" rx="68" ry="14" fill="url(#expShadow)" />

      <path
        d="M84 78V62C84 54.8 89.8 49 97 49H123C130.2 49 136 54.8 136 62V78"
        stroke="url(#ceramicHandle)"
        strokeWidth="12"
        strokeLinecap="round"
      />

      <rect x="42" y="82" width="136" height="94" rx="26" fill="#1E3A8A" />
      <rect x="40" y="74" width="136" height="94" rx="26" fill="url(#caseBody)" stroke="#93C5FD" strokeOpacity="0.5" strokeWidth="1.5" />

      <path
        d="M40 100C40 85.6 51.6 74 66 74H150C164.4 74 176 85.6 176 100V110C176 121 167 130 156 130H60C49 130 40 121 40 110V100Z"
        fill="url(#caseFlap)"
      />

      <rect x="93" y="114" width="30" height="32" rx="11" fill="#312E81" opacity="0.28" transform="translate(0, 4)" />
      <rect x="93" y="112" width="30" height="32" rx="11" fill="url(#claspViolet)" stroke="#E0E7FF" strokeWidth="1.2" />
      <circle cx="108" cy="128" r="4" fill="#FFFFFF" />

      <circle cx="174" cy="58" r="10" fill="url(#claspViolet)" />
      <circle cx="44" cy="60" r="7" fill="#FFFFFF" opacity="0.9" />
    </svg>
  );
}

function Skills3D() {
  return (
    <svg viewBox="0 0 220 220" className="w-full h-full block" fill="none">
      <defs>
        <linearGradient id="skillBg" x1="0" y1="0" x2="220" y2="220" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F3F7F5" />
          <stop offset="100%" stopColor="#E5EFEA" />
        </linearGradient>
        <radialGradient id="skillShadow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#2F6657" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#2F6657" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="layerBottom" x1="48" y1="120" x2="172" y2="176" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#94A39E" />
          <stop offset="100%" stopColor="#5D6B67" />
        </linearGradient>
        <linearGradient id="layerMid" x1="48" y1="90" x2="172" y2="146" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#6E9E8F" />
          <stop offset="100%" stopColor="#3F7263" />
        </linearGradient>
        <linearGradient id="layerTop" x1="48" y1="54" x2="172" y2="112" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#4A8A77" />
          <stop offset="100%" stopColor="#2F6657" />
        </linearGradient>
        <radialGradient id="skillOrb" cx="32%" cy="28%" r="70%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="60%" stopColor="#DCE6E2" />
          <stop offset="100%" stopColor="#8AA39B" />
        </radialGradient>
      </defs>

      <rect width="220" height="220" fill="url(#skillBg)" className="dark:hidden" />
      <rect width="220" height="220" className="hidden dark:block fill-[#121518]" />
      <ellipse cx="110" cy="184" rx="64" ry="14" fill="url(#skillShadow)" />

      <g transform="translate(0, 32)">
        <path d="M110 92L168 120L110 148L52 120Z" fill="#0369A1" transform="translate(0, 8)" />
        <path d="M110 92L168 120L110 148L52 120Z" fill="url(#layerBottom)" stroke="#BAE6FD" strokeWidth="1.4" strokeLinejoin="round" />
      </g>

      <g transform="translate(0, 2)">
        <path d="M110 86L168 114L110 142L52 114Z" fill="#4338CA" transform="translate(0, 8)" />
        <path d="M110 86L168 114L110 142L52 114Z" fill="url(#layerMid)" stroke="#C7D2FE" strokeWidth="1.4" strokeLinejoin="round" />
      </g>

      <g transform="translate(0, -28)">
        <path d="M110 80L168 108L110 136L52 108Z" fill="#1D4ED8" transform="translate(0, 8)" />
        <path d="M110 80L168 108L110 136L52 108Z" fill="url(#layerTop)" stroke="#BFDBFE" strokeWidth="1.5" strokeLinejoin="round" />
      </g>

      <circle cx="110" cy="68" r="15" fill="#1E3A8A" opacity="0.22" transform="translate(0, 6)" />
      <circle cx="110" cy="64" r="15" fill="url(#skillOrb)" />
    </svg>
  );
}

function Education3D() {
  return (
    <svg viewBox="0 0 220 220" className="w-full h-full block" fill="none">
      <defs>
        <linearGradient id="eduBg" x1="0" y1="0" x2="220" y2="220" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F3F8F5" />
          <stop offset="100%" stopColor="#E4EFE8" />
        </linearGradient>
        <radialGradient id="eduShadow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#2F6657" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#2F6657" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="capTop" x1="40" y1="54" x2="180" y2="118" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#4A8A77" />
          <stop offset="100%" stopColor="#2F6657" />
        </linearGradient>
        <linearGradient id="capBase" x1="72" y1="100" x2="148" y2="146" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#3B7463" />
          <stop offset="100%" stopColor="#224A3F" />
        </linearGradient>
        <linearGradient id="scrollCeramic" x1="56" y1="142" x2="164" y2="174" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#DDE3E0" />
        </linearGradient>
        <radialGradient id="tasselViolet" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#94A39E" />
          <stop offset="60%" stopColor="#4A5552" />
          <stop offset="100%" stopColor="#2F3735" />
        </radialGradient>
      </defs>

      <rect width="220" height="220" fill="url(#eduBg)" className="dark:hidden" />
      <rect width="220" height="220" className="hidden dark:block fill-[#131419]" />
      <ellipse cx="110" cy="184" rx="64" ry="13" fill="url(#eduShadow)" />

      <rect x="60" y="144" width="100" height="26" rx="13" fill="#CBD5E8" transform="translate(0, 4)" />
      <rect x="60" y="142" width="100" height="26" rx="13" fill="url(#scrollCeramic)" stroke="#FFFFFF" strokeWidth="1.5" />
      <rect x="103" y="140" width="14" height="30" rx="5" fill="url(#tasselViolet)" />

      <path
        d="M72 96V122C72 130.5 89 137 110 137C131 137 148 130.5 148 122V96H72Z"
        fill="url(#capBase)"
      />

      <path d="M110 56L178 86L110 116L42 86Z" fill="#1E3A8A" transform="translate(0, 6)" />
      <path
        d="M110 52L178 82L110 112L42 82Z"
        fill="url(#capTop)"
        stroke="#BFDBFE"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />

      <path d="M110 82L162 94V122" stroke="#6366F1" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="110" cy="82" r="5" fill="url(#tasselViolet)" />
      <circle cx="162" cy="126" r="8" fill="url(#tasselViolet)" />
    </svg>
  );
}

function Contact3D() {
  return (
    <svg viewBox="0 0 220 220" className="w-full h-full block" fill="none">
      <defs>
        <linearGradient id="cntBg" x1="0" y1="0" x2="220" y2="220" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F4F8F6" />
          <stop offset="100%" stopColor="#E6EFEA" />
        </linearGradient>
        <radialGradient id="cntShadow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#2F6657" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#2F6657" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="envBody" x1="40" y1="86" x2="176" y2="174" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="70%" stopColor="#F5F7F6" />
          <stop offset="100%" stopColor="#DCE2DF" />
        </linearGradient>
        <linearGradient id="planeViolet" x1="100" y1="44" x2="180" y2="108" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#7C8D87" />
          <stop offset="55%" stopColor="#4A5552" />
          <stop offset="100%" stopColor="#2E3634" />
        </linearGradient>
        <linearGradient id="sealBlue" x1="94" y1="116" x2="126" y2="148" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#4A8A77" />
          <stop offset="100%" stopColor="#2F6657" />
        </linearGradient>
      </defs>

      <rect width="220" height="220" fill="url(#cntBg)" className="dark:hidden" />
      <rect width="220" height="220" className="hidden dark:block fill-[#141417]" />
      <ellipse cx="108" cy="184" rx="68" ry="13" fill="url(#cntShadow)" />

      <rect x="38" y="92" width="134" height="84" rx="22" fill="#CBD4E6" transform="translate(0, 5)" />
      <rect x="38" y="88" width="134" height="84" rx="22" fill="url(#envBody)" stroke="#FFFFFF" strokeWidth="2" />
      <path
        d="M46 96L105 138L164 96"
        stroke="#DAE1F0"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <circle cx="105" cy="136" r="14" fill="#1E3A8A" opacity="0.22" transform="translate(0, 3)" />
      <circle cx="105" cy="134" r="14" fill="url(#sealBlue)" />
      <path d="M99 134.5L103.2 138.5L111.5 130" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />

      <g transform="translate(6, -6)">
        <path
          d="M112 72L178 46L156 104L138 86L112 72Z"
          fill="#312E81"
          opacity="0.2"
          transform="translate(0, 6)"
        />
        <path
          d="M112 68L178 42L156 100L138 82L112 68Z"
          fill="url(#planeViolet)"
          stroke="#E0E7FF"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <path d="M178 42L138 82L141 96L149 88" fill="#4338CA" opacity="0.55" />
      </g>
    </svg>
  );
}
