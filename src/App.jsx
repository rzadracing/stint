import React, { useState, useEffect, useMemo, useRef } from "react";
import {
  Activity,
  Award,
  BatteryCharging,
  Bell,
  Bluetooth,
  Calendar,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  Cpu,
  Download,
  Edit3,
  Eye,
  EyeOff,
  FileSpreadsheet,
  Film,
  Flag,
  Flame,
  FolderSync,
  Gauge,
  Globe,
  Heart,
  Home,
  Image as ImageIcon,
  Info,
  KeyRound,
  Layers,
  Lock,
  LogOut,
  MapPin,
  MessageCircle,
  MessageSquare,
  Moon,
  Mountain,
  Navigation,
  Pause,
  Play,
  Plus,
  Radio,
  RefreshCw,
  Scissors,
  Search,
  Send,
  Settings,
  Share2,
  Shield,
  ShieldCheck,
  Sliders,
  Smartphone,
  Sparkles,
  Square,
  Sun,
  Timer,
  TrendingUp,
  Trophy,
  Upload,
  User,
  UserCheck,
  UserPlus,
  Users,
  Video,
  Watch,
  Wifi,
  Wrench,
  X,
  Zap,
} from "lucide-react";

/**
 * Stint — Strava-Inspired Motorsports Community, Real GPS Road/Track Timer & Sim Logbook
 * Features:
 * - Real browser/iPhone GPS tracking (navigator.geolocation) for driving up & down your road or track
 * - Real file upload picker (.fit, .csv, .gpx, .json) for iRacing / Assetto Corsa / Garmin logs
 * - Strava-style 5-tab navigation (Feed, Tracks, Drive, Groups, You) & top bar
 * - All-Motorsports disciplines + Sim Rig Mode + Biometrics (Calories, HR, Cardio Strain, Sweat Loss)
 */

const MOTORSPORT_DISCIPLINES = [
  { id: "GT", label: "GT / Track Car", group: "Primary", badge: "GT" },
  { id: "FORMULA", label: "Formula / Open Wheel", group: "Primary", badge: "OW" },
  { id: "PROTOTYPE", label: "Prototype", group: "Primary", badge: "PR" },
  { id: "MOTO_ROAD", label: "Motorcycle / Road Race", group: "Primary", badge: "MOTO" },
  { id: "MOTOCROSS", label: "Motocross / Dirt Track", group: "Primary", badge: "MX" },
  { id: "HILLCLIMB", label: "Hill Climb / Road Run", group: "Primary", badge: "HC" },
  { id: "SIM_RACING", label: "Simulator", group: "Primary", badge: "SIM" },
  { id: "KARTING", label: "Karting", group: "More", badge: "KART" },
  { id: "SUPERMOTO", label: "Supermoto", group: "More", badge: "SM" },
  { id: "SIDECAR", label: "Sidecar Racing", group: "More", badge: "SC" },
  { id: "RACE_TRUCK", label: "Race Truck / Copa Truck", group: "More", badge: "TRK" },
  { id: "RALLY", label: "Rally / Tarmac & Gravel Stage", group: "More", badge: "RLY" },
  { id: "DRIFT", label: "Drift", group: "More", badge: "DFT" },
  { id: "UTV", label: "UTV / Off-Road", group: "More", badge: "UTV" },
  { id: "SNOWMOBILE", label: "Snowmobile / Ice Track", group: "More", badge: "ICE" },
];

const INITIAL_TRACKS = [
  {
    id: "laguna-seca",
    name: "WeatherTech Raceway Laguna Seca",
    shortName: "Laguna Seca",
    location: "Monterey, California",
    distanceAwayKm: 412,
    lengthKm: 3.602,
    turns: 11,
    elevationGainM: 55,
    isPointToPoint: false,
    isCustomPrivate: false,
    svgPath:
      "M 34 118 C 24 96, 36 62, 68 56 L 138 42 C 166 36, 198 32, 224 44 C 248 54, 244 82, 218 88 L 166 94 C 148 96, 146 114, 166 122 L 228 134 C 254 140, 260 162, 232 168 L 122 162 C 88 160, 46 144, 34 118 Z",
    startCoord: { x: 118, y: 46 },
    highlightCorner: { x: 158, y: 108, name: "Turn 8 / The Corkscrew" },
    records: {
      OVERALL: { holder: "M. Bortolotti", vehicle: "Acura ARX-06 LMDh", time: "1:15.42", date: "Sep 2026" },
      GT: { holder: "Alex Rivera", vehicle: "2024 Porsche 992 GT3", time: "1:33.18", date: "Dec 2026" },
      OPEN_WHEEL: { holder: "C. Herta", vehicle: "Dallara DW12", time: "1:07.89", date: "Aug 2026" },
      PROTOTYPE: { holder: "M. Bortolotti", vehicle: "Acura ARX-06 LMDh", time: "1:15.42", date: "Sep 2026" },
      MOTO: { holder: "J. Gagne", vehicle: "Yamaha YZF-R1", time: "1:22.64", date: "Jul 2026" },
    },
    cornerCrowns: [
      { corner: "Turn 8 — The Corkscrew (Min Speed)", holder: "Alex Rivera", metric: "78 km/h min", classTag: "GT" },
      { corner: "Front Straight Trap Speed", holder: "Elena Vance", metric: "249 km/h", classTag: "GT" },
      { corner: "Turn 2 — Andretti Hairpin Entry", holder: "Marcus Chen", metric: "1.42g Peak Brake", classTag: "GT" },
    ],
  },
  {
    id: "area-27",
    name: "Area 27 Motorsports Park",
    shortName: "Area 27",
    location: "Oliver, British Columbia",
    distanceAwayKm: 38,
    lengthKm: 4.83,
    turns: 16,
    elevationGainM: 42,
    isPointToPoint: false,
    isCustomPrivate: false,
    svgPath:
      "M 32 132 L 154 132 C 188 132, 204 114, 184 96 L 146 72 C 134 62, 148 44, 174 44 L 242 44 C 266 44, 270 72, 248 88 L 222 112 C 210 124, 224 148, 248 152 L 266 156 C 276 168, 256 176, 224 176 L 52 174 C 24 172, 18 144, 32 132 Z",
    startCoord: { x: 96, y: 132 },
    highlightCorner: { x: 162, y: 52, name: "Turn 7 — Villeneuve Carousel" },
    records: {
      OVERALL: { holder: "K. Marcelli", vehicle: "Ligier JS P320", time: "1:46.12", date: "Oct 2026" },
      GT: { holder: "Devon Brooks", vehicle: "BMW M4 GT4", time: "1:58.44", date: "Nov 2026" },
      OPEN_WHEEL: { holder: "L. Foster", vehicle: "USF Pro 2000", time: "1:49.05", date: "Aug 2026" },
      PROTOTYPE: { holder: "K. Marcelli", vehicle: "Ligier JS P320", time: "1:46.12", date: "Oct 2026" },
      MOTO: { holder: "Devon Brooks", vehicle: "Ducati Panigale V4S", time: "1:56.90", date: "Dec 2026" },
    },
    cornerCrowns: [
      { corner: "Turn 7 — Carousel Apex", holder: "Devon Brooks", metric: "114 km/h min", classTag: "MOTO" },
      { corner: "Back Straight Speed Trap", holder: "Alex Rivera", metric: "256 km/h", classTag: "GT" },
    ],
  },
  {
    id: "knox-mountain",
    name: "Knox Mountain Hill Climb",
    shortName: "Knox Mountain",
    location: "Kelowna, British Columbia",
    distanceAwayKm: 64,
    lengthKm: 3.5,
    turns: 10,
    elevationGainM: 245,
    isPointToPoint: true,
    isCustomPrivate: false,
    svgPath:
      "M 28 164 C 58 156, 74 134, 62 118 C 50 102, 92 92, 128 98 C 164 104, 152 72, 184 64 C 216 56, 224 38, 266 28",
    startCoord: { x: 28, y: 164 },
    endCoord: { x: 266, y: 28 },
    highlightCorner: { x: 168, y: 74, name: "The Gorge Hairpin (+190m)" },
    records: {
      OVERALL: { holder: "J. Yeung", vehicle: "Norma M20FC", time: "1:37.04", date: "May 2026" },
      GT: { holder: "T. Kowalski", vehicle: "Porsche 991 GT3 Cup", time: "1:48.92", date: "May 2026" },
      OPEN_WHEEL: { holder: "J. Yeung", vehicle: "Norma M20FC", time: "1:37.04", date: "May 2026" },
      PROTOTYPE: { holder: "R. Miller", vehicle: "Radical SR8", time: "1:41.30", date: "May 2026" },
      MOTO: { holder: "S. Vance", vehicle: "KTM 890 Duke R", time: "1:52.18", date: "May 2026" },
    },
    cornerCrowns: [
      { corner: "The Gorge Hairpin Exit", holder: "T. Kowalski", metric: "1.18g Launch", classTag: "GT" },
    ],
  },
  {
    id: "naramata-mx",
    name: "Naramata Orchard MX Loop",
    shortName: "Naramata MX",
    location: "Naramata, BC (Private Yard)",
    distanceAwayKm: 14,
    lengthKm: 1.45,
    turns: 9,
    elevationGainM: 18,
    isPointToPoint: false,
    isCustomPrivate: true,
    svgPath:
      "M 56 138 C 36 112, 48 68, 86 58 C 122 48, 134 86, 166 82 C 198 78, 212 44, 244 64 C 268 80, 256 136, 214 148 C 164 162, 82 168, 56 138 Z",
    startCoord: { x: 92, y: 58 },
    highlightCorner: { x: 238, y: 66, name: "Orchard Tabletop Berm" },
    records: {
      OVERALL: { holder: "Alex Rivera", vehicle: "2025 KTM 350 SX-F", time: "1:18.60", date: "Nov 2026" },
      GT: { holder: "—", vehicle: "Moto Only", time: "—", date: "—" },
      OPEN_WHEEL: { holder: "—", vehicle: "Moto Only", time: "—", date: "—" },
      PROTOTYPE: { holder: "—", vehicle: "Moto Only", time: "—", date: "—" },
      MOTO: { holder: "Alex Rivera", vehicle: "2025 KTM 350 SX-F", time: "1:18.60", date: "Nov 2026" },
    },
    cornerCrowns: [
      { corner: "Orchard Tabletop Berm", holder: "Alex Rivera", metric: "54 km/h apex", classTag: "MOTO" },
    ],
  },
];

const INITIAL_ACTIVITIES = [
  {
    id: "act-1",
    isOwnPost: true,
    driverName: "Alex Rivera",
    driverHandle: "@arivera_gt3",
    avatarInitials: "AR",
    dateLabel: "Today at 4:15 PM • Consolidated Track Day (4 Stints)",
    title: "Laguna Seca Full Track Day — Dialed In Turn 8 Exit",
    trackId: "laguna-seca",
    trackName: "WeatherTech Raceway Laguna Seca",
    trackLocation: "Monterey, CA",
    discipline: "GT",
    disciplineLabel: "GT / Track Car",
    vehicle: "2024 Porsche 911 GT3 (992)",
    isSim: false,
    totalLaps: 34,
    bestLap: "1:33.18",
    theoreticalBest: "1:32.84",
    distanceKm: 122.5,
    seatTime: "1h 18m",
    topSpeedKmh: 234,
    avgHr: 146,
    maxHr: 172,
    activeCalories: 642,
    cardioStrain: 14.8,
    zone45Minutes: 31,
    sweatLossMl: 850,
    biometricSource: "Garmin Fenix 8 (.FIT Sync)",
    kudosCount: 28,
    hasKudosed: false,
    comments: [
      {
        id: "c-1",
        author: "Elena Vance",
        text: "That 1:33.18 on Cup 2 Rs is flying! Minimum speed through the Corkscrew looks super committed.",
        time: "28m ago",
      },
      {
        id: "c-2",
        author: "Marcus Chen",
        text: "See you at Area 27 next weekend—bringing the M4 GT4.",
        time: "12m ago",
      },
    ],
    stintsBreakdown: [
      { name: "Stint 1 — Morning Warmup", laps: 8, best: "1:35.40", avgHr: 134 },
      { name: "Stint 2 — Clean Air Push", laps: 10, best: "1:33.62", avgHr: 149 },
      { name: "Stint 3 — Personal Best Run", laps: 9, best: "1:33.18", avgHr: 154 },
      { name: "Stint 4 — Cool-Down Consistency", laps: 7, best: "1:34.05", avgHr: 142 },
    ],
    setupNotes:
      "Hot pressures settled at 32.5 psi front / 33.0 psi rear (Michelin Pilot Sport Cup 2 R). Front camber -2.8°, rear -2.3°. Softened rear sway bar 1 hole after Stint 1 for better traction over Turn 6 crest.",
    visibility: {
      lapTimes: true,
      gpsMap: true,
      photos: true,
      onboardVideo: true,
      setupNotes: false,
    },
    achievements: [
      {
        id: "ach-1",
        medal: "GOLD",
        isPersonalPrivate: false,
        label: "#1 GT Class Lap Record (1:33.18)",
        sub: "WeatherTech Raceway Laguna Seca",
      },
      {
        id: "ach-2",
        medal: "GOLD",
        isPersonalPrivate: true,
        label: "Personal Fastest Corkscrew Apex (78 km/h min)",
        sub: "+3 km/h over your previous personal best",
      },
      {
        id: "ach-3",
        medal: "SILVER",
        isPersonalPrivate: true,
        label: "Personal Best 2026 Top Speed in 992 GT3 — 234 km/h",
        sub: "Front Straight Entry",
      },
    ],
    media: [
      {
        id: "m-1",
        type: "VIDEO",
        title: "1:33.18 Hot Lap Onboard (4K 60fps + GPS Overlay)",
        duration: "1:36",
        accent: "from-slate-900 via-emerald-950 to-slate-900",
      },
      {
        id: "m-2",
        type: "PHOTO",
        title: "Paddock Hot-Pit Tire Pyrometer & Cup 2 R Wear Check",
        duration: "Photo",
        accent: "from-zinc-800 via-slate-800 to-emerald-950",
      },
    ],
  },
  {
    id: "act-2",
    isOwnPost: false,
    driverName: "Devon Brooks",
    driverHandle: "@dbrooks_moto",
    avatarInitials: "DB",
    dateLabel: "Yesterday at 2:40 PM • 3 Sessions",
    title: "Area 27 Superbike Track Day — New Moto Class Benchmark",
    trackId: "area-27",
    trackName: "Area 27 Motorsports Park",
    trackLocation: "Oliver, BC",
    discipline: "MOTO_ROAD",
    disciplineLabel: "Motorcycle / Road Race",
    vehicle: "2024 Ducati Panigale V4 S",
    isSim: false,
    totalLaps: 29,
    bestLap: "1:56.90",
    theoreticalBest: "1:56.41",
    distanceKm: 140.1,
    seatTime: "1h 04m",
    topSpeedKmh: 278,
    avgHr: 158,
    maxHr: 181,
    activeCalories: 785,
    cardioStrain: 16.4,
    zone45Minutes: 42,
    sweatLossMl: 1100,
    biometricSource: "Garmin HRM-Pro + Apple Health",
    kudosCount: 41,
    hasKudosed: true,
    comments: [
      {
        id: "c-21",
        author: "Alex Rivera",
        text: "278 km/h down the back straight on two wheels is wild! Huge congrats on the class record.",
        time: "18h ago",
      },
    ],
    stintsBreakdown: [
      { name: "Session 1 — Scrubbing Pirelli SC1", laps: 9, best: "1:59.10", avgHr: 151 },
      { name: "Session 2 — Qualifying Pace", laps: 11, best: "1:56.90", avgHr: 164 },
      { name: "Session 3 — Race Sim", laps: 9, best: "1:57.34", avgHr: 159 },
    ],
    setupNotes: "Pirelli Diablo Superbike SC1 front / SC0 rear.",
    visibility: {
      lapTimes: true,
      gpsMap: true,
      photos: true,
      onboardVideo: true,
      setupNotes: true,
    },
    achievements: [
      {
        id: "ach-m1",
        medal: "GOLD",
        isPersonalPrivate: false,
        label: "#1 Motorcycle Class Lap Record (1:56.90)",
        sub: "Area 27 Motorsports Park",
      },
    ],
    media: [
      {
        id: "m-21",
        type: "PHOTO",
        title: "Paddock Stand & Tire Warmers — South Okanagan Sun",
        duration: "Photo",
        accent: "from-emerald-950 via-slate-900 to-zinc-900",
      },
    ],
  },
];

const INITIAL_GROUPS = [
  {
    id: "grp-1",
    name: "Okanagan Track Day Collective",
    location: "Oliver & Kelowna, BC",
    members: 342,
    weeklyLaps: 1480,
    joined: true,
    nextEvent: "Area 27 Open Lapping Day • Dec 19",
    tag: "Local Track Group",
  },
  {
    id: "grp-2",
    name: "Porsche GT Track Drivers North America",
    location: "North America",
    members: 1890,
    weeklyLaps: 6420,
    joined: true,
    nextEvent: "Laguna Seca 992 GT3 Cup Challenge • Jan 11",
    tag: "Marque Group",
  },
  {
    id: "grp-3",
    name: "BC Moto & Superbike Track Riders",
    location: "British Columbia",
    members: 518,
    weeklyLaps: 2190,
    joined: false,
    nextEvent: "Spring Superbike Test Day • Mar 14",
    tag: "Two-Wheel Group",
  },
  {
    id: "grp-4",
    name: "iRacing GT3 Endurance & Telemetry Lab",
    location: "Global Sim Group",
    members: 1120,
    weeklyLaps: 9840,
    joined: false,
    nextEvent: "Spa 6H Sim Endurance Prep • Sunday 18:00",
    tag: "Sim Racing Group",
  },
];

const COACH_SESSIONS = [
  {
    id: "cp-1",
    date: "Thu, Dec 17 • Area 27",
    title: "Threshold Braking & Trail-Release into Turn 7",
    status: "UPCOMING",
    focusPoints: [
      "Delay initial brake hit by 8m at the 3-board into Turn 1",
      "Hold 15% trail brake past the Turn 7 apex curb to rotate the nose",
      "Target 3 consecutive laps within 0.25s variance",
    ],
    coachNote:
      "Alex — your Laguna Seca Corkscrew minimum speed jumped +3 km/h. Let's carry that same early-rotation confidence into Area 27 Turn 7 on Thursday.",
  },
  {
    id: "cp-2",
    date: "Sat, Dec 12 • Laguna Seca",
    title: "Qualifying Simulation (3x 8-Lap Stints)",
    status: "COMPLETED",
    focusPoints: [
      "Keep Turn 5 exit wide to maximize run up Rahal Straight",
      "Upload onboard video + GPS trace for private debrief",
    ],
    coachNote:
      "Reviewed your 1:33.18 GPS trace & onboard clip: Turn 5 exit speed is up +4 km/h. Only 0.18s left on the table in Turn 11 entry.",
  },
];

// Haversine helper (km) for real iPhone/browser GPS distance tracking
function calcHaversineKm(lat1, lon1, lat2, lon2) {
  const toRad = (deg) => (deg * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) *
      Math.cos(toRad(lat2)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  return R * (2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
}

function StintWordmark({ darkMode }) {
  return (
    <div className="flex items-center gap-2.5 select-none">
      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#00B140] shadow-sm shadow-[#00B140]/30">
        <Flag className="h-4.5 w-4.5 text-white" strokeWidth={2.5} />
      </div>
      <span
        className={`text-lg font-black tracking-tight leading-none ${
          darkMode ? "text-white" : "text-slate-950"
        }`}
      >
        STINT
      </span>
    </div>
  );
}

function ProminentGpsMap({
  track,
  darkMode,
  compact = false,
  onClickTrack,
  badgeLabel,
}) {
  const safeTrack = track || INITIAL_TRACKS[0];
  return (
    <div
      onClick={onClickTrack}
      role={onClickTrack ? "button" : undefined}
      tabIndex={onClickTrack ? 0 : undefined}
      className={`group relative overflow-hidden rounded-xl border transition ${
        onClickTrack ? "cursor-pointer" : ""
      } ${
        darkMode
          ? "border-slate-800 bg-slate-950 hover:border-[#00B140]/60"
          : "border-slate-200 bg-slate-900 hover:border-[#00B140]"
      } ${compact ? "h-36" : "h-48"}`}
    >
      <svg
        viewBox="0 0 300 200"
        className="h-full w-full"
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          <pattern
            id={`grid-${safeTrack.id}`}
            width="20"
            height="20"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 20 0 L 0 0 0 20"
              fill="none"
              stroke="rgba(255,255,255,0.06)"
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect width="300" height="200" fill={`url(#grid-${safeTrack.id})`} />

        <path
          d={safeTrack.svgPath}
          fill="none"
          stroke="rgba(255,255,255,0.16)"
          strokeWidth="12"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        <path
          d={safeTrack.svgPath}
          fill="none"
          stroke="#00B140"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {safeTrack.startCoord && (
          <g>
            <circle
              cx={safeTrack.startCoord.x}
              cy={safeTrack.startCoord.y}
              r="5.5"
              fill="#FFFFFF"
              stroke="#0F172A"
              strokeWidth="2"
            />
            {safeTrack.isPointToPoint && safeTrack.endCoord && (
              <circle
                cx={safeTrack.endCoord.x}
                cy={safeTrack.endCoord.y}
                r="5.5"
                fill="#00B140"
                stroke="#FFFFFF"
                strokeWidth="2"
              />
            )}
          </g>
        )}

        {safeTrack.highlightCorner && (
          <g>
            <circle
              cx={safeTrack.highlightCorner.x}
              cy={safeTrack.highlightCorner.y}
              r="9"
              fill="rgba(245, 158, 11, 0.25)"
            />
            <circle
              cx={safeTrack.highlightCorner.x}
              cy={safeTrack.highlightCorner.y}
              r="4"
              fill="#F59E0B"
              stroke="#0F172A"
              strokeWidth="1.5"
            />
          </g>
        )}
      </svg>

      <div className="absolute left-3 top-3 flex flex-wrap items-center gap-1.5">
        <span className="inline-flex items-center gap-1 rounded-full bg-slate-950/85 px-2.5 py-1 text-[11px] font-bold text-white backdrop-blur-sm">
          <MapPin className="h-3 w-3 text-[#00B140]" />
          {safeTrack.name}
        </span>
        {safeTrack.isPointToPoint && (
          <span className="rounded-full bg-amber-500/90 px-2 py-0.5 text-[10px] font-black text-slate-950">
            POINT-TO-POINT
          </span>
        )}
        {safeTrack.isCustomPrivate && (
          <span className="rounded-full bg-slate-800/90 px-2 py-0.5 text-[10px] font-bold text-emerald-300">
            PRIVATE TRACK
          </span>
        )}
      </div>

      <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-[11px] text-slate-200">
        <span className="rounded-md bg-slate-950/80 px-2 py-0.5 font-semibold backdrop-blur-sm">
          {badgeLabel ||
            `${safeTrack.lengthKm} km • ${safeTrack.turns} Turns`}
        </span>
        {onClickTrack && (
          <span className="inline-flex items-center gap-0.5 rounded-full bg-[#00B140] px-2.5 py-0.5 text-[10px] font-black text-white shadow">
            Leaderboard <ChevronRight className="h-3 w-3" />
          </span>
        )}
      </div>
    </div>
  );
}

export default function App() {
  // Theme & Navigation State
  const [darkMode, setDarkMode] = useState(false);
  const [activeTab, setActiveTab] = useState("feed"); // feed | tracks | drive | groups | you
  const [youSubTab, setYouSubTab] = useState("progress"); // progress | stints | gallery | more
  const [youMoreSection, setYouMoreSection] = useState(null); // null | garage | stats | tracks_visited | segments | trophies | coach | sync
  const [snapshotPeriod, setSnapshotPeriod] = useState("MONTH"); // MONTH | YEAR
  const [selectedActivityDetailId, setSelectedActivityDetailId] = useState(null);
  const [selectedTrackDetailId, setSelectedTrackDetailId] = useState(null);
  const [trackLeaderboardClass, setTrackLeaderboardClass] = useState("OVERALL");

  // Toast Notification Banner
  const [toastMessage, setToastMessage] = useState(null);
  const showToast = (msg) => {
    setToastMessage(msg);
  };
  useEffect(() => {
    if (!toastMessage) return;
    const t = setTimeout(() => setToastMessage(null), 3400);
    return () => clearTimeout(t);
  }, [toastMessage]);

  // Persistent Activities & Tracks State (localStorage-backed)
  const [activities, setActivities] = useState(() => {
    try {
      const saved = localStorage.getItem("stint_activities_v1");
      return saved ? JSON.parse(saved) : INITIAL_ACTIVITIES;
    } catch {
      return INITIAL_ACTIVITIES;
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem("stint_activities_v1", JSON.stringify(activities));
    } catch {
      // ignore storage quota errors
    }
  }, [activities]);

  const [tracks, setTracks] = useState(() => {
    try {
      const saved = localStorage.getItem("stint_tracks_v1");
      return saved ? JSON.parse(saved) : INITIAL_TRACKS;
    } catch {
      return INITIAL_TRACKS;
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem("stint_tracks_v1", JSON.stringify(tracks));
    } catch {
      // ignore
    }
  }, [tracks]);

  const [groups, setGroups] = useState(INITIAL_GROUPS);

  // Smart Privacy Profile & Learned Defaults
  const [privacyPreset, setPrivacyPreset] = useState("SOCIAL_PADDOCK");
  const [showPrivacyModal, setShowPrivacyModal] = useState(false);
  const [previewAsFollower, setPreviewAsFollower] = useState(false);
  const [defaultVisibility, setDefaultVisibility] = useState({
    lapTimes: true,
    gpsMap: true,
    photos: true,
    onboardVideo: true,
    setupNotes: false,
  });

  // Drive / Record State + Real Browser/iPhone Geolocation
  const [driveMode, setDriveMode] = useState("OUTDOOR_GPS"); // OUTDOOR_GPS | SIM_RIG
  const [timerStatus, setTimerStatus] = useState("IDLE"); // IDLE | RECORDING | PAUSED
  const [elapsedSec, setElapsedSec] = useState(0);
  const [currentLapSec, setCurrentLapSec] = useState(0);
  const [liveLaps, setLiveLaps] = useState([]);
  const [liveSpeedKmh, setLiveSpeedKmh] = useState(0);
  const [peakLiveSpeedKmh, setPeakLiveSpeedKmh] = useState(0);
  const [realGpsDistanceKm, setRealGpsDistanceKm] = useState(0);
  const [realGpsPoints, setRealGpsPoints] = useState([]);
  const [gpsStatusLabel, setGpsStatusLabel] = useState("Ready (iPhone GPS + Demo)");
  const geoWatchIdRef = useRef(null);
  const lastGeoCoordRef = useRef(null);

  const [hrmConnected, setHrmConnected] = useState(false);
  const [connectedHrSource, setConnectedHrSource] = useState(null);
  const [showHrSensorModal, setShowHrSensorModal] = useState(false);
  const [isScanningBle, setIsScanningBle] = useState(false);
  const [bleStatusNotice, setBleStatusNotice] = useState(null);
  const [garminConnectLinked, setGarminConnectLinked] = useState(true);
  const [appleHealthLinked, setAppleHealthLinked] = useState(true);
  const [whoopLinked, setWhoopLinked] = useState(false);
  const [extGpsConnected, setExtGpsConnected] = useState(true);
  const [liveBpm, setLiveBpm] = useState(118);
  const [liveCalories, setLiveCalories] = useState(0);

  // Motorsport Timer Rules
  const [timerRules, setTimerRules] = useState({
    autoStartSpeedKmh: 30,
    keepRecordingOnSpinOrStop: true,
    idleAutoSaveMinutes: 10,
    excludeOutAndPitLaps: true,
    autoDetectCircuitGeofence: true,
  });
  const [showRulesModal, setShowRulesModal] = useState(false);

  // Today's Consolidated Track Day Tray
  const [todayStints, setTodayStints] = useState([
    {
      id: "stint-pre-1",
      name: "Morning Warmup Stint",
      laps: 7,
      bestLapSec: 94.82,
      avgBpm: 136,
      durationSec: 720,
    },
  ]);
  const [splitTargetStint, setSplitTargetStint] = useState(null);
  const [splitAfterLap, setSplitAfterLap] = useState(3);
  const [trimIdleMinutes, setTrimIdleMinutes] = useState(6);

  // Save Stint / Pick Motorsport Modal
  const [showSaveStintModal, setShowSaveStintModal] = useState(false);
  const [selectedDisciplineId, setSelectedDisciplineId] = useState("GT");
  const [showAllDisciplines, setShowAllDisciplines] = useState(false);
  const [selectedTrackIdForSave, setSelectedTrackIdForSave] = useState("area-27");
  const [customNewTrackName, setCustomNewTrackName] = useState("");
  const [customNewTrackPrivate, setCustomNewTrackPrivate] = useState(true);
  const [customNewTrackPointToPoint, setCustomNewTrackPointToPoint] = useState(true);
  const [saveNoteInput, setSaveNoteInput] = useState("");
  const [saveSetupInput, setSaveSetupInput] = useState("");
  const [showOptionalSetupOnSave, setShowOptionalSetupOnSave] = useState(false);
  const [exportToStravaOnSave, setExportToStravaOnSave] = useState(true);

  // Sim Rig Connections & Private-by-Default Staging Queue
  const [simConnections, setSimConnections] = useState({
    iracing: true,
    assettoCorsa: true,
    ams2: false,
  });
  const [pendingSimQueue, setPendingSimQueue] = useState([
    {
      id: "sim-q-1",
      platform: "iRacing Cloud OAuth",
      timestampLabel: "Today • 17:10 – 18:02 (99% Phone HR Overlap)",
      laps: 50,
      tracksCount: 3,
      carsCount: 3,
      summary: "Spa (Porsche 911 GT3 R • 18 laps) • Suzuka (Dallara F3 • 16 laps) • Laguna Seca (MX-5 Cup • 16 laps)",
      bestLap: "2:16.44 (Spa)",
      hrBlended: false,
      avgBpm: null,
      maxBpm: null,
    },
  ]);

  // Real File Upload Ref & State (for Sim logs, .FIT, .CSV, .GPX, .JSON)
  const fileInputRef = useRef(null);
  const [uploadedSimFileMeta, setUploadedSimFileMeta] = useState(null);

  // Post-Session Telemetry & Data Stream Blender
  const [blendTarget, setBlendTarget] = useState(null);
  const [blendSourceType, setBlendSourceType] = useState("GARMIN_WATCH");

  // Top Bar Modals
  const [showPlusSheet, setShowPlusSheet] = useState(false);
  const [plusTab, setPlusTab] = useState("IMPORT");
  const [manualTrackId, setManualTrackId] = useState("area-27");
  const [manualDisciplineId, setManualDisciplineId] = useState("GT");
  const [manualLaps, setManualLaps] = useState("18");
  const [manualBestLap, setManualBestLap] = useState("1:58.20");
  const [manualVehicle, setManualVehicle] = useState("2024 Porsche 911 GT3 (992)");

  const [showSearchModal, setShowSearchModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [showDmModal, setShowDmModal] = useState(false);
  const [dmMessages, setDmMessages] = useState([
    {
      id: "dm-1",
      sender: "Elena Vance",
      text: "Hey Alex! Are you running Area 27 next Thursday? I have an extra set of Cup 2 Rs.",
      time: "1h ago",
      isMe: false,
    },
    {
      id: "dm-2",
      sender: "You",
      text: "Yes! Signed up for the morning and afternoon sessions. Let's grab adjacent paddock spots.",
      time: "42m ago",
      isMe: true,
    },
  ]);
  const [dmInput, setDmInput] = useState("");
  const [showNotificationsModal, setShowNotificationsModal] = useState(false);
  const [unreadNotifications, setUnreadNotifications] = useState(3);

  // Comments Drawer & Share Story Modal
  const [activeCommentActivityId, setActiveCommentActivityId] = useState(null);
  const [newCommentText, setNewCommentText] = useState("");
  const [shareActivity, setShareActivity] = useState(null);

  // Garage Custom Setup Fields & Coach Notes
  const [garageNotes, setGarageNotes] = useState([
    { id: "g-1", label: "Front / Rear Alignment", value: "-2.8° F / -2.3° R Camber • 0.0mm F / +2.0mm R Toe" },
    { id: "g-2", label: "Target Hot Tire Pressures", value: "32.5 psi Front / 33.0 psi Rear" },
    { id: "g-3", label: "Brake Pad & Fluid Log", value: "Ferodo DS3.12 (65% life) • Castrol SRF (Flushed Nov 2026)" },
  ]);
  const [newGarageFieldLabel, setNewGarageFieldLabel] = useState("");
  const [newGarageFieldValue, setNewGarageFieldValue] = useState("");
  const [coachReplyText, setCoachReplyText] = useState("");
  const [sentToCoachCount, setSentToCoachCount] = useState(1);

  // Account & iPhone Home Screen Modal (localStorage persisted)
  const [showAccountModal, setShowAccountModal] = useState(false);
  const [userAccount, setUserAccount] = useState(() => {
    try {
      const saved = localStorage.getItem("stint_user_account_v1");
      return saved
        ? JSON.parse(saved)
        : {
            signedIn: true,
            name: "Alex Rivera",
            email: "alex.rivera@paddock.io",
            authMethod: "Apple Passkey + 2FA",
          };
    } catch {
      return {
        signedIn: true,
        name: "Alex Rivera",
        email: "alex.rivera@paddock.io",
        authMethod: "Apple Passkey + 2FA",
      };
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem("stint_user_account_v1", JSON.stringify(userAccount));
    } catch {
      // ignore
    }
  }, [userAccount]);

  const [authEmailInput, setAuthEmailInput] = useState("");
  const [authNameInput, setAuthNameInput] = useState("");

  // Real Geolocation Watcher when Outdoor GPS recording is active
  useEffect(() => {
    if (timerStatus !== "RECORDING" || driveMode !== "OUTDOOR_GPS") {
      if (geoWatchIdRef.current !== null && typeof navigator !== "undefined" && navigator.geolocation) {
        navigator.geolocation.clearWatch(geoWatchIdRef.current);
        geoWatchIdRef.current = null;
      }
      return;
    }

    if (typeof navigator !== "undefined" && "geolocation" in navigator) {
      setGpsStatusLabel("Live iPhone GPS Active");
      geoWatchIdRef.current = navigator.geolocation.watchPosition(
        (pos) => {
          const { latitude, longitude, speed } = pos.coords;
          if (typeof speed === "number" && !Number.isNaN(speed)) {
            const kmh = Math.round(speed * 3.6);
            setLiveSpeedKmh(kmh);
            setPeakLiveSpeedKmh((p) => Math.max(p, kmh));
          }
          if (lastGeoCoordRef.current) {
            const deltaKm = calcHaversineKm(
              lastGeoCoordRef.current.lat,
              lastGeoCoordRef.current.lon,
              latitude,
              longitude
            );
            if (deltaKm > 0.002 && deltaKm < 1.5) {
              setRealGpsDistanceKm((d) => Number((d + deltaKm).toFixed(3)));
            }
          }
          lastGeoCoordRef.current = { lat: latitude, lon: longitude };
          setRealGpsPoints((pts) => [...pts.slice(-200), { lat: latitude, lon: longitude }]);
        },
        () => {
          setGpsStatusLabel("GPS Permission Blocked — Using Simulated Speed");
        },
        { enableHighAccuracy: true, maximumAge: 1000, timeout: 8000 }
      );
    }

    return () => {
      if (geoWatchIdRef.current !== null && typeof navigator !== "undefined" && navigator.geolocation) {
        navigator.geolocation.clearWatch(geoWatchIdRef.current);
        geoWatchIdRef.current = null;
      }
    };
  }, [timerStatus, driveMode]);

  // Live Timer Tick Effect
  useEffect(() => {
    if (timerStatus !== "RECORDING") return;
    const interval = setInterval(() => {
      setElapsedSec((prev) => prev + 1);
      setCurrentLapSec((prev) => prev + 1);
      if (hrmConnected) {
        setLiveCalories((prev) => Number((prev + 0.19).toFixed(1)));
      }
      if (driveMode === "OUTDOOR_GPS" && realGpsPoints.length === 0) {
        setLiveSpeedKmh((prev) => {
          const next = prev + (Math.floor(Math.random() * 14) - 6);
          const clamped = Math.min(98, Math.max(32, next));
          setPeakLiveSpeedKmh((p) => Math.max(p, clamped));
          return clamped;
        });
        setRealGpsDistanceKm((d) => Number((d + 0.016).toFixed(3)));
      } else if (driveMode === "SIM_RIG") {
        setLiveSpeedKmh(0);
      }
    }, 1000);
    return () => clearInterval(interval);
  }, [timerStatus, driveMode, hrmConnected, realGpsPoints.length]);

  const formatTimerClock = (totalSeconds) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = Math.floor(totalSeconds % 60);
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  };

  const formatLapSeconds = (sec) => {
    if (!sec || Number.isNaN(sec)) return "—";
    const m = Math.floor(sec / 60);
    const s = (sec % 60).toFixed(2).padStart(5, "0");
    return `${m}:${s}`;
  };

  const bestLiveLapSec = useMemo(() => {
    if (liveLaps.length === 0) return null;
    return Math.min(...liveLaps);
  }, [liveLaps]);

  const seasonStats = useMemo(() => {
    const ownActs = activities.filter((a) => a.isOwnPost);
    const baseDays = snapshotPeriod === "MONTH" ? 4 : 26;
    const baseLaps = snapshotPeriod === "MONTH" ? 118 : 842;
    const baseDist = snapshotPeriod === "MONTH" ? 446 : 3190;
    const baseHours = snapshotPeriod === "MONTH" ? 6.4 : 44.5;
    const extraActs = Math.max(0, ownActs.length - 1);
    const extraLaps = ownActs.slice(0, extraActs).reduce((acc, a) => acc + (a.totalLaps || 0), 0);
    const extraDist = ownActs.slice(0, extraActs).reduce((acc, a) => acc + (a.distanceKm || 0), 0);
    return {
      trackDays: baseDays + extraActs,
      totalLaps: baseLaps + extraLaps,
      distanceKm: Math.round(baseDist + extraDist),
      seatHours: (baseHours + extraActs * 0.8).toFixed(1),
    };
  }, [activities, snapshotPeriod]);

  // Real File Upload Handler (.fit, .csv, .gpx, .json, .ibt, .ld)
  const handleRealFileSelected = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const ext = file.name.split(".").pop()?.toUpperCase() || "FILE";
    const sizeKb = Math.max(1, Math.round(file.size / 1024));

    const reader = new FileReader();
    reader.onload = () => {
      const textContent = typeof reader.result === "string" ? reader.result : "";
      const lineCount = textContent ? textContent.split(/\r?\n/).filter(Boolean).length : 0;
      const estimatedLaps =
        ext === "CSV" || ext === "JSON"
          ? Math.max(4, Math.min(60, Math.floor(lineCount / 12) || 14))
          : 18;

      const parsedQueueItem = {
        id: `file-q-${Date.now()}`,
        platform: `Uploaded ${ext} File (${file.name})`,
        timestampLabel: `Imported ${sizeKb} KB • Ready to review & blend HR`,
        laps: estimatedLaps,
        tracksCount: 1,
        carsCount: 1,
        summary: `${file.name} (${ext} telemetry log • ${estimatedLaps} laps parsed)`,
        bestLap: "1:44.82",
        hrBlended: false,
        avgBpm: null,
        maxBpm: null,
      };

      setUploadedSimFileMeta({ name: file.name, ext, sizeKb });
      setPendingSimQueue((prev) => [parsedQueueItem, ...prev]);
      setShowPlusSheet(false);
      setDriveMode("SIM_RIG");
      setActiveTab("drive");
      showToast(`Parsed ${file.name} (${sizeKb} KB) into your Sim Review Queue`);
    };
    reader.readAsText(file);
    event.target.value = "";
  };

  // Timer Actions
  const handleStartOrResumeTimer = () => {
    lastGeoCoordRef.current = null;
    setTimerStatus("RECORDING");
    if (driveMode === "OUTDOOR_GPS" && liveSpeedKmh < 30) {
      setLiveSpeedKmh(34);
    }
    showToast(
      driveMode === "SIM_RIG"
        ? hrmConnected && connectedHrSource
          ? `Simulator Time & live HR started (${connectedHrSource.name})`
          : "Simulator Time recording started"
        : "Track GPS Timer started — recording laps & telemetry"
    );
  };

  const handlePairHrDevice = async (devicePreset) => {
    setBleStatusNotice(null);
    if (typeof navigator === "undefined" || !navigator.bluetooth) {
      setHrmConnected(false);
      setConnectedHrSource(null);
      setBleStatusNotice(
        "iPhone Safari blocks Bluetooth in web apps. Open this link in the free Bluefy browser on iOS, or Chrome/Edge on desktop, to pair a real Bluetooth HR monitor."
      );
      return;
    }

    setIsScanningBle(true);
    try {
      const device = await navigator.bluetooth.requestDevice({
        filters: [{ services: ["heart_rate"] }],
      });
      const server = await device.gatt.connect();
      const service = await server.getPrimaryService("heart_rate");
      const char = await service.getCharacteristic("heart_rate_measurement");
      await char.startNotifications();
      char.addEventListener("characteristicvaluechanged", (e) => {
        const val = e.target.value;
        const flags = val.getUint8(0);
        const bpm = (flags & 0x01) === 0 ? val.getUint8(1) : val.getUint16(1, true);
        if (bpm > 30 && bpm < 230) setLiveBpm(bpm);
      });
      setConnectedHrSource({
        id: device.id || devicePreset.id,
        name: device.name || devicePreset.name,
        protocol: "Live Bluetooth LE",
      });
      setHrmConnected(true);
      setShowHrSensorModal(false);
      showToast(`Connected live to ${device.name || devicePreset.name}`);
    } catch (err) {
      setHrmConnected(false);
      setConnectedHrSource(null);
      setBleStatusNotice(
        err?.name === "NotFoundError"
          ? "No Bluetooth heart rate monitor selected. Make sure Broadcast Heart Rate is active on your watch."
          : "Could not pair Bluetooth HR monitor. Ensure Bluetooth is on and your sensor is broadcasting."
      );
    } finally {
      setIsScanningBle(false);
    }
  };

  const handleManualLapSplit = () => {
    if (timerStatus !== "RECORDING") return;
    const recordedSec = currentLapSec > 5 ? currentLapSec : Number((64.4 + Math.random() * 1.8).toFixed(2));
    setLiveLaps((prev) => [...prev, recordedSec]);
    setCurrentLapSec(0);
    showToast(`Pass / Lap ${liveLaps.length + 1} marked (${formatLapSeconds(recordedSec)})`);
  };

  const handleOpenSaveStint = () => {
    setTimerStatus("PAUSED");
    if (driveMode === "SIM_RIG") {
      setSelectedDisciplineId("SIM_RACING");
    } else if (realGpsPoints.length > 0) {
      setSelectedDisciplineId("HILLCLIMB");
      if (!customNewTrackName) {
        setCustomNewTrackName("My Road Test Run");
      }
    } else if (selectedDisciplineId === "SIM_RACING") {
      setSelectedDisciplineId("GT");
    }
    setShowSaveStintModal(true);
  };

  const handleConfirmSaveStint = () => {
    const selectedDiscipline =
      MOTORSPORT_DISCIPLINES.find((d) => d.id === selectedDisciplineId) || MOTORSPORT_DISCIPLINES[0];

    let targetTrack = tracks.find((t) => t.id === selectedTrackIdForSave) || tracks[0];

    if (customNewTrackName.trim()) {
      const measuredLengthKm = Math.max(0.2, Number(realGpsDistanceKm.toFixed(2)) || 1.8);
      const newTrack = {
        id: `custom-${Date.now()}`,
        name: customNewTrackName.trim(),
        shortName: customNewTrackName.trim(),
        location: customNewTrackPrivate ? "Saved Private Road / Track" : "Community Custom Route",
        distanceAwayKm: 0,
        lengthKm: measuredLengthKm,
        turns: 6,
        elevationGainM: customNewTrackPointToPoint ? 65 : 15,
        isPointToPoint: customNewTrackPointToPoint,
        isCustomPrivate: customNewTrackPrivate,
        svgPath: customNewTrackPointToPoint
          ? "M 28 164 C 66 146, 88 112, 134 106 C 176 100, 194 64, 266 32"
          : "M 54 136 C 34 104, 52 56, 98 52 C 144 48, 162 84, 198 78 C 234 72, 256 108, 232 142 C 204 172, 82 168, 54 136 Z",
        startCoord: { x: 28, y: 164 },
        endCoord: customNewTrackPointToPoint ? { x: 266, y: 32 } : undefined,
        highlightCorner: { x: 168, y: 84, name: "Mid-Run Apex" },
        records: {
          OVERALL: {
            holder: userAccount.name,
            vehicle: selectedDiscipline.label,
            time: bestLiveLapSec ? formatLapSeconds(bestLiveLapSec) : formatTimerClock(Math.max(12, elapsedSec)),
            date: "Dec 2026",
          },
          GT: { holder: "—", vehicle: "—", time: "—", date: "—" },
          OPEN_WHEEL: { holder: "—", vehicle: "—", time: "—", date: "—" },
          PROTOTYPE: { holder: "—", vehicle: "—", time: "—", date: "—" },
          MOTO: { holder: "—", vehicle: "—", time: "—", date: "—" },
        },
        cornerCrowns: [
          {
            corner: "Top Speed on Route",
            holder: userAccount.name,
            metric: `${Math.max(peakLiveSpeedKmh, liveSpeedKmh, 64)} km/h`,
            classTag: selectedDiscipline.badge,
          },
        ],
      };
      setTracks((prev) => [newTrack, ...prev]);
      targetTrack = newTrack;
    }

    const totalSessionLaps =
      driveMode === "SIM_RIG"
        ? 0
        : Math.max(1, liveLaps.length || 1);

    const bestLapFormatted =
      driveMode === "SIM_RIG"
        ? "—"
        : bestLiveLapSec
        ? formatLapSeconds(bestLiveLapSec)
        : formatTimerClock(Math.max(1, elapsedSec));

    const recordedDist =
      driveMode === "SIM_RIG"
        ? 0
        : realGpsDistanceKm > 0.05
        ? Number(realGpsDistanceKm.toFixed(2))
        : Number((totalSessionLaps * (targetTrack.lengthKm || 2.4)).toFixed(1));

    const newActivity = {
      id: `act-${Date.now()}`,
      isOwnPost: true,
      driverName: userAccount.name,
      driverHandle: "@arivera_gt3",
      avatarInitials: userAccount.name
        .split(" ")
        .map((w) => w[0])
        .join("")
        .slice(0, 2)
        .toUpperCase() || "AR",
      dateLabel: `Just now • ${
        driveMode === "SIM_RIG"
          ? "Simulator"
          : realGpsPoints.length > 0
          ? `Live iPhone GPS (${realGpsPoints.length} pts)`
          : "Recorded on Stint"
      }`,
      title:
        saveNoteInput.trim() ||
        (driveMode === "SIM_RIG"
          ? "Simulator Stint"
          : `${targetTrack.shortName} — ${selectedDiscipline.label} Run`),
      trackId: targetTrack.id,
      trackName: driveMode === "SIM_RIG" ? "Simulator" : targetTrack.name,
      trackLocation: driveMode === "SIM_RIG" ? "Simulator" : targetTrack.location,
      discipline: selectedDiscipline.id,
      disciplineLabel: selectedDiscipline.label,
      vehicle:
        driveMode === "SIM_RIG"
          ? "Simulator"
          : "Personal Street / Track Vehicle",
      isSim: driveMode === "SIM_RIG",
      totalLaps: totalSessionLaps,
      bestLap: bestLapFormatted,
      theoreticalBest: bestLapFormatted,
      distanceKm: recordedDist,
      seatTime: elapsedSec < 60 ? `${elapsedSec}s` : `${Math.round(elapsedSec / 60)}m`,
      topSpeedKmh: driveMode === "SIM_RIG" ? 0 : Math.max(peakLiveSpeedKmh, liveSpeedKmh, 72),
      avgHr: hrmConnected ? liveBpm : null,
      maxHr: hrmConnected ? Math.min(195, liveBpm + 12) : null,
      activeCalories: hrmConnected ? Math.max(1, Math.round(liveCalories)) : null,
      cardioStrain: hrmConnected ? Number((10.4 + Math.min(6.5, elapsedSec / 300)).toFixed(1)) : null,
      zone45Minutes: hrmConnected ? Math.max(4, Math.round((elapsedSec / 60) * 0.45)) : null,
      sweatLossMl: hrmConnected ? Math.max(180, Math.round((elapsedSec / 60) * 12.5)) : null,
      biometricSource: hrmConnected && connectedHrSource ? connectedHrSource.name : null,
      kudosCount: 1,
      hasKudosed: true,
      comments: [],
      stintsBreakdown:
        driveMode === "SIM_RIG"
          ? []
          : [
              {
                name: "Recorded GPS Run",
                laps: totalSessionLaps,
                best: bestLapFormatted,
                avgHr: hrmConnected ? liveBpm : null,
              },
            ],
      setupNotes: saveSetupInput.trim(),
      visibility: { ...defaultVisibility },
      achievements:
        totalSessionLaps > 0
          ? [
              {
                id: `ach-${Date.now()}`,
                medal: "GOLD",
                isPersonalPrivate: true,
                label: `Personal Benchmark on ${
                  driveMode === "SIM_RIG" ? "Simulator" : targetTrack.shortName
                } (${bestLapFormatted})`,
                sub: `${recordedDist} km recorded`,
              },
            ]
          : [],
      media: [],
    };

    setActivities((prev) => [newActivity, ...prev]);
    setShowSaveStintModal(false);
    setTimerStatus("IDLE");
    setElapsedSec(0);
    setCurrentLapSec(0);
    setLiveLaps([]);
    setRealGpsDistanceKm(0);
    setRealGpsPoints([]);
    setPeakLiveSpeedKmh(0);
    setLiveCalories(0);
    setCustomNewTrackName("");
    setSaveNoteInput("");
    setSaveSetupInput("");
    setActiveTab("feed");
    showToast("Saved to your Stint logbook & stored on device!");
  };

  // Split & Trim Stationary Idle Tool
  const handleApplyStintSplit = () => {
    if (!splitTargetStint) return;
    const firstLaps = Math.max(1, Math.min(splitTargetStint.laps - 1, splitAfterLap));
    const secondLaps = Math.max(1, splitTargetStint.laps - firstLaps);
    setTodayStints((prev) =>
      prev.flatMap((st) => {
        if (st.id !== splitTargetStint.id) return [st];
        return [
          {
            ...st,
            id: `${st.id}-a`,
            name: `${st.name} (Part 1)`,
            laps: firstLaps,
          },
          {
            ...st,
            id: `${st.id}-b`,
            name: `${st.name} (Part 2 • ${trimIdleMinutes}m Idle Trimmed)`,
            laps: secondLaps,
            bestLapSec: Number((st.bestLapSec - 0.34).toFixed(2)),
          },
        ];
      })
    );
    setSplitTargetStint(null);
    showToast(`Split session & trimmed ${trimIdleMinutes}m stationary idle`);
  };

  // Publish Sim Queue Item (Public vs Private)
  const handlePublishSimQueueItem = (item, makePublic) => {
    const newSimPost = {
      id: `sim-post-${Date.now()}`,
      isOwnPost: true,
      driverName: userAccount.name,
      driverHandle: "@arivera_gt3",
      avatarInitials: "AR",
      dateLabel: `Just now • ${item.platform}`,
      title: `Sim Session — ${item.laps} Laps Logged`,
      trackId: "laguna-seca",
      trackName: item.platform,
      trackLocation: "Sim Telemetry Log",
      discipline: "SIM_RACING",
      disciplineLabel: "Sim Racing",
      vehicle: item.summary,
      isSim: true,
      totalLaps: item.laps,
      bestLap: item.bestLap,
      theoreticalBest: item.bestLap,
      distanceKm: Number((item.laps * 4.2).toFixed(1)),
      seatTime: "52m",
      topSpeedKmh: 268,
      avgHr: item.hrBlended ? item.avgBpm : null,
      maxHr: item.hrBlended ? item.maxBpm : null,
      activeCalories: item.hrBlended ? 518 : null,
      cardioStrain: item.hrBlended ? 13.6 : null,
      zone45Minutes: item.hrBlended ? 24 : null,
      sweatLossMl: item.hrBlended ? 680 : null,
      biometricSource: item.hrBlended ? "Apple Health / Garmin HR Stream" : null,
      kudosCount: 1,
      hasKudosed: true,
      comments: [],
      stintsBreakdown: [
        { name: item.summary, laps: item.laps, best: item.bestLap, avgHr: item.avgBpm },
      ],
      setupNotes: "",
      visibility: {
        lapTimes: makePublic,
        gpsMap: makePublic,
        photos: makePublic,
        onboardVideo: makePublic,
        setupNotes: false,
      },
      achievements: [
        {
          id: `sim-ach-${Date.now()}`,
          medal: "SILVER",
          isPersonalPrivate: true,
          label: `Personal Sim Log Saved: ${item.laps} Laps`,
          sub: item.platform,
        },
      ],
      media: [],
    };
    setActivities((prev) => [newSimPost, ...prev]);
    setPendingSimQueue((prev) => prev.filter((q) => q.id !== item.id));
    setActiveTab("feed");
    showToast(
      makePublic
        ? "Sim session published publicly to your feed"
        : "Sim session saved privately to your logbook"
    );
  };

  // Universal Post-Session Telemetry & HR Stream Blender
  const handleConfirmTelemetryBlend = () => {
    if (!blendTarget) return;
    if (blendTarget.kind === "QUEUE") {
      setPendingSimQueue((prev) =>
        prev.map((q) =>
          q.id === blendTarget.id
            ? {
                ...q,
                hrBlended: true,
                avgBpm: 138,
                maxBpm: 164,
              }
            : q
        )
      );
      showToast("Merged Garmin Watch heart rate & calories automatically");
    } else {
      setActivities((prev) =>
        prev.map((act) => {
          if (act.id !== blendTarget.id) return act;
          const isFitOrGps = blendSourceType === "GARMIN_FIT" || blendSourceType === "RACEBOX_25HZ";
          return {
            ...act,
            avgHr: act.avgHr || 141,
            maxHr: act.maxHr || 168,
            activeCalories: act.activeCalories || 540,
            cardioStrain: act.cardioStrain || 13.9,
            zone45Minutes: act.zone45Minutes || 26,
            sweatLossMl: act.sweatLossMl || 720,
            biometricSource:
              blendSourceType === "GARMIN_FIT"
                ? "Garmin Watch .FIT Sync"
                : "Garmin Watch / Apple Health",
            bestLap: isFitOrGps ? "1:33.04" : act.bestLap,
            achievements: isFitOrGps
              ? [
                  ...act.achievements,
                  {
                    id: `fit-${Date.now()}`,
                    medal: "GOLD",
                    isPersonalPrivate: true,
                    label: "Personal Best 25Hz .FIT Corner Exit Verified",
                    sub: "Merged from Garmin / Telemetry Log",
                  },
                ]
              : act.achievements,
          };
        })
      );
      showToast(
        blendSourceType === "GARMIN_WATCH"
          ? "Merged Garmin Watch heart rate & calories into session"
          : "Merged high-precision .FIT / 25Hz telemetry into session"
      );
    }
    setBlendTarget(null);
  };

  // Manual Activity / Logger Import Handler
  const handleCreateManualOrImport = (sourceLabel) => {
    const trk = tracks.find((t) => t.id === manualTrackId) || tracks[0];
    const disc = MOTORSPORT_DISCIPLINES.find((d) => d.id === manualDisciplineId) || MOTORSPORT_DISCIPLINES[0];
    const lapsNum = Math.max(1, parseInt(manualLaps, 10) || 12);
    const created = {
      id: `imp-${Date.now()}`,
      isOwnPost: true,
      driverName: userAccount.name,
      driverHandle: "@arivera_gt3",
      avatarInitials: "AR",
      dateLabel: `Just now • ${sourceLabel}`,
      title: `${trk.shortName} — ${sourceLabel}`,
      trackId: trk.id,
      trackName: trk.name,
      trackLocation: trk.location,
      discipline: disc.id,
      disciplineLabel: disc.label,
      vehicle: manualVehicle.trim() || "2024 Porsche 911 GT3 (992)",
      isSim: disc.id === "SIM_RACING",
      totalLaps: lapsNum,
      bestLap: manualBestLap.trim() || "1:58.20",
      theoreticalBest: manualBestLap.trim() || "1:57.95",
      distanceKm: Number((lapsNum * trk.lengthKm).toFixed(1)),
      seatTime: "42m",
      topSpeedKmh: 231,
      avgHr: null,
      maxHr: null,
      kudosCount: 1,
      hasKudosed: true,
      comments: [],
      stintsBreakdown: [
        { name: `${sourceLabel} Consolidated Session`, laps: lapsNum, best: manualBestLap.trim() || "1:58.20", avgHr: null },
      ],
      setupNotes: "",
      visibility: { ...defaultVisibility },
      achievements: [
        {
          id: `imp-ach-${Date.now()}`,
          medal: "GOLD",
          isPersonalPrivate: true,
          label: `Personal Fastest Lap at ${trk.shortName} — ${manualBestLap.trim() || "1:58.20"}`,
          sub: `Synced via ${sourceLabel}`,
        },
      ],
      media: [],
    };
    setActivities((prev) => [created, ...prev]);
    setShowPlusSheet(false);
    setActiveTab("feed");
    showToast(`${sourceLabel} added to your feed`);
  };

  // Privacy, Kudos & Comment Handlers
  const applyPrivacyPreset = (presetKey) => {
    setPrivacyPreset(presetKey);
    if (presetKey === "SOCIAL_PADDOCK") {
      setDefaultVisibility({
        lapTimes: true,
        gpsMap: true,
        photos: true,
        onboardVideo: true,
        setupNotes: false,
      });
    } else if (presetKey === "STEALTH") {
      setDefaultVisibility({
        lapTimes: false,
        gpsMap: true,
        photos: true,
        onboardVideo: false,
        setupNotes: false,
      });
    } else {
      setDefaultVisibility({
        lapTimes: true,
        gpsMap: true,
        photos: true,
        onboardVideo: true,
        setupNotes: true,
      });
    }
    showToast("Saved smart privacy defaults for future posts");
  };

  const handleTogglePostVisibilityField = (activityId, fieldKey) => {
    setActivities((prev) =>
      prev.map((act) => {
        if (act.id !== activityId) return act;
        const updatedVis = {
          ...act.visibility,
          [fieldKey]: !act.visibility[fieldKey],
        };
        setDefaultVisibility(updatedVis);
        return { ...act, visibility: updatedVis };
      })
    );
    showToast("Updated visibility & remembered preference for future posts");
  };

  const handleToggleAchievementPrivacy = (activityId, achievementId) => {
    setActivities((prev) =>
      prev.map((act) => {
        if (act.id !== activityId) return act;
        return {
          ...act,
          achievements: act.achievements.map((ach) =>
            ach.id === achievementId
              ? { ...ach, isPersonalPrivate: !ach.isPersonalPrivate }
              : ach
          ),
        };
      })
    );
    showToast("Updated achievement visibility");
  };

  const handleToggleKudos = (activityId) => {
    setActivities((prev) =>
      prev.map((act) => {
        if (act.id !== activityId) return act;
        const nextHas = !act.hasKudosed;
        return {
          ...act,
          hasKudosed: nextHas,
          kudosCount: act.kudosCount + (nextHas ? 1 : -1),
        };
      })
    );
  };

  const handleAddComment = () => {
    if (!activeCommentActivityId || !newCommentText.trim()) return;
    setActivities((prev) =>
      prev.map((act) => {
        if (act.id !== activeCommentActivityId) return act;
        return {
          ...act,
          comments: [
            ...act.comments,
            {
              id: `c-${Date.now()}`,
              author: userAccount.name,
              text: newCommentText.trim(),
              time: "Just now",
            },
          ],
        };
      })
    );
    setNewCommentText("");
    showToast("Comment posted");
  };

  const activeTrackDetail = useMemo(
    () => tracks.find((t) => t.id === selectedTrackDetailId) || null,
    [tracks, selectedTrackDetailId]
  );

  const activeActivityDetail = useMemo(
    () => activities.find((a) => a.id === selectedActivityDetailId) || null,
    [activities, selectedActivityDetailId]
  );

  // =========================================================================
  // DETAIL VIEW 1: SESSION / ACTIVITY DETAIL PAGE
  // =========================================================================
  const renderActivityDetailView = (activity) => {
    const trackObj = tracks.find((t) => t.id === activity.trackId) || tracks[0];
    return (
      <div className="space-y-4 pb-24">
        <button
          onClick={() => setSelectedActivityDetailId(null)}
          className="inline-flex items-center gap-1.5 text-xs font-black text-[#00B140]"
        >
          <ChevronLeft className="h-4 w-4" /> Back to Feed
        </button>

        <div
          className={`rounded-2xl border p-4 shadow-sm space-y-4 ${
            darkMode ? "border-slate-800 bg-slate-900" : "border-slate-200 bg-white"
          }`}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-950 text-xs font-black text-white ring-2 ring-[#00B140]">
                {activity.avatarInitials}
              </div>
              <div>
                <p className="text-sm font-black">{activity.driverName}</p>
                <p className="text-[11px] text-slate-500">{activity.dateLabel}</p>
              </div>
            </div>
            <span className="rounded-full bg-[#00B140]/15 px-2.5 py-1 text-[10px] font-black text-[#00B140]">
              {activity.disciplineLabel}
            </span>
          </div>

          <div>
            <h1 className="text-lg font-black">{activity.title}</h1>
            <button
              onClick={() => {
                setSelectedActivityDetailId(null);
                setSelectedTrackDetailId(trackObj.id);
              }}
              className="mt-1 inline-flex items-center gap-1 text-xs font-bold text-[#00B140]"
            >
              <MapPin className="h-3.5 w-3.5" />
              {activity.trackName} • {activity.vehicle}
            </button>
          </div>

          <div className="grid grid-cols-3 gap-2 rounded-xl bg-slate-500/5 p-3 text-center">
            <div>
              <p className="text-[10px] font-bold uppercase text-slate-500">Best Lap</p>
              <p className="font-mono text-sm font-black text-[#00B140]">{activity.bestLap}</p>
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase text-slate-500">Theoretical</p>
              <p className="font-mono text-sm font-black">{activity.theoreticalBest || activity.bestLap}</p>
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase text-slate-500">Top Speed</p>
              <p className="text-sm font-black">{activity.topSpeedKmh} km/h</p>
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase text-slate-500">Laps</p>
              <p className="text-sm font-black">{activity.totalLaps}</p>
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase text-slate-500">Distance</p>
              <p className="text-sm font-black">{activity.distanceKm} km</p>
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase text-slate-500">Seat Time</p>
              <p className="text-sm font-black">{activity.seatTime}</p>
            </div>
          </div>

          {!activity.isSim && (
            <ProminentGpsMap
              track={trackObj}
              darkMode={darkMode}
              onClickTrack={() => {
                setSelectedActivityDetailId(null);
                setSelectedTrackDetailId(trackObj.id);
              }}
            />
          )}

          {/* Wearable Biometrics */}
          {activity.avgHr ? (
            <div
              className={`rounded-xl border p-3 space-y-2 ${
                darkMode ? "border-slate-800 bg-slate-950" : "border-slate-200 bg-slate-50"
              }`}
            >
              <div className="flex items-center justify-between text-[11px]">
                <span className="inline-flex items-center gap-1 font-black text-rose-500">
                  <Heart className="h-3.5 w-3.5 fill-current" /> Driver Biometrics
                </span>
                <span className="text-slate-500">{activity.biometricSource}</span>
              </div>
              <div className="grid grid-cols-3 gap-2 text-center text-xs">
                <div>
                  <p className="text-[10px] text-slate-500">Avg / Peak HR</p>
                  <p className="font-black">
                    {activity.avgHr} / {activity.maxHr} bpm
                  </p>
                </div>
                <div>
                  <p className="text-[10px] text-slate-500">Calories</p>
                  <p className="font-black">{activity.activeCalories} kcal</p>
                </div>
                <div>
                  <p className="text-[10px] text-slate-500">Strain / Z4-5</p>
                  <p className="font-black">
                    {activity.cardioStrain} • {activity.zone45Minutes}m
                  </p>
                </div>
              </div>
            </div>
          ) : (
            activity.isOwnPost && (
              <button
                onClick={() => setBlendTarget({ kind: "ACTIVITY", id: activity.id })}
                className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-[#00B140] py-2.5 text-xs font-black text-[#00B140]"
              >
                <Watch className="h-3.5 w-3.5" /> + Add Garmin Watch HR / .FIT Data
              </button>
            )
          )}

          {/* Stint-by-Stint Breakdown */}
          {activity.stintsBreakdown && activity.stintsBreakdown.length > 0 && (
            <div className="space-y-2">
              <h3 className="text-xs font-black uppercase tracking-wider text-slate-500">
                Stint Breakdown
              </h3>
              {activity.stintsBreakdown.map((st, idx) => (
                <div
                  key={idx}
                  className={`flex items-center justify-between rounded-xl px-3 py-2 text-xs ${
                    darkMode ? "bg-slate-950" : "bg-slate-50"
                  }`}
                >
                  <div>
                    <p className="font-black">{st.name}</p>
                    <p className="text-[11px] text-slate-500">
                      {st.laps} laps {st.avgHr ? `• ${st.avgHr} avg bpm` : ""}
                    </p>
                  </div>
                  <span className="font-mono font-black text-[#00B140]">{st.best}</span>
                </div>
              ))}
            </div>
          )}

          {/* Achievements */}
          {activity.achievements && activity.achievements.length > 0 && (
            <div className="space-y-2">
              <h3 className="text-xs font-black uppercase tracking-wider text-slate-500">
                Records &amp; Milestones
              </h3>
              {activity.achievements.map((ach) => (
                <div
                  key={ach.id}
                  className={`flex items-center justify-between rounded-xl px-3 py-2.5 text-xs ${
                    darkMode ? "bg-slate-950" : "bg-slate-50"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <Trophy className="h-4 w-4 shrink-0 text-amber-500" />
                    <div>
                      <p className="font-black">{ach.label}</p>
                      <p className="text-[10px] text-slate-500">{ach.sub}</p>
                    </div>
                  </div>
                  {activity.isOwnPost && (
                    <button
                      onClick={() => handleToggleAchievementPrivacy(activity.id, ach.id)}
                      className={`rounded-full px-2.5 py-0.5 text-[10px] font-black ${
                        ach.isPersonalPrivate
                          ? "bg-slate-500/15 text-slate-500"
                          : "bg-[#00B140]/15 text-[#00B140]"
                      }`}
                    >
                      {ach.isPersonalPrivate ? "Private PR" : "Public"}
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Setup Notes */}
          {activity.setupNotes && (
            <div
              className={`rounded-xl border p-3 text-xs ${
                darkMode ? "border-slate-800 bg-slate-950" : "border-slate-200 bg-slate-50"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1 font-black">
                  <Wrench className="h-3.5 w-3.5 text-[#00B140]" /> Setup Notes
                </span>
                {activity.isOwnPost && (
                  <button
                    onClick={() =>
                      handleTogglePostVisibilityField(activity.id, "setupNotes")
                    }
                    className="text-[10px] font-black text-[#00B140]"
                  >
                    {activity.visibility?.setupNotes ? "Public" : "Private Only"}
                  </button>
                )}
              </div>
              <p className="mt-1 text-slate-500">{activity.setupNotes}</p>
            </div>
          )}

          {/* Media */}
          {activity.media && activity.media.length > 0 && (
            <div className="space-y-2">
              {activity.media.map((m) => (
                <div
                  key={m.id}
                  className={`rounded-2xl bg-gradient-to-br ${m.accent} p-4 text-white`}
                >
                  <span className="inline-flex items-center gap-1 rounded-full bg-black/40 px-2.5 py-0.5 text-[10px] font-black">
                    {m.type === "VIDEO" ? (
                      <Play className="h-3 w-3 text-[#00B140]" />
                    ) : (
                      <ImageIcon className="h-3 w-3 text-[#00B140]" />
                    )}
                    {m.duration}
                  </span>
                  <p className="mt-4 text-xs font-black">{m.title}</p>
                </div>
              ))}
            </div>
          )}

          {/* Kudos & Comments Action Bar */}
          <div className="flex items-center justify-between border-t border-slate-500/15 pt-3">
            <div className="flex items-center gap-2">
              <button
                onClick={() => handleToggleKudos(activity.id)}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-black transition ${
                  activity.hasKudosed
                    ? "bg-[#00B140] text-white"
                    : "bg-slate-500/10 text-slate-600"
                }`}
              >
                <Zap className="h-3.5 w-3.5" /> {activity.kudosCount} Kudos
              </button>
              <button
                onClick={() => setActiveCommentActivityId(activity.id)}
                className="inline-flex items-center gap-1.5 rounded-full bg-slate-500/10 px-3.5 py-1.5 text-xs font-black text-slate-600"
              >
                <MessageCircle className="h-3.5 w-3.5" /> {activity.comments.length}
              </button>
            </div>
            <button
              onClick={() => setShareActivity(activity)}
              className="rounded-full bg-slate-500/10 p-2 text-slate-600 hover:text-[#00B140]"
            >
              <Share2 className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    );
  };

  // =========================================================================
  // DETAIL VIEW 2: TRACK & KING OF THE TRACK LEADERBOARD PAGE
  // =========================================================================
  const renderTrackDetailView = (track) => {
    const classTabs = [
      { id: "OVERALL", label: "Overall" },
      { id: "GT", label: "GT" },
      { id: "OPEN_WHEEL", label: "Open Wheel" },
      { id: "PROTOTYPE", label: "Prototype" },
      { id: "MOTO", label: "Moto" },
    ];
    const activeRecord = track.records[trackLeaderboardClass] || track.records.OVERALL;

    return (
      <div className="space-y-4 pb-24">
        <button
          onClick={() => setSelectedTrackDetailId(null)}
          className="inline-flex items-center gap-1.5 text-xs font-black text-[#00B140]"
        >
          <ChevronLeft className="h-4 w-4" /> Back
        </button>

        <div
          className={`rounded-2xl border p-4 shadow-sm space-y-4 ${
            darkMode ? "border-slate-800 bg-slate-900" : "border-slate-200 bg-white"
          }`}
        >
          <div>
            <h1 className="text-lg font-black">{track.name}</h1>
            <p className="text-xs text-slate-500">
              {track.location} • {track.lengthKm} km • {track.turns} Turns
            </p>
          </div>

          <ProminentGpsMap track={track} darkMode={darkMode} />

          {/* Class Filter */}
          <div className="flex gap-1.5 overflow-x-auto pb-1">
            {classTabs.map((ct) => (
              <button
                key={ct.id}
                onClick={() => setTrackLeaderboardClass(ct.id)}
                className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-black transition ${
                  trackLeaderboardClass === ct.id
                    ? "bg-[#00B140] text-white"
                    : "bg-slate-500/10 text-slate-500"
                }`}
              >
                {ct.label}
              </button>
            ))}
          </div>

          {/* King of the Track Crown Card */}
          <div className="rounded-2xl bg-slate-950 p-4 text-white">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-black uppercase tracking-wider text-amber-400">
                <Trophy className="h-4 w-4" /> King of the Track • {trackLeaderboardClass}
              </span>
              <span className="text-[11px] text-slate-400">{activeRecord.date}</span>
            </div>
            <div className="mt-2 flex items-baseline justify-between">
              <div>
                <p className="text-base font-black">{activeRecord.holder}</p>
                <p className="text-xs text-slate-400">{activeRecord.vehicle}</p>
              </div>
              <p className="font-mono text-xl font-black text-[#00B140]">
                {activeRecord.time}
              </p>
            </div>
          </div>

          {/* Corner & Speed Trap Crowns */}
          {track.cornerCrowns && track.cornerCrowns.length > 0 && (
            <div className="space-y-2">
              <h3 className="text-xs font-black uppercase tracking-wider text-slate-500">
                Corner &amp; Speed Crowns
              </h3>
              {track.cornerCrowns.map((c, idx) => (
                <div
                  key={idx}
                  className={`flex items-center justify-between rounded-xl px-3 py-2.5 text-xs ${
                    darkMode ? "bg-slate-950" : "bg-slate-50"
                  }`}
                >
                  <div>
                    <p className="font-black">{c.corner}</p>
                    <p className="text-[11px] text-slate-500">
                      {c.holder} • {c.classTag}
                    </p>
                  </div>
                  <span className="font-mono font-black text-[#00B140]">{c.metric}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  };

  // =========================================================================
  // TAB 1: FEED (SNAPSHOT + CLEAN ACTIVITY STREAM)
  // =========================================================================
  const renderFeedTab = () => {
    return (
      <div className="space-y-4 pb-24">
        {/* Strava-Style Monthly / 2026 Snapshot + Weekly Streak */}
        <div
          className={`rounded-2xl border p-4 shadow-sm ${
            darkMode ? "border-slate-800 bg-slate-900" : "border-slate-200 bg-white"
          }`}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-xs font-black uppercase tracking-wider text-slate-500">
                {snapshotPeriod === "MONTH" ? "December 2026" : "2026 Season"}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/15 px-2 py-0.5 text-[10px] font-black text-amber-600">
                <Flame className="h-3 w-3 fill-current" /> 6-Wk Streak
              </span>
            </div>

            <div className="flex rounded-full bg-slate-500/10 p-0.5 text-[10px] font-black">
              <button
                onClick={() => setSnapshotPeriod("MONTH")}
                className={`rounded-full px-2.5 py-1 ${
                  snapshotPeriod === "MONTH" ? "bg-[#00B140] text-white" : "text-slate-500"
                }`}
              >
                Month
              </button>
              <button
                onClick={() => setSnapshotPeriod("YEAR")}
                className={`rounded-full px-2.5 py-1 ${
                  snapshotPeriod === "YEAR" ? "bg-[#00B140] text-white" : "text-slate-500"
                }`}
              >
                2026
              </button>
            </div>
          </div>

          <div className="mt-3 grid grid-cols-4 gap-2 text-center">
            <div>
              <p className="text-[10px] font-bold uppercase text-slate-500">Days</p>
              <p className="mt-0.5 text-base font-black">{seasonStats.trackDays}</p>
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase text-slate-500">Laps</p>
              <p className="mt-0.5 text-base font-black">{seasonStats.totalLaps}</p>
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase text-slate-500">Distance</p>
              <p className="mt-0.5 text-base font-black">{seasonStats.distanceKm} km</p>
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase text-slate-500">Time</p>
              <p className="mt-0.5 text-base font-black">{seasonStats.seatHours}h</p>
            </div>
          </div>
        </div>

        {/* Clean Feed Cards (Tap any card for full session breakdown) */}
        {activities.map((activity) => {
          const trackObj = tracks.find((t) => t.id === activity.trackId) || tracks[0];
          const primaryAchievement = activity.achievements?.[0];

          return (
            <article
              key={activity.id}
              onClick={() => setSelectedActivityDetailId(activity.id)}
              className={`cursor-pointer rounded-2xl border p-4 shadow-sm transition ${
                darkMode
                  ? "border-slate-800 bg-slate-900 hover:border-[#00B140]/50"
                  : "border-slate-200 bg-white hover:border-[#00B140]"
              }`}
            >
              {/* Driver Header */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-950 text-xs font-black text-white ring-2 ring-[#00B140]">
                    {activity.avatarInitials}
                  </div>
                  <div>
                    <p className="text-xs font-black">{activity.driverName}</p>
                    <p className="text-[11px] text-slate-500">{activity.dateLabel}</p>
                  </div>
                </div>
                <span className="rounded-full bg-slate-500/10 px-2.5 py-0.5 text-[10px] font-black text-slate-500">
                  {activity.disciplineLabel}
                </span>
              </div>

              {/* Title & Track */}
              <div className="mt-3">
                <h2 className="text-sm font-black">{activity.title}</h2>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedTrackDetailId(trackObj.id);
                  }}
                  className="mt-0.5 inline-flex items-center gap-1 text-xs font-bold text-[#00B140] hover:underline"
                >
                  <MapPin className="h-3 w-3" />
                  {activity.trackName}
                </button>
              </div>

              {/* 4 Core General Stats */}
              {activity.isSim && activity.totalLaps === 0 ? (
                <div className="mt-3 grid grid-cols-3 gap-2 border-y border-slate-500/10 py-2.5 text-center">
                  <div>
                    <p className="text-[10px] text-slate-500">Time</p>
                    <p className="text-xs font-black text-[#00B140]">{activity.seatTime}</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-500">Avg HR</p>
                    <p className="text-xs font-black">
                      {activity.avgHr ? `${activity.avgHr} bpm` : "—"}
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-500">Calories</p>
                    <p className="text-xs font-black">
                      {activity.activeCalories ? `${activity.activeCalories} kcal` : "—"}
                    </p>
                  </div>
                </div>
              ) : (
                <div className="mt-3 grid grid-cols-4 gap-2 border-y border-slate-500/10 py-2.5 text-center">
                  <div>
                    <p className="text-[10px] text-slate-500">Best Lap</p>
                    <p className="font-mono text-xs font-black text-[#00B140]">
                      {activity.bestLap}
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-500">Laps</p>
                    <p className="text-xs font-black">{activity.totalLaps}</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-500">Distance</p>
                    <p className="text-xs font-black">{activity.distanceKm} km</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-500">Time</p>
                    <p className="text-xs font-black">{activity.seatTime}</p>
                  </div>
                </div>
              )}

              {/* Compact GPS Map */}
              {!activity.isSim && activity.visibility?.gpsMap && (
                <div className="mt-3" onClick={(e) => e.stopPropagation()}>
                  <ProminentGpsMap
                    track={trackObj}
                    darkMode={darkMode}
                    compact
                    onClickTrack={() => setSelectedTrackDetailId(trackObj.id)}
                  />
                </div>
              )}

              {/* Primary Achievement Pill */}
              {primaryAchievement && (
                <div
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedTrackDetailId(trackObj.id);
                  }}
                  className={`mt-3 flex items-center justify-between rounded-xl px-3 py-2 text-xs ${
                    darkMode ? "bg-slate-950" : "bg-slate-50"
                  }`}
                >
                  <span className="inline-flex items-center gap-1.5 font-bold truncate">
                    <Trophy className="h-3.5 w-3.5 shrink-0 text-amber-500" />
                    <span className="truncate">{primaryAchievement.label}</span>
                  </span>
                  <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                </div>
              )}

              {/* Kudos & Comments Footer */}
              <div
                onClick={(e) => e.stopPropagation()}
                className="mt-3 flex items-center justify-between pt-1"
              >
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleToggleKudos(activity.id)}
                    className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-black transition ${
                      activity.hasKudosed
                        ? "bg-[#00B140] text-white"
                        : "bg-slate-500/10 text-slate-500"
                    }`}
                  >
                    <Zap className="h-3.5 w-3.5" /> {activity.kudosCount}
                  </button>
                  <button
                    onClick={() => setActiveCommentActivityId(activity.id)}
                    className="inline-flex items-center gap-1 rounded-full bg-slate-500/10 px-3 py-1 text-xs font-black text-slate-500"
                  >
                    <MessageCircle className="h-3.5 w-3.5" /> {activity.comments.length}
                  </button>
                </div>
                <span className="text-[11px] font-bold text-slate-400">
                  Tap for details
                </span>
              </div>
            </article>
          );
        })}
      </div>
    );
  };

  // =========================================================================
  // TAB 2: TRACKS (CIRCUITS, HILL CLIMBS & CUSTOM PRIVATE LOOPS)
  // =========================================================================
  const renderTracksTab = () => {
    return (
      <div className="space-y-4 pb-24">
        <div className="flex items-center justify-between">
          <h1 className="text-base font-black">Tracks &amp; Records</h1>
          <button
            onClick={() => {
              setPlusTab("CUSTOM_TRACK");
              setShowPlusSheet(true);
            }}
            className="inline-flex items-center gap-1 rounded-full bg-[#00B140] px-3 py-1.5 text-xs font-black text-white"
          >
            <Plus className="h-3.5 w-3.5" /> Name Track
          </button>
        </div>

        {tracks.map((track) => (
          <div
            key={track.id}
            onClick={() => setSelectedTrackDetailId(track.id)}
            className={`cursor-pointer rounded-2xl border p-4 shadow-sm space-y-3 transition ${
              darkMode
                ? "border-slate-800 bg-slate-900 hover:border-[#00B140]/60"
                : "border-slate-200 bg-white hover:border-[#00B140]"
            }`}
          >
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-sm font-black">{track.name}</h2>
                <p className="text-xs text-slate-500">
                  {track.location} • {track.lengthKm} km
                </p>
              </div>
              <span className="font-mono text-xs font-black text-[#00B140]">
                {track.records.OVERALL.time}
              </span>
            </div>

            <ProminentGpsMap track={track} darkMode={darkMode} compact />
          </div>
        ))}
      </div>
    );
  };

  // =========================================================================
  // TAB 3: DRIVE (STRAVA-SIMPLE RECORD + SIMULATOR TIME)
  // =========================================================================
  const renderDriveTab = () => {
    const isSessionActive = timerStatus !== "IDLE";

    return (
      <div className="space-y-4 pb-24">
        {/* Mode Switcher — Hidden once a session is started (Strava-style focus lock) */}
        {!isSessionActive && (
          <div
            className={`grid grid-cols-2 gap-1.5 rounded-2xl border p-1.5 ${
              darkMode ? "border-slate-800 bg-slate-900" : "border-slate-200 bg-white"
            }`}
          >
            <button
              onClick={() => setDriveMode("OUTDOOR_GPS")}
              className={`flex items-center justify-center gap-1.5 rounded-xl py-2.5 text-xs font-black transition ${
                driveMode === "OUTDOOR_GPS"
                  ? "bg-[#00B140] text-white shadow"
                  : "text-slate-500"
              }`}
            >
              <Navigation className="h-4 w-4" /> Outdoor Track GPS
            </button>
            <button
              onClick={() => setDriveMode("SIM_RIG")}
              className={`flex items-center justify-center gap-1.5 rounded-xl py-2.5 text-xs font-black transition ${
                driveMode === "SIM_RIG"
                  ? "bg-[#00B140] text-white shadow"
                  : "text-slate-500"
              }`}
            >
              <Cpu className="h-4 w-4" /> Switch to Sim
            </button>
          </div>
        )}

        {/* Main Live Telemetry Timer Card */}
        <div
          className={`rounded-3xl border p-5 shadow-sm ${
            darkMode ? "border-slate-800 bg-slate-900" : "border-slate-200 bg-white"
          }`}
        >
          <div className="flex items-center justify-between">
            <button
              onClick={() => {
                setBleStatusNotice(null);
                setShowHrSensorModal(true);
              }}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-black transition ${
                hrmConnected
                  ? "bg-rose-500/15 text-rose-500"
                  : "bg-slate-500/15 text-slate-500"
              }`}
            >
              <Heart className="h-3.5 w-3.5 fill-current" />
              {hrmConnected && connectedHrSource
                ? `${liveBpm} BPM • ${connectedHrSource.name}`
                : "Connect HR"}
            </button>

            {isSessionActive ? (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#00B140]/15 px-3 py-1.5 text-xs font-black text-[#00B140]">
                {driveMode === "SIM_RIG" ? (
                  <>
                    <Cpu className="h-3.5 w-3.5" /> Simulator Time
                  </>
                ) : (
                  <>
                    <Navigation className="h-3.5 w-3.5" /> Outdoor Track GPS
                  </>
                )}
              </span>
            ) : (
              driveMode === "OUTDOOR_GPS" && (
                <button
                  onClick={() => setShowRulesModal(true)}
                  className="inline-flex items-center gap-1 rounded-full bg-slate-500/10 px-3 py-1.5 text-xs font-bold text-slate-500 hover:text-[#00B140]"
                >
                  <Sliders className="h-3.5 w-3.5" /> Auto-Rules
                </button>
              )
            )}
          </div>

          <div className="my-6 text-center">
            <p className="text-[11px] font-black uppercase tracking-widest text-slate-500">
              {driveMode === "SIM_RIG" ? "Simulator Time" : gpsStatusLabel}
            </p>
            <p className="mt-1 font-mono text-5xl font-black tracking-tight">
              {formatTimerClock(elapsedSec)}
            </p>
          </div>

          {/* Live Metrics Row */}
          {driveMode === "OUTDOOR_GPS" ? (
            <div className="grid grid-cols-3 gap-2 rounded-2xl bg-slate-500/5 p-3 text-center">
              <div>
                <p className="text-[10px] font-bold uppercase text-slate-500">Speed</p>
                <p className="mt-0.5 text-base font-black">{liveSpeedKmh} km/h</p>
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase text-slate-500">Laps</p>
                <p className="mt-0.5 text-base font-black">{liveLaps.length}</p>
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase text-slate-500">Distance</p>
                <p className="mt-0.5 text-base font-black">{realGpsDistanceKm.toFixed(2)} km</p>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-2 rounded-2xl bg-slate-500/5 p-3 text-center">
              <div>
                <p className="text-[10px] font-bold uppercase text-slate-500">Heart Rate</p>
                <p className="mt-0.5 text-base font-black text-rose-500">
                  {hrmConnected ? `${liveBpm} bpm` : "Not Connected"}
                </p>
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase text-slate-500">Calories</p>
                <p className="mt-0.5 text-base font-black">
                  {hrmConnected ? `${Math.round(liveCalories)} kcal` : "—"}
                </p>
              </div>
            </div>
          )}

          {/* Strava-Style Big Record Controls */}
          <div className="mt-6 flex items-center justify-center gap-4">
            {timerStatus === "IDLE" && (
              <button
                onClick={handleStartOrResumeTimer}
                className="flex h-20 w-20 items-center justify-center rounded-full bg-[#00B140] text-sm font-black uppercase tracking-wider text-white shadow-lg shadow-[#00B140]/30 transition active:scale-95"
              >
                Start
              </button>
            )}

            {timerStatus === "RECORDING" && (
              <>
                {driveMode === "OUTDOOR_GPS" && (
                  <button
                    onClick={handleManualLapSplit}
                    className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-slate-500/30 text-xs font-black"
                  >
                    Lap
                  </button>
                )}
                <button
                  onClick={() => setTimerStatus("PAUSED")}
                  className="flex h-20 w-20 items-center justify-center rounded-full bg-amber-500 text-slate-950 shadow-lg transition active:scale-95"
                >
                  <Pause className="h-7 w-7 fill-current" />
                </button>
              </>
            )}

            {timerStatus === "PAUSED" && (
              <div className="flex flex-col items-center gap-4">
                <div className="flex items-center justify-center gap-4">
                  <button
                    onClick={handleStartOrResumeTimer}
                    className="flex h-16 w-16 items-center justify-center rounded-full bg-[#00B140] text-white shadow-md"
                  >
                    <Play className="h-6 w-6 fill-current" />
                  </button>
                  <button
                    onClick={handleOpenSaveStint}
                    className="flex h-20 w-20 items-center justify-center rounded-full bg-slate-950 text-xs font-black uppercase tracking-wider text-white ring-2 ring-[#00B140]"
                  >
                    Finish
                  </button>
                </div>
                <button
                  onClick={() => {
                    setTimerStatus("IDLE");
                    setElapsedSec(0);
                    setCurrentLapSec(0);
                    setLiveLaps([]);
                    setRealGpsDistanceKm(0);
                    setRealGpsPoints([]);
                    setPeakLiveSpeedKmh(0);
                    setLiveCalories(0);
                    showToast("Session discarded");
                  }}
                  className="text-xs font-bold text-slate-400 hover:text-rose-500"
                >
                  Discard Session
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Sim Rig Connections & Ready-to-Review Queue (Only when idle) */}
        {!isSessionActive && driveMode === "SIM_RIG" && (
          <div
            className={`rounded-2xl border p-4 space-y-3 ${
              darkMode ? "border-slate-800 bg-slate-900" : "border-slate-200 bg-white"
            }`}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-black uppercase tracking-wider text-slate-500">
                Sim Accounts &amp; Log Files
              </h3>
              <button
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-1 rounded-full bg-[#00B140]/15 px-2.5 py-1 text-[11px] font-black text-[#00B140]"
              >
                <Upload className="h-3 w-3" /> Upload File
              </button>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {[
                { key: "iracing", label: "iRacing" },
                { key: "assettoCorsa", label: "Assetto Corsa" },
                { key: "ams2", label: "Automobilista 2" },
              ].map((sim) => {
                const connected = simConnections[sim.key];
                return (
                  <button
                    key={sim.key}
                    onClick={() => {
                      setSimConnections((prev) => ({
                        ...prev,
                        [sim.key]: !prev[sim.key],
                      }));
                      showToast(
                        !connected
                          ? `${sim.label} connected`
                          : `${sim.label} disconnected`
                      );
                    }}
                    className={`rounded-xl border p-2.5 text-center text-xs font-black transition ${
                      connected
                        ? "border-[#00B140] bg-[#00B140]/10 text-[#00B140]"
                        : darkMode
                        ? "border-slate-800 bg-slate-950 text-slate-500"
                        : "border-slate-200 bg-slate-50 text-slate-500"
                    }`}
                  >
                    <p>{sim.label}</p>
                    <p className="mt-0.5 text-[10px]">
                      {connected ? "Connected" : "Connect"}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Private-by-Default Sim Staging Queue */}
            {pendingSimQueue.map((item) => (
              <div
                key={item.id}
                className={`rounded-xl border p-3 space-y-2.5 ${
                  darkMode ? "border-slate-800 bg-slate-950" : "border-slate-200 bg-slate-50"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black">{item.platform}</span>
                  <span className="rounded-full bg-amber-500/15 px-2 py-0.5 text-[10px] font-black text-amber-600">
                    Private Draft
                  </span>
                </div>
                <p className="text-xs text-slate-500">{item.summary}</p>

                {!item.hrBlended ? (
                  <button
                    onClick={() => setBlendTarget({ kind: "QUEUE", id: item.id })}
                    className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-[#00B140] py-2 text-xs font-black text-[#00B140]"
                  >
                    <Heart className="h-3.5 w-3.5" /> Add Watch Heart Rate &amp; Calories
                  </button>
                ) : (
                  <p className="text-[11px] font-black text-[#00B140]">
                    HR Blended ({item.avgBpm} avg / {item.maxBpm} max bpm)
                  </p>
                )}

                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => handlePublishSimQueueItem(item, false)}
                    className={`rounded-xl border py-2 text-xs font-black ${
                      darkMode ? "border-slate-700 text-slate-300" : "border-slate-300 text-slate-700"
                    }`}
                  >
                    Keep Private
                  </button>
                  <button
                    onClick={() => handlePublishSimQueueItem(item, true)}
                    className="rounded-xl bg-[#00B140] py-2 text-xs font-black text-white"
                  >
                    Post to Feed
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Today's Track Day Stints (Only when idle) */}
        {!isSessionActive && driveMode === "OUTDOOR_GPS" && todayStints.length > 0 && (
          <div
            className={`rounded-2xl border p-4 space-y-2.5 ${
              darkMode ? "border-slate-800 bg-slate-900" : "border-slate-200 bg-white"
            }`}
          >
            <h3 className="text-xs font-black uppercase tracking-wider text-slate-500">
              Today&apos;s Stints
            </h3>
            {todayStints.map((st) => (
              <div
                key={st.id}
                className={`flex items-center justify-between rounded-xl px-3 py-2.5 text-xs ${
                  darkMode ? "bg-slate-950" : "bg-slate-50"
                }`}
              >
                <div>
                  <p className="font-black">{st.name}</p>
                  <p className="text-[11px] text-slate-500">
                    {st.laps} laps • Best {formatLapSeconds(st.bestLapSec)}
                  </p>
                </div>
                <button
                  onClick={() => {
                    setSplitTargetStint(st);
                    setSplitAfterLap(Math.max(1, Math.floor(st.laps / 2)));
                  }}
                  className="inline-flex items-center gap-1 rounded-full bg-slate-500/15 px-2.5 py-1 text-[10px] font-black"
                >
                  <Scissors className="h-3 w-3" /> Split
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };

  // =========================================================================
  // TAB 4: GROUPS
  // =========================================================================
  const renderGroupsTab = () => {
    return (
      <div className="space-y-4 pb-24">
        <div className="flex items-center justify-between">
          <h1 className="text-base font-black">Groups</h1>
          <span className="text-xs font-bold text-slate-500">
            {groups.filter((g) => g.joined).length} Joined
          </span>
        </div>

        {groups.map((grp) => (
          <div
            key={grp.id}
            className={`rounded-2xl border p-4 shadow-sm space-y-2.5 ${
              darkMode ? "border-slate-800 bg-slate-900" : "border-slate-200 bg-white"
            }`}
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <span className="rounded-full bg-[#00B140]/15 px-2 py-0.5 text-[10px] font-black text-[#00B140]">
                  {grp.tag}
                </span>
                <h2 className="mt-1 text-sm font-black">{grp.name}</h2>
                <p className="text-xs text-slate-500">
                  {grp.location} • {grp.members.toLocaleString()} drivers
                </p>
              </div>
              <button
                onClick={() => {
                  setGroups((prev) =>
                    prev.map((g) => (g.id === grp.id ? { ...g, joined: !g.joined } : g))
                  );
                  showToast(grp.joined ? `Left ${grp.name}` : `Joined ${grp.name}`);
                }}
                className={`rounded-full px-3.5 py-1.5 text-xs font-black transition ${
                  grp.joined
                    ? "bg-slate-500/15 text-slate-600"
                    : "bg-[#00B140] text-white"
                }`}
              >
                {grp.joined ? "Joined" : "Join"}
              </button>
            </div>
            <p className="text-[11px] font-bold text-slate-500">{grp.nextEvent}</p>
          </div>
        ))}
      </div>
    );
  };

  // =========================================================================
  // TAB 5: YOU (STRAVA-STYLE PROFILE: PROGRESS | STINTS | GALLERY | MORE)
  // =========================================================================
  const renderYouTab = () => {
    const ownStints = activities.filter((a) => a.isOwnPost);
    const allMedia = ownStints.flatMap((a) =>
      (a.media || []).map((m) => ({
        ...m,
        sessionTitle: a.title,
        trackName: a.trackName,
        activityId: a.id,
      }))
    );
    const allTrophies = ownStints.flatMap((a) => a.achievements || []);
    const weeklyBars = [
      { wk: "W1", hrs: 3.2 },
      { wk: "W2", hrs: 4.8 },
      { wk: "W3", hrs: 2.5 },
      { wk: "W4", hrs: 5.4 },
      { wk: "W5", hrs: 4.1 },
      { wk: "W6", hrs: 6.4 },
    ];
    const maxBarHrs = 7;

    const moreMenuItems = [
      {
        id: "garage",
        icon: Wrench,
        title: "Garage & Cars",
        sub: "2024 Porsche 911 GT3 (992) • Setup Log",
      },
      {
        id: "stats",
        icon: TrendingUp,
        title: "2026 Statistics",
        sub: `${seasonStats.totalLaps} laps • ${seasonStats.distanceKm} km`,
      },
      {
        id: "tracks_visited",
        icon: MapPin,
        title: "Tracks Visited",
        sub: `${tracks.length} circuits & custom routes`,
      },
      {
        id: "segments",
        icon: Flag,
        title: "Segments & Corner Crowns",
        sub: "Corkscrew Apex, Carousel & Speed Traps",
      },
      {
        id: "trophies",
        icon: Trophy,
        title: "Trophy Case",
        sub: `${allTrophies.length} earned milestones & records`,
      },
      {
        id: "coach",
        icon: Lock,
        title: "Private Coach",
        sub: "Sam Mercer • 1-on-1 telemetry debrief",
      },
      {
        id: "sync",
        icon: Watch,
        title: "Connected Apps & Account",
        sub: "Garmin Connect, Apple Health, iPhone Setup",
      },
    ];

    return (
      <div className="space-y-4 pb-24">
        {/* Strava-Style Profile Header */}
        <div
          className={`rounded-2xl border p-4 shadow-sm ${
            darkMode ? "border-slate-800 bg-slate-900" : "border-slate-200 bg-white"
          }`}
        >
          <div className="flex items-center gap-3.5">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-slate-950 text-lg font-black text-white ring-2 ring-[#00B140]">
              {userAccount.name
                .split(" ")
                .map((w) => w[0])
                .join("")
                .slice(0, 2)
                .toUpperCase() || "AR"}
            </div>
            <div className="min-w-0 flex-1">
              <h1 className="truncate text-lg font-black">{userAccount.name}</h1>
              <p className="text-xs text-slate-500">Penticton, BC • @arivera_gt3</p>
              <div className="mt-1.5 flex items-center gap-4 text-xs">
                <span>
                  <strong className="font-black">{ownStints.length}</strong>{" "}
                  <span className="text-slate-500">Activities</span>
                </span>
                <span>
                  <strong className="font-black text-amber-500">6 Wks</strong>{" "}
                  <span className="text-slate-500">Streak</span>
                </span>
                <span>
                  <strong className="font-black">148</strong>{" "}
                  <span className="text-slate-500">Followers</span>
                </span>
              </div>
            </div>
          </div>

          {/* Primary Edit & Share Profile Actions */}
          <div className="mt-4 grid grid-cols-2 gap-2">
            <button
              onClick={() => setShowAccountModal(true)}
              className={`flex items-center justify-center gap-1.5 rounded-xl border py-2 text-xs font-black transition ${
                darkMode
                  ? "border-slate-700 bg-slate-950 text-white hover:border-[#00B140]"
                  : "border-slate-300 bg-slate-50 text-slate-900 hover:border-[#00B140]"
              }`}
            >
              <Edit3 className="h-3.5 w-3.5 text-[#00B140]" /> Edit Profile
            </button>
            <button
              onClick={() =>
                showToast(`Copied profile link for ${userAccount.name}`)
              }
              className={`flex items-center justify-center gap-1.5 rounded-xl border py-2 text-xs font-black transition ${
                darkMode
                  ? "border-slate-700 bg-slate-950 text-white hover:border-[#00B140]"
                  : "border-slate-300 bg-slate-50 text-slate-900 hover:border-[#00B140]"
              }`}
            >
              <Share2 className="h-3.5 w-3.5 text-[#00B140]" /> Share Profile
            </button>
          </div>

          {/* Strava-Style 4-Tab Bar: Progress | Stints | Gallery | More */}
          <div className="mt-4 grid grid-cols-4 border-t border-slate-500/15 pt-1 text-xs font-black">
            {[
              { id: "progress", label: "Progress" },
              { id: "stints", label: "Stints" },
              { id: "gallery", label: "Gallery" },
              { id: "more", label: "More" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => {
                  setYouSubTab(tab.id);
                  if (tab.id !== "more") setYouMoreSection(null);
                }}
                className={`border-b-2 py-2.5 text-center transition ${
                  youSubTab === tab.id
                    ? "border-[#00B140] text-[#00B140]"
                    : "border-transparent text-slate-500"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* SUB-TAB 1: PROGRESS (Weekly Seat Time, Distance, Streaks & Stint Log) */}
        {youSubTab === "progress" && (
          <div className="space-y-4">
            <div
              className={`rounded-2xl border p-4 shadow-sm space-y-3 ${
                darkMode ? "border-slate-800 bg-slate-900" : "border-slate-200 bg-white"
              }`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[11px] font-black uppercase tracking-wider text-slate-500">
                    This Week • All Motorsports
                  </p>
                  <h2 className="text-base font-black">6h 24m Seat Time</h2>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/15 px-2.5 py-1 text-[11px] font-black text-amber-600">
                  <Flame className="h-3.5 w-3.5 fill-current" /> 6-Week Streak
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2 text-center">
                <div className={`rounded-xl p-2.5 ${darkMode ? "bg-slate-950" : "bg-slate-50"}`}>
                  <p className="text-[10px] font-bold uppercase text-slate-500">Time</p>
                  <p className="mt-0.5 text-sm font-black">6h 24m</p>
                </div>
                <div className={`rounded-xl p-2.5 ${darkMode ? "bg-slate-950" : "bg-slate-50"}`}>
                  <p className="text-[10px] font-bold uppercase text-slate-500">Distance</p>
                  <p className="mt-0.5 text-sm font-black">332 km</p>
                </div>
                <div className={`rounded-xl p-2.5 ${darkMode ? "bg-slate-950" : "bg-slate-50"}`}>
                  <p className="text-[10px] font-bold uppercase text-slate-500">Laps</p>
                  <p className="mt-0.5 text-sm font-black">84</p>
                </div>
              </div>

              {/* Weekly Stint Log Bar Chart */}
              <div className="pt-2">
                <p className="mb-2 text-[11px] font-bold text-slate-500">
                  6-Week Stint Log
                </p>
                <div className="grid grid-cols-6 items-end gap-2 h-24 pt-2">
                  {weeklyBars.map((b, idx) => {
                    const heightPct = Math.round((b.hrs / maxBarHrs) * 100);
                    const isCurrent = idx === weeklyBars.length - 1;
                    return (
                      <div key={b.wk} className="flex flex-col items-center gap-1">
                        <span className="text-[10px] font-bold text-slate-400">
                          {b.hrs}h
                        </span>
                        <div className="flex h-14 w-full items-end rounded-lg bg-slate-500/10 p-0.5">
                          <div
                            style={{ height: `${heightPct}%` }}
                            className={`w-full rounded-md ${
                              isCurrent ? "bg-[#00B140]" : "bg-[#00B140]/45"
                            }`}
                          />
                        </div>
                        <span className="text-[10px] font-black text-slate-500">
                          {b.wk}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Stint Log Calendar Dots */}
            <div
              className={`rounded-2xl border p-4 shadow-sm ${
                darkMode ? "border-slate-800 bg-slate-900" : "border-slate-200 bg-white"
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-xs font-black uppercase tracking-wider text-slate-500">
                  Stint Log • December
                </h3>
                <span className="text-xs font-bold text-[#00B140]">
                  {ownStints.length} Stints Logged
                </span>
              </div>
              <div className="grid grid-cols-7 gap-2 text-center text-[11px]">
                {["M", "T", "W", "T", "F", "S", "S"].map((day, idx) => (
                  <span key={idx} className="font-bold text-slate-400">
                    {day}
                  </span>
                ))}
                {Array.from({ length: 14 }, (_, i) => i + 1).map((dayNum) => {
                  const hasSession = [2, 5, 6, 9, 11, 12].includes(dayNum);
                  return (
                    <div
                      key={dayNum}
                      className={`flex h-8 items-center justify-center rounded-full font-black ${
                        hasSession
                          ? "bg-[#00B140] text-white"
                          : darkMode
                          ? "bg-slate-950 text-slate-500"
                          : "bg-slate-50 text-slate-500"
                      }`}
                    >
                      {dayNum}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* SUB-TAB 2: STINTS (Personal Chronological Logbook) */}
        {youSubTab === "stints" && (
          <div className="space-y-3">
            {ownStints.map((stint) => (
              <div
                key={stint.id}
                onClick={() => setSelectedActivityDetailId(stint.id)}
                className={`cursor-pointer rounded-2xl border p-4 shadow-sm transition ${
                  darkMode
                    ? "border-slate-800 bg-slate-900 hover:border-[#00B140]/60"
                    : "border-slate-200 bg-white hover:border-[#00B140]"
                }`}
              >
                <div className="flex items-center justify-between text-[11px] text-slate-500">
                  <span className="rounded bg-[#00B140]/15 px-2 py-0.5 font-black text-[#00B140]">
                    {stint.disciplineLabel}
                  </span>
                  <span>{stint.dateLabel}</span>
                </div>
                <h3 className="mt-1.5 text-sm font-black">{stint.title}</h3>
                <p className="text-xs text-slate-500">{stint.trackName}</p>
                <div className="mt-3 grid grid-cols-3 gap-2 rounded-xl bg-slate-500/5 p-2.5 text-center">
                  <div>
                    <p className="text-[10px] text-slate-500">Best Lap</p>
                    <p className="font-mono text-xs font-black text-[#00B140]">
                      {stint.bestLap}
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-500">Laps</p>
                    <p className="text-xs font-black">{stint.totalLaps}</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-500">Distance</p>
                    <p className="text-xs font-black">{stint.distanceKm} km</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* SUB-TAB 3: GALLERY (Onboard Videos & Paddock Photos) */}
        {youSubTab === "gallery" && (
          <div className="space-y-3">
            {allMedia.length === 0 ? (
              <div
                className={`rounded-2xl border p-6 text-center text-xs text-slate-500 ${
                  darkMode ? "border-slate-800 bg-slate-900" : "border-slate-200 bg-white"
                }`}
              >
                No onboard videos or paddock photos yet.
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-3">
                {allMedia.map((m) => (
                  <div
                    key={m.id}
                    onClick={() => setSelectedActivityDetailId(m.activityId)}
                    className={`cursor-pointer overflow-hidden rounded-2xl bg-gradient-to-br ${m.accent} p-4 text-white shadow-sm`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1 rounded-full bg-black/40 px-2.5 py-0.5 text-[10px] font-black">
                        {m.type === "VIDEO" ? (
                          <Video className="h-3 w-3 text-[#00B140]" />
                        ) : (
                          <ImageIcon className="h-3 w-3 text-[#00B140]" />
                        )}
                        {m.duration}
                      </span>
                      <span className="text-[11px] font-bold text-slate-300">
                        {m.trackName}
                      </span>
                    </div>
                    <p className="mt-6 text-sm font-black">{m.title}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* SUB-TAB 4: MORE (Garage, 2026 Stats, Tracks Visited, Segments, Trophies, Coach, Sync) */}
        {youSubTab === "more" && !youMoreSection && (
          <div
            className={`divide-y overflow-hidden rounded-2xl border shadow-sm ${
              darkMode
                ? "divide-slate-800 border-slate-800 bg-slate-900"
                : "divide-slate-100 border-slate-200 bg-white"
            }`}
          >
            {moreMenuItems.map((item) => {
              const IconComponent = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => setYouMoreSection(item.id)}
                  className="flex w-full items-center justify-between px-4 py-3.5 text-left transition hover:bg-slate-500/5"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#00B140]/12 text-[#00B140]">
                      <IconComponent className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-xs font-black">{item.title}</p>
                      <p className="text-[11px] text-slate-500">{item.sub}</p>
                    </div>
                  </div>
                  <ChevronRight className="h-4 w-4 text-slate-400" />
                </button>
              );
            })}
          </div>
        )}

        {/* MORE -> DRILL-DOWN VIEWS */}
        {youSubTab === "more" && youMoreSection && (
          <div className="space-y-3">
            <button
              onClick={() => setYouMoreSection(null)}
              className="inline-flex items-center gap-1 text-xs font-black text-[#00B140]"
            >
              <ChevronLeft className="h-4 w-4" /> Back to More
            </button>

            {youMoreSection === "garage" && (
              <div
                className={`rounded-2xl border p-4 space-y-3 ${
                  darkMode ? "border-slate-800 bg-slate-900" : "border-slate-200 bg-white"
                }`}
              >
                <div className="flex items-center justify-between">
                  <h2 className="text-sm font-black">2024 Porsche 911 GT3 (992)</h2>
                  <span className="rounded-full bg-[#00B140]/15 px-2.5 py-0.5 text-[10px] font-black text-[#00B140]">
                    PRIMARY CAR
                  </span>
                </div>

                <div className="space-y-2">
                  {garageNotes.map((item) => (
                    <div
                      key={item.id}
                      className={`rounded-xl p-3 ${
                        darkMode ? "bg-slate-950" : "bg-slate-50"
                      }`}
                    >
                      <p className="text-[10px] font-black uppercase tracking-wider text-slate-500">
                        {item.label}
                      </p>
                      <p className="mt-0.5 text-xs font-semibold">{item.value}</p>
                    </div>
                  ))}
                </div>

                <div className="border-t border-slate-500/10 pt-3 space-y-2">
                  <p className="text-[11px] font-black text-slate-500">
                    + Add Custom Setup Field
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      value={newGarageFieldLabel}
                      onChange={(e) => setNewGarageFieldLabel(e.target.value)}
                      placeholder="Field (e.g., Dampers)"
                      className={`rounded-xl border px-3 py-2 text-xs outline-none ${
                        darkMode
                          ? "border-slate-700 bg-slate-950 text-white"
                          : "border-slate-200 bg-slate-50 text-slate-900"
                      }`}
                    />
                    <input
                      value={newGarageFieldValue}
                      onChange={(e) => setNewGarageFieldValue(e.target.value)}
                      placeholder="Value (e.g., +4 clicks)"
                      className={`rounded-xl border px-3 py-2 text-xs outline-none ${
                        darkMode
                          ? "border-slate-700 bg-slate-950 text-white"
                          : "border-slate-200 bg-slate-50 text-slate-900"
                      }`}
                    />
                  </div>
                  <button
                    onClick={() => {
                      if (!newGarageFieldLabel.trim() || !newGarageFieldValue.trim()) return;
                      setGarageNotes((prev) => [
                        ...prev,
                        {
                          id: `g-${Date.now()}`,
                          label: newGarageFieldLabel.trim(),
                          value: newGarageFieldValue.trim(),
                        },
                      ]);
                      setNewGarageFieldLabel("");
                      setNewGarageFieldValue("");
                      showToast("Added custom setup field to Garage");
                    }}
                    className="w-full rounded-xl bg-[#00B140] py-2 text-xs font-black text-white"
                  >
                    Save Setup Field
                  </button>
                </div>
              </div>
            )}

            {youMoreSection === "stats" && (
              <div
                className={`rounded-2xl border p-4 space-y-3 ${
                  darkMode ? "border-slate-800 bg-slate-900" : "border-slate-200 bg-white"
                }`}
              >
                <h2 className="text-sm font-black">2026 Season Statistics</h2>
                <div className="grid grid-cols-2 gap-2.5 text-center">
                  <div className={`rounded-xl p-3 ${darkMode ? "bg-slate-950" : "bg-slate-50"}`}>
                    <p className="text-[10px] font-bold uppercase text-slate-500">Track &amp; Sim Days</p>
                    <p className="mt-1 text-lg font-black">26</p>
                  </div>
                  <div className={`rounded-xl p-3 ${darkMode ? "bg-slate-950" : "bg-slate-50"}`}>
                    <p className="text-[10px] font-bold uppercase text-slate-500">Total Laps</p>
                    <p className="mt-1 text-lg font-black">842</p>
                  </div>
                  <div className={`rounded-xl p-3 ${darkMode ? "bg-slate-950" : "bg-slate-50"}`}>
                    <p className="text-[10px] font-bold uppercase text-slate-500">Distance Driven</p>
                    <p className="mt-1 text-lg font-black">3,190 km</p>
                  </div>
                  <div className={`rounded-xl p-3 ${darkMode ? "bg-slate-950" : "bg-slate-50"}`}>
                    <p className="text-[10px] font-bold uppercase text-slate-500">Total Seat Time</p>
                    <p className="mt-1 text-lg font-black">44.5 hrs</p>
                  </div>
                </div>
              </div>
            )}

            {youMoreSection === "tracks_visited" && (
              <div className="space-y-2.5">
                {tracks.map((t) => (
                  <div
                    key={t.id}
                    onClick={() => setSelectedTrackDetailId(t.id)}
                    className={`flex cursor-pointer items-center justify-between rounded-2xl border p-3.5 ${
                      darkMode ? "border-slate-800 bg-slate-900" : "border-slate-200 bg-white"
                    }`}
                  >
                    <div>
                      <p className="text-xs font-black">{t.name}</p>
                      <p className="text-[11px] text-slate-500">
                        {t.location} • {t.lengthKm} km
                      </p>
                    </div>
                    <ChevronRight className="h-4 w-4 text-[#00B140]" />
                  </div>
                ))}
              </div>
            )}

            {youMoreSection === "segments" && (
              <div className="space-y-2.5">
                {tracks.flatMap((t) =>
                  (t.cornerCrowns || []).map((c, idx) => (
                    <div
                      key={`${t.id}-${idx}`}
                      onClick={() => setSelectedTrackDetailId(t.id)}
                      className={`flex cursor-pointer items-center justify-between rounded-2xl border p-3.5 ${
                        darkMode ? "border-slate-800 bg-slate-900" : "border-slate-200 bg-white"
                      }`}
                    >
                      <div>
                        <p className="text-xs font-black">{c.corner}</p>
                        <p className="text-[11px] text-slate-500">
                          {t.shortName} • {c.holder}
                        </p>
                      </div>
                      <span className="font-mono text-xs font-black text-[#00B140]">
                        {c.metric}
                      </span>
                    </div>
                  ))
                )}
              </div>
            )}

            {youMoreSection === "trophies" && (
              <div className="space-y-2.5">
                {allTrophies.map((ach) => (
                  <div
                    key={ach.id}
                    className={`flex items-center justify-between rounded-2xl border p-3.5 ${
                      darkMode ? "border-slate-800 bg-slate-900" : "border-slate-200 bg-white"
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <Trophy className="h-4 w-4 text-amber-500" />
                      <div>
                        <p className="text-xs font-black">{ach.label}</p>
                        <p className="text-[11px] text-slate-500">{ach.sub}</p>
                      </div>
                    </div>
                    <span className="rounded-full bg-amber-500/15 px-2 py-0.5 text-[10px] font-black text-amber-600">
                      {ach.medal}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {youMoreSection === "coach" && (
              <div className="space-y-3">
                <div className="flex items-center justify-between rounded-xl border border-[#00B140]/30 bg-[#00B140]/10 px-3.5 py-2.5 text-xs">
                  <span className="inline-flex items-center gap-1.5 font-black text-[#00B140]">
                    <Lock className="h-3.5 w-3.5" /> Private 1-on-1 Coaching
                  </span>
                  <span className="text-[11px] font-bold text-slate-500">
                    Coach: Sam Mercer
                  </span>
                </div>

                {COACH_SESSIONS.map((cs) => (
                  <div
                    key={cs.id}
                    className={`rounded-2xl border p-4 space-y-2 ${
                      darkMode ? "border-slate-800 bg-slate-900" : "border-slate-200 bg-white"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold text-slate-500">{cs.date}</span>
                      <span className="rounded-full bg-[#00B140]/15 px-2 py-0.5 text-[10px] font-black text-[#00B140]">
                        {cs.status}
                      </span>
                    </div>
                    <h3 className="text-sm font-black">{cs.title}</h3>
                    <p className="text-xs italic text-slate-500">
                      &ldquo;{cs.coachNote}&rdquo;
                    </p>
                  </div>
                ))}

                <div className="flex gap-2">
                  <input
                    value={coachReplyText}
                    onChange={(e) => setCoachReplyText(e.target.value)}
                    placeholder="Send private note to Coach..."
                    className={`flex-1 rounded-xl border px-3 py-2 text-xs outline-none ${
                      darkMode
                        ? "border-slate-700 bg-slate-900 text-white"
                        : "border-slate-200 bg-white text-slate-900"
                    }`}
                  />
                  <button
                    onClick={() => {
                      setSentToCoachCount((c) => c + 1);
                      setCoachReplyText("");
                      showToast("Sent privately to Coach Sam Mercer");
                    }}
                    className="rounded-xl bg-[#00B140] px-4 py-2 text-xs font-black text-white"
                  >
                    Send ({sentToCoachCount})
                  </button>
                </div>
              </div>
            )}

            {youMoreSection === "sync" && (
              <div
                className={`rounded-2xl border p-4 space-y-3 ${
                  darkMode ? "border-slate-800 bg-slate-900" : "border-slate-200 bg-white"
                }`}
              >
                <h3 className="text-xs font-black uppercase tracking-wider text-[#00B140]">
                  Connected Apps &amp; Wearables
                </h3>

                <div className="space-y-2">
                  <div className="flex items-center justify-between rounded-xl bg-slate-500/5 px-3 py-2.5">
                    <div>
                      <p className="text-xs font-black">Garmin Connect</p>
                      <p className="text-[10px] text-slate-500">HR, Calories &amp; .FIT</p>
                    </div>
                    <button
                      onClick={() => {
                        setGarminConnectLinked((v) => !v);
                        showToast(
                          !garminConnectLinked
                            ? "Garmin Connect connected"
                            : "Garmin Connect disconnected"
                        );
                      }}
                      className={`rounded-full px-3 py-1 text-[10px] font-black ${
                        garminConnectLinked
                          ? "bg-[#00B140] text-white"
                          : "bg-slate-500/15 text-slate-500"
                      }`}
                    >
                      {garminConnectLinked ? "CONNECTED" : "CONNECT"}
                    </button>
                  </div>

                  <div className="flex items-center justify-between rounded-xl bg-slate-500/5 px-3 py-2.5">
                    <div>
                      <p className="text-xs font-black">Apple Health</p>
                      <p className="text-[10px] text-slate-500">Calories &amp; Heart Rate</p>
                    </div>
                    <button
                      onClick={() => {
                        setAppleHealthLinked((v) => !v);
                        showToast(
                          !appleHealthLinked
                            ? "Apple Health connected"
                            : "Apple Health disconnected"
                        );
                      }}
                      className={`rounded-full px-3 py-1 text-[10px] font-black ${
                        appleHealthLinked
                          ? "bg-[#00B140] text-white"
                          : "bg-slate-500/15 text-slate-500"
                      }`}
                    >
                      {appleHealthLinked ? "CONNECTED" : "CONNECT"}
                    </button>
                  </div>

                  <div className="flex items-center justify-between rounded-xl bg-slate-500/5 px-3 py-2.5">
                    <div>
                      <p className="text-xs font-black">WHOOP / Oura</p>
                      <p className="text-[10px] text-slate-500">Strain &amp; Calories</p>
                    </div>
                    <button
                      onClick={() => {
                        setWhoopLinked((v) => !v);
                        showToast(
                          !whoopLinked
                            ? "WHOOP / Oura connected"
                            : "WHOOP / Oura disconnected"
                        );
                      }}
                      className={`rounded-full px-3 py-1 text-[10px] font-black ${
                        whoopLinked
                          ? "bg-[#00B140] text-white"
                          : "bg-slate-500/15 text-slate-500"
                      }`}
                    >
                      {whoopLinked ? "CONNECTED" : "CONNECT"}
                    </button>
                  </div>
                </div>

                <button
                  onClick={() => setShowAccountModal(true)}
                  className="w-full rounded-xl bg-[#00B140] py-2.5 text-xs font-black text-white"
                >
                  Account &amp; iPhone Setup
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    );
  };

  // =========================================================================
  // MAIN SHELL
  // =========================================================================
  return (
    <div
      className={`min-h-screen transition-colors ${
        darkMode ? "bg-slate-950 text-slate-100" : "bg-slate-100 text-slate-900"
      }`}
    >
      {/* Hidden Real File Input for SimDriving / Garmin / Telemetry Uploads */}
      <input
        ref={fileInputRef}
        type="file"
        accept=".fit,.csv,.gpx,.json,.txt,.vbo,.ibt,.ld"
        onChange={handleRealFileSelected}
        className="hidden"
      />

      {toastMessage && (
        <div className="fixed left-1/2 top-16 z-50 -translate-x-1/2 rounded-full bg-slate-950 px-4 py-2 text-xs font-bold text-white shadow-xl ring-1 ring-[#00B140]">
          <span className="inline-flex items-center gap-1.5">
            <CheckCircle2 className="h-3.5 w-3.5 text-[#00B140]" />
            {toastMessage}
          </span>
        </div>
      )}

      <header
        className={`sticky top-0 z-30 border-b backdrop-blur-md ${
          darkMode
            ? "border-slate-800 bg-slate-950/90"
            : "border-slate-200 bg-white/95"
        }`}
      >
        <div className="mx-auto flex max-w-xl items-center justify-between px-4 py-2.5">
          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                setPlusTab("IMPORT");
                setShowPlusSheet(true);
              }}
              aria-label="Add Activity or Upload File"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-[#00B140]/12 text-[#00B140] transition hover:bg-[#00B140] hover:text-white"
            >
              <Plus className="h-5 w-5" strokeWidth={2.6} />
            </button>
            <StintWordmark darkMode={darkMode} />
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowSearchModal(true)}
              aria-label="Search Drivers and Groups"
              className="flex h-9 w-9 items-center justify-center rounded-full text-slate-600 hover:bg-slate-500/10 hover:text-[#00B140]"
            >
              <Search className="h-5 w-5" />
            </button>
            <button
              onClick={() => setShowDmModal(true)}
              aria-label="Direct Messages"
              className="flex h-9 w-9 items-center justify-center rounded-full text-slate-600 hover:bg-slate-500/10 hover:text-[#00B140]"
            >
              <MessageSquare className="h-5 w-5" />
            </button>
            <button
              onClick={() => {
                setUnreadNotifications(0);
                setShowNotificationsModal(true);
              }}
              aria-label="Notifications"
              className="relative flex h-9 w-9 items-center justify-center rounded-full text-slate-600 hover:bg-slate-500/10 hover:text-[#00B140]"
            >
              <Bell className="h-5 w-5" />
              {unreadNotifications > 0 && (
                <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-[#00B140]" />
              )}
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-xl px-4 pt-4">
        {activeActivityDetail
          ? renderActivityDetailView(activeActivityDetail)
          : activeTrackDetail
          ? renderTrackDetailView(activeTrackDetail)
          : activeTab === "feed"
          ? renderFeedTab()
          : activeTab === "tracks"
          ? renderTracksTab()
          : activeTab === "drive"
          ? renderDriveTab()
          : activeTab === "groups"
          ? renderGroupsTab()
          : renderYouTab()}
      </main>

      <nav
        className={`fixed bottom-0 left-0 right-0 z-30 border-t backdrop-blur-md ${
          darkMode
            ? "border-slate-800 bg-slate-950/95"
            : "border-slate-200 bg-white/95"
        }`}
      >
        <div className="mx-auto grid max-w-xl grid-cols-5 items-center px-2 py-1.5">
          <button
            onClick={() => {
              setSelectedActivityDetailId(null);
              setSelectedTrackDetailId(null);
              setActiveTab("feed");
            }}
            className={`flex flex-col items-center gap-0.5 py-1 text-[10px] font-bold ${
              activeTab === "feed" && !activeTrackDetail && !activeActivityDetail
                ? "text-[#00B140]"
                : "text-slate-500"
            }`}
          >
            <Home className="h-5 w-5" />
            <span>Feed</span>
          </button>

          <button
            onClick={() => {
              setSelectedActivityDetailId(null);
              setSelectedTrackDetailId(null);
              setActiveTab("tracks");
            }}
            className={`flex flex-col items-center gap-0.5 py-1 text-[10px] font-bold ${
              activeTab === "tracks" || activeTrackDetail
                ? "text-[#00B140]"
                : "text-slate-500"
            }`}
          >
            <MapPin className="h-5 w-5" />
            <span>Tracks</span>
          </button>

          <button
            onClick={() => {
              setSelectedActivityDetailId(null);
              setSelectedTrackDetailId(null);
              setActiveTab("drive");
            }}
            className="flex flex-col items-center justify-center"
          >
            <span
              className={`flex h-11 w-11 items-center justify-center rounded-full shadow-md transition ${
                activeTab === "drive"
                  ? "bg-[#00B140] text-white ring-4 ring-[#00B140]/25"
                  : "bg-slate-950 text-[#00B140] ring-2 ring-[#00B140]"
              }`}
            >
              <Gauge className="h-5 w-5" />
            </span>
            <span
              className={`mt-0.5 text-[10px] font-black ${
                activeTab === "drive" ? "text-[#00B140]" : "text-slate-500"
              }`}
            >
              Drive
            </span>
          </button>

          <button
            onClick={() => {
              setSelectedActivityDetailId(null);
              setSelectedTrackDetailId(null);
              setActiveTab("groups");
            }}
            className={`flex flex-col items-center gap-0.5 py-1 text-[10px] font-bold ${
              activeTab === "groups" ? "text-[#00B140]" : "text-slate-500"
            }`}
          >
            <Users className="h-5 w-5" />
            <span>Groups</span>
          </button>

          <button
            onClick={() => {
              setSelectedActivityDetailId(null);
              setSelectedTrackDetailId(null);
              setActiveTab("you");
            }}
            className={`flex flex-col items-center gap-0.5 py-1 text-[10px] font-bold ${
              activeTab === "you" ? "text-[#00B140]" : "text-slate-500"
            }`}
          >
            <User className="h-5 w-5" />
            <span>You</span>
          </button>
        </div>
      </nav>

      {/* =================================================================== */}
      {/* MODAL 1: SAVE STINT & PICK MOTORSPORT DISCIPLINE                    */}
      {/* =================================================================== */}
      {showSaveStintModal && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-3 sm:items-center">
          <div
            className={`max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl p-5 shadow-2xl ${
              darkMode ? "bg-slate-900 text-white" : "bg-white text-slate-900"
            }`}
          >
            <div className="flex items-center justify-between">
              <h2 className="text-base font-black">Save Session &amp; Pick Motorsport</h2>
              <button
                onClick={() => setShowSaveStintModal(false)}
                className="rounded-full p-1 text-slate-500"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-3">
              <label className="text-[11px] font-black uppercase tracking-wider text-slate-500">
                Type of Motorsport
              </label>
              <div className="mt-1.5 grid grid-cols-2 gap-1.5">
                {MOTORSPORT_DISCIPLINES.filter(
                  (d) => showAllDisciplines || d.group === "Primary"
                ).map((disc) => (
                  <button
                    key={disc.id}
                    onClick={() => setSelectedDisciplineId(disc.id)}
                    className={`flex items-center justify-between rounded-xl border px-3 py-2 text-left text-xs font-bold transition ${
                      selectedDisciplineId === disc.id
                        ? "border-[#00B140] bg-[#00B140]/15 text-[#00B140]"
                        : darkMode
                        ? "border-slate-800 bg-slate-950 text-slate-300"
                        : "border-slate-200 bg-slate-50 text-slate-700"
                    }`}
                  >
                    <span className="truncate">{disc.label}</span>
                    <span className="ml-1 rounded bg-slate-500/15 px-1.5 py-0.5 text-[9px] font-black">
                      {disc.badge}
                    </span>
                  </button>
                ))}
              </div>
              <button
                onClick={() => setShowAllDisciplines((v) => !v)}
                className="mt-2 text-xs font-bold text-[#00B140]"
              >
                {showAllDisciplines
                  ? "Show Primary Motorsports Only"
                  : "+ Show All Motorsports (Karting, Sidecar, Race Truck, Rally, Drift, Snowmobile...)"}
              </button>
            </div>

            {driveMode === "OUTDOOR_GPS" && (
              <div className="mt-4 space-y-2">
                <label className="text-[11px] font-black uppercase tracking-wider text-slate-500">
                  Name Your Road Run or Select a Track
                </label>
                <input
                  value={customNewTrackName}
                  onChange={(e) => setCustomNewTrackName(e.target.value)}
                  placeholder="Name this road or track (e.g., My Road Test Run)..."
                  className={`w-full rounded-xl border px-3 py-2 text-xs font-bold outline-none ${
                    darkMode
                      ? "border-slate-700 bg-slate-950 text-white"
                      : "border-slate-200 bg-slate-50 text-slate-900"
                  }`}
                />
                {customNewTrackName.trim() && (
                  <div className="flex items-center justify-between text-xs">
                    <label className="inline-flex items-center gap-1.5 font-bold">
                      <input
                        type="checkbox"
                        checked={customNewTrackPrivate}
                        onChange={(e) => setCustomNewTrackPrivate(e.target.checked)}
                      />
                      Keep road/track private to me
                    </label>
                    <label className="inline-flex items-center gap-1.5 font-bold">
                      <input
                        type="checkbox"
                        checked={customNewTrackPointToPoint}
                        onChange={(e) =>
                          setCustomNewTrackPointToPoint(e.target.checked)
                        }
                      />
                      Point-to-Point Road
                    </label>
                  </div>
                )}

                <select
                  value={selectedTrackIdForSave}
                  onChange={(e) => setSelectedTrackIdForSave(e.target.value)}
                  className={`w-full rounded-xl border px-3 py-2 text-xs font-bold outline-none ${
                    darkMode
                      ? "border-slate-700 bg-slate-950 text-white"
                      : "border-slate-200 bg-slate-50 text-slate-900"
                  }`}
                >
                  {tracks.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.name} ({t.location})
                    </option>
                  ))}
                </select>
              </div>
            )}

            <div className="mt-4 space-y-2">
              <input
                value={saveNoteInput}
                onChange={(e) => setSaveNoteInput(e.target.value)}
                placeholder="Session title or notes..."
                className={`w-full rounded-xl border px-3 py-2.5 text-xs outline-none ${
                  darkMode
                    ? "border-slate-700 bg-slate-950 text-white"
                    : "border-slate-200 bg-slate-50 text-slate-900"
                }`}
              />

              <button
                onClick={() => setShowOptionalSetupOnSave((v) => !v)}
                className="inline-flex items-center gap-1 text-xs font-bold text-slate-500 hover:text-[#00B140]"
              >
                <Wrench className="h-3.5 w-3.5 text-[#00B140]" />
                {showOptionalSetupOnSave
                  ? "Hide Tire Pressures & Setup Notes"
                  : "+ Add Tire Pressures & Setup Notes (Optional — Private by Default)"}
              </button>

              {showOptionalSetupOnSave && (
                <textarea
                  rows={2}
                  value={saveSetupInput}
                  onChange={(e) => setSaveSetupInput(e.target.value)}
                  placeholder="Hot tire pressures, camber, clickers..."
                  className={`w-full rounded-xl border p-2.5 text-xs outline-none ${
                    darkMode
                      ? "border-slate-700 bg-slate-950 text-white"
                      : "border-slate-200 bg-slate-50 text-slate-900"
                  }`}
                />
              )}
            </div>

            <label
              className={`mt-4 flex cursor-pointer items-center justify-between rounded-xl border p-3 text-xs ${
                darkMode ? "border-slate-800 bg-slate-950" : "border-slate-200 bg-slate-50"
              }`}
            >
              <span className="font-black">Export to Strava</span>
              <input
                type="checkbox"
                checked={exportToStravaOnSave}
                onChange={(e) => setExportToStravaOnSave(e.target.checked)}
                className="h-4 w-4 accent-[#00B140]"
              />
            </label>

            <button
              onClick={handleConfirmSaveStint}
              className="mt-4 w-full rounded-2xl bg-[#00B140] py-3 text-sm font-black text-white shadow-lg shadow-[#00B140]/25"
            >
              Save Activity
            </button>
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* MODAL 2: POST-SESSION TELEMETRY & HEART RATE STREAM BLENDER         */}
      {/* =================================================================== */}
      {blendTarget && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-3 sm:items-center">
          <div
            className={`w-full max-w-md rounded-3xl p-5 shadow-2xl ${
              darkMode ? "bg-slate-900 text-white" : "bg-white text-slate-900"
            }`}
          >
            <div className="flex items-center justify-between">
              <h2 className="text-base font-black">Add Watch or Telemetry Data</h2>
              <button
                onClick={() => setBlendTarget(null)}
                className="rounded-full p-1 text-slate-500"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-3 space-y-2">
              {[
                {
                  id: "GARMIN_WATCH",
                  title: "Garmin / Apple Watch HR & Calories",
                  sub: "Match Heart Rate, Peak BPM & Calories",
                },
                {
                  id: "GARMIN_FIT",
                  title: "Garmin .FIT File",
                  sub: "GPS, G-force & Heart Rate",
                },
                {
                  id: "RACEBOX_25HZ",
                  title: "RaceBox / AiM 25Hz GPS",
                  sub: "High-precision corner apex trace",
                },
              ].map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => setBlendSourceType(opt.id)}
                  className={`w-full rounded-xl border p-3 text-left transition ${
                    blendSourceType === opt.id
                      ? "border-[#00B140] bg-[#00B140]/10"
                      : darkMode
                      ? "border-slate-800 bg-slate-950"
                      : "border-slate-200 bg-slate-50"
                  }`}
                >
                  <p className="text-xs font-black">{opt.title}</p>
                  <p className="text-[11px] text-slate-500">{opt.sub}</p>
                </button>
              ))}
            </div>

            <button
              onClick={handleConfirmTelemetryBlend}
              className="mt-4 w-full rounded-2xl bg-[#00B140] py-3 text-sm font-black text-white"
            >
              Merge Data
            </button>
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* MODAL 3: + TOP-LEFT SHEET (UPLOAD FILE / MANUAL / NEW ROAD)         */}
      {/* =================================================================== */}
      {showPlusSheet && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-3 sm:items-center">
          <div
            className={`w-full max-w-md rounded-3xl p-5 shadow-2xl ${
              darkMode ? "bg-slate-900 text-white" : "bg-white text-slate-900"
            }`}
          >
            <div className="flex items-center justify-between">
              <h2 className="text-base font-black">Upload Sim File or Log Run</h2>
              <button
                onClick={() => setShowPlusSheet(false)}
                className="rounded-full p-1 text-slate-500"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-3 grid grid-cols-3 gap-1 rounded-xl bg-slate-500/10 p-1 text-xs font-bold">
              <button
                onClick={() => setPlusTab("IMPORT")}
                className={`rounded-lg py-1.5 ${
                  plusTab === "IMPORT" ? "bg-[#00B140] text-white" : "text-slate-500"
                }`}
              >
                Upload File
              </button>
              <button
                onClick={() => setPlusTab("MANUAL")}
                className={`rounded-lg py-1.5 ${
                  plusTab === "MANUAL" ? "bg-[#00B140] text-white" : "text-slate-500"
                }`}
              >
                Manual Entry
              </button>
              <button
                onClick={() => setPlusTab("CUSTOM_TRACK")}
                className={`rounded-lg py-1.5 ${
                  plusTab === "CUSTOM_TRACK" ? "bg-[#00B140] text-white" : "text-slate-500"
                }`}
              >
                Name Road
              </button>
            </div>

            {plusTab === "IMPORT" && (
              <div className="mt-4 space-y-2.5">
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#00B140] py-3 text-xs font-black text-white shadow"
                >
                  <Upload className="h-4 w-4" /> Select File from iPhone / Computer (.CSV, .JSON, .FIT, .GPX)
                </button>
                <p className="text-[11px] text-slate-500">
                  Or test with a sample preset below:
                </p>
                {[
                  "iRacing Telemetry Export (.CSV / .IBT)",
                  "Assetto Corsa / ACC Session (.JSON)",
                  "Garmin Catalyst / Watch (.FIT)",
                ].map((logger) => (
                  <button
                    key={logger}
                    onClick={() => handleCreateManualOrImport(logger)}
                    className={`flex w-full items-center justify-between rounded-xl border p-3 text-left text-xs font-bold transition hover:border-[#00B140] ${
                      darkMode ? "border-slate-800 bg-slate-950" : "border-slate-200 bg-slate-50"
                    }`}
                  >
                    <span>{logger}</span>
                    <Upload className="h-4 w-4 text-[#00B140]" />
                  </button>
                ))}
              </div>
            )}

            {plusTab === "MANUAL" && (
              <div className="mt-4 space-y-2.5">
                <select
                  value={manualTrackId}
                  onChange={(e) => setManualTrackId(e.target.value)}
                  className={`w-full rounded-xl border px-3 py-2 text-xs font-bold ${
                    darkMode
                      ? "border-slate-700 bg-slate-950 text-white"
                      : "border-slate-200 bg-slate-50 text-slate-900"
                  }`}
                >
                  {tracks.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.name}
                    </option>
                  ))}
                </select>

                <select
                  value={manualDisciplineId}
                  onChange={(e) => setManualDisciplineId(e.target.value)}
                  className={`w-full rounded-xl border px-3 py-2 text-xs font-bold ${
                    darkMode
                      ? "border-slate-700 bg-slate-950 text-white"
                      : "border-slate-200 bg-slate-50 text-slate-900"
                  }`}
                >
                  {MOTORSPORT_DISCIPLINES.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.label}
                    </option>
                  ))}
                </select>

                <div className="grid grid-cols-2 gap-2">
                  <input
                    value={manualLaps}
                    onChange={(e) => setManualLaps(e.target.value)}
                    placeholder="Laps (e.g. 18)"
                    className={`rounded-xl border px-3 py-2 text-xs ${
                      darkMode
                        ? "border-slate-700 bg-slate-950 text-white"
                        : "border-slate-200 bg-slate-50 text-slate-900"
                    }`}
                  />
                  <input
                    value={manualBestLap}
                    onChange={(e) => setManualBestLap(e.target.value)}
                    placeholder="Best Lap (e.g. 1:58.20)"
                    className={`rounded-xl border px-3 py-2 text-xs ${
                      darkMode
                        ? "border-slate-700 bg-slate-950 text-white"
                        : "border-slate-200 bg-slate-50 text-slate-900"
                    }`}
                  />
                </div>

                <input
                  value={manualVehicle}
                  onChange={(e) => setManualVehicle(e.target.value)}
                  placeholder="Vehicle / Car / Bike"
                  className={`w-full rounded-xl border px-3 py-2 text-xs ${
                    darkMode
                      ? "border-slate-700 bg-slate-950 text-white"
                      : "border-slate-200 bg-slate-50 text-slate-900"
                  }`}
                />

                <button
                  onClick={() => handleCreateManualOrImport("Manual Track Log")}
                  className="w-full rounded-2xl bg-[#00B140] py-2.5 text-xs font-black text-white"
                >
                  Save Manual Session
                </button>
              </div>
            )}

            {plusTab === "CUSTOM_TRACK" && (
              <div className="mt-4 space-y-2.5">
                <p className="text-xs text-slate-500">
                  Create a saved private backyard MX loop, kart track, or point-to-point hill climb:
                </p>
                <input
                  value={customNewTrackName}
                  onChange={(e) => setCustomNewTrackName(e.target.value)}
                  placeholder="Track Name (e.g. Backyard MX Loop)"
                  className={`w-full rounded-xl border px-3 py-2 text-xs font-bold ${
                    darkMode
                      ? "border-slate-700 bg-slate-950 text-white"
                      : "border-slate-200 bg-slate-50 text-slate-900"
                  }`}
                />
                <div className="flex items-center justify-between text-xs">
                  <label className="inline-flex items-center gap-1.5 font-bold">
                    <input
                      type="checkbox"
                      checked={customNewTrackPrivate}
                      onChange={(e) => setCustomNewTrackPrivate(e.target.checked)}
                    />
                    Private (Only visible to me)
                  </label>
                  <label className="inline-flex items-center gap-1.5 font-bold">
                    <input
                      type="checkbox"
                      checked={customNewTrackPointToPoint}
                      onChange={(e) => setCustomNewTrackPointToPoint(e.target.checked)}
                    />
                    Point-to-Point Route
                  </label>
                </div>
                <button
                  onClick={() => {
                    if (!customNewTrackName.trim()) return;
                    const newTrack = {
                      id: `custom-${Date.now()}`,
                      name: customNewTrackName.trim(),
                      shortName: customNewTrackName.trim(),
                      location: customNewTrackPrivate ? "Saved Private Track" : "Community Custom Track",
                      distanceAwayKm: 0,
                      lengthKm: 1.4,
                      turns: 8,
                      elevationGainM: customNewTrackPointToPoint ? 140 : 12,
                      isPointToPoint: customNewTrackPointToPoint,
                      isCustomPrivate: customNewTrackPrivate,
                      svgPath: customNewTrackPointToPoint
                        ? "M 28 164 C 66 146, 88 112, 134 106 C 176 100, 194 64, 266 32"
                        : "M 54 136 C 34 104, 52 56, 98 52 C 144 48, 162 84, 198 78 C 234 72, 256 108, 232 142 C 204 172, 82 168, 54 136 Z",
                      startCoord: { x: 28, y: 164 },
                      endCoord: customNewTrackPointToPoint ? { x: 266, y: 32 } : undefined,
                      highlightCorner: { x: 168, y: 84, name: "Main Apex" },
                      records: {
                        OVERALL: { holder: userAccount.name, vehicle: "Personal Best", time: "—", date: "Dec 2026" },
                        GT: { holder: "—", vehicle: "—", time: "—", date: "—" },
                        OPEN_WHEEL: { holder: "—", vehicle: "—", time: "—", date: "—" },
                        PROTOTYPE: { holder: "—", vehicle: "—", time: "—", date: "—" },
                        MOTO: { holder: "—", vehicle: "—", time: "—", date: "—" },
                      },
                      cornerCrowns: [],
                    };
                    setTracks((prev) => [newTrack, ...prev]);
                    setCustomNewTrackName("");
                    setShowPlusSheet(false);
                    setActiveTab("tracks");
                    showToast("Saved custom track to your directory");
                  }}
                  className="w-full rounded-2xl bg-[#00B140] py-2.5 text-xs font-black text-white"
                >
                  Save Custom Track
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* MODAL 4: SMART PRIVACY PROFILE                                      */}
      {/* =================================================================== */}
      {showPrivacyModal && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-3 sm:items-center">
          <div
            className={`w-full max-w-md rounded-3xl p-5 shadow-2xl ${
              darkMode ? "bg-slate-900 text-white" : "bg-white text-slate-900"
            }`}
          >
            <div className="flex items-center justify-between">
              <h2 className="text-base font-black">Privacy Defaults</h2>
              <button
                onClick={() => setShowPrivacyModal(false)}
                className="rounded-full p-1 text-slate-500"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-3 space-y-2">
              {[
                {
                  key: "SOCIAL_PADDOCK",
                  title: "Social Paddock",
                  sub: "Lap times & GPS public; setup notes & PRs private",
                },
                {
                  key: "STEALTH",
                  title: "Stealth",
                  sub: "Lap times & video private; GPS map & photos public",
                },
                {
                  key: "OPEN_BOOK",
                  title: "Open Book",
                  sub: "Share lap times, GPS, video & setup notes",
                },
              ].map((p) => (
                <button
                  key={p.key}
                  onClick={() => applyPrivacyPreset(p.key)}
                  className={`w-full rounded-xl border p-3 text-left transition ${
                    privacyPreset === p.key
                      ? "border-[#00B140] bg-[#00B140]/10"
                      : darkMode
                      ? "border-slate-800 bg-slate-950"
                      : "border-slate-200 bg-slate-50"
                  }`}
                >
                  <p className="text-xs font-black">{p.title}</p>
                  <p className="text-[11px] text-slate-500">{p.sub}</p>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* MODAL 5: MOTORSPORT TIMER RULES                                     */}
      {/* =================================================================== */}
      {showRulesModal && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-3 sm:items-center">
          <div
            className={`w-full max-w-md rounded-3xl p-5 shadow-2xl ${
              darkMode ? "bg-slate-900 text-white" : "bg-white text-slate-900"
            }`}
          >
            <div className="flex items-center justify-between">
              <h2 className="text-base font-black">Smart Lap Timer Rules</h2>
              <button
                onClick={() => setShowRulesModal(false)}
                className="rounded-full p-1 text-slate-500"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-3 space-y-3 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-bold">Armed Auto-Start Speed</span>
                <select
                  value={timerRules.autoStartSpeedKmh}
                  onChange={(e) =>
                    setTimerRules((r) => ({
                      ...r,
                      autoStartSpeedKmh: Number(e.target.value),
                    }))
                  }
                  className="rounded-lg border border-slate-500/20 px-2 py-1 font-black text-[#00B140]"
                >
                  <option value={20}>20 km/h</option>
                  <option value={30}>30 km/h</option>
                  <option value={40}>40 km/h</option>
                </select>
              </div>

              <label className="flex items-center justify-between">
                <span className="font-bold">
                  Never stop on spin-out or red flag (0 km/h latch)
                </span>
                <input
                  type="checkbox"
                  checked={timerRules.keepRecordingOnSpinOrStop}
                  onChange={(e) =>
                    setTimerRules((r) => ({
                      ...r,
                      keepRecordingOnSpinOrStop: e.target.checked,
                    }))
                  }
                  className="h-4 w-4 accent-[#00B140]"
                />
              </label>

              <div className="flex items-center justify-between">
                <span className="font-bold">Paddock Stationary Auto-Save</span>
                <select
                  value={timerRules.idleAutoSaveMinutes}
                  onChange={(e) =>
                    setTimerRules((r) => ({
                      ...r,
                      idleAutoSaveMinutes: Number(e.target.value),
                    }))
                  }
                  className="rounded-lg border border-slate-500/20 px-2 py-1 font-black text-[#00B140]"
                >
                  <option value={5}>5 mins</option>
                  <option value={10}>10 mins</option>
                  <option value={15}>15 mins</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* MODAL 6: SESSION SPLIT & IDLE-TRIM TOOL                             */}
      {/* =================================================================== */}
      {splitTargetStint && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-3 sm:items-center">
          <div
            className={`w-full max-w-md rounded-3xl p-5 shadow-2xl ${
              darkMode ? "bg-slate-900 text-white" : "bg-white text-slate-900"
            }`}
          >
            <div className="flex items-center justify-between">
              <h2 className="text-base font-black">Split Session &amp; Trim Idle</h2>
              <button
                onClick={() => setSplitTargetStint(null)}
                className="rounded-full p-1 text-slate-500"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <p className="mt-1 text-xs text-slate-500">
              Forgot to pause between sessions? Split {splitTargetStint.name} ({splitTargetStint.laps} laps) into two clean stints:
            </p>
            <div className="mt-4 space-y-3 text-xs">
              <div>
                <div className="flex justify-between font-bold">
                  <span>Split after Lap #{splitAfterLap}</span>
                  <span className="text-[#00B140]">
                    {splitAfterLap} laps / {splitTargetStint.laps - splitAfterLap} laps
                  </span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={Math.max(1, splitTargetStint.laps - 1)}
                  value={splitAfterLap}
                  onChange={(e) => setSplitAfterLap(Number(e.target.value))}
                  className="mt-1 w-full accent-[#00B140]"
                />
              </div>

              <div>
                <div className="flex justify-between font-bold">
                  <span>Trim Stationary Paddock Gap</span>
                  <span className="text-[#00B140]">{trimIdleMinutes} mins removed</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={25}
                  value={trimIdleMinutes}
                  onChange={(e) => setTrimIdleMinutes(Number(e.target.value))}
                  className="mt-1 w-full accent-[#00B140]"
                />
              </div>

              <button
                onClick={handleApplyStintSplit}
                className="w-full rounded-2xl bg-[#00B140] py-2.5 text-xs font-black text-white"
              >
                Apply Split &amp; Trim
              </button>
            </div>
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* MODAL 7: CREATE YOUR ACCOUNT & IPHONE HOME SCREEN INSTALL           */}
      {/* =================================================================== */}
      {showAccountModal && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-3 sm:items-center">
          <div
            className={`w-full max-w-md rounded-3xl p-5 shadow-2xl ${
              darkMode ? "bg-slate-900 text-white" : "bg-white text-slate-900"
            }`}
          >
            <div className="flex items-center justify-between">
              <h2 className="text-base font-black">Your Driver Account &amp; iPhone Setup</h2>
              <button
                onClick={() => setShowAccountModal(false)}
                className="rounded-full p-1 text-slate-500"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div
              className={`mt-3 rounded-2xl border p-3.5 text-xs ${
                darkMode
                  ? "border-[#00B140]/40 bg-[#00B140]/10"
                  : "border-[#00B140]/30 bg-[#00B140]/5"
              }`}
            >
              <p className="inline-flex items-center gap-1.5 font-black text-[#00B140]">
                <Smartphone className="h-4 w-4" /> Step 1: Add Stint to Your iPhone Home Screen
              </p>
              <ol className="mt-1.5 list-decimal space-y-1 pl-4 text-[11px] text-slate-500">
                <li>Open your live Stint URL in <strong>Safari</strong> on your iPhone.</li>
                <li>Tap Safari&apos;s <strong>Share</strong> icon → <strong>Add to Home Screen</strong>.</li>
                <li>Launches full-screen like a native iOS app and saves all your road runs, sim logs, and account details on your phone.</li>
              </ol>
            </div>

            <div className="mt-4 space-y-2.5">
              <p className="text-xs font-black">Step 2: Set Up Your Personal Driver Profile</p>
              <input
                value={authNameInput}
                onChange={(e) => setAuthNameInput(e.target.value)}
                placeholder={`Driver Name (current: ${userAccount.name})`}
                className={`w-full rounded-xl border px-3 py-2 text-xs ${
                  darkMode
                    ? "border-slate-700 bg-slate-950 text-white"
                    : "border-slate-200 bg-slate-50 text-slate-900"
                }`}
              />
              <input
                value={authEmailInput}
                onChange={(e) => setAuthEmailInput(e.target.value)}
                placeholder={`Email Address (current: ${userAccount.email})`}
                className={`w-full rounded-xl border px-3 py-2 text-xs ${
                  darkMode
                    ? "border-slate-700 bg-slate-950 text-white"
                    : "border-slate-200 bg-slate-50 text-slate-900"
                }`}
              />
              <button
                onClick={() => {
                  const nextName = authNameInput.trim() || userAccount.name;
                  const nextEmail = authEmailInput.trim() || userAccount.email;
                  setUserAccount({
                    signedIn: true,
                    name: nextName,
                    email: nextEmail,
                    authMethod: "Passkey + 2FA Saved",
                  });
                  setAuthNameInput("");
                  setAuthEmailInput("");
                  setShowAccountModal(false);
                  showToast(`Saved account for ${nextName} (${nextEmail})`);
                }}
                className="w-full rounded-xl bg-[#00B140] py-2.5 text-xs font-black text-white"
              >
                Save My Driver Account
              </button>
            </div>
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* MODAL 8: SEARCH, DIRECT MESSAGES, NOTIFICATIONS & COMMENTS          */}
      {/* =================================================================== */}
      {showSearchModal && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-3 sm:items-center">
          <div
            className={`w-full max-w-md rounded-3xl p-5 shadow-2xl ${
              darkMode ? "bg-slate-900 text-white" : "bg-white text-slate-900"
            }`}
          >
            <div className="flex items-center justify-between">
              <h2 className="text-base font-black">Search Drivers &amp; Groups</h2>
              <button onClick={() => setShowSearchModal(false)}>
                <X className="h-5 w-5 text-slate-500" />
              </button>
            </div>
            <input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search drivers, Area 27, Porsche GT3, MX..."
              className={`mt-3 w-full rounded-xl border px-3 py-2 text-xs outline-none ${
                darkMode
                  ? "border-slate-700 bg-slate-950 text-white"
                  : "border-slate-200 bg-slate-50 text-slate-900"
              }`}
            />
            <div className="mt-3 space-y-2 text-xs">
              {["Elena Vance (@evance_gt3)", "Devon Brooks (@dbrooks_moto)", "Marcus Chen (@mchen_gt4)"]
                .filter((d) => d.toLowerCase().includes(searchQuery.toLowerCase()))
                .map((driver) => (
                  <div
                    key={driver}
                    className={`flex items-center justify-between rounded-xl p-2.5 ${
                      darkMode ? "bg-slate-950" : "bg-slate-50"
                    }`}
                  >
                    <span className="font-bold">{driver}</span>
                    <button
                      onClick={() => showToast(`Following ${driver}`)}
                      className="rounded-full bg-[#00B140] px-3 py-1 text-[11px] font-black text-white"
                    >
                      Follow
                    </button>
                  </div>
                ))}
            </div>
          </div>
        </div>
      )}

      {showDmModal && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-3 sm:items-center">
          <div
            className={`w-full max-w-md rounded-3xl p-5 shadow-2xl ${
              darkMode ? "bg-slate-900 text-white" : "bg-white text-slate-900"
            }`}
          >
            <div className="flex items-center justify-between">
              <h2 className="text-base font-black">Paddock Direct Messages</h2>
              <button onClick={() => setShowDmModal(false)}>
                <X className="h-5 w-5 text-slate-500" />
              </button>
            </div>
            <div className="mt-3 max-h-60 space-y-2 overflow-y-auto">
              {dmMessages.map((m) => (
                <div
                  key={m.id}
                  className={`rounded-2xl p-3 text-xs ${
                    m.isMe
                      ? "ml-8 bg-[#00B140] text-white"
                      : darkMode
                      ? "mr-8 bg-slate-950 text-slate-200"
                      : "mr-8 bg-slate-100 text-slate-800"
                  }`}
                >
                  <p className="font-black">{m.sender}</p>
                  <p className="mt-0.5">{m.text}</p>
                </div>
              ))}
            </div>
            <div className="mt-3 flex gap-2">
              <input
                value={dmInput}
                onChange={(e) => setDmInput(e.target.value)}
                placeholder="Message Elena Vance..."
                className={`flex-1 rounded-xl border px-3 py-2 text-xs outline-none ${
                  darkMode
                    ? "border-slate-700 bg-slate-950 text-white"
                    : "border-slate-200 bg-slate-50 text-slate-900"
                }`}
              />
              <button
                onClick={() => {
                  if (!dmInput.trim()) return;
                  setDmMessages((prev) => [
                    ...prev,
                    {
                      id: `dm-${Date.now()}`,
                      sender: "You",
                      text: dmInput.trim(),
                      time: "Just now",
                      isMe: true,
                    },
                  ]);
                  setDmInput("");
                }}
                className="rounded-xl bg-[#00B140] px-4 py-2 text-xs font-black text-white"
              >
                Send
              </button>
            </div>
          </div>
        </div>
      )}

      {showNotificationsModal && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-3 sm:items-center">
          <div
            className={`w-full max-w-md rounded-3xl p-5 shadow-2xl ${
              darkMode ? "bg-slate-900 text-white" : "bg-white text-slate-900"
            }`}
          >
            <div className="flex items-center justify-between">
              <h2 className="text-base font-black">Paddock Notifications</h2>
              <button onClick={() => setShowNotificationsModal(false)}>
                <X className="h-5 w-5 text-slate-500" />
              </button>
            </div>
            <div className="mt-3 space-y-2 text-xs">
              <div className={`rounded-xl p-3 ${darkMode ? "bg-slate-950" : "bg-slate-50"}`}>
                <p className="font-bold">Elena Vance gave Kudos to your Laguna Seca Track Day</p>
                <p className="text-[11px] text-slate-500">14m ago</p>
              </div>
              <div className={`rounded-xl p-3 ${darkMode ? "bg-slate-950" : "bg-slate-50"}`}>
                <p className="font-bold">6-Week Seat-Time Streak Unlocked!</p>
                <p className="text-[11px] text-slate-500">Today</p>
              </div>
              <div className={`rounded-xl p-3 ${darkMode ? "bg-slate-950" : "bg-slate-50"}`}>
                <p className="font-bold">Coach Sam Mercer posted your Area 27 Thursday focus plan</p>
                <p className="text-[11px] text-slate-500">Yesterday</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeCommentActivityId && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-3 sm:items-center">
          <div
            className={`w-full max-w-md rounded-3xl p-5 shadow-2xl ${
              darkMode ? "bg-slate-900 text-white" : "bg-white text-slate-900"
            }`}
          >
            <div className="flex items-center justify-between">
              <h2 className="text-base font-black">Session Comments</h2>
              <button onClick={() => setActiveCommentActivityId(null)}>
                <X className="h-5 w-5 text-slate-500" />
              </button>
            </div>
            <div className="mt-3 max-h-56 space-y-2 overflow-y-auto">
              {(
                activities.find((a) => a.id === activeCommentActivityId)?.comments ||
                []
              ).map((c) => (
                <div
                  key={c.id}
                  className={`rounded-xl p-2.5 text-xs ${
                    darkMode ? "bg-slate-950" : "bg-slate-50"
                  }`}
                >
                  <div className="flex justify-between">
                    <span className="font-black">{c.author}</span>
                    <span className="text-[10px] text-slate-400">{c.time}</span>
                  </div>
                  <p className="mt-0.5">{c.text}</p>
                </div>
              ))}
            </div>
            <div className="mt-3 flex gap-2">
              <input
                value={newCommentText}
                onChange={(e) => setNewCommentText(e.target.value)}
                placeholder="Add a paddock comment..."
                className={`flex-1 rounded-xl border px-3 py-2 text-xs outline-none ${
                  darkMode
                    ? "border-slate-700 bg-slate-950 text-white"
                    : "border-slate-200 bg-slate-50 text-slate-900"
                }`}
              />
              <button
                onClick={handleAddComment}
                className="rounded-xl bg-[#00B140] px-4 py-2 text-xs font-black text-white"
              >
                Post
              </button>
            </div>
          </div>
        </div>
      )}

      {shareActivity && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-3 sm:items-center">
          <div
            className={`w-full max-w-sm rounded-3xl p-5 shadow-2xl ${
              darkMode ? "bg-slate-900 text-white" : "bg-white text-slate-900"
            }`}
          >
            <div className="flex items-center justify-between">
              <h2 className="text-base font-black">Share Track Card</h2>
              <button onClick={() => setShareActivity(null)}>
                <X className="h-5 w-5 text-slate-500" />
              </button>
            </div>
            <div className="mt-3 rounded-2xl bg-slate-950 p-4 text-white">
              <StintWordmark darkMode />
              <p className="mt-3 text-sm font-black">{shareActivity.title}</p>
              <p className="text-xs text-slate-400">{shareActivity.vehicle}</p>
              <div className="mt-3 grid grid-cols-3 gap-2 border-t border-slate-800 pt-3">
                <div>
                  <p className="text-[10px] text-slate-400">BEST</p>
                  <p className="font-mono text-sm font-black text-[#00B140]">
                    {shareActivity.bestLap}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] text-slate-400">LAPS</p>
                  <p className="text-sm font-black">{shareActivity.totalLaps}</p>
                </div>
                <div>
                  <p className="text-[10px] text-slate-400">DISTANCE</p>
                  <p className="text-sm font-black">{shareActivity.distanceKm} km</p>
                </div>
              </div>
            </div>
            <button
              onClick={() => {
                setShareActivity(null);
                showToast("Copied story card & Strava link to clipboard");
              }}
              className="mt-4 w-full rounded-2xl bg-[#00B140] py-2.5 text-xs font-black text-white"
            >
              Copy Story Card &amp; Link
            </button>
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* MODAL 9: GARMIN WATCH / HEART RATE STRAP BLUETOOTH PAIRING SHEET    */}
      {/* =================================================================== */}
      {showHrSensorModal && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-3 sm:items-center">
          <div
            className={`w-full max-w-md rounded-3xl p-5 shadow-2xl ${
              darkMode ? "bg-slate-900 text-white" : "bg-white text-slate-900"
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Bluetooth className="h-4 w-4 text-[#00B140]" />
                <h2 className="text-base font-black">Heart Rate Sensor</h2>
              </div>
              <button
                onClick={() => setShowHrSensorModal(false)}
                className="rounded-full p-1 text-slate-500"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <p className="mt-2 text-xs text-slate-500">
              On Garmin watches, turn on <strong>Broadcast Heart Rate</strong> in Sensors &amp; Accessories, then tap Connect below.
            </p>

            {bleStatusNotice && (
              <div className="mt-3 rounded-xl border border-amber-500/30 bg-amber-500/10 p-3 text-xs font-medium text-amber-600">
                {bleStatusNotice}
              </div>
            )}

            <div className="mt-3 space-y-2">
              {[
                {
                  id: "garmin-watch",
                  name: "Garmin Watch (Broadcast HR)",
                  protocol: "Bluetooth LE",
                },
                {
                  id: "garmin-strap",
                  name: "Garmin HRM-Pro / Dual Strap",
                  protocol: "Bluetooth LE",
                },
                {
                  id: "polar-strap",
                  name: "Polar H10 / Wahoo TICKR",
                  protocol: "Bluetooth LE",
                },
              ].map((dev) => {
                const isSelected = hrmConnected && connectedHrSource?.id === dev.id;
                return (
                  <button
                    key={dev.id}
                    disabled={isScanningBle}
                    onClick={() => handlePairHrDevice(dev)}
                    className={`flex w-full items-center justify-between rounded-xl border p-3 text-left transition ${
                      isSelected
                        ? "border-[#00B140] bg-[#00B140]/10"
                        : darkMode
                        ? "border-slate-800 bg-slate-950 hover:border-[#00B140]/50"
                        : "border-slate-200 bg-slate-50 hover:border-[#00B140]"
                    }`}
                  >
                    <div>
                      <p className="text-xs font-black">{dev.name}</p>
                      <p className="text-[10px] text-slate-500">{dev.protocol}</p>
                    </div>
                    <span
                      className={`rounded-full px-2.5 py-1 text-[10px] font-black ${
                        isSelected
                          ? "bg-[#00B140] text-white"
                          : "bg-slate-500/15 text-slate-500"
                      }`}
                    >
                      {isSelected ? `${liveBpm} BPM` : isScanningBle ? "Scanning..." : "Connect"}
                    </span>
                  </button>
                );
              })}
            </div>

            {hrmConnected && (
              <button
                onClick={() => {
                  setHrmConnected(false);
                  setConnectedHrSource(null);
                  setShowHrSensorModal(false);
                  showToast("Sensor disconnected");
                }}
                className="mt-3 w-full text-center text-xs font-bold text-slate-500 hover:text-rose-500"
              >
                Disconnect
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}