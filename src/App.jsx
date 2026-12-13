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
  { id: "GT", label: "GT / Track Car", group: "Auto", badge: "GT" },
  { id: "FORMULA", label: "Formula / Open Wheel", group: "Auto", badge: "OW" },
  { id: "PROTOTYPE", label: "Prototype", group: "Auto", badge: "PR" },
  { id: "KARTING", label: "Karting", group: "Auto", badge: "KART" },
  { id: "RALLY", label: "Rally / Stage", group: "Auto", badge: "RLY" },
  { id: "DRIFT", label: "Drift", group: "Auto", badge: "DFT" },
  { id: "DRAG", label: "Drag Racing", group: "Auto", badge: "DRG" },
  { id: "HILLCLIMB", label: "Hill Climb / Time Attack", group: "Auto", badge: "HC" },
  { id: "RACE_TRUCK", label: "Race Truck / Off-Road Trophy", group: "Auto", badge: "TRK" },
  { id: "UTV", label: "UTV / Side-by-Side", group: "Auto", badge: "UTV" },
  { id: "MOTO_ROAD", label: "Motorcycle / Road Race", group: "Moto", badge: "MOTO" },
  { id: "MOTOCROSS", label: "Motocross / Enduro", group: "Moto", badge: "MX" },
  { id: "SUPERMOTO", label: "Supermoto", group: "Moto", badge: "SM" },
  { id: "SIDECAR", label: "Sidecar Racing", group: "Moto", badge: "SC" },
  { id: "SNOCROSS", label: "Snowmobile / Snocross", group: "Snow & Marine", badge: "SNO" },
  { id: "POWERBOAT", label: "Powerboat / Offshore Racing", group: "Snow & Marine", badge: "BOAT" },
  { id: "JETSKI", label: "Jet Ski / PWC Racing", group: "Snow & Marine", badge: "PWC" },
  { id: "SIM_RACING", label: "Sim Racing", group: "Virtual", badge: "SIM" },
];

const INITIAL_TRACKS = [
  {
    id: "laguna-seca",
    name: "WeatherTech Raceway Laguna Seca",
    shortName: "Laguna Seca",
    facilityName: "WeatherTech Raceway Laguna Seca",
    layoutName: "Full Circuit (Clockwise)",
    direction: "CW",
    lat: 36.5842,
    lon: -121.7534,
    category: "ROAD_COURSE",
    categoryLabel: "Road Course",
    location: "Monterey, California",
    distanceAwayKm: 412,
    lengthKm: 3.602,
    turns: 11,
    elevationGainM: 55,
    isLinearStage: false,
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
    name: "Area 27 — Full Grand Prix Circuit",
    shortName: "Area 27 Full GP",
    facilityName: "Area 27 Motorsports Park",
    layoutName: "Full GP Circuit (Clockwise)",
    direction: "CW",
    lat: 49.1764,
    lon: -119.5322,
    category: "ROAD_COURSE",
    categoryLabel: "Road Course",
    location: "Oliver, British Columbia",
    distanceAwayKm: 38,
    lengthKm: 4.83,
    turns: 16,
    elevationGainM: 42,
    isLinearStage: false,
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
    id: "area-27-kartplex",
    name: "Area 27 — Kartplex Championship Circuit",
    shortName: "Area 27 Kartplex",
    facilityName: "Area 27 Motorsports Park",
    layoutName: "Main Karting Circuit (1.2 km)",
    direction: "CW",
    lat: 49.1748,
    lon: -119.5351,
    category: "OUTDOOR_KARTING",
    categoryLabel: "Kart Track",
    location: "Oliver, British Columbia",
    distanceAwayKm: 38,
    lengthKm: 1.21,
    turns: 15,
    elevationGainM: 12,
    isLinearStage: false,
    isCustomPrivate: false,
    svgPath:
      "M 44 130 L 128 130 C 148 130, 152 104, 132 98 L 96 88 C 76 82, 84 54, 112 54 L 222 54 C 248 54, 254 84, 232 96 L 194 114 C 178 122, 186 144, 212 146 L 244 148 C 262 150, 258 172, 232 172 L 56 172 C 34 172, 28 144, 44 130 Z",
    startCoord: { x: 86, y: 130 },
    highlightCorner: { x: 112, y: 54, name: "Kartplex Switchback" },
    records: {
      OVERALL: { holder: "L. Moreau", vehicle: "Rotax DD2 Shifter", time: "0:49.12", date: "Oct 2026" },
      GT: { holder: "—", vehicle: "Kart Only", time: "—", date: "—" },
      OPEN_WHEEL: { holder: "L. Moreau", vehicle: "Rotax DD2 Shifter", time: "0:49.12", date: "Oct 2026" },
      PROTOTYPE: { holder: "—", vehicle: "Kart Only", time: "—", date: "—" },
      MOTO: { holder: "—", vehicle: "Kart Only", time: "—", date: "—" },
    },
    cornerCrowns: [
      { corner: "Kartplex Final Chicane", holder: "L. Moreau", metric: "88 km/h", classTag: "KART" },
    ],
  },
  {
    id: "knox-mountain",
    name: "Knox Mountain Hillclimb",
    shortName: "Knox Mountain",
    facilityName: "Knox Mountain Park",
    layoutName: "Summit Hillclimb (Up)",
    direction: "UP",
    lat: 49.9082,
    lon: -119.4895,
    category: "ASPHALT_HILLCLIMB",
    categoryLabel: "Asphalt Hillclimb",
    location: "Kelowna, British Columbia",
    distanceAwayKm: 64,
    lengthKm: 3.5,
    turns: 10,
    elevationGainM: 245,
    isLinearStage: true,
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
    name: "Naramata Orchard MX Track",
    shortName: "Naramata MX",
    facilityName: "Naramata Private Facility",
    layoutName: "Main MX Loop",
    direction: "CW",
    lat: 49.5961,
    lon: -119.5892,
    category: "MOTOCROSS",
    categoryLabel: "Motocross / Supercross",
    location: "Naramata, BC (Private Yard)",
    distanceAwayKm: 14,
    lengthKm: 1.45,
    turns: 9,
    elevationGainM: 18,
    isLinearStage: false,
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
  {
    id: "kelowna-karting",
    name: "Okanagan Kart Track",
    shortName: "Okanagan Karting",
    category: "OUTDOOR_KARTING",
    categoryLabel: "Kart Track",
    location: "Kelowna, British Columbia",
    distanceAwayKm: 61,
    lengthKm: 1.15,
    turns: 14,
    elevationGainM: 8,
    isLinearStage: false,
    isCustomPrivate: false,
    svgPath:
      "M 44 130 L 128 130 C 148 130, 152 104, 132 98 L 96 88 C 76 82, 84 54, 112 54 L 222 54 C 248 54, 254 84, 232 96 L 194 114 C 178 122, 186 144, 212 146 L 244 148 C 262 150, 258 172, 232 172 L 56 172 C 34 172, 28 144, 44 130 Z",
    startCoord: { x: 86, y: 130 },
    highlightCorner: { x: 112, y: 54, name: "Turn 4 Hairpin" },
    records: {
      OVERALL: { holder: "L. Moreau", vehicle: "Rotax DD2 Shifter", time: "0:46.18", date: "Oct 2026" },
      GT: { holder: "—", vehicle: "Kart Only", time: "—", date: "—" },
      OPEN_WHEEL: { holder: "L. Moreau", vehicle: "Rotax DD2 Shifter", time: "0:46.18", date: "Oct 2026" },
      PROTOTYPE: { holder: "—", vehicle: "Kart Only", time: "—", date: "—" },
      MOTO: { holder: "—", vehicle: "Kart Only", time: "—", date: "—" },
    },
    cornerCrowns: [
      { corner: "Turn 4 Hairpin Exit", holder: "Alex Rivera", metric: "84 km/h", classTag: "KART" },
    ],
  },
  {
    id: "kelowna-indoor-karting",
    name: "Speeders Indoor ProKarts Kelowna",
    shortName: "Speeders Indoor",
    category: "INDOOR_KARTING",
    categoryLabel: "Indoor Karting",
    location: "Kelowna, British Columbia",
    distanceAwayKm: 62,
    lengthKm: 0.48,
    turns: 11,
    elevationGainM: 0,
    isLinearStage: false,
    isCustomPrivate: false,
    svgPath:
      "M 52 134 L 138 134 C 154 134, 154 112, 138 112 L 94 112 C 74 112, 74 84, 94 84 L 214 84 C 234 84, 234 112, 214 112 L 184 112 C 168 112, 168 156, 192 156 L 238 156 C 254 156, 254 174, 234 174 L 58 174 C 38 174, 38 134, 52 134 Z",
    startCoord: { x: 96, y: 134 },
    highlightCorner: { x: 94, y: 84, name: "Inner Hairpin Chicane" },
    records: {
      OVERALL: { holder: "Alex Rivera", vehicle: "Sodikart RSX Electric", time: "0:28.44", date: "Dec 2026" },
      GT: { holder: "—", vehicle: "Indoor Kart Only", time: "—", date: "—" },
      OPEN_WHEEL: { holder: "—", vehicle: "Indoor Kart Only", time: "—", date: "—" },
      PROTOTYPE: { holder: "—", vehicle: "Indoor Kart Only", time: "—", date: "—" },
      MOTO: { holder: "—", vehicle: "Indoor Kart Only", time: "—", date: "—" },
    },
    cornerCrowns: [
      { corner: "Inner Hairpin Exit", holder: "Alex Rivera", metric: "56 km/h", classTag: "IKART" },
    ],
  },
  {
    id: "penticton-speedway-drift",
    name: "Penticton Speedway Drift Track",
    shortName: "Penticton Drift",
    facilityName: "Penticton Speedway",
    layoutName: "Infield Figure-8 & Outer Bank",
    direction: "CW",
    lat: 49.4552,
    lon: -119.5638,
    category: "DRIFT",
    categoryLabel: "Drift Track",
    location: "Penticton, British Columbia",
    distanceAwayKm: 7,
    lengthKm: 0.4,
    turns: 4,
    elevationGainM: 3,
    isLinearStage: false,
    isCustomPrivate: false,
    svgPath:
      "M 76 62 L 224 62 C 262 62, 262 148, 224 148 L 76 148 C 38 148, 38 62, 76 62 Z",
    startCoord: { x: 150, y: 62 },
    highlightCorner: { x: 248, y: 105, name: "Banked Outer Clipping Zone" },
    records: {
      OVERALL: { holder: "J. Kellar", vehicle: "Nissan S14 2JZ Drift", time: "94 pts", date: "Sep 2026" },
      GT: { holder: "—", vehicle: "Drift Only", time: "—", date: "—" },
      OPEN_WHEEL: { holder: "—", vehicle: "Drift Only", time: "—", date: "—" },
      PROTOTYPE: { holder: "—", vehicle: "Drift Only", time: "—", date: "—" },
      MOTO: { holder: "—", vehicle: "Drift Only", time: "—", date: "—" },
    },
    cornerCrowns: [
      { corner: "Outer Wall Clipping Zone", holder: "J. Kellar", metric: "112 km/h entry", classTag: "DFT" },
    ],
  },
  {
    id: "penticton-paved-oval",
    name: "Penticton Speedway 1/4-Mile Paved Oval",
    shortName: "Penticton Paved Oval",
    facilityName: "Penticton Speedway",
    layoutName: "1/4-Mile High-Banked Oval",
    direction: "CCW",
    lat: 49.4552,
    lon: -119.5638,
    category: "ASPHALT_OVAL",
    categoryLabel: "Asphalt Oval",
    location: "Penticton, British Columbia",
    distanceAwayKm: 7,
    lengthKm: 0.4,
    turns: 4,
    elevationGainM: 4,
    isLinearStage: false,
    isCustomPrivate: false,
    svgPath:
      "M 76 62 L 224 62 C 262 62, 262 148, 224 148 L 76 148 C 38 148, 38 62, 76 62 Z",
    startCoord: { x: 150, y: 62 },
    highlightCorner: { x: 248, y: 105, name: "Turn 3-4 High Bank" },
    records: {
      OVERALL: { holder: "R. Haslam", vehicle: "Late Model Stock Car", time: "0:14.28", date: "Sep 2026" },
      GT: { holder: "—", vehicle: "Oval Only", time: "—", date: "—" },
      OPEN_WHEEL: { holder: "—", vehicle: "Oval Only", time: "—", date: "—" },
      PROTOTYPE: { holder: "—", vehicle: "Oval Only", time: "—", date: "—" },
      MOTO: { holder: "—", vehicle: "Oval Only", time: "—", date: "—" },
    },
    cornerCrowns: [
      { corner: "Turn 3 Entry Speed", holder: "R. Haslam", metric: "148 km/h", classTag: "OVL" },
    ],
  },
  {
    id: "merritt-dirt-oval",
    name: "Nicola Valley 3/8-Mile Clay Dirt Oval",
    shortName: "Nicola Dirt Oval",
    category: "DIRT_OVAL",
    categoryLabel: "Dirt Oval",
    location: "Merritt, British Columbia",
    distanceAwayKm: 98,
    lengthKm: 0.6,
    turns: 4,
    elevationGainM: 2,
    isLinearStage: false,
    isCustomPrivate: false,
    svgPath:
      "M 74 58 L 226 58 C 268 58, 268 152, 226 152 L 74 152 C 32 152, 32 58, 74 58 Z",
    startCoord: { x: 150, y: 58 },
    highlightCorner: { x: 252, y: 105, name: "Turn 4 Clay Cushion" },
    records: {
      OVERALL: { holder: "D. Larson", vehicle: "410 Winged Sprint Car", time: "0:13.84", date: "Aug 2026" },
      GT: { holder: "—", vehicle: "Dirt Oval Only", time: "—", date: "—" },
      OPEN_WHEEL: { holder: "D. Larson", vehicle: "410 Winged Sprint Car", time: "0:13.84", date: "Aug 2026" },
      PROTOTYPE: { holder: "—", vehicle: "Dirt Oval Only", time: "—", date: "—" },
      MOTO: { holder: "—", vehicle: "Dirt Oval Only", time: "—", date: "—" },
    },
    cornerCrowns: [
      { corner: "Backstretch Slide Entry", holder: "D. Larson", metric: "162 km/h", classTag: "DOVL" },
    ],
  },
  {
    id: "ashcroft-drag-strip",
    name: "Eagle Motorplex 1/4-Mile Drag Strip",
    shortName: "Eagle Drag Strip",
    category: "DRAG_STRIP",
    categoryLabel: "Drag Strip",
    location: "Cache Creek, British Columbia",
    distanceAwayKm: 185,
    lengthKm: 0.402,
    turns: 0,
    elevationGainM: 1,
    isLinearStage: true,
    isCustomPrivate: false,
    svgPath: "M 36 105 L 264 105",
    startCoord: { x: 36, y: 105 },
    endCoord: { x: 264, y: 105 },
    highlightCorner: { x: 230, y: 105, name: "1320ft Speed Trap" },
    records: {
      OVERALL: { holder: "M. Kosty", vehicle: "Twin-Turbo Pro Mod", time: "0:06.12", date: "Jul 2026" },
      GT: { holder: "Alex Rivera", vehicle: "2024 Porsche 992 GT3", time: "0:11.18", date: "Aug 2026" },
      OPEN_WHEEL: { holder: "—", vehicle: "Drag Strip", time: "—", date: "—" },
      PROTOTYPE: { holder: "—", vehicle: "Drag Strip", time: "—", date: "—" },
      MOTO: { holder: "K. Friesen", vehicle: "Turbo Hayabusa", time: "0:07.89", date: "Jul 2026" },
    },
    cornerCrowns: [
      { corner: "60ft Launch Time", holder: "Alex Rivera", metric: "1.64s 60ft", classTag: "DRG" },
    ],
  },
  {
    id: "kvr-rally-stage",
    name: "Chute Lake Forestry Stage",
    shortName: "Chute Lake Stage",
    category: "OFFROAD_STAGE",
    categoryLabel: "Off-Road Stage",
    location: "Naramata / Kelowna, BC",
    distanceAwayKm: 24,
    lengthKm: 11.4,
    turns: 38,
    elevationGainM: 310,
    isLinearStage: true,
    isCustomPrivate: false,
    svgPath:
      "M 26 160 C 52 132, 84 148, 96 118 C 108 88, 72 78, 114 62 C 156 46, 172 96, 204 82 C 236 68, 228 34, 272 26",
    startCoord: { x: 26, y: 160 },
    endCoord: { x: 272, y: 26 },
    highlightCorner: { x: 114, y: 62, name: "Granite Switchback Crest" },
    records: {
      OVERALL: { holder: "B. Semenuk", vehicle: "Subaru WRX ARA25L", time: "6:14.80", date: "Oct 2026" },
      GT: { holder: "—", vehicle: "Rally Stage", time: "—", date: "—" },
      OPEN_WHEEL: { holder: "—", vehicle: "Rally Stage", time: "—", date: "—" },
      PROTOTYPE: { holder: "—", vehicle: "Rally Stage", time: "—", date: "—" },
      MOTO: { holder: "C. Birch", vehicle: "KTM 500 EXC-F", time: "6:48.15", date: "Sep 2026" },
    },
    cornerCrowns: [
      { corner: "Switchback Gravel Hairpin", holder: "B. Semenuk", metric: "96 km/h", classTag: "RLY" },
    ],
  },
  {
    id: "okanagan-lake-pwc",
    name: "Okanagan Lake Closed-Course Buoy Circuit",
    shortName: "Okanagan Closed Course",
    category: "MARINE_CLOSED_COURSE",
    categoryLabel: "Closed Course",
    location: "Penticton, British Columbia",
    distanceAwayKm: 4,
    lengthKm: 2.1,
    turns: 8,
    elevationGainM: 0,
    isLinearStage: false,
    isCustomPrivate: false,
    svgPath:
      "M 48 122 C 36 92, 66 56, 114 64 L 184 78 C 228 86, 264 64, 256 108 C 248 152, 186 156, 134 148 C 86 140, 58 148, 48 122 Z",
    startCoord: { x: 114, y: 64 },
    highlightCorner: { x: 252, y: 104, name: "Split Buoy Chicane" },
    records: {
      OVERALL: { holder: "T. Mercer", vehicle: "Sea-Doo RXP-X 325", time: "1:12.40", date: "Aug 2026" },
      GT: { holder: "—", vehicle: "Marine Only", time: "—", date: "—" },
      OPEN_WHEEL: { holder: "—", vehicle: "Marine Only", time: "—", date: "—" },
      PROTOTYPE: { holder: "—", vehicle: "Marine Only", time: "—", date: "—" },
      MOTO: { holder: "—", vehicle: "Marine Only", time: "—", date: "—" },
    },
    cornerCrowns: [
      { corner: "North Buoy Hairpin", holder: "T. Mercer", metric: "118 km/h", classTag: "PWC" },
    ],
  },
  {
    id: "apex-snocross-track",
    name: "Apex Mountain Snocross Circuit",
    shortName: "Apex Snocross",
    category: "SNOCROSS",
    categoryLabel: "Snow Track / Snocross",
    location: "Apex Mountain, British Columbia",
    distanceAwayKm: 33,
    lengthKm: 1.65,
    turns: 10,
    elevationGainM: 34,
    isLinearStage: false,
    isCustomPrivate: false,
    svgPath:
      "M 42 138 C 28 104, 54 62, 98 58 L 166 52 C 204 48, 224 78, 198 96 L 162 114 C 144 124, 158 148, 188 148 L 236 148 C 262 148, 260 174, 226 174 L 68 172 C 46 172, 48 152, 42 138 Z",
    startCoord: { x: 98, y: 58 },
    highlightCorner: { x: 198, y: 96, name: "Timberline Rhythm Step-Up" },
    records: {
      OVERALL: { holder: "B. MacLeod", vehicle: "Ski-Doo MXZx 600RS", time: "1:08.15", date: "Dec 2026" },
      GT: { holder: "—", vehicle: "Snow Only", time: "—", date: "—" },
      OPEN_WHEEL: { holder: "—", vehicle: "Snow Only", time: "—", date: "—" },
      PROTOTYPE: { holder: "—", vehicle: "Snow Only", time: "—", date: "—" },
      MOTO: { holder: "—", vehicle: "Snow Only", time: "—", date: "—" },
    },
    cornerCrowns: [
      { corner: "Uphill Sweeper Berm", holder: "B. MacLeod", metric: "92 km/h", classTag: "SNO" },
    ],
  },
  {
    id: "iron-dog-xc-stage",
    name: "Grey Creek Cross-Country Sled Stage",
    shortName: "Grey Creek Sled XC",
    category: "SLED_CROSS_COUNTRY",
    categoryLabel: "Snow Stage / Cross-Country",
    location: "Kootenay Pass, British Columbia",
    distanceAwayKm: 142,
    lengthKm: 28.4,
    turns: 44,
    elevationGainM: 520,
    isLinearStage: true,
    isCustomPrivate: false,
    svgPath:
      "M 24 156 C 62 150, 82 122, 118 118 C 154 114, 168 76, 206 72 C 238 68, 250 40, 276 28",
    startCoord: { x: 24, y: 156 },
    endCoord: { x: 276, y: 28 },
    highlightCorner: { x: 206, y: 72, name: "Alpine Ridge Traverse" },
    records: {
      OVERALL: { holder: "T. Aklestad", vehicle: "Polaris Indy VR1 850", time: "16:42.10", date: "Feb 2026" },
      GT: { holder: "—", vehicle: "Snow XC", time: "—", date: "—" },
      OPEN_WHEEL: { holder: "—", vehicle: "Snow XC", time: "—", date: "—" },
      PROTOTYPE: { holder: "—", vehicle: "Snow XC", time: "—", date: "—" },
      MOTO: { holder: "—", vehicle: "Snow XC", time: "—", date: "—" },
    },
    cornerCrowns: [
      { corner: "Timberline Creek Crossing", holder: "T. Aklestad", metric: "134 km/h", classTag: "SNO" },
    ],
  },
  {
    id: "utv-desert-stage",
    name: "Okanagan Alkali Flats Stage",
    shortName: "Alkali Flats Stage",
    category: "OFFROAD_STAGE",
    categoryLabel: "Off-Road Stage",
    location: "Osoyoos, British Columbia",
    distanceAwayKm: 56,
    lengthKm: 19.8,
    turns: 27,
    elevationGainM: 185,
    isLinearStage: true,
    isCustomPrivate: false,
    svgPath:
      "M 28 148 C 68 164, 98 118, 138 124 C 178 130, 194 74, 232 68 C 254 64, 266 44, 276 34",
    startCoord: { x: 28, y: 148 },
    endCoord: { x: 276, y: 34 },
    highlightCorner: { x: 194, y: 74, name: "Sagebrush Whoops Section" },
    records: {
      OVERALL: { holder: "C. Guthrie", vehicle: "Polaris RZR Pro R Factory", time: "12:08.55", date: "Oct 2026" },
      GT: { holder: "—", vehicle: "Off-Road / UTV", time: "—", date: "—" },
      OPEN_WHEEL: { holder: "—", vehicle: "Off-Road / UTV", time: "—", date: "—" },
      PROTOTYPE: { holder: "—", vehicle: "Off-Road / UTV", time: "—", date: "—" },
      MOTO: { holder: "—", vehicle: "Off-Road / UTV", time: "—", date: "—" },
    },
    cornerCrowns: [
      { corner: "Dry Wash Flat-Out Run", holder: "C. Guthrie", metric: "152 km/h", classTag: "UTV" },
    ],
  },
];

const TRACK_CATEGORY_GROUPS = [
  {
    groupName: "Asphalt & Circuit",
    items: [
      { id: "ROAD_COURSE", label: "Road Course" },
      { id: "ASPHALT_OVAL", label: "Asphalt Oval" },
      { id: "DRIFT", label: "Drift Track" },
      { id: "AUTOCROSS", label: "Autocross / Gymkhana" },
      { id: "ASPHALT_STAGE", label: "Asphalt Stage" },
      { id: "ASPHALT_HILLCLIMB", label: "Asphalt Hillclimb" },
    ],
  },
  {
    groupName: "Off-Road",
    items: [
      { id: "DIRT_OVAL", label: "Dirt Oval" },
      { id: "MOTOCROSS", label: "Motocross / Supercross" },
      { id: "OFFROAD_TRACK", label: "Off-Road Track" },
      { id: "ENDURO", label: "Enduro / Trail Loop" },
      { id: "OFFROAD_STAGE", label: "Off-Road Stage" },
      { id: "OFFROAD_HILLCLIMB", label: "Off-Road Hillclimb" },
    ],
  },
  {
    groupName: "Karting",
    items: [
      { id: "OUTDOOR_KARTING", label: "Kart Track" },
      { id: "INDOOR_KARTING", label: "Indoor Karting" },
    ],
  },
  {
    groupName: "Drag Racing",
    items: [
      { id: "DRAG_STRIP", label: "Drag Strip" },
    ],
  },
  {
    groupName: "Snow",
    items: [
      { id: "SNOCROSS", label: "Snow Track / Snocross" },
      { id: "SLED_CROSS_COUNTRY", label: "Snow Stage / Cross-Country" },
      { id: "SLED_HILLCLIMB", label: "Snow Hillclimb" },
    ],
  },
  {
    groupName: "Marine",
    items: [
      { id: "MARINE_CLOSED_COURSE", label: "Closed Course" },
      { id: "MARINE_OFFSHORE", label: "Offshore" },
    ],
  },
];

const TRACK_CATEGORIES = TRACK_CATEGORY_GROUPS.flatMap((g) => g.items);

const INITIAL_ACTIVITIES = [
  {
    id: "act-1",
    isOwnPost: true,
    driverName: "Alex Rivera",
    driverHandle: "@arivera_gt3",
    avatarInitials: "AR",
    dateLabel: "Today at 4:15 PM • Track Day (4 Stints)",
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
    dateLabel: "Yesterday at 2:40 PM • Track Day (3 Stints)",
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
      { name: "Stint 1 — Scrubbing Pirelli SC1", laps: 9, best: "1:59.10", avgHr: 151 },
      { name: "Stint 2 — Qualifying Pace", laps: 11, best: "1:56.90", avgHr: 164 },
      { name: "Stint 3 — Race Sim", laps: 9, best: "1:57.34", avgHr: 159 },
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
      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#00E054] via-[#00B140] to-[#007D2D] shadow-md shadow-[#00B140]/25 ring-1 ring-white/20">
        <Flag className="h-4 w-4 text-white drop-shadow-sm" strokeWidth={2.7} />
      </div>
      <span
        className={`text-[19px] font-black tracking-[0.08em] leading-none ${
          darkMode ? "text-white" : "text-slate-950"
        }`}
      >
        STINT
      </span>
    </div>
  );
}

function MiniTrackIcon({ className = "h-5 w-5" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M5 18.5H15.5C18.5 18.5 20.5 16.5 20.5 13.8C20.5 11.4 18.8 10 16.5 10H14.5C13.2 10 12.5 9.2 12.5 8C12.5 6.4 11.2 5.2 9.4 5.2C6.4 5.2 3.5 8.2 3.5 12.4C3.5 16 4.1 18.5 5 18.5Z" />
      <line x1="9.5" y1="16.5" x2="9.5" y2="20.5" strokeWidth="2.2" />
    </svg>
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
      className={`group relative overflow-hidden rounded-2xl border transition-all duration-300 ${
        onClickTrack ? "cursor-pointer" : ""
      } ${
        darkMode
          ? "border-slate-800/90 bg-[radial-gradient(ellipse_at_top_right,_rgba(0,177,64,0.18),_rgba(7,11,18,0.98)_65%)] hover:border-[#00B140]/70 shadow-inner"
          : "border-slate-200/90 bg-[radial-gradient(ellipse_at_top_right,_rgba(0,177,64,0.22),_rgba(11,17,30,0.98)_65%)] hover:border-[#00B140] shadow-md"
      } ${compact ? "h-38" : "h-52"}`}
    >
      <svg
        viewBox="0 0 300 200"
        className="h-full w-full transition-transform duration-500 group-hover:scale-[1.03]"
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
              stroke="rgba(255,255,255,0.045)"
              strokeWidth="1"
            />
          </pattern>
          <linearGradient id={`line-${safeTrack.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#34D399" />
            <stop offset="50%" stopColor="#00E054" />
            <stop offset="100%" stopColor="#10B981" />
          </linearGradient>
          <filter id={`glow-${safeTrack.id}`} x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3.5" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>
        <rect width="300" height="200" fill={`url(#grid-${safeTrack.id})`} />

        <path
          d={safeTrack.svgPath}
          fill="none"
          stroke="rgba(255,255,255,0.10)"
          strokeWidth="15"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        <path
          d={safeTrack.svgPath}
          fill="none"
          stroke={`url(#line-${safeTrack.id})`}
          strokeWidth="4.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter={`url(#glow-${safeTrack.id})`}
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
            {safeTrack.isLinearStage && safeTrack.endCoord && (
              <circle
                cx={safeTrack.endCoord.x}
                cy={safeTrack.endCoord.y}
                r="5.5"
                fill="#00D24B"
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
              r="10"
              fill="rgba(245, 158, 11, 0.28)"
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
        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-slate-950/80 px-2.5 py-1 text-[11px] font-bold text-white backdrop-blur-md">
          <MapPin className="h-3 w-3 text-[#00D24B]" />
          {safeTrack.name}
        </span>
        {safeTrack.isLinearStage && (
          <span className="rounded-full bg-amber-400 px-2 py-0.5 text-[10px] font-black text-slate-950 shadow-sm">
            TIMED STAGE
          </span>
        )}
        {safeTrack.isCustomPrivate && (
          <span className="rounded-full border border-emerald-400/20 bg-slate-900/90 px-2 py-0.5 text-[10px] font-bold text-emerald-300 backdrop-blur-md">
            {safeTrack.pendingVerification ? "PENDING APPROVAL" : "PRIVATE TRACK"}
          </span>
        )}
      </div>

      <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-[11px] text-slate-200">
        <span className="rounded-lg border border-white/10 bg-slate-950/75 px-2.5 py-1 font-semibold backdrop-blur-md">
          {badgeLabel || `${safeTrack.lengthKm} km • ${safeTrack.turns} Turns`}
        </span>
        {onClickTrack && (
          <span className="inline-flex items-center gap-0.5 rounded-full bg-gradient-to-r from-[#00D24B] to-[#009E39] px-2.5 py-1 text-[10px] font-black text-white shadow-md shadow-black/40 transition-transform group-hover:translate-x-0.5">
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
  const [selectedTrackCategories, setSelectedTrackCategories] = useState([]);
  const [trackLayoutFilter, setTrackLayoutFilter] = useState("ALL"); // ALL | LOOP | POINT_TO_POINT
  const [trackAccessFilter, setTrackAccessFilter] = useState("ALL"); // ALL | PUBLIC | PRIVATE
  const [showTrackFilterSheet, setShowTrackFilterSheet] = useState(false);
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

  // Privacy Profile & Learned Defaults
  const [privacyPreset, setPrivacyPreset] = useState("SOCIAL_PADDOCK");
  const [speedUnit, setSpeedUnit] = useState("KMH"); // KMH | MPH
  const [defaultSportOnRecord, setDefaultSportOnRecord] = useState("GT");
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
  const [currentUserCoords, setCurrentUserCoords] = useState(null);
  const [detectedTrackId, setDetectedTrackId] = useState("area-27");
  const [showLayoutPickerModal, setShowLayoutPickerModal] = useState(false);
  const [gpsStatusLabel, setGpsStatusLabel] = useState("Ready");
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

  // Split & Trim Idle Modal State
  const [splitTargetStint, setSplitTargetStint] = useState(null);
  const [splitAfterLap, setSplitAfterLap] = useState(3);
  const [trimIdleMinutes, setTrimIdleMinutes] = useState(6);

  // Sim Rig Connections & Private Staging Queue
  const [simConnections, setSimConnections] = useState({
    iracing: true,
    assettoCorsa: false,
    leMansUltimate: false,
  });
  const [pendingSimQueue, setPendingSimQueue] = useState([]);
  const [uploadedSimFileMeta, setUploadedSimFileMeta] = useState(null);
  const fileInputRef = useRef(null);

  // Universal Post-Session Telemetry & HR Stream Blender
  const [blendTarget, setBlendTarget] = useState(null);
  const [blendSourceType, setBlendSourceType] = useState("GARMIN_WATCH");

  // Save Stint Modal State
  const [showSaveStintModal, setShowSaveStintModal] = useState(false);
  const [selectedDisciplineId, setSelectedDisciplineId] = useState("GT");
  const [selectedTrackIdForSave, setSelectedTrackIdForSave] = useState("area-27");
  const [customNewTrackName, setCustomNewTrackName] = useState("");
  const [customNewTrackCategory, setCustomNewTrackCategory] = useState("ROAD_COURSE");
  const [customNewTrackPrivate, setCustomNewTrackPrivate] = useState(true);
  const [customNewTrackLinearStage, setCustomNewTrackLinearStage] = useState(false);
  const [customLayoutScope, setCustomLayoutScope] = useState("PRIVATE"); // PRIVATE | SUBMIT_PUBLIC
  const [customLayoutLifespan, setCustomLayoutLifespan] = useState("PERMANENT"); // PERMANENT | SEASONAL
  const [customSeasonWindow, setCustomSeasonWindow] = useState("May 2026 – Oct 2026");
  const [saveNoteInput, setSaveNoteInput] = useState("");
  const [showOptionalSetupOnSave, setShowOptionalSetupOnSave] = useState(false);
  const [saveSetupInput, setSaveSetupInput] = useState("");
  const [savePrivacyLevel, setSavePrivacyLevel] = useState("EVERYONE");
  const [saveShareDmRecipients, setSaveShareDmRecipients] = useState([]);
  const [saveShareDmMessage, setSaveShareDmMessage] = useState("");
  const [showSaveShareSheet, setShowSaveShareSheet] = useState(false);
  const [saveShareSearchQuery, setSaveShareSearchQuery] = useState("");
  const [exportToStravaOnSave, setExportToStravaOnSave] = useState(true);

  // Activity Delete & Share Modals
  const [activityToDelete, setActivityToDelete] = useState(null);
  const [shareActivity, setShareActivity] = useState(null);
  const [shareDmRecipients, setShareDmRecipients] = useState([]);
  const [shareSearchQuery, setShareSearchQuery] = useState("");
  const [shareDmNote, setShareDmNote] = useState("");
  const [recentlySavedActivityId, setRecentlySavedActivityId] = useState(null);

  // Top-Left + Sheet (Import / Manual / Custom Track)
  const [showPlusSheet, setShowPlusSheet] = useState(false);
  const [plusTab, setPlusTab] = useState("IMPORT");
  const [manualTrackId, setManualTrackId] = useState("area-27");
  const [manualDisciplineId, setManualDisciplineId] = useState("GT");
  const [manualLaps, setManualLaps] = useState("14");
  const [manualBestLap, setManualBestLap] = useState("1:58.20");
  const [manualVehicle, setManualVehicle] = useState("2024 Porsche 911 GT3 (992)");

  // User Account (localStorage-backed)
  const [userAccount, setUserAccount] = useState(() => {
    try {
      const saved = localStorage.getItem("stint_account_v1");
      return saved
        ? JSON.parse(saved)
        : {
            signedIn: true,
            name: "Alex Rivera",
            email: "alex.rivera@trackday.io",
            authMethod: "Passkey + 2FA Saved",
            avatarUrl: "",
          };
    } catch {
      return {
        signedIn: true,
        name: "Alex Rivera",
        email: "alex.rivera@trackday.io",
        authMethod: "Passkey + 2FA Saved",
        avatarUrl: "",
      };
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem("stint_account_v1", JSON.stringify(userAccount));
    } catch {
      // ignore
    }
  }, [userAccount]);

  const [showAccountModal, setShowAccountModal] = useState(false);
  const [authNameInput, setAuthNameInput] = useState("");
  const [authEmailInput, setAuthEmailInput] = useState("");
  const avatarInputRef = useRef(null);

  // Groups, Garage, Coach, Search, Notifications, Comments & DM State
  const [groups, setGroups] = useState(INITIAL_GROUPS);
  const [garageNotes, setGarageNotes] = useState([
    { id: "g-1", label: "Tires", value: "Michelin Pilot Sport Cup 2 R (32.5F / 33.0R hot psi)" },
    { id: "g-2", label: "Alignment", value: "-2.8° Front Camber / -2.3° Rear Camber" },
    { id: "g-3", label: "Brake Pads", value: "Ferodo DS3.12 Front & Rear" },
  ]);
  const [newGarageFieldLabel, setNewGarageFieldLabel] = useState("");
  const [newGarageFieldValue, setNewGarageFieldValue] = useState("");
  const [coachReplyText, setCoachReplyText] = useState("");
  const [sentToCoachCount, setSentToCoachCount] = useState(1);

  const [showSearchModal, setShowSearchModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [showNotificationsModal, setShowNotificationsModal] = useState(false);
  const [activeCommentActivityId, setActiveCommentActivityId] = useState(null);
  const [newCommentText, setNewCommentText] = useState("");

  const [showDmModal, setShowDmModal] = useState(false);
  const [activeDmRecipient, setActiveDmRecipient] = useState(null);
  const [dmInput, setDmInput] = useState("");
  const [dmMessages, setDmMessages] = useState([
    {
      id: "dm-1",
      thread: "Elena Vance",
      sender: "Elena Vance",
      text: "Are you running Area 27 this weekend? Want to compare Turn 7 apex speeds.",
      time: "14m ago",
      isMe: false,
    },
    {
      id: "dm-2",
      thread: "Devon Brooks",
      sender: "Devon Brooks",
      text: "Just uploaded my V4S Area 27 run—check out the back straight trap speed!",
      time: "2h ago",
      isMe: false,
    },
    {
      id: "dm-3",
      thread: "Marcus Chen",
      sender: "You",
      text: "Let's paddock next to each other on Saturday morning.",
      time: "Yesterday",
      isMe: true,
    },
  ]);

  // Formatting & Telemetry Helpers
  const formatTimerClock = (totalSeconds) => {
    const safeSec = Math.max(0, Math.floor(totalSeconds || 0));
    const hrs = Math.floor(safeSec / 3600);
    const mins = Math.floor((safeSec % 3600) / 60);
    const secs = safeSec % 60;
    if (hrs > 0) {
      return `${hrs}:${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
    }
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  };

  const formatLapSeconds = (secVal) => {
    if (secVal == null || Number.isNaN(Number(secVal))) return "—";
    const total = Number(secVal);
    const mins = Math.floor(total / 60);
    const rem = (total % 60).toFixed(2).padStart(5, "0");
    return `${mins}:${rem}`;
  };

  const bestLiveLapSec = useMemo(() => {
    if (!liveLaps.length) return null;
    return Math.min(...liveLaps);
  }, [liveLaps]);

  // Rank closest tracks & layouts based on current GPS coordinates
  const recommendedTracksByGps = useMemo(() => {
    const withDistances = tracks.map((trk) => {
      let distKm = typeof trk.distanceAwayKm === "number" ? trk.distanceAwayKm : 50;
      if (
        currentUserCoords &&
        typeof trk.lat === "number" &&
        typeof trk.lon === "number"
      ) {
        distKm = calcHaversineKm(
          currentUserCoords.lat,
          currentUserCoords.lon,
          trk.lat,
          trk.lon
        );
      }
      return {
        ...trk,
        liveGpsDistanceKm: Number(distKm.toFixed(2)),
      };
    });
    return withDistances.sort((a, b) => a.liveGpsDistanceKm - b.liveGpsDistanceKm);
  }, [tracks, currentUserCoords]);

  const activeDetectedTrack = useMemo(
    () =>
      recommendedTracksByGps.find((t) => t.id === detectedTrackId) ||
      recommendedTracksByGps[0] ||
      tracks[0],
    [recommendedTracksByGps, detectedTrackId, tracks]
  );

  // Sibling layouts at the exact same motorsport complex (e.g., Main Circuit vs Karting vs Reverse)
  const siblingFacilityLayouts = useMemo(() => {
    if (!activeDetectedTrack) return [];
    const targetFacility = activeDetectedTrack.facilityName || activeDetectedTrack.name;
    return recommendedTracksByGps.filter(
      (t) =>
        (t.facilityName || t.name) === targetFacility ||
        t.liveGpsDistanceKm <= 2.5
    );
  }, [recommendedTracksByGps, activeDetectedTrack]);

  // Passive GPS Geofence check when entering the Record tab
  useEffect(() => {
    if (
      activeTab !== "drive" ||
      driveMode !== "OUTDOOR_GPS" ||
      !timerRules.autoDetectCircuitGeofence ||
      typeof navigator === "undefined" ||
      !navigator.geolocation
    ) {
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        setCurrentUserCoords({ lat: latitude, lon: longitude });
        let nearest = null;
        let minKm = Infinity;
        tracks.forEach((trk) => {
          if (typeof trk.lat === "number" && typeof trk.lon === "number") {
            const d = calcHaversineKm(latitude, longitude, trk.lat, trk.lon);
            if (d < minKm) {
              minKm = d;
              nearest = trk;
            }
          }
        });
        if (nearest && minKm <= 3.0) {
          setDetectedTrackId(nearest.id);
          setSelectedTrackIdForSave(nearest.id);
        }
      },
      () => {
        // Ignore silent permission denial until user starts recording
      },
      { enableHighAccuracy: true, timeout: 6000, maximumAge: 15000 }
    );
  }, [activeTab, driveMode, timerRules.autoDetectCircuitGeofence, tracks]);

  const seasonStats = useMemo(() => {
    const own = activities.filter((a) => a.isOwnPost);
    const mult = snapshotPeriod === "YEAR" ? 11 : 1;
    const baseLaps = own.reduce((sum, a) => sum + (Number(a.totalLaps) || 0), 0);
    const baseDist = own.reduce((sum, a) => sum + (Number(a.distanceKm) || 0), 0);
    return {
      trackDays: Math.max(1, own.length) * mult,
      totalLaps: Math.round(baseLaps * mult),
      distanceKm: Math.round(baseDist * mult),
      seatHours: snapshotPeriod === "YEAR" ? 44.5 : 4.2,
    };
  }, [activities, snapshotPeriod]);

  // Live Recording Timer + Real Browser/iPhone Geolocation Effect
  useEffect(() => {
    if (timerStatus !== "RECORDING") {
      if (geoWatchIdRef.current != null && typeof navigator !== "undefined" && navigator.geolocation) {
        navigator.geolocation.clearWatch(geoWatchIdRef.current);
        geoWatchIdRef.current = null;
      }
      return;
    }

    const intervalId = setInterval(() => {
      setElapsedSec((s) => s + 1);
      setCurrentLapSec((s) => Number((s + 1).toFixed(2)));
      if (hrmConnected) {
        setLiveCalories((c) => c + 0.18);
      }
    }, 1000);

    if (
      driveMode === "OUTDOOR_GPS" &&
      typeof navigator !== "undefined" &&
      navigator.geolocation
    ) {
      geoWatchIdRef.current = navigator.geolocation.watchPosition(
        (pos) => {
          const { latitude, longitude, speed, accuracy } = pos.coords;
          if (accuracy && accuracy > 65) return;
          setCurrentUserCoords({ lat: latitude, lon: longitude });
          const prev = lastGeoCoordRef.current;
          if (prev) {
            const deltaKm = calcHaversineKm(prev.lat, prev.lon, latitude, longitude);
            if (deltaKm >= 0.008 && deltaKm < 0.5) {
              setRealGpsDistanceKm((d) => d + deltaKm);
              setRealGpsPoints((pts) => [...pts, { lat: latitude, lon: longitude }]);
              const derivedKmh =
                typeof speed === "number" && speed >= 0
                  ? Math.round(speed * 3.6)
                  : Math.round(deltaKm * 3600);
              setLiveSpeedKmh(derivedKmh);
              setPeakLiveSpeedKmh((p) => Math.max(p, derivedKmh));
              setGpsStatusLabel("GPS Locked • Moving");
            }
          }
          lastGeoCoordRef.current = { lat: latitude, lon: longitude };
        },
        () => {
          setGpsStatusLabel("No movement detected");
        },
        { enableHighAccuracy: true, maximumAge: 1000, timeout: 10000 }
      );
    }

    return () => {
      clearInterval(intervalId);
      if (geoWatchIdRef.current != null && typeof navigator !== "undefined" && navigator.geolocation) {
        navigator.geolocation.clearWatch(geoWatchIdRef.current);
        geoWatchIdRef.current = null;
      }
    };
  }, [timerStatus, driveMode, hrmConnected]);

  const handleRealFileSelected = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setUploadedSimFileMeta({ name: file.name, sizeKb: Math.max(1, Math.round(file.size / 1024)) });
    setPendingSimQueue((prev) => [
      {
        id: `sim-file-${Date.now()}`,
        platform: "Sim Telemetry File",
        summary: `${file.name} (${Math.max(1, Math.round(file.size / 1024))} KB)`,
        laps: 16,
        bestLap: "1:47.82",
        hrBlended: false,
        avgBpm: null,
        maxBpm: null,
      },
      ...prev,
    ]);
    setShowPlusSheet(false);
    setDriveMode("SIM_RIG");
    setActiveTab("drive");
    showToast(`Loaded ${file.name} into Sim Racing queue`);
    event.target.value = "";
  };

  const handleAvatarFileSelected = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setUserAccount((prev) => ({
          ...prev,
          avatarUrl: reader.result,
        }));
        showToast("Profile picture updated");
      }
    };
    reader.readAsDataURL(file);
    event.target.value = "";
  };

  // Timer Actions
  const handleStartOrResumeTimer = () => {
    lastGeoCoordRef.current = null;
    setTimerStatus("RECORDING");
    setLiveSpeedKmh(0);
    setGpsStatusLabel(driveMode === "SIM_RIG" ? "Sim Racing" : "No movement detected");
    showToast(
      driveMode === "SIM_RIG"
        ? "Sim Racing timer started"
        : "GPS timer started"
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
    } else if (realGpsDistanceKm > 0.05) {
      if (detectedTrackId) {
        setSelectedTrackIdForSave(detectedTrackId);
      } else if (recommendedTracksByGps[0]) {
        setSelectedTrackIdForSave(recommendedTracksByGps[0].id);
      }
      if (activeDetectedTrack?.category === "OUTDOOR_KARTING") {
        setSelectedDisciplineId("KARTING");
      } else if (
        activeDetectedTrack?.category === "ASPHALT_HILLCLIMB" ||
        activeDetectedTrack?.category === "OFFROAD_HILLCLIMB"
      ) {
        setSelectedDisciplineId("HILLCLIMB");
      }
    } else if (selectedDisciplineId === "SIM_RACING") {
      setSelectedDisciplineId("GT");
    }
    setShowSaveStintModal(true);
  };

  const handleConfirmSaveStint = (overrideRecipients = null) => {
    const recipientsList = Array.isArray(overrideRecipients)
      ? overrideRecipients
      : saveShareDmRecipients;
    const selectedDiscipline =
      MOTORSPORT_DISCIPLINES.find((d) => d.id === selectedDisciplineId) || MOTORSPORT_DISCIPLINES[0];

    let targetTrack = tracks.find((t) => t.id === selectedTrackIdForSave) || tracks[0];

    if (customNewTrackName.trim()) {
      const measuredLengthKm = Number(realGpsDistanceKm.toFixed(2));
      const activeWindowLabel =
        customLayoutLifespan === "SEASONAL" && customSeasonWindow.trim()
          ? customSeasonWindow.trim()
          : null;
      const newTrack = {
        id: `custom-${Date.now()}`,
        name: customNewTrackName.trim(),
        shortName: customNewTrackName.trim(),
        facilityName: activeDetectedTrack?.facilityName || customNewTrackName.trim(),
        layoutName: customNewTrackName.trim(),
        activeSeasonWindow: activeWindowLabel,
        lat: currentUserCoords?.lat ?? activeDetectedTrack?.lat,
        lon: currentUserCoords?.lon ?? activeDetectedTrack?.lon,
        category: customNewTrackCategory,
        categoryLabel:
          TRACK_CATEGORIES.find((c) => c.id === customNewTrackCategory)?.label ||
          "Road Course",
        location:
          customLayoutScope === "SUBMIT_PUBLIC"
            ? `${activeDetectedTrack?.location || "Venue"} (Unlisted • Pending Approval)`
            : "Personal / Club Layout (Unlisted)",
        distanceAwayKm: 0,
        lengthKm: measuredLengthKm,
        turns: 6,
        elevationGainM: customNewTrackLinearStage ? 65 : 15,
        isLinearStage: customNewTrackLinearStage,
        isCustomPrivate: true,
        pendingVerification: customLayoutScope === "SUBMIT_PUBLIC",
        svgPath: customNewTrackLinearStage
          ? "M 28 164 C 66 146, 88 112, 134 106 C 176 100, 194 64, 266 32"
          : "M 54 136 C 34 104, 52 56, 98 52 C 144 48, 162 84, 198 78 C 234 72, 256 108, 232 142 C 204 172, 82 168, 54 136 Z",
        startCoord: { x: 28, y: 164 },
        endCoord: customNewTrackLinearStage ? { x: 266, y: 32 } : undefined,
        highlightCorner: { x: 168, y: 84, name: "Mid-Run Apex" },
        records: {
          OVERALL: {
            holder: userAccount.name,
            vehicle: selectedDiscipline.label,
            time: bestLiveLapSec ? formatLapSeconds(bestLiveLapSec) : formatTimerClock(Math.max(1, elapsedSec)),
            date: "Dec 2026",
          },
          GT: { holder: "—", vehicle: "—", time: "—", date: "—" },
          OPEN_WHEEL: { holder: "—", vehicle: "—", time: "—", date: "—" },
          PROTOTYPE: { holder: "—", vehicle: "—", time: "—", date: "—" },
          MOTO: { holder: "—", vehicle: "—", time: "—", date: "—" },
        },
        cornerCrowns:
          peakLiveSpeedKmh > 0
            ? [
                {
                  corner: "Top Speed on Route",
                  holder: userAccount.name,
                  metric: `${peakLiveSpeedKmh} km/h`,
                  classTag: selectedDiscipline.badge,
                },
              ]
            : [],
      };
      setTracks((prev) => [newTrack, ...prev]);
      targetTrack = newTrack;
    }

    const hasRealMovement = driveMode === "OUTDOOR_GPS" && (realGpsDistanceKm >= 0.02 || liveLaps.length > 0);
    const totalSessionLaps = hasRealMovement ? liveLaps.length : 0;
    const recordedDist = hasRealMovement ? Number(realGpsDistanceKm.toFixed(2)) : 0;

    const bestLapFormatted =
      totalSessionLaps > 0 && bestLiveLapSec
        ? formatLapSeconds(bestLiveLapSec)
        : "—";
    const avgLapFormatted =
      totalSessionLaps > 0
        ? formatLapSeconds(
            liveLaps.reduce((acc, v) => acc + v, 0) / liveLaps.length
          )
        : "—";
    const consistencyDeltaSec =
      totalSessionLaps > 1 && bestLiveLapSec
        ? (
            liveLaps.reduce((acc, v) => acc + v, 0) / liveLaps.length -
            bestLiveLapSec
          ).toFixed(2)
        : null;

    const generatedAchievements = [];
    if (hasRealMovement && bestLiveLapSec) {
      generatedAchievements.push({
        id: `ach-pb-${Date.now()}`,
        medal: "GOLD",
        isPersonalPrivate: false,
        label: `Session Best Lap at ${targetTrack.shortName} (${bestLapFormatted})`,
        sub:
          consistencyDeltaSec !== null
            ? `Avg lap ${avgLapFormatted} • +${consistencyDeltaSec}s consistency spread`
            : `${totalSessionLaps} timed lap${totalSessionLaps === 1 ? "" : "s"} recorded`,
      });
    }
    if (hasRealMovement && peakLiveSpeedKmh > 0) {
      generatedAchievements.push({
        id: `ach-spd-${Date.now()}`,
        medal: "SILVER",
        isPersonalPrivate: false,
        label: `Peak GPS Speed — ${peakLiveSpeedKmh} km/h`,
        sub: `${recordedDist} km logged across ${realGpsPoints.length} GPS samples`,
      });
    }
    if (hrmConnected) {
      generatedAchievements.push({
        id: `ach-hr-${Date.now()}`,
        medal: "SILVER",
        isPersonalPrivate: true,
        label: `Driver Cardio Load — ${liveBpm} avg BPM • ${Math.max(
          1,
          Math.round(liveCalories)
        )} kcal`,
        sub: connectedHrSource?.name || "Live Heart Rate Telemetry",
      });
    }

    const newActivity = {
      id: `act-${Date.now()}`,
      isOwnPost: true,
      isNewlySaved: true,
      driverName: userAccount.name,
      driverHandle: "@arivera_gt3",
      avatarInitials: userAccount.name
        .split(" ")
        .map((w) => w[0])
        .join("")
        .slice(0, 2)
        .toUpperCase() || "AR",
      dateLabel: `Just now • ${
        driveMode === "SIM_RIG" ? "Sim Racing" : "Track Session"
      }`,
      title:
        saveNoteInput.trim() ||
        (driveMode === "SIM_RIG"
          ? "Sim Racing Session"
          : `${targetTrack.shortName} — ${selectedDiscipline.label}`),
      trackId: driveMode === "SIM_RIG" ? null : targetTrack.id,
      trackName: driveMode === "SIM_RIG" ? "Sim Racing" : targetTrack.name,
      trackLocation: driveMode === "SIM_RIG" ? "Sim Racing" : targetTrack.location,
      discipline: selectedDiscipline.id,
      disciplineLabel: selectedDiscipline.label,
      vehicle:
        driveMode === "SIM_RIG"
          ? "Sim Racing"
          : "Personal Vehicle",
      isSim: driveMode === "SIM_RIG",
      totalLaps: totalSessionLaps,
      bestLap: bestLapFormatted,
      avgLap: avgLapFormatted,
      consistencyDeltaSec,
      theoreticalBest: bestLapFormatted,
      distanceKm: recordedDist,
      seatTime: elapsedSec < 60 ? `${elapsedSec}s` : `${Math.round(elapsedSec / 60)}m`,
      topSpeedKmh: hasRealMovement ? peakLiveSpeedKmh : 0,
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
        totalSessionLaps > 0
          ? [
              {
                name: `${targetTrack.shortName} Live Stint`,
                laps: totalSessionLaps,
                best: bestLapFormatted,
                avgHr: hrmConnected ? liveBpm : null,
              },
            ]
          : [],
      setupNotes: saveSetupInput.trim(),
      privacyLevel: savePrivacyLevel,
      isPrivate: savePrivacyLevel === "ONLY_YOU",
      visibility:
        savePrivacyLevel === "ONLY_YOU"
          ? {
              lapTimes: false,
              gpsMap: false,
              photos: false,
              onboardVideo: false,
              setupNotes: false,
            }
          : { ...defaultVisibility },
      achievements: generatedAchievements,
      media: [],
    };

    setActivities((prev) => [newActivity, ...prev]);
    setRecentlySavedActivityId(newActivity.id);

    if (recipientsList.length > 0) {
      const dmBatch = recipientsList.map((recipient, idx) => ({
        id: `dm-${Date.now()}-${idx}`,
        thread: recipient,
        sender: "You",
        text:
          saveShareDmMessage.trim() ||
          `Just uploaded a stint: ${newActivity.title}`,
        time: "Just now",
        isMe: true,
        sharedActivity: {
          id: newActivity.id,
          driverName: newActivity.driverName,
          driverHandle: newActivity.driverHandle,
          avatarInitials: newActivity.avatarInitials,
          disciplineLabel: newActivity.disciplineLabel,
          title: newActivity.title,
          trackId: newActivity.trackId,
          trackName: newActivity.trackName,
          isSim: newActivity.isSim,
          bestLap: newActivity.bestLap,
          totalLaps: newActivity.totalLaps,
          distanceKm: newActivity.distanceKm,
        },
      }));
      setDmMessages((prev) => [...prev, ...dmBatch]);
    }

    const sentCount = recipientsList.length;
    setShowSaveStintModal(false);
    setShowSaveShareSheet(false);
    setSaveShareSearchQuery("");
    setSavePrivacyLevel("EVERYONE");
    setSaveShareDmRecipients([]);
    setSaveShareDmMessage("");
    setTimerStatus("IDLE");
    setElapsedSec(0);
    setCurrentLapSec(0);
    setLiveLaps([]);
    setRealGpsDistanceKm(0);
    setRealGpsPoints([]);
    setPeakLiveSpeedKmh(0);
    setLiveSpeedKmh(0);
    setLiveCalories(0);
    setGpsStatusLabel("Ready");
    setCustomNewTrackName("");
    setCustomLayoutScope("PRIVATE");
    setCustomLayoutLifespan("PERMANENT");
    setSaveNoteInput("");
    setSaveSetupInput("");
    setActiveTab("feed");
    showToast(
      sentCount > 0
        ? `Saved & sent straight to ${sentCount} friend${sentCount > 1 ? "s" : ""} in DMs!`
        : customNewTrackName.trim() && customLayoutScope === "SUBMIT_PUBLIC"
        ? "Session saved! New layout stays unlisted until approved."
        : "Saved to your Stint logbook!"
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

  const handlePublishSimQueueItem = (item, isPublic) => {
    const created = {
      id: `sim-pub-${Date.now()}`,
      isOwnPost: true,
      driverName: userAccount.name,
      driverHandle: "@arivera_gt3",
      avatarInitials: "AR",
      dateLabel: `Just now • ${item.platform}`,
      title: item.summary,
      trackId: "laguna-seca",
      trackName: "WeatherTech Raceway Laguna Seca",
      trackLocation: "Sim Racing",
      discipline: "SIM_RACING",
      disciplineLabel: "Sim Racing",
      vehicle: item.platform,
      isSim: true,
      totalLaps: item.laps,
      bestLap: item.bestLap,
      theoreticalBest: item.bestLap,
      distanceKm: Number((item.laps * 3.6).toFixed(1)),
      seatTime: "32m",
      topSpeedKmh: 242,
      avgHr: item.avgBpm || null,
      maxHr: item.maxBpm || null,
      kudosCount: 1,
      hasKudosed: true,
      comments: [],
      stintsBreakdown: [],
      setupNotes: "",
      privacyLevel: isPublic ? "EVERYONE" : "ONLY_YOU",
      isPrivate: !isPublic,
      visibility: { ...defaultVisibility },
      achievements: [],
      media: [],
    };
    setActivities((prev) => [created, ...prev]);
    setPendingSimQueue((prev) => prev.filter((q) => q.id !== item.id));
    setActiveTab("feed");
    showToast(isPublic ? "Sim session posted to feed!" : "Saved private sim session");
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
        { name: `${sourceLabel} Session`, laps: lapsNum, best: manualBestLap.trim() || "1:58.20", avgHr: null },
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

  const handleConfirmDeleteActivity = () => {
    if (!activityToDelete) return;
    setActivities((prev) => prev.filter((a) => a.id !== activityToDelete.id));
    if (selectedActivityDetailId === activityToDelete.id) {
      setSelectedActivityDetailId(null);
    }
    setActivityToDelete(null);
    showToast("Activity deleted");
  };

  const handleUpdateActivityPrivacy = (activityId, nextLevel) => {
    setActivities((prev) =>
      prev.map((a) =>
        a.id === activityId
          ? {
              ...a,
              privacyLevel: nextLevel,
              isPrivate: nextLevel === "ONLY_YOU",
            }
          : a
      )
    );
    showToast(
      nextLevel === "ONLY_YOU"
        ? "Privacy set to Only You"
        : nextLevel === "FOLLOWERS"
        ? "Privacy set to Followers"
        : "Privacy set to Everyone"
    );
  };

  const handleSendActivityViaDm = () => {
    if (!shareActivity) return;
    const recipients =
      shareDmRecipients.length > 0 ? shareDmRecipients : ["Elena Vance"];
    const newMsgs = recipients.map((recipient, idx) => ({
      id: `dm-${Date.now()}-${idx}`,
      thread: recipient,
      sender: "You",
      text: shareDmNote.trim() || `Check out ${shareActivity.driverName}'s session!`,
      time: "Just now",
      isMe: true,
      sharedActivity: {
        id: shareActivity.id,
        driverName: shareActivity.driverName,
        driverHandle: shareActivity.driverHandle || "@driver",
        avatarInitials: shareActivity.avatarInitials || "DR",
        disciplineLabel: shareActivity.disciplineLabel || "Motorsport",
        title: shareActivity.title,
        trackId: shareActivity.trackId,
        trackName: shareActivity.trackName,
        isSim: shareActivity.isSim,
        bestLap: shareActivity.bestLap,
        totalLaps: shareActivity.totalLaps,
        distanceKm: shareActivity.distanceKm,
      },
    }));
    setDmMessages((prev) => [...prev, ...newMsgs]);
    if (recipients.length === 1) {
      setActiveDmRecipient(recipients[0]);
      setSelectedActivityDetailId(null);
      setSelectedTrackDetailId(null);
      setShowDmModal(true);
    }
    setShareActivity(null);
    setShareDmRecipients([]);
    setShareSearchQuery("");
    setShareDmNote("");
    showToast(
      recipients.length === 1
        ? `Sent session to ${recipients[0]} in DMs`
        : `Sent session to ${recipients.length} friends in DMs!`
    );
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
              {activity.isOwnPost && userAccount.avatarUrl ? (
                <img
                  src={userAccount.avatarUrl}
                  alt={activity.driverName}
                  className="h-10 w-10 rounded-full object-cover ring-2 ring-[#00B140]"
                />
              ) : (
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-950 text-xs font-black text-white ring-2 ring-[#00B140]">
                  {activity.avatarInitials}
                </div>
              )}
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
            </div>
          </div>

            {activity.isOwnPost && (
              <div
                className={`flex items-center justify-between rounded-xl border px-3 py-2 text-xs ${
                  darkMode ? "border-slate-800 bg-slate-950" : "border-slate-200 bg-slate-50"
                }`}
              >
                <span className="inline-flex items-center gap-1.5 font-black">
                  {(activity.privacyLevel || (activity.isPrivate ? "ONLY_YOU" : "EVERYONE")) ===
                  "ONLY_YOU" ? (
                    <Lock className="h-3.5 w-3.5 text-slate-500" />
                  ) : (activity.privacyLevel || "EVERYONE") === "FOLLOWERS" ? (
                    <Users className="h-3.5 w-3.5 text-[#00B140]" />
                  ) : (
                    <Globe className="h-3.5 w-3.5 text-[#00B140]" />
                  )}
                  Who can see
                </span>
                <select
                  value={activity.privacyLevel || (activity.isPrivate ? "ONLY_YOU" : "EVERYONE")}
                  onChange={(e) => handleUpdateActivityPrivacy(activity.id, e.target.value)}
                  className="bg-transparent font-black text-[#00B140] outline-none"
                >
                  <option value="EVERYONE">Everyone</option>
                  <option value="FOLLOWERS">Followers</option>
                  <option value="ONLY_YOU">Only You</option>
                </select>
              </div>
            )}

            <div className="grid grid-cols-3 gap-2 rounded-xl bg-slate-500/5 p-3 text-center">
              <div>
                <p className="text-[10px] font-bold uppercase text-slate-500">Best Lap</p>
                <p className="font-mono text-sm font-black text-[#00B140]">{activity.bestLap}</p>
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase text-slate-500">Laps / Dist</p>
                <p className="text-sm font-black">
                  {activity.totalLaps} • {activity.distanceKm} km
                </p>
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
            <div className="flex items-center gap-2">
              {activity.isOwnPost && (
                <button
                  onClick={() => setActivityToDelete(activity)}
                  className="rounded-full bg-rose-500/10 px-3 py-1.5 text-xs font-black text-rose-500 hover:bg-rose-500 hover:text-white transition"
                >
                  Delete Activity
                </button>
              )}
              <button
                onClick={() => setShareActivity(activity)}
                aria-label="Send Session in DM"
                className="inline-flex items-center gap-1.5 rounded-full bg-slate-500/10 px-3 py-1.5 text-xs font-black text-slate-600 transition hover:bg-[#00B140]/15 hover:text-[#00B140]"
              >
                <Send className="h-3.5 w-3.5" /> Send
              </button>
            </div>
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
          <div className="flex flex-wrap gap-1.5">
            {classTabs.map((ct) => (
              <button
                key={ct.id}
                onClick={() => setTrackLeaderboardClass(ct.id)}
                className={`rounded-full px-3 py-1 text-xs font-black transition ${
                  trackLeaderboardClass === ct.id
                    ? "bg-[#00B140] text-white"
                    : "bg-slate-500/10 text-slate-500"
                }`}
              >
                {ct.label}
              </button>
            ))}
          </div>

          <div
            className={`rounded-2xl border p-4 ${
              darkMode ? "border-amber-500/30 bg-amber-500/10" : "border-amber-300 bg-amber-50"
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs font-black text-amber-600">
                <Trophy className="h-4 w-4" /> King of the Track ({trackLeaderboardClass})
              </span>
              <span className="font-mono text-base font-black text-[#00B140]">
                {activeRecord.time}
              </span>
            </div>
            <p className="mt-1 text-xs font-black">{activeRecord.holder}</p>
            <p className="text-[11px] text-slate-500">
              {activeRecord.vehicle} • {activeRecord.date}
            </p>
          </div>
        </div>
      </div>
    );
  };

  // =========================================================================
  // TAB 1: FEED
  // =========================================================================
  const renderFeedTab = () => {
    const recentlySavedActivity = recentlySavedActivityId
      ? activities.find((a) => a.id === recentlySavedActivityId)
      : null;

    return (
      <div className="space-y-4 pb-24">
        {/* Immediate Post-Save Debrief & One-Tap Share Banner */}
        {recentlySavedActivity && (
          <div
            className={`relative overflow-hidden rounded-3xl border-2 border-[#00B140] p-4 shadow-lg ${
              darkMode
                ? "bg-[radial-gradient(ellipse_at_top_right,_rgba(0,177,64,0.22),_rgba(15,23,42,0.98)_70%)]"
                : "bg-[radial-gradient(ellipse_at_top_right,_rgba(0,177,64,0.14),_rgba(255,255,255,0.99)_70%)]"
            }`}
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#00B140] text-white shadow-sm">
                  <CheckCircle2 className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase tracking-wider text-[#00B140]">
                    Stint Logged &amp; Analyzed
                  </p>
                  <h2 className="text-sm font-black leading-tight">
                    {recentlySavedActivity.title}
                  </h2>
                </div>
              </div>
              <button
                onClick={() => setRecentlySavedActivityId(null)}
                aria-label="Dismiss post-save summary"
                className="rounded-full bg-slate-500/10 p-1 text-slate-400 hover:text-slate-600"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* In-Depth Post-Session Feedback Metrics */}
            <div
              className={`mt-3 grid grid-cols-3 gap-2 rounded-2xl p-2.5 text-center ${
                darkMode ? "bg-slate-950/80" : "bg-slate-50"
              }`}
            >
              <div>
                <p className="text-[10px] font-bold uppercase text-slate-500">Best / Avg Lap</p>
                <p className="mt-0.5 font-mono text-xs font-black text-[#00B140]">
                  {recentlySavedActivity.bestLap}
                  {recentlySavedActivity.avgLap && recentlySavedActivity.avgLap !== "—"
                    ? ` / ${recentlySavedActivity.avgLap}`
                    : ""}
                </p>
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase text-slate-500">Top Speed</p>
                <p className="mt-0.5 text-xs font-black tabular-nums">
                  {recentlySavedActivity.topSpeedKmh > 0
                    ? `${recentlySavedActivity.topSpeedKmh} km/h`
                    : `${recentlySavedActivity.distanceKm} km`}
                </p>
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase text-slate-500">
                  {recentlySavedActivity.avgHr ? "Driver Load" : "Seat Time"}
                </p>
                <p className="mt-0.5 text-xs font-black tabular-nums">
                  {recentlySavedActivity.avgHr
                    ? `${recentlySavedActivity.avgHr} BPM`
                    : recentlySavedActivity.seatTime}
                </p>
              </div>
            </div>

            <div className="mt-3 flex items-center gap-2">
              <button
                onClick={() => {
                  setShareDmRecipients([]);
                  setShareSearchQuery("");
                  setShareDmNote("");
                  setShareActivity(recentlySavedActivity);
                }}
                className="flex-[2] inline-flex items-center justify-center gap-1.5 rounded-2xl bg-[#00B140] py-2.5 text-xs font-black text-white shadow-md hover:brightness-105 transition"
              >
                <Send className="h-3.5 w-3.5" /> Share with Friends
              </button>
              <button
                onClick={() => setSelectedActivityDetailId(recentlySavedActivity.id)}
                className={`flex-1 rounded-2xl py-2.5 text-xs font-black transition ${
                  darkMode
                    ? "bg-slate-800 text-white hover:bg-slate-700"
                    : "bg-slate-100 text-slate-800 hover:bg-slate-200"
                }`}
              >
                Full Debrief
              </button>
            </div>
          </div>
        )}

        {/* Season Snapshot Banner (Strava-Simple Summary) */}
        <div
          className={`relative overflow-hidden rounded-3xl border p-5 shadow-md ${
            darkMode
              ? "border-slate-800/90 bg-[radial-gradient(ellipse_at_top_right,_rgba(0,177,64,0.16),_rgba(15,23,42,0.96)_65%)]"
              : "border-slate-200/90 bg-[radial-gradient(ellipse_at_top_right,_rgba(0,177,64,0.10),_rgba(255,255,255,0.98)_65%)]"
          }`}
        >
          <div className="flex items-center justify-between">
            <div>
              <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-[0.18em] text-[#00B140]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#00B140]" />
                Season Telemetry
              </span>
              <h2 className="mt-0.5 text-base font-black tracking-tight">Performance Snapshot</h2>
            </div>
            <div className={`flex rounded-full p-1 text-[11px] font-black ${darkMode ? "bg-slate-950/80 ring-1 ring-slate-800" : "bg-slate-100 ring-1 ring-slate-200/80"}`}>
              <button
                onClick={() => setSnapshotPeriod("MONTH")}
                className={`rounded-full px-3.5 py-1 transition ${
                  snapshotPeriod === "MONTH"
                    ? "bg-gradient-to-r from-[#00D24B] to-[#009937] text-white shadow-sm"
                    : "text-slate-500"
                }`}
              >
                Month
              </button>
              <button
                onClick={() => setSnapshotPeriod("YEAR")}
                className={`rounded-full px-3.5 py-1 transition ${
                  snapshotPeriod === "YEAR"
                    ? "bg-gradient-to-r from-[#00D24B] to-[#009937] text-white shadow-sm"
                    : "text-slate-500"
                }`}
              >
                2026
              </button>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-4 gap-2 text-center">
            <div className={`rounded-2xl border p-2.5 ${darkMode ? "border-slate-800/70 bg-slate-950/60" : "border-slate-200/60 bg-white/80"}`}>
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Days</p>
              <p className="mt-0.5 text-base font-black tabular-nums">{seasonStats.trackDays}</p>
            </div>
            <div className={`rounded-2xl border p-2.5 ${darkMode ? "border-slate-800/70 bg-slate-950/60" : "border-slate-200/60 bg-white/80"}`}>
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Laps</p>
              <p className="mt-0.5 text-base font-black tabular-nums">{seasonStats.totalLaps}</p>
            </div>
            <div className={`rounded-2xl border p-2.5 ${darkMode ? "border-slate-800/70 bg-slate-950/60" : "border-slate-200/60 bg-white/80"}`}>
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Distance</p>
              <p className="mt-0.5 text-base font-black tabular-nums">{seasonStats.distanceKm} km</p>
            </div>
            <div className={`rounded-2xl border p-2.5 ${darkMode ? "border-slate-800/70 bg-slate-950/60" : "border-slate-200/60 bg-white/80"}`}>
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Time</p>
              <p className="mt-0.5 text-base font-black tabular-nums">{seasonStats.seatHours}h</p>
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
              className={`cursor-pointer rounded-3xl border p-4 shadow-sm transition-all duration-200 hover:-translate-y-0.5 ${
                darkMode
                  ? "border-slate-800/90 bg-slate-900/95 hover:border-[#00B140]/50 hover:shadow-lg hover:shadow-black/30"
                  : "border-slate-200/90 bg-white hover:border-[#00B140] hover:shadow-md"
              }`}
            >
              {/* Driver Header */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {activity.isOwnPost && userAccount.avatarUrl ? (
                    <img
                      src={userAccount.avatarUrl}
                      alt={activity.driverName}
                      className="h-10 w-10 rounded-full object-cover ring-2 ring-[#00B140] shadow-sm"
                    />
                  ) : (
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-slate-800 to-slate-950 text-xs font-black text-white ring-2 ring-[#00B140] shadow-sm">
                      {activity.avatarInitials}
                    </div>
                  )}
                  <div>
                    <p className="text-xs font-black tracking-tight">{activity.driverName}</p>
                    <p className="text-[11px] text-slate-500">{activity.dateLabel}</p>
                  </div>
                </div>
                <div className="flex items-center gap-1.5">
                  {(activity.privacyLevel || (activity.isPrivate ? "ONLY_YOU" : "EVERYONE")) ===
                    "ONLY_YOU" && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-slate-500/10 px-2.5 py-0.5 text-[10px] font-black text-slate-500">
                      <Lock className="h-2.5 w-2.5" /> Only You
                    </span>
                  )}
                  {(activity.privacyLevel || "EVERYONE") === "FOLLOWERS" && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-slate-500/10 px-2.5 py-0.5 text-[10px] font-black text-slate-500">
                      <Users className="h-2.5 w-2.5" /> Followers
                    </span>
                  )}
                  <span className="rounded-full bg-[#00B140]/12 px-2.5 py-1 text-[10px] font-black text-[#00B140]">
                    {activity.disciplineLabel}
                  </span>
                </div>
              </div>

              {/* Title & Track */}
              <div className="mt-3.5">
                <h2 className="text-[15px] font-black tracking-tight leading-snug">{activity.title}</h2>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedTrackDetailId(trackObj.id);
                  }}
                  className="mt-1 inline-flex items-center gap-1 text-xs font-bold text-[#00B140] hover:underline"
                >
                  <MapPin className="h-3.5 w-3.5" />
                  {activity.trackName}
                </button>
              </div>

              {/* 4 Core General Stats */}
              {activity.isSim && activity.totalLaps === 0 ? (
                <div className={`mt-3.5 grid grid-cols-3 gap-2 rounded-2xl p-2.5 text-center ${darkMode ? "bg-slate-950/70" : "bg-slate-50"}`}>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Time</p>
                    <p className="mt-0.5 text-xs font-black text-[#00B140] tabular-nums">{activity.seatTime}</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Avg HR</p>
                    <p className="mt-0.5 text-xs font-black tabular-nums">
                      {activity.avgHr ? `${activity.avgHr} bpm` : "—"}
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Calories</p>
                    <p className="mt-0.5 text-xs font-black tabular-nums">
                      {activity.activeCalories ? `${activity.activeCalories} kcal` : "—"}
                    </p>
                  </div>
                </div>
              ) : (
                <div className={`mt-3.5 grid grid-cols-4 gap-2 rounded-2xl p-2.5 text-center ${darkMode ? "bg-slate-950/70" : "bg-slate-50"}`}>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Best Lap</p>
                    <p className="mt-0.5 font-mono text-xs font-black text-[#00B140]">
                      {activity.bestLap}
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Laps</p>
                    <p className="mt-0.5 text-xs font-black tabular-nums">{activity.totalLaps}</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Distance</p>
                    <p className="mt-0.5 text-xs font-black tabular-nums">{activity.distanceKm} km</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Time</p>
                    <p className="mt-0.5 text-xs font-black tabular-nums">{activity.seatTime}</p>
                  </div>
                </div>
              )}

              {/* In-Depth Telemetry Strip (Top Speed, Consistency, Biometrics) */}
              {(activity.topSpeedKmh > 0 || activity.avgHr || activity.consistencyDeltaSec) && (
                <div className="mt-2.5 flex flex-wrap items-center gap-1.5 text-[11px]">
                  {activity.topSpeedKmh > 0 && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-slate-500/10 px-2.5 py-0.5 font-bold text-slate-600 dark:text-slate-300">
                      <Gauge className="h-3 w-3 text-[#00B140]" />
                      Top {activity.topSpeedKmh} km/h
                    </span>
                  )}
                  {activity.consistencyDeltaSec && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-slate-500/10 px-2.5 py-0.5 font-bold text-slate-600 dark:text-slate-300">
                      <Timer className="h-3 w-3 text-[#00B140]" />
                      ±{activity.consistencyDeltaSec}s pace spread
                    </span>
                  )}
                  {activity.avgHr && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-rose-500/10 px-2.5 py-0.5 font-bold text-rose-500">
                      <Heart className="h-3 w-3 fill-current" />
                      {activity.avgHr} avg BPM
                    </span>
                  )}
                </div>
              )}

              {/* Compact GPS Map */}
              {!activity.isSim && activity.distanceKm > 0 && activity.visibility?.gpsMap && (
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
                  <button
                    onClick={() => {
                      setShareDmRecipients([]);
                      setShareSearchQuery("");
                      setShareDmNote("");
                      setShareActivity(activity);
                    }}
                    aria-label="Share Session to DM"
                    className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-black transition ${
                      activity.id === recentlySavedActivityId
                        ? "bg-[#00B140] text-white shadow-sm"
                        : "bg-[#00B140]/12 text-[#00B140] hover:bg-[#00B140] hover:text-white"
                    }`}
                  >
                    <Send className="h-3.5 w-3.5" /> Share
                  </button>
                </div>
                <span className="text-[11px] font-bold text-slate-400">
                  Full Telemetry →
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
    const toggleTrackCategory = (catId) => {
      setSelectedTrackCategories((prev) =>
        prev.includes(catId) ? prev.filter((id) => id !== catId) : [...prev, catId]
      );
    };

    const activeFilterCount =
      selectedTrackCategories.length +
      (trackLayoutFilter !== "ALL" ? 1 : 0) +
      (trackAccessFilter !== "ALL" ? 1 : 0);

    const filteredTracks = tracks.filter((t) => {
      if (t.pendingVerification && trackAccessFilter !== "PRIVATE") {
        return false;
      }
      const catMatch =
        selectedTrackCategories.length === 0 ||
        selectedTrackCategories.includes(t.category || "ROAD_COURSE");
      const layoutMatch =
        trackLayoutFilter === "ALL" ||
        (trackLayoutFilter === "LINEAR_STAGE" ? Boolean(t.isLinearStage) : !t.isLinearStage);
      const accessMatch =
        trackAccessFilter === "ALL" ||
        (trackAccessFilter === "PRIVATE" ? Boolean(t.isCustomPrivate) : !t.isCustomPrivate);
      return catMatch && layoutMatch && accessMatch;
    });

    const resetAllTrackFilters = () => {
      setSelectedTrackCategories([]);
      setTrackLayoutFilter("ALL");
      setTrackAccessFilter("ALL");
    };

    return (
      <div className="space-y-4 pb-24">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-base font-black">Tracks &amp; Records</h1>
            <p className="text-[11px] text-slate-500">
              {activeFilterCount === 0
                ? `All ${tracks.length} circuits, ovals & timed stages`
                : `${filteredTracks.length} matching venue${
                    filteredTracks.length === 1 ? "" : "s"
                  } • ${activeFilterCount} filter${activeFilterCount === 1 ? "" : "s"} active`}
            </p>
          </div>
          <button
            onClick={() => {
              setPlusTab("CUSTOM_TRACK");
              setShowPlusSheet(true);
            }}
            className="inline-flex items-center gap-1 rounded-full bg-[#00B140] px-3 py-1.5 text-xs font-black text-white shadow-sm"
          >
            <Plus className="h-3.5 w-3.5" /> Name Track
          </button>
        </div>

        {/* Strava-Style Horizontal Scrollable Filter Strip + Configurator (+) Button */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowTrackFilterSheet(true)}
            className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-black transition ${
              activeFilterCount > 0
                ? "bg-[#00B140] text-white shadow-sm"
                : darkMode
                ? "bg-slate-900 text-white ring-1 ring-slate-700 hover:border-[#00B140]"
                : "bg-white text-slate-900 ring-1 ring-slate-300 hover:border-[#00B140]"
            }`}
          >
            <Sliders className="h-3.5 w-3.5" />
            <span>Filters</span>
            <span
              className={`ml-0.5 inline-flex h-4 min-w-[16px] items-center justify-center rounded-full px-1 text-[10px] font-black ${
                activeFilterCount > 0
                  ? "bg-white text-[#00B140]"
                  : "bg-[#00B140]/15 text-[#00B140]"
              }`}
            >
              {activeFilterCount > 0 ? activeFilterCount : "+"}
            </span>
          </button>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
            <button
              onClick={resetAllTrackFilters}
              className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-black transition ${
                activeFilterCount === 0
                  ? "bg-slate-900 text-white dark:bg-white dark:text-slate-950"
                  : darkMode
                  ? "bg-slate-900 text-slate-400 ring-1 ring-slate-800"
                  : "bg-white text-slate-600 ring-1 ring-slate-200"
              }`}
            >
              All
            </button>

            {TRACK_CATEGORIES.map((cat) => {
              const isSelected = selectedTrackCategories.includes(cat.id);
              return (
                <button
                  key={cat.id}
                  onClick={() => toggleTrackCategory(cat.id)}
                  className={`inline-flex shrink-0 items-center gap-1 rounded-full px-3 py-1.5 text-xs font-black transition ${
                    isSelected
                      ? "bg-[#00B140] text-white shadow-sm"
                      : darkMode
                      ? "bg-slate-900 text-slate-400 ring-1 ring-slate-800 hover:text-white"
                      : "bg-white text-slate-600 ring-1 ring-slate-200 hover:text-slate-900"
                  }`}
                >
                  {isSelected && <Check className="h-3 w-3 stroke-[3]" />}
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Filter Summary Chips (when configured) */}
        {activeFilterCount > 0 && (
          <div className="flex flex-wrap items-center gap-1.5">
            {selectedTrackCategories.map((catId) => {
              const catObj = TRACK_CATEGORIES.find((c) => c.id === catId);
              if (!catObj) return null;
              return (
                <button
                  key={catId}
                  onClick={() => toggleTrackCategory(catId)}
                  className="inline-flex items-center gap-1 rounded-full bg-[#00B140]/15 px-2.5 py-1 text-[11px] font-black text-[#00B140]"
                >
                  <span>{catObj.label}</span>
                  <X className="h-3 w-3" />
                </button>
              );
            })}
            {trackLayoutFilter !== "ALL" && (
              <button
                onClick={() => setTrackLayoutFilter("ALL")}
                className="inline-flex items-center gap-1 rounded-full bg-amber-500/15 px-2.5 py-1 text-[11px] font-black text-amber-600"
              >
                <span>
                  {trackLayoutFilter === "LINEAR_STAGE" ? "Timed Stage" : "Closed Circuit"}
                </span>
                <X className="h-3 w-3" />
              </button>
            )}
            {trackAccessFilter !== "ALL" && (
              <button
                onClick={() => setTrackAccessFilter("ALL")}
                className="inline-flex items-center gap-1 rounded-full bg-slate-500/15 px-2.5 py-1 text-[11px] font-black text-slate-600"
              >
                <span>{trackAccessFilter === "PRIVATE" ? "Private Venues" : "Public Venues"}</span>
                <X className="h-3 w-3" />
              </button>
            )}
            <button
              onClick={resetAllTrackFilters}
              className="px-2 py-1 text-[11px] font-black text-slate-400 hover:text-rose-500"
            >
              Clear all
            </button>
          </div>
        )}

        {/* Filtered Track Cards */}
        {filteredTracks.length === 0 ? (
          <div
            className={`rounded-3xl border p-8 text-center space-y-2 ${
              darkMode ? "border-slate-800 bg-slate-900" : "border-slate-200 bg-white"
            }`}
          >
            <p className="text-sm font-black">No venues match this exact filter combination</p>
            <p className="text-xs text-slate-500">
              Try removing one of your selected filters or create a custom venue.
            </p>
            <button
              onClick={resetAllTrackFilters}
              className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-[#00B140] px-4 py-2 text-xs font-black text-white"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          filteredTracks.map((trk) => {
            const overallRec = trk.records?.OVERALL || {
              holder: "—",
              vehicle: "—",
              time: "—",
            };
            return (
              <div
                key={trk.id}
                onClick={() => setSelectedTrackDetailId(trk.id)}
                className={`cursor-pointer rounded-3xl border p-4 shadow-sm transition hover:-translate-y-0.5 ${
                  darkMode
                    ? "border-slate-800/90 bg-slate-900 hover:border-[#00B140]/60"
                    : "border-slate-200/90 bg-white hover:border-[#00B140]"
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="rounded-full bg-[#00B140]/12 px-2.5 py-0.5 text-[10px] font-black text-[#00B140]">
                        {trk.categoryLabel || "Road Course"}
                      </span>
                      {trk.activeSeasonWindow && (
                        <span className="rounded-full bg-amber-500/15 px-2.5 py-0.5 text-[10px] font-black text-amber-600">
                          {trk.activeSeasonWindow}
                        </span>
                      )}
                      <span className="text-[11px] font-semibold text-slate-500">
                        {trk.location}
                      </span>
                    </div>
                    <h2 className="mt-1.5 text-[15px] font-black">{trk.name}</h2>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-[10px] font-bold uppercase text-slate-500">Course Record</p>
                    <p className="font-mono text-sm font-black text-[#00B140]">
                      {overallRec.time}
                    </p>
                  </div>
                </div>

                <div className="mt-3">
                  <ProminentGpsMap
                    track={trk}
                    darkMode={darkMode}
                    compact
                    onClickTrack={() => setSelectedTrackDetailId(trk.id)}
                  />
                </div>

                <div className="mt-3 flex items-center justify-between text-xs">
                  <span className="inline-flex items-center gap-1.5 font-bold text-slate-500">
                    <Trophy className="h-3.5 w-3.5 text-amber-500" />
                    {overallRec.holder} • {overallRec.vehicle}
                  </span>
                  <span className="font-black text-[#00B140]">Records →</span>
                </div>
              </div>
            );
          })
        )}

        {/* Car-Configurator Style Multi-Category Filter Sheet */}
        {showTrackFilterSheet && (
          <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-3 backdrop-blur-sm">
            <div
              className={`max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-3xl border p-5 shadow-2xl space-y-5 ${
                darkMode ? "border-slate-800 bg-slate-900 text-white" : "border-slate-200 bg-white text-slate-900"
              }`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-base font-black">Configure Venue Filters</h2>
                  <p className="text-xs text-slate-500">
                    Select one or multiple motorsport disciplines &amp; formats
                  </p>
                </div>
                <button
                  onClick={() => setShowTrackFilterSheet(false)}
                  className="rounded-full bg-slate-500/10 p-2"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Course Format */}
              <div className="space-y-2">
                <p className="text-[11px] font-black uppercase tracking-wider text-slate-500">
                  Course Format
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: "ALL", label: "All Formats" },
                    { id: "LOOP", label: "Closed Circuit" },
                    { id: "LINEAR_STAGE", label: "Timed Stage" },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      onClick={() => setTrackLayoutFilter(opt.id)}
                      className={`rounded-xl py-2 text-xs font-black transition ${
                        trackLayoutFilter === opt.id
                          ? "bg-[#00B140] text-white"
                          : "bg-slate-500/10 text-slate-500"
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Venue Access */}
              <div className="space-y-2">
                <p className="text-[11px] font-black uppercase tracking-wider text-slate-500">
                  Venue Access
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: "ALL", label: "All Venues" },
                    { id: "PUBLIC", label: "Public" },
                    { id: "PRIVATE", label: "Private" },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      onClick={() => setTrackAccessFilter(opt.id)}
                      className={`rounded-xl py-2 text-xs font-black transition ${
                        trackAccessFilter === opt.id
                          ? "bg-[#00B140] text-white"
                          : "bg-slate-500/10 text-slate-500"
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Grouped Motorsport Categories */}
              {TRACK_CATEGORY_GROUPS.map((grp) => (
                <div key={grp.groupName} className="space-y-2">
                  <p className="text-[11px] font-black uppercase tracking-wider text-slate-500">
                    {grp.groupName}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {grp.items.map((item) => {
                      const active = selectedTrackCategories.includes(item.id);
                      return (
                        <button
                          key={item.id}
                          onClick={() => toggleTrackCategory(item.id)}
                          className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-black transition ${
                            active
                              ? "bg-[#00B140] text-white"
                              : "bg-slate-500/10 text-slate-500"
                          }`}
                        >
                          {active && <Check className="h-3 w-3 stroke-[3]" />}
                          {item.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}

              <div className="flex items-center gap-2 pt-2">
                <button
                  onClick={resetAllTrackFilters}
                  className="flex-1 rounded-2xl bg-slate-500/10 py-3 text-xs font-black text-slate-500"
                >
                  Reset
                </button>
                <button
                  onClick={() => setShowTrackFilterSheet(false)}
                  className="flex-[2] rounded-2xl bg-[#00B140] py-3 text-xs font-black text-white shadow-md"
                >
                  Show {filteredTracks.length} Venue{filteredTracks.length === 1 ? "" : "s"}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  };

  // =========================================================================
  // TAB 3: DRIVE / RECORD (LIVE GPS & SIM RIG TELEMETRY HUD)
  // =========================================================================
  const renderDriveTab = () => {
    const displaySpeed =
      speedUnit === "MPH" ? Math.round(liveSpeedKmh * 0.621371) : liveSpeedKmh;
    const isSessionActive = timerStatus !== "IDLE";

    return (
      <div className="space-y-4 pb-24">
        {/* Mode Switcher: Locked once session is active, editable later on Save/Edit */}
        {isSessionActive ? (
          <div
            className={`flex items-center justify-center rounded-2xl border px-3.5 py-2.5 text-xs ${
              darkMode
                ? "border-slate-800 bg-slate-900/90 text-slate-300"
                : "border-slate-200 bg-white text-slate-700"
            }`}
          >
            <span className="inline-flex items-center gap-1.5 font-black text-[#00B140]">
              {driveMode === "OUTDOOR_GPS" ? (
                <>
                  <Navigation className="h-3.5 w-3.5" /> Outdoor GPS
                </>
              ) : (
                <>
                  <Cpu className="h-3.5 w-3.5" /> Sim Racing
                </>
              )}
            </span>
          </div>
        ) : (
          <div
            className={`grid grid-cols-2 rounded-2xl p-1 text-xs font-black ${
              darkMode ? "bg-slate-900 border border-slate-800" : "bg-slate-200/80"
            }`}
          >
            <button
              onClick={() => setDriveMode("OUTDOOR_GPS")}
              className={`flex items-center justify-center gap-1.5 rounded-xl py-2.5 transition ${
                driveMode === "OUTDOOR_GPS"
                  ? "bg-[#00B140] text-white shadow-sm"
                  : "text-slate-500"
              }`}
            >
              <Navigation className="h-3.5 w-3.5" /> Outdoor GPS
            </button>
            <button
              onClick={() => setDriveMode("SIM_RIG")}
              className={`flex items-center justify-center gap-1.5 rounded-xl py-2.5 transition ${
                driveMode === "SIM_RIG"
                  ? "bg-[#00B140] text-white shadow-sm"
                  : "text-slate-500"
              }`}
            >
              <Cpu className="h-3.5 w-3.5" /> Sim Racing
            </button>
          </div>
        )}

        {/* Main Telemetry Timer Card */}
        <div
          className={`relative overflow-hidden rounded-3xl border p-6 text-center shadow-lg ${
            darkMode
              ? "border-slate-800 bg-[radial-gradient(ellipse_at_top,_rgba(0,177,64,0.22),_rgba(9,13,22,0.98)_70%)]"
              : "border-slate-200 bg-[radial-gradient(ellipse_at_top,_rgba(0,177,64,0.12),_rgba(255,255,255,0.98)_70%)]"
          }`}
        >
          <div className="flex items-center justify-between text-[11px] font-black">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#00B140]/15 px-3 py-1 text-[#00B140]">
              <Radio className="h-3 w-3" />
              {driveMode === "SIM_RIG" ? "Sim Rig Log" : gpsStatusLabel}
            </span>
            <button
              onClick={() => setShowHrSensorModal(true)}
              className={`inline-flex items-center gap-1 rounded-full px-3 py-1 transition ${
                hrmConnected
                  ? "bg-rose-500/15 text-rose-500"
                  : "bg-slate-500/10 text-slate-500"
              }`}
            >
              <Heart className="h-3 w-3" />
              {hrmConnected ? `${liveBpm} BPM` : "Pair HR"}
            </button>
          </div>

          {/* Primary Clock */}
          <div className="my-6">
            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">
              Elapsed Stint Time
            </p>
            <p className="mt-1 font-mono text-5xl font-black tracking-tight tabular-nums">
              {formatTimerClock(elapsedSec)}
            </p>
          </div>

          {/* 3 Live Telemetry Metrics */}
          <div className="grid grid-cols-3 gap-2 rounded-2xl bg-slate-500/5 p-3">
            <div>
              <p className="text-[10px] font-bold uppercase text-slate-500">Speed</p>
              <p className="mt-0.5 text-base font-black tabular-nums">
                {driveMode === "SIM_RIG" ? "—" : `${displaySpeed} ${speedUnit === "MPH" ? "mph" : "km/h"}`}
              </p>
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase text-slate-500">Distance</p>
              <p className="mt-0.5 text-base font-black tabular-nums">
                {driveMode === "SIM_RIG" ? "—" : `${realGpsDistanceKm.toFixed(2)} km`}
              </p>
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase text-slate-500">Laps / Passes</p>
              <p className="mt-0.5 text-base font-black text-[#00B140] tabular-nums">
                {liveLaps.length}
              </p>
            </div>
          </div>

          {/* Automatic GPS Venue & Layout/Direction Detector (Simple & Clean) */}
          {driveMode === "OUTDOOR_GPS" && activeDetectedTrack && (
            <div
              className={`mt-4 flex items-center justify-between rounded-2xl border px-3.5 py-2.5 text-left ${
                darkMode
                  ? "border-slate-800 bg-slate-950/80"
                  : "border-slate-200 bg-slate-50"
              }`}
            >
              <div className="min-w-0 flex-1 pr-2">
                <div className="flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-[#00B140]" />
                  <span className="text-[10px] font-black uppercase tracking-wider text-[#00B140]">
                    {activeDetectedTrack.liveGpsDistanceKm <= 3
                      ? "GPS Venue Detected"
                      : "Nearest Venue"}
                  </span>
                </div>
                <p className="mt-0.5 truncate text-xs font-black">
                  {activeDetectedTrack.name}
                </p>
                <p className="truncate text-[11px] text-slate-500">
                  {activeDetectedTrack.categoryLabel} •{" "}
                  {activeDetectedTrack.liveGpsDistanceKm} km away
                </p>
              </div>
              <button
                onClick={() => setShowLayoutPickerModal(true)}
                className="shrink-0 rounded-full bg-slate-500/10 px-3 py-1.5 text-[11px] font-black text-slate-600 hover:bg-[#00B140] hover:text-white transition"
              >
                {siblingFacilityLayouts.length > 1 ? "Switch" : "Change"}
              </button>
            </div>
          )}

          {/* Primary Start / Lap / Finish Controls */}
          <div className="mt-6 flex items-center justify-center gap-3">
            {timerStatus === "IDLE" && (
              <button
                onClick={handleStartOrResumeTimer}
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#00D24B] to-[#009937] py-4 text-sm font-black text-white shadow-lg shadow-[#00B140]/30 active:scale-[0.99]"
              >
                <Play className="h-4 w-4 fill-current" /> Start Stint
              </button>
            )}

            {timerStatus === "RECORDING" && (
              <>
                <button
                  onClick={handleManualLapSplit}
                  className="flex-1 rounded-2xl bg-slate-900 py-4 text-xs font-black text-white dark:bg-slate-800"
                >
                  + Mark Lap
                </button>
                <button
                  onClick={() => setTimerStatus("PAUSED")}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-2xl bg-amber-500 py-4 text-xs font-black text-slate-950"
                >
                  <Pause className="h-4 w-4 fill-current" /> Pause
                </button>
                <button
                  onClick={handleOpenSaveStint}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-2xl bg-[#00B140] py-4 text-xs font-black text-white"
                >
                  <Square className="h-3.5 w-3.5 fill-current" /> Finish
                </button>
              </>
            )}

            {timerStatus === "PAUSED" && (
              <>
                <button
                  onClick={handleStartOrResumeTimer}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-2xl bg-slate-900 py-4 text-xs font-black text-white dark:bg-slate-800"
                >
                  <Play className="h-3.5 w-3.5 fill-current" /> Resume
                </button>
                <button
                  onClick={handleOpenSaveStint}
                  className="flex-[2] inline-flex items-center justify-center gap-1.5 rounded-2xl bg-[#00B140] py-4 text-xs font-black text-white shadow-md"
                >
                  <Check className="h-4 w-4" /> Save Session
                </button>
              </>
            )}
          </div>
        </div>

        {/* Sim Rig Queue (when in Sim Racing mode) */}
        {driveMode === "SIM_RIG" && (
          <div
            className={`rounded-3xl border p-4 space-y-3 ${
              darkMode ? "border-slate-800 bg-slate-900" : "border-slate-200 bg-white"
            }`}
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xs font-black uppercase tracking-wider text-slate-500">
                  Sim Telemetry Staging Queue
                </h3>
                <p className="text-[11px] text-slate-500">
                  Import .FIT / .CSV / .GPX telemetry or review iRacing auto-syncs
                </p>
              </div>
              <button
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-1 rounded-full bg-[#00B140] px-3 py-1.5 text-xs font-black text-white"
              >
                <Upload className="h-3.5 w-3.5" /> Import File
              </button>
            </div>

            {pendingSimQueue.length === 0 ? (
              <p className="rounded-2xl bg-slate-500/5 p-4 text-center text-xs text-slate-500">
                No queued sim sessions yet. Tap <strong>Import File</strong> to load telemetry.
              </p>
            ) : (
              pendingSimQueue.map((item) => (
                <div
                  key={item.id}
                  className={`rounded-2xl border p-3 space-y-2 ${
                    darkMode ? "border-slate-800 bg-slate-950" : "border-slate-200 bg-slate-50"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs font-black">{item.summary}</p>
                      <p className="text-[11px] text-slate-500">
                        {item.laps} laps • Best {item.bestLap}
                      </p>
                    </div>
                    <button
                      onClick={() => setBlendTarget({ kind: "QUEUE", id: item.id })}
                      className="rounded-full bg-rose-500/10 px-2.5 py-1 text-[10px] font-black text-rose-500"
                    >
                      {item.hrBlended ? `${item.avgBpm} BPM Linked` : "+ Blend Watch HR"}
                    </button>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handlePublishSimQueueItem(item, false)}
                      className="flex-1 rounded-xl bg-slate-500/15 py-2 text-[11px] font-black"
                    >
                      Save Private
                    </button>
                    <button
                      onClick={() => handlePublishSimQueueItem(item, true)}
                      className="flex-1 rounded-xl bg-[#00B140] py-2 text-[11px] font-black text-white"
                    >
                      Post to Feed
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    );
  };

  // =========================================================================
  // TAB 4: GROUPS (PADDOCK CLUBS & CHALLENGES)
  // =========================================================================
  const renderGroupsTab = () => {
    return (
      <div className="space-y-4 pb-24">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-base font-black">Paddock Groups</h1>
            <p className="text-[11px] text-slate-500">
              Local track clubs, marque groups &amp; sim leagues
            </p>
          </div>
          <span className="rounded-full bg-[#00B140]/12 px-3 py-1 text-[11px] font-black text-[#00B140]">
            {groups.filter((g) => g.joined).length} Joined
          </span>
        </div>

        {groups.map((grp) => (
          <div
            key={grp.id}
            className={`rounded-3xl border p-4 shadow-sm space-y-3 ${
              darkMode
                ? "border-slate-800/90 bg-slate-900"
                : "border-slate-200/90 bg-white"
            }`}
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <span className="rounded-full bg-[#00B140]/12 px-2.5 py-0.5 text-[10px] font-black text-[#00B140]">
                  {grp.tag}
                </span>
                <h2 className="mt-1.5 text-sm font-black">{grp.name}</h2>
                <p className="text-[11px] text-slate-500">
                  {grp.location} • {grp.members.toLocaleString()} drivers •{" "}
                  {grp.weeklyLaps.toLocaleString()} laps/wk
                </p>
              </div>
              <button
                onClick={() => {
                  setGroups((prev) =>
                    prev.map((item) =>
                      item.id === grp.id ? { ...item, joined: !item.joined } : item
                    )
                  );
                  showToast(grp.joined ? `Left ${grp.name}` : `Joined ${grp.name}`);
                }}
                className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-black transition ${
                  grp.joined
                    ? "bg-slate-500/15 text-slate-600"
                    : "bg-[#00B140] text-white shadow-sm"
                }`}
              >
                {grp.joined ? "Joined" : "Join"}
              </button>
            </div>

            <div
              className={`flex items-center justify-between rounded-2xl px-3 py-2 text-xs ${
                darkMode ? "bg-slate-950" : "bg-slate-50"
              }`}
            >
              <span className="inline-flex items-center gap-1.5 font-bold">
                <Calendar className="h-3.5 w-3.5 text-[#00B140]" />
                {grp.nextEvent}
              </span>
            </div>
          </div>
        ))}
      </div>
    );
  };

  // =========================================================================
  // TAB 5: YOU (DRIVER PROFILE, GARAGE, COACH & SETTINGS)
  // =========================================================================
  const renderYouTab = () => {
    const ownActivities = activities.filter((a) => a.isOwnPost);
    const pendingApprovalTracks = tracks.filter((t) => t.pendingVerification);

    return (
      <div className="space-y-4 pb-24">
        <input
          ref={avatarInputRef}
          type="file"
          accept="image/*"
          onChange={handleAvatarFileSelected}
          className="hidden"
        />

        {/* Profile Header Card */}
        <div
          className={`rounded-3xl border p-4 shadow-sm ${
            darkMode ? "border-slate-800 bg-slate-900" : "border-slate-200 bg-white"
          }`}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              {userAccount.avatarUrl ? (
                <img
                  src={userAccount.avatarUrl}
                  alt={userAccount.name}
                  className="h-14 w-14 rounded-full object-cover ring-2 ring-[#00B140]"
                />
              ) : (
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-slate-950 text-base font-black text-white ring-2 ring-[#00B140]">
                  {(userAccount.name || "AR")
                    .split(" ")
                    .map((w) => w[0])
                    .join("")
                    .slice(0, 2)
                    .toUpperCase()}
                </div>
              )}
              <div>
                <h1 className="text-base font-black">{userAccount.name}</h1>
                <p className="text-xs text-slate-500">Penticton, BC • @arivera_gt3</p>
                <p className="mt-0.5 text-[11px] font-bold text-[#00B140]">
                  {ownActivities.length} Stints • {tracks.length} Venues
                </p>
              </div>
            </div>
            <button
              onClick={() => {
                setAuthNameInput(userAccount.name);
                setAuthEmailInput(userAccount.email);
                setShowAccountModal(true);
              }}
              className="rounded-full bg-slate-500/10 p-2.5 text-slate-600 hover:text-[#00B140]"
              aria-label="Edit Profile"
            >
              <Edit3 className="h-4 w-4" />
            </button>
          </div>

          {/* Sub-Tabs */}
          <div className="mt-4 grid grid-cols-4 gap-1 rounded-2xl bg-slate-500/10 p-1 text-[11px] font-black">
            {[
              { id: "progress", label: "Progress" },
              { id: "stints", label: "My Stints" },
              { id: "garage", label: "Garage" },
              { id: "more", label: "Settings" },
            ].map((st) => (
              <button
                key={st.id}
                onClick={() => setYouSubTab(st.id)}
                className={`rounded-xl py-2 transition ${
                  youSubTab === st.id
                    ? "bg-[#00B140] text-white shadow-sm"
                    : "text-slate-500"
                }`}
              >
                {st.label}
              </button>
            ))}
          </div>
        </div>

        {youSubTab === "progress" && (
          <div className="space-y-3">
            <div
              className={`rounded-3xl border p-4 space-y-3 ${
                darkMode ? "border-slate-800 bg-slate-900" : "border-slate-200 bg-white"
              }`}
            >
              <h2 className="text-xs font-black uppercase tracking-wider text-slate-500">
                2026 Season Totals
              </h2>
              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="rounded-2xl bg-slate-500/10 p-3">
                  <p className="text-[10px] font-bold text-slate-500">Track Days</p>
                  <p className="mt-1 text-base font-black">{seasonStats.trackDays}</p>
                </div>
                <div className="rounded-2xl bg-slate-500/10 p-3">
                  <p className="text-[10px] font-bold text-slate-500">Total Laps</p>
                  <p className="mt-1 text-base font-black">{seasonStats.totalLaps}</p>
                </div>
                <div className="rounded-2xl bg-slate-500/10 p-3">
                  <p className="text-[10px] font-bold text-slate-500">Distance</p>
                  <p className="mt-1 text-base font-black">{seasonStats.distanceKm} km</p>
                </div>
              </div>
            </div>

            <div
              className={`rounded-3xl border p-4 space-y-2.5 ${
                darkMode ? "border-slate-800 bg-slate-900" : "border-slate-200 bg-white"
              }`}
            >
              <div className="flex items-center justify-between">
                <h2 className="text-xs font-black uppercase tracking-wider text-slate-500">
                  Driver Coaching Debrief
                </h2>
                <span className="rounded-full bg-[#00B140]/15 px-2.5 py-0.5 text-[10px] font-black text-[#00B140]">
                  {sentToCoachCount} Shared
                </span>
              </div>
              {COACH_SESSIONS.map((cs) => (
                <div
                  key={cs.id}
                  className={`rounded-2xl p-3 text-xs space-y-1 ${
                    darkMode ? "bg-slate-950" : "bg-slate-50"
                  }`}
                >
                  <p className="text-[10px] font-black text-[#00B140]">{cs.date}</p>
                  <p className="font-black">{cs.title}</p>
                  <p className="text-slate-500">{cs.coachNote}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {youSubTab === "stints" && (
          <div className="space-y-2.5">
            {ownActivities.map((act) => (
              <div
                key={act.id}
                onClick={() => setSelectedActivityDetailId(act.id)}
                className={`cursor-pointer rounded-2xl border p-3.5 transition ${
                  darkMode
                    ? "border-slate-800 bg-slate-900 hover:border-[#00B140]"
                    : "border-slate-200 bg-white hover:border-[#00B140]"
                }`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-black">{act.title}</p>
                    <p className="text-[11px] text-slate-500">
                      {act.trackName} • {act.dateLabel}
                    </p>
                  </div>
                  <span className="font-mono text-xs font-black text-[#00B140]">
                    {act.bestLap}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}

        {youSubTab === "garage" && (
          <div
            className={`rounded-3xl border p-4 space-y-3 ${
              darkMode ? "border-slate-800 bg-slate-900" : "border-slate-200 bg-white"
            }`}
          >
            <h2 className="text-xs font-black uppercase tracking-wider text-slate-500">
              2024 Porsche 911 GT3 (992) Setup Log
            </h2>
            {garageNotes.map((item) => (
              <div
                key={item.id}
                className={`rounded-2xl p-3 text-xs ${
                  darkMode ? "bg-slate-950" : "bg-slate-50"
                }`}
              >
                <p className="font-black text-[#00B140]">{item.label}</p>
                <p className="mt-0.5">{item.value}</p>
              </div>
            ))}
            <div className="flex gap-2 pt-1">
              <input
                type="text"
                value={newGarageFieldLabel}
                onChange={(e) => setNewGarageFieldLabel(e.target.value)}
                placeholder="Part (e.g. Sway Bar)"
                className={`w-1/3 rounded-xl border px-3 py-2 text-xs ${
                  darkMode ? "border-slate-800 bg-slate-950" : "border-slate-200 bg-slate-50"
                }`}
              />
              <input
                type="text"
                value={newGarageFieldValue}
                onChange={(e) => setNewGarageFieldValue(e.target.value)}
                placeholder="Spec / Setting..."
                className={`flex-1 rounded-xl border px-3 py-2 text-xs ${
                  darkMode ? "border-slate-800 bg-slate-950" : "border-slate-200 bg-slate-50"
                }`}
              />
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
                  showToast("Saved setup spec");
                }}
                className="rounded-xl bg-[#00B140] px-3 py-2 text-xs font-black text-white"
              >
                Add
              </button>
            </div>
          </div>
        )}

        {youSubTab === "more" && (
          <div className="space-y-3">
            {/* Quick Approval Queue for New Public Tracks & Seasonal Layouts */}
            {pendingApprovalTracks.length > 0 && (
              <div
                className={`rounded-3xl border p-4 space-y-2.5 ${
                  darkMode ? "border-amber-500/30 bg-slate-900" : "border-amber-300 bg-amber-50/70"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black text-amber-600">
                    Track &amp; Layout Quick Approval ({pendingApprovalTracks.length})
                  </span>
                  <span className="text-[10px] font-bold text-slate-500">
                    Steward Queue
                  </span>
                </div>
                {pendingApprovalTracks.map((pt) => (
                  <div
                    key={pt.id}
                    className={`flex items-center justify-between rounded-2xl p-3 text-xs ${
                      darkMode ? "bg-slate-950" : "bg-white"
                    }`}
                  >
                    <div className="min-w-0 flex-1 pr-2">
                      <p className="truncate font-black">{pt.name}</p>
                      <p className="text-[10px] text-slate-500">
                        {pt.categoryLabel}
                        {pt.activeSeasonWindow ? ` • ${pt.activeSeasonWindow}` : ""}
                      </p>
                    </div>
                    <button
                      onClick={() => {
                        setTracks((prev) =>
                          prev.map((t) =>
                            t.id === pt.id
                              ? {
                                  ...t,
                                  isCustomPrivate: false,
                                  pendingVerification: false,
                                  location: pt.facilityName || "Verified Public Venue",
                                }
                              : t
                          )
                        );
                        showToast(`Approved "${pt.name}" for public directory!`);
                      }}
                      className="rounded-full bg-[#00B140] px-3 py-1.5 text-[11px] font-black text-white"
                    >
                      Approve
                    </button>
                  </div>
                ))}
              </div>
            )}

            <div
              className={`rounded-3xl border p-4 space-y-3 ${
                darkMode ? "border-slate-800 bg-slate-900" : "border-slate-200 bg-white"
              }`}
            >
              <div className="flex items-center justify-between text-xs font-black">
                <span className="inline-flex items-center gap-2">
                  {darkMode ? <Moon className="h-4 w-4 text-[#00B140]" /> : <Sun className="h-4 w-4 text-[#00B140]" />}
                  Dark Mode
                </span>
                <button
                  onClick={() => setDarkMode((d) => !d)}
                  className="rounded-full bg-slate-500/15 px-3 py-1 text-[11px]"
                >
                  {darkMode ? "On" : "Off"}
                </button>
              </div>

              <div className="flex items-center justify-between text-xs font-black">
                <span className="inline-flex items-center gap-2">
                  <Gauge className="h-4 w-4 text-[#00B140]" /> Speed Units
                </span>
                <button
                  onClick={() => setSpeedUnit((u) => (u === "KMH" ? "MPH" : "KMH"))}
                  className="rounded-full bg-slate-500/15 px-3 py-1 text-[11px]"
                >
                  {speedUnit === "KMH" ? "km/h" : "mph"}
                </button>
              </div>

              <button
                onClick={() => setShowRulesModal(true)}
                className="flex w-full items-center justify-between pt-1 text-xs font-black"
              >
                <span className="inline-flex items-center gap-2">
                  <Timer className="h-4 w-4 text-[#00B140]" /> Smart Lap Timer Rules
                </span>
                <ChevronRight className="h-4 w-4 text-slate-400" />
              </button>

              <button
                onClick={() => setShowPrivacyModal(true)}
                className="flex w-full items-center justify-between pt-1 text-xs font-black"
              >
                <span className="inline-flex items-center gap-2">
                  <Shield className="h-4 w-4 text-[#00B140]" /> Default Feed Privacy
                </span>
                <ChevronRight className="h-4 w-4 text-slate-400" />
              </button>
            </div>
          </div>
        )}
      </div>
    );
  };

  // =========================================================================
  // FULL-PAGE INSTAGRAM-STYLE DIRECT MESSAGES VIEW
  // =========================================================================
  const renderMessagesPageView = () => {
    const threads = ["Elena Vance", "Devon Brooks", "Marcus Chen"].map((person) => {
      const msgs = dmMessages.filter((m) => m.thread === person);
      const last = msgs[msgs.length - 1];
      return {
        person,
        initials: person
          .split(" ")
          .map((w) => w[0])
          .join(""),
        lastText: last
          ? last.sharedActivity
            ? `${last.isMe ? "You sent" : "Sent"} a session: ${last.sharedActivity.title}`
            : `${last.isMe ? "You: " : ""}${last.text}`
          : "Tap to message",
        lastTime: last ? last.time : "",
      };
    });

    if (activeDmRecipient) {
      const threadMessages = dmMessages.filter((m) => m.thread === activeDmRecipient);
      return (
        <div className="space-y-4 pb-24">
          <div className="flex items-center gap-2.5">
            <button
              onClick={() => setActiveDmRecipient(null)}
              className="rounded-full bg-slate-500/10 p-2"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <div>
              <h1 className="text-sm font-black">{activeDmRecipient}</h1>
              <p className="text-[11px] text-slate-500">Paddock Direct Message</p>
            </div>
          </div>

          <div className="space-y-2.5">
            {threadMessages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.isMe ? "items-end" : "items-start"}`}
              >
                {msg.sharedActivity && (
                  <div
                    onClick={() => {
                      setShowDmModal(false);
                      setSelectedActivityDetailId(msg.sharedActivity.id);
                    }}
                    className={`mb-1.5 w-72 cursor-pointer overflow-hidden rounded-2xl border p-3 shadow-sm ${
                      darkMode
                        ? "border-slate-800 bg-slate-900"
                        : "border-slate-200 bg-white"
                    }`}
                  >
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="font-black">{msg.sharedActivity.driverName}</span>
                      <span className="rounded-full bg-[#00B140]/15 px-2 py-0.5 text-[10px] font-black text-[#00B140]">
                        {msg.sharedActivity.disciplineLabel}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs font-black">{msg.sharedActivity.title}</p>
                    <p className="text-[11px] text-slate-500">{msg.sharedActivity.trackName}</p>
                    <div className="mt-2 grid grid-cols-3 gap-1 rounded-xl bg-slate-500/10 p-2 text-center text-[10px]">
                      <div>
                        <p className="text-slate-500">Best</p>
                        <p className="font-mono font-black text-[#00B140]">
                          {msg.sharedActivity.bestLap}
                        </p>
                      </div>
                      <div>
                        <p className="text-slate-500">Laps</p>
                        <p className="font-black">{msg.sharedActivity.totalLaps}</p>
                      </div>
                      <div>
                        <p className="text-slate-500">Dist</p>
                        <p className="font-black">{msg.sharedActivity.distanceKm} km</p>
                      </div>
                    </div>
                  </div>
                )}

                <div
                  className={`max-w-[80%] rounded-2xl px-3.5 py-2 text-xs ${
                    msg.isMe
                      ? "bg-[#00B140] font-semibold text-white"
                      : darkMode
                      ? "bg-slate-900 text-slate-100"
                      : "bg-white text-slate-900 shadow-sm"
                  }`}
                >
                  {msg.text}
                </div>
                <span className="mt-0.5 text-[10px] text-slate-400">{msg.time}</span>
              </div>
            ))}
          </div>

          <div className="flex gap-2 pt-2">
            <input
              type="text"
              value={dmInput}
              onChange={(e) => setDmInput(e.target.value)}
              placeholder={`Message ${activeDmRecipient}...`}
              className={`flex-1 rounded-full border px-4 py-2.5 text-xs outline-none ${
                darkMode ? "border-slate-800 bg-slate-900" : "border-slate-200 bg-white"
              }`}
            />
            <button
              onClick={() => {
                if (!dmInput.trim()) return;
                setDmMessages((prev) => [
                  ...prev,
                  {
                    id: `dm-${Date.now()}`,
                    thread: activeDmRecipient,
                    sender: "You",
                    text: dmInput.trim(),
                    time: "Just now",
                    isMe: true,
                  },
                ]);
                setDmInput("");
              }}
              className="rounded-full bg-[#00B140] px-4 py-2.5 text-xs font-black text-white"
            >
              Send
            </button>
          </div>
        </div>
      );
    }

    return (
      <div className="space-y-3 pb-24">
        <div className="flex items-center justify-between">
          <h1 className="text-base font-black">Messages</h1>
          <button
            onClick={() => setShowDmModal(false)}
            className="text-xs font-black text-[#00B140]"
          >
            Done
          </button>
        </div>

        {threads.map((t) => (
          <button
            key={t.person}
            onClick={() => setActiveDmRecipient(t.person)}
            className={`flex w-full items-center justify-between rounded-2xl border p-3.5 text-left transition ${
              darkMode
                ? "border-slate-800 bg-slate-900 hover:border-[#00B140]"
                : "border-slate-200 bg-white hover:border-[#00B140]"
            }`}
          >
            <div className="flex items-center gap-3 min-w-0 flex-1 pr-2">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-slate-950 text-xs font-black text-white ring-2 ring-[#00B140]">
                {t.initials}
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-black">{t.person}</p>
                <p className="truncate text-[11px] text-slate-500">{t.lastText}</p>
              </div>
            </div>
            <span className="shrink-0 text-[10px] font-bold text-slate-400">{t.lastTime}</span>
          </button>
        ))}
      </div>
    );
  };

  // =========================================================================
  // MAIN SHELL & MODALS
  // =========================================================================
  const hasMovementForSaveModal =
    driveMode === "OUTDOOR_GPS" && (realGpsDistanceKm >= 0.02 || liveLaps.length > 0);

  return (
    <div
      className={`min-h-screen transition-colors ${
        darkMode ? "bg-slate-950 text-slate-100" : "bg-slate-50 text-slate-900"
      }`}
    >
      {/* Hidden File Input for Telemetry (.FIT / .CSV / .GPX) */}
      <input
        ref={fileInputRef}
        type="file"
        accept=".fit,.csv,.gpx,.json,.txt"
        onChange={handleRealFileSelected}
        className="hidden"
      />

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed left-1/2 top-16 z-50 -translate-x-1/2 rounded-full bg-slate-900 px-4 py-2 text-xs font-black text-white shadow-xl ring-1 ring-[#00B140]/50">
          {toastMessage}
        </div>
      )}

      {/* Top Navigation Bar */}
      <header
        className={`sticky top-0 z-30 border-b backdrop-blur-xl ${
          darkMode
            ? "border-slate-800/80 bg-slate-950/85"
            : "border-slate-200/80 bg-white/85"
        }`}
      >
        <div className="mx-auto flex max-w-lg items-center justify-between px-4 py-3">
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                setPlusTab("IMPORT");
                setShowPlusSheet(true);
              }}
              aria-label="Import or Log Stint"
              className="rounded-full bg-slate-500/10 p-2 text-slate-600 hover:text-[#00B140]"
            >
              <Plus className="h-4 w-4" />
            </button>
            <StintWordmark darkMode={darkMode} />
          </div>

          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setShowSearchModal(true)}
              aria-label="Search"
              className="rounded-full bg-slate-500/10 p-2 text-slate-600 hover:text-[#00B140]"
            >
              <Search className="h-4 w-4" />
            </button>
            <button
              onClick={() => setShowNotificationsModal(true)}
              aria-label="Notifications"
              className="rounded-full bg-slate-500/10 p-2 text-slate-600 hover:text-[#00B140]"
            >
              <Bell className="h-4 w-4" />
            </button>
            <button
              onClick={() => {
                setActiveDmRecipient(null);
                setShowDmModal(true);
              }}
              aria-label="Direct Messages"
              className="relative rounded-full bg-slate-500/10 p-2 text-slate-600 hover:text-[#00B140]"
            >
              <MessageCircle className="h-4 w-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Container */}
      <main className="mx-auto max-w-lg px-4 pt-4">
        {showDmModal
          ? renderMessagesPageView()
          : activeActivityDetail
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

      {/* Bottom 5-Tab Strava-Style Navigation Bar */}
      <nav
        className={`fixed inset-x-0 bottom-0 z-30 border-t backdrop-blur-xl ${
          darkMode
            ? "border-slate-800/90 bg-slate-950/95"
            : "border-slate-200/90 bg-white/95"
        }`}
      >
        <div className="mx-auto grid max-w-lg grid-cols-5 items-end px-2 pb-2 pt-1.5 text-center text-[10px] font-black">
          {[
            { id: "feed", label: "Feed", icon: Home },
            { id: "tracks", label: "Tracks", customIcon: MiniTrackIcon },
            { id: "drive", label: "Record", icon: Radio, isCenterHero: true },
            { id: "groups", label: "Groups", icon: Users },
            { id: "you", label: "You", icon: User },
          ].map((tab) => {
            const IconComp = tab.customIcon || tab.icon;
            const isActive = !showDmModal && activeTab === tab.id;
            const isRecordingLive = timerStatus === "RECORDING";

            if (tab.isCenterHero) {
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    setShowDmModal(false);
                    setSelectedActivityDetailId(null);
                    setSelectedTrackDetailId(null);
                    setActiveTab(tab.id);
                  }}
                  aria-label="Record Stint"
                  className="group relative -mt-6 flex flex-col items-center justify-center focus:outline-none"
                >
                  <div
                    className={`relative flex h-14 w-14 items-center justify-center rounded-full shadow-lg transition-all duration-200 group-active:scale-95 ${
                      isRecordingLive
                        ? "bg-gradient-to-br from-rose-500 to-red-600 text-white shadow-rose-500/40 ring-4 ring-rose-500/25"
                        : isActive
                        ? "bg-gradient-to-br from-[#00E054] via-[#00B140] to-[#008A32] text-white shadow-[#00B140]/45 ring-4 ring-[#00B140]/25 scale-105"
                        : darkMode
                        ? "bg-gradient-to-br from-[#00D24B] to-[#009937] text-white shadow-black/50 ring-4 ring-slate-950"
                        : "bg-gradient-to-br from-[#00D24B] to-[#009937] text-white shadow-[#00B140]/30 ring-4 ring-white"
                    }`}
                  >
                    {isRecordingLive && (
                      <span className="absolute -right-0.5 -top-0.5 h-3.5 w-3.5 rounded-full border-2 border-white bg-amber-400 animate-ping" />
                    )}
                    <div className="flex h-6 w-6 items-center justify-center rounded-full border-2 border-white/90">
                      <div
                        className={`h-2.5 w-2.5 rounded-full bg-white ${
                          isRecordingLive ? "animate-pulse" : ""
                        }`}
                      />
                    </div>
                  </div>
                  <span
                    className={`mt-1 text-[10px] font-black tracking-wide ${
                      isRecordingLive
                        ? "text-rose-500"
                        : isActive
                        ? "text-[#00B140]"
                        : darkMode
                        ? "text-slate-300"
                        : "text-slate-700"
                    }`}
                  >
                    {isRecordingLive ? "REC" : tab.label}
                  </span>
                </button>
              );
            }

            return (
              <button
                key={tab.id}
                onClick={() => {
                  setShowDmModal(false);
                  setSelectedActivityDetailId(null);
                  setSelectedTrackDetailId(null);
                  setActiveTab(tab.id);
                }}
                className={`flex flex-col items-center justify-center gap-1 py-1 transition ${
                  isActive ? "text-[#00B140]" : "text-slate-400"
                }`}
              >
                <IconComp className="h-5 w-5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* =================================================================== */}
      {/* MODAL 1: SAVE STINT & INSTAGRAM-STYLE SHARE SHEET                   */}
      {/* =================================================================== */}
      {showSaveStintModal && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/65 p-3 backdrop-blur-sm">
          <div
            className={`max-h-[88vh] w-full max-w-lg overflow-y-auto rounded-3xl border p-5 space-y-4 shadow-2xl ${
              darkMode
                ? "border-slate-800 bg-slate-900 text-white"
                : "border-slate-200 bg-white text-slate-900"
            }`}
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-black">Save Session</h3>
                <p className="text-[11px] text-slate-500">
                  {driveMode === "SIM_RIG"
                    ? "Sim Racing"
                    : hasMovementForSaveModal
                    ? `${realGpsDistanceKm.toFixed(2)} km • ${liveLaps.length} laps`
                    : "Track Session • No GPS trace"}
                </p>
              </div>
              <button
                onClick={() => {
                  setShowSaveStintModal(false);
                  setShowSaveShareSheet(false);
                }}
                className="rounded-full bg-slate-500/10 p-1.5"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Mode Switcher (Editable Post-Session) */}
            <div className="grid grid-cols-2 gap-1.5 rounded-2xl bg-slate-500/10 p-1 text-xs font-black">
              <button
                type="button"
                onClick={() => setDriveMode("OUTDOOR_GPS")}
                className={`rounded-xl py-2 transition ${
                  driveMode === "OUTDOOR_GPS"
                    ? "bg-[#00B140] text-white"
                    : "text-slate-500"
                }`}
              >
                Outdoor GPS
              </button>
              <button
                type="button"
                onClick={() => setDriveMode("SIM_RIG")}
                className={`rounded-xl py-2 transition ${
                  driveMode === "SIM_RIG"
                    ? "bg-[#00B140] text-white"
                    : "text-slate-500"
                }`}
              >
                Sim Racing
              </button>
            </div>

            {/* Session Title / Note */}
            <input
              type="text"
              value={saveNoteInput}
              onChange={(e) => setSaveNoteInput(e.target.value)}
              placeholder="Session title (e.g. Afternoon Open Lapping)..."
              className={`w-full rounded-2xl border px-3.5 py-2.5 text-xs outline-none ${
                darkMode
                  ? "border-slate-800 bg-slate-950"
                  : "border-slate-200 bg-slate-50"
              }`}
            />

            {/* Discipline Selector */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-black uppercase tracking-wider text-slate-500">
                Discipline / Machine
              </label>
              <select
                value={selectedDisciplineId}
                onChange={(e) => setSelectedDisciplineId(e.target.value)}
                className={`w-full rounded-2xl border px-3.5 py-2.5 text-xs font-bold outline-none ${
                  darkMode
                    ? "border-slate-800 bg-slate-950"
                    : "border-slate-200 bg-slate-50"
                }`}
              >
                {MOTORSPORT_DISCIPLINES.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.label}
                  </option>
                ))}
              </select>
            </div>

            {/* GPS Track Match & Optional New Layout */}
            {driveMode === "OUTDOOR_GPS" && (
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-wider text-slate-500">
                  Venue / Circuit Match
                </label>
                <select
                  value={selectedTrackIdForSave}
                  onChange={(e) => setSelectedTrackIdForSave(e.target.value)}
                  className={`w-full rounded-2xl border px-3.5 py-2.5 text-xs font-bold outline-none ${
                    darkMode
                      ? "border-slate-800 bg-slate-950"
                      : "border-slate-200 bg-slate-50"
                  }`}
                >
                  {recommendedTracksByGps.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.name} ({t.liveGpsDistanceKm} km)
                    </option>
                  ))}
                </select>

                <input
                  type="text"
                  value={customNewTrackName}
                  onChange={(e) => setCustomNewTrackName(e.target.value)}
                  placeholder="Optional: Name a new layout / rental config..."
                  className={`w-full rounded-2xl border px-3.5 py-2 text-xs outline-none ${
                    darkMode
                      ? "border-slate-800 bg-slate-950"
                      : "border-slate-200 bg-slate-50"
                  }`}
                />

                {customNewTrackName.trim() && (
                  <div
                    className={`rounded-2xl border p-3 space-y-2 text-xs ${
                      darkMode
                        ? "border-slate-800 bg-slate-950"
                        : "border-slate-200 bg-slate-50"
                    }`}
                  >
                    <div className="grid grid-cols-2 gap-1.5">
                      <button
                        type="button"
                        onClick={() => setCustomLayoutScope("PRIVATE")}
                        className={`rounded-xl py-1.5 text-[11px] font-black ${
                          customLayoutScope === "PRIVATE"
                            ? "bg-[#00B140] text-white"
                            : "bg-slate-500/10 text-slate-500"
                        }`}
                      >
                        Personal / Club Only
                      </button>
                      <button
                        type="button"
                        onClick={() => setCustomLayoutScope("SUBMIT_PUBLIC")}
                        className={`rounded-xl py-1.5 text-[11px] font-black ${
                          customLayoutScope === "SUBMIT_PUBLIC"
                            ? "bg-[#00B140] text-white"
                            : "bg-slate-500/10 text-slate-500"
                        }`}
                      >
                        Submit to Public
                      </button>
                    </div>
                    <div className="grid grid-cols-2 gap-1.5">
                      <button
                        type="button"
                        onClick={() => setCustomLayoutLifespan("PERMANENT")}
                        className={`rounded-xl py-1.5 text-[11px] font-black ${
                          customLayoutLifespan === "PERMANENT"
                            ? "bg-slate-900 text-white dark:bg-slate-700"
                            : "bg-slate-500/10 text-slate-500"
                        }`}
                      >
                        Permanent Layout
                      </button>
                      <button
                        type="button"
                        onClick={() => setCustomLayoutLifespan("SEASONAL")}
                        className={`rounded-xl py-1.5 text-[11px] font-black ${
                          customLayoutLifespan === "SEASONAL"
                            ? "bg-amber-500 text-slate-950"
                            : "bg-slate-500/10 text-slate-500"
                        }`}
                      >
                        Seasonal / Rental
                      </button>
                    </div>
                    {customLayoutLifespan === "SEASONAL" && (
                      <input
                        type="text"
                        value={customSeasonWindow}
                        onChange={(e) => setCustomSeasonWindow(e.target.value)}
                        placeholder="e.g. May 2026 – Oct 2026"
                        className={`w-full rounded-xl border px-3 py-1.5 text-xs ${
                          darkMode
                            ? "border-slate-800 bg-slate-900"
                            : "border-slate-200 bg-white"
                        }`}
                      />
                    )}
                  </div>
                )}
              </div>
            )}

            {/* Feed Visibility */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-black uppercase tracking-wider text-slate-500">
                Who Can See
              </label>
              <div className="grid grid-cols-3 gap-1.5 text-xs font-black">
                {[
                  { id: "EVERYONE", label: "Everyone" },
                  { id: "FOLLOWERS", label: "Followers" },
                  { id: "ONLY_YOU", label: "Only You" },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setSavePrivacyLevel(opt.id)}
                    className={`rounded-xl py-2 transition ${
                      savePrivacyLevel === opt.id
                        ? "bg-[#00B140] text-white"
                        : "bg-slate-500/10 text-slate-500"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Primary Save Activity + Share Button Side-by-Side */}
            <div className="flex items-center gap-2 pt-1">
              <button
                type="button"
                onClick={() => handleConfirmSaveStint()}
                className="flex-[2] rounded-2xl bg-[#00B140] py-3.5 text-xs font-black text-white shadow-md hover:brightness-105 transition"
              >
                Save Activity
              </button>
              <button
                type="button"
                onClick={() => setShowSaveShareSheet((prev) => !prev)}
                className={`flex-1 inline-flex items-center justify-center gap-1.5 rounded-2xl py-3.5 text-xs font-black transition ${
                  showSaveShareSheet || saveShareDmRecipients.length > 0
                    ? "bg-slate-900 text-white dark:bg-white dark:text-slate-950"
                    : "bg-slate-500/15 text-slate-700 dark:text-slate-200"
                }`}
              >
                <Send className="h-3.5 w-3.5" />
                {saveShareDmRecipients.length > 0
                  ? `Share (${saveShareDmRecipients.length})`
                  : "Share"}
              </button>
            </div>

            {/* Expandable Instagram-Style Share Drawer Inside Save Modal */}
            {showSaveShareSheet && (
              <div
                className={`rounded-2xl border p-3.5 space-y-3 ${
                  darkMode
                    ? "border-slate-800 bg-slate-950"
                    : "border-slate-200 bg-slate-50"
                }`}
              >
                <div
                  className={`flex items-center gap-2 rounded-xl border px-3 py-2 ${
                    darkMode
                      ? "border-slate-800 bg-slate-900"
                      : "border-slate-200 bg-white"
                  }`}
                >
                  <Search className="h-3.5 w-3.5 text-slate-400" />
                  <input
                    type="text"
                    value={saveShareSearchQuery}
                    onChange={(e) => setSaveShareSearchQuery(e.target.value)}
                    placeholder="Search or type a new friend..."
                    className="flex-1 bg-transparent text-xs outline-none"
                  />
                </div>

                {(() => {
                  const popularFriends = [
                    { name: "Elena Vance", initials: "EV" },
                    { name: "Devon Brooks", initials: "DB" },
                    { name: "Marcus Chen", initials: "MC" },
                    { name: "Liam Moreau", initials: "LM" },
                  ];
                  const trimmed = saveShareSearchQuery.trim();
                  const filtered = trimmed
                    ? popularFriends.filter((f) =>
                        f.name.toLowerCase().includes(trimmed.toLowerCase())
                      )
                    : popularFriends;
                  const exactExists = popularFriends.some(
                    (f) => f.name.toLowerCase() === trimmed.toLowerCase()
                  );

                  return (
                    <div className="grid grid-cols-4 gap-2 text-center">
                      {filtered.map((friend) => {
                        const selected = saveShareDmRecipients.includes(friend.name);
                        return (
                          <button
                            key={friend.name}
                            type="button"
                            onClick={() =>
                              setSaveShareDmRecipients((prev) =>
                                prev.includes(friend.name)
                                  ? prev.filter((n) => n !== friend.name)
                                  : [...prev, friend.name]
                              )
                            }
                            className="flex flex-col items-center gap-1"
                          >
                            <div className="relative">
                              <div
                                className={`flex h-11 w-11 items-center justify-center rounded-full text-xs font-black ${
                                  selected
                                    ? "bg-slate-900 text-white ring-2 ring-[#00B140]"
                                    : "bg-slate-500/15"
                                }`}
                              >
                                {friend.initials}
                              </div>
                              {selected && (
                                <span className="absolute -bottom-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#00B140] text-white">
                                  <Check className="h-2.5 w-2.5 stroke-[3]" />
                                </span>
                              )}
                            </div>
                            <span className="w-full truncate text-[10px] font-bold">
                              {friend.name.split(" ")[0]}
                            </span>
                          </button>
                        );
                      })}

                      {trimmed && !exactExists && (
                        <button
                          type="button"
                          onClick={() => {
                            if (!saveShareDmRecipients.includes(trimmed)) {
                              setSaveShareDmRecipients((prev) => [...prev, trimmed]);
                            }
                            setSaveShareSearchQuery("");
                          }}
                          className="flex flex-col items-center gap-1"
                        >
                          <div className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-dashed border-[#00B140] text-[#00B140]">
                            <UserPlus className="h-4 w-4" />
                          </div>
                          <span className="w-full truncate text-[10px] font-black text-[#00B140]">
                            Add "{trimmed}"
                          </span>
                        </button>
                      )}
                    </div>
                  );
                })()}

                <input
                  type="text"
                  value={saveShareDmMessage}
                  onChange={(e) => setSaveShareDmMessage(e.target.value)}
                  placeholder="Optional DM note..."
                  className={`w-full rounded-xl border px-3 py-2 text-xs outline-none ${
                    darkMode
                      ? "border-slate-800 bg-slate-900"
                      : "border-slate-200 bg-white"
                  }`}
                />

                <button
                  type="button"
                  onClick={() => handleConfirmSaveStint()}
                  className="w-full rounded-xl bg-[#00B140] py-2.5 text-xs font-black text-white"
                >
                  {saveShareDmRecipients.length > 0
                    ? `Send & Save (${saveShareDmRecipients.length})`
                    : "Save Activity"}
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* MODAL 2: DELETE ACTIVITY CONFIRMATION                               */}
      {/* =================================================================== */}
      {activityToDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm">
          <div
            className={`w-full max-w-sm rounded-3xl border p-5 space-y-4 shadow-2xl ${
              darkMode
                ? "border-slate-800 bg-slate-900 text-white"
                : "border-slate-200 bg-white text-slate-900"
            }`}
          >
            <h3 className="text-base font-black">Delete Activity?</h3>
            <p className="text-xs text-slate-500">
              Are you sure you want to permanently delete{" "}
              <strong>{activityToDelete.title}</strong>?
            </p>
            <div className="flex gap-2">
              <button
                onClick={() => setActivityToDelete(null)}
                className="flex-1 rounded-2xl bg-slate-500/15 py-2.5 text-xs font-black"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmDeleteActivity}
                className="flex-1 rounded-2xl bg-rose-500 py-2.5 text-xs font-black text-white"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* MODAL 3: INSTAGRAM-STYLE MULTI-RECIPIENT SHARE TO DM MODAL          */}
      {/* =================================================================== */}
      {shareActivity && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/65 p-3 backdrop-blur-sm">
          <div
            className={`w-full max-w-lg rounded-3xl border p-5 space-y-4 shadow-2xl ${
              darkMode
                ? "border-slate-800 bg-slate-900 text-white"
                : "border-slate-200 bg-white text-slate-900"
            }`}
          >
            <div className="flex flex-col items-center">
              <div className="mb-2.5 h-1 w-10 rounded-full bg-slate-400/40" />
              <div className="flex w-full items-center justify-between">
                <div>
                  <h3 className="text-sm font-black">Share Session</h3>
                  <p className="truncate text-[11px] text-slate-500">
                    {shareActivity.title}
                  </p>
                </div>
                <button
                  onClick={() => setShareActivity(null)}
                  className="rounded-full bg-slate-500/10 p-1.5"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Search or Type Any Friend's Name */}
            <div
              className={`flex items-center gap-2 rounded-2xl border px-3.5 py-2.5 ${
                darkMode ? "border-slate-800 bg-slate-950" : "border-slate-200 bg-slate-100"
              }`}
            >
              <Search className="h-4 w-4 shrink-0 text-slate-400" />
              <input
                type="text"
                autoFocus
                value={shareSearchQuery}
                onChange={(e) => setShareSearchQuery(e.target.value)}
                placeholder="Search or type a friend's name..."
                className="flex-1 bg-transparent text-xs outline-none"
              />
              {shareSearchQuery && (
                <button
                  type="button"
                  onClick={() => setShareSearchQuery("")}
                  className="text-slate-400 hover:text-slate-600"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            {/* Multi-Select Popular Friends Grid + Custom Typed Friend */}
            {(() => {
              const popularFriends = [
                { name: "Elena Vance", handle: "@elena_gt4", initials: "EV" },
                { name: "Devon Brooks", handle: "@dbrooks_moto", initials: "DB" },
                { name: "Marcus Chen", handle: "@mchen_track", initials: "MC" },
                { name: "Liam Moreau", handle: "@lmoreau_kart", initials: "LM" },
                { name: "Sarah Jenkins", handle: "@sjenkins_rally", initials: "SJ" },
                { name: "Tyler Mercer", handle: "@tmercer_pwc", initials: "TM" },
              ];
              const trimmed = shareSearchQuery.trim();
              const filteredFriends = trimmed
                ? popularFriends.filter(
                    (f) =>
                      f.name.toLowerCase().includes(trimmed.toLowerCase()) ||
                      f.handle.toLowerCase().includes(trimmed.toLowerCase())
                  )
                : popularFriends;
              const exactMatchExists = popularFriends.some(
                (f) => f.name.toLowerCase() === trimmed.toLowerCase()
              );

              return (
                <div className="space-y-3">
                  <div className="grid grid-cols-3 gap-3 pt-1">
                    {filteredFriends.map((friend) => {
                      const isSelected = shareDmRecipients.includes(friend.name);
                      return (
                        <button
                          key={friend.name}
                          type="button"
                          onClick={() =>
                            setShareDmRecipients((prev) =>
                              prev.includes(friend.name)
                                ? prev.filter((f) => f !== friend.name)
                                : [...prev, friend.name]
                            )
                          }
                          className="group flex flex-col items-center gap-1.5 text-center"
                        >
                          <div className="relative">
                            <div
                              className={`flex h-14 w-14 items-center justify-center rounded-full text-sm font-black transition ${
                                isSelected
                                  ? "bg-slate-900 text-white ring-2 ring-[#00B140] ring-offset-2 ring-offset-white dark:ring-offset-slate-900"
                                  : darkMode
                                  ? "bg-slate-800 text-slate-200 group-hover:ring-2 group-hover:ring-slate-600"
                                  : "bg-slate-100 text-slate-800 group-hover:ring-2 group-hover:ring-slate-300"
                              }`}
                            >
                              {friend.initials}
                            </div>
                            {isSelected && (
                              <span className="absolute -bottom-0.5 -right-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-[#00B140] text-white ring-2 ring-white dark:ring-slate-900">
                                <Check className="h-3 w-3 stroke-[3]" />
                              </span>
                            )}
                          </div>
                          <span className="w-full truncate text-[11px] font-bold leading-tight">
                            {friend.name.split(" ")[0]}
                          </span>
                        </button>
                      );
                    })}

                    {trimmed && !exactMatchExists && (
                      <button
                        type="button"
                        onClick={() => {
                          if (!shareDmRecipients.includes(trimmed)) {
                            setShareDmRecipients((prev) => [...prev, trimmed]);
                          }
                          setShareSearchQuery("");
                        }}
                        className="flex flex-col items-center gap-1.5 text-center"
                      >
                        <div className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-dashed border-[#00B140] bg-[#00B140]/10 text-[#00B140]">
                          <UserPlus className="h-5 w-5" />
                        </div>
                        <span className="w-full truncate text-[11px] font-black text-[#00B140]">
                          Add "{trimmed}"
                        </span>
                      </button>
                    )}
                  </div>

                  {shareDmRecipients.filter(
                    (name) => !popularFriends.some((pf) => pf.name === name)
                  ).length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {shareDmRecipients
                        .filter((name) => !popularFriends.some((pf) => pf.name === name))
                        .map((customName) => (
                          <button
                            key={customName}
                            type="button"
                            onClick={() =>
                              setShareDmRecipients((prev) =>
                                prev.filter((n) => n !== customName)
                              )
                            }
                            className="inline-flex items-center gap-1 rounded-full bg-[#00B140]/15 px-2.5 py-1 text-[11px] font-black text-[#00B140]"
                          >
                            <span>{customName}</span>
                            <X className="h-3 w-3" />
                          </button>
                        ))}
                    </div>
                  )}
                </div>
              );
            })()}

            <input
              type="text"
              value={shareDmNote}
              onChange={(e) => setShareDmNote(e.target.value)}
              placeholder="Write a message..."
              className={`w-full rounded-2xl border px-3.5 py-2.5 text-xs outline-none ${
                darkMode ? "border-slate-800 bg-slate-950" : "border-slate-200 bg-slate-50"
              }`}
            />

            <button
              type="button"
              disabled={shareDmRecipients.length === 0}
              onClick={handleSendActivityViaDm}
              className={`w-full rounded-2xl py-3.5 text-xs font-black text-white shadow-md transition ${
                shareDmRecipients.length > 0
                  ? "bg-[#00B140] hover:brightness-105"
                  : "cursor-not-allowed bg-slate-400/50"
              }`}
            >
              {shareDmRecipients.length > 0
                ? `Send to ${shareDmRecipients.length} Friend${
                    shareDmRecipients.length > 1 ? "s" : ""
                  }`
                : "Select or type a friend to send"}
            </button>
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* MODAL 4: + IMPORT / MANUAL / CREATE CUSTOM VENUE SHEET              */}
      {/* =================================================================== */}
      {showPlusSheet && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-3 backdrop-blur-sm">
          <div
            className={`w-full max-w-lg rounded-3xl border p-5 space-y-4 shadow-2xl ${
              darkMode ? "border-slate-800 bg-slate-900" : "border-slate-200 bg-white"
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="flex gap-1.5">
                {[
                  { id: "IMPORT", label: "Import File" },
                  { id: "MANUAL", label: "Manual Log" },
                  { id: "CUSTOM_TRACK", label: "Name Track" },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setPlusTab(tab.id)}
                    className={`rounded-full px-3 py-1 text-xs font-black ${
                      plusTab === tab.id ? "bg-[#00B140] text-white" : "bg-slate-500/10 text-slate-500"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
              <button
                onClick={() => setShowPlusSheet(false)}
                className="rounded-full bg-slate-500/10 p-1.5"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {plusTab === "IMPORT" && (
              <div className="space-y-3">
                <p className="text-xs text-slate-500">
                  Upload a real <strong>.FIT</strong>, <strong>.CSV</strong>, or{" "}
                  <strong>.GPX</strong> telemetry file from Garmin, RaceBox, or iRacing.
                </p>
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#00B140] py-3.5 text-xs font-black text-white"
                >
                  <Upload className="h-4 w-4" /> Choose Telemetry File
                </button>
              </div>
            )}

            {plusTab === "MANUAL" && (
              <div className="space-y-3">
                <select
                  value={manualTrackId}
                  onChange={(e) => setManualTrackId(e.target.value)}
                  className={`w-full rounded-xl border px-3 py-2 text-xs font-bold ${
                    darkMode ? "border-slate-800 bg-slate-950" : "border-slate-200 bg-slate-50"
                  }`}
                >
                  {tracks.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.name}
                    </option>
                  ))}
                </select>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="number"
                    value={manualLaps}
                    onChange={(e) => setManualLaps(e.target.value)}
                    placeholder="Laps"
                    className={`rounded-xl border px-3 py-2 text-xs ${
                      darkMode ? "border-slate-800 bg-slate-950" : "border-slate-200 bg-slate-50"
                    }`}
                  />
                  <input
                    type="text"
                    value={manualBestLap}
                    onChange={(e) => setManualBestLap(e.target.value)}
                    placeholder="Best Lap (1:58.20)"
                    className={`rounded-xl border px-3 py-2 text-xs ${
                      darkMode ? "border-slate-800 bg-slate-950" : "border-slate-200 bg-slate-50"
                    }`}
                  />
                </div>
                <button
                  onClick={() => handleCreateManualOrImport("Manual Log")}
                  className="w-full rounded-2xl bg-[#00B140] py-3 text-xs font-black text-white"
                >
                  Save Manual Activity
                </button>
              </div>
            )}

            {plusTab === "CUSTOM_TRACK" && (
              <div className="space-y-3">
                <input
                  type="text"
                  value={customNewTrackName}
                  onChange={(e) => setCustomNewTrackName(e.target.value)}
                  placeholder="Venue Name (e.g. Chute Lake Forest Stage)"
                  className={`w-full rounded-xl border px-3 py-2.5 text-xs ${
                    darkMode ? "border-slate-800 bg-slate-950" : "border-slate-200 bg-slate-50"
                  }`}
                />
                <select
                  value={customNewTrackCategory}
                  onChange={(e) => setCustomNewTrackCategory(e.target.value)}
                  className={`w-full rounded-xl border px-3 py-2.5 text-xs font-bold ${
                    darkMode ? "border-slate-800 bg-slate-950" : "border-slate-200 bg-slate-50"
                  }`}
                >
                  {TRACK_CATEGORIES.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.label}
                    </option>
                  ))}
                </select>
                <label className="flex items-center gap-2 text-xs font-bold">
                  <input
                    type="checkbox"
                    checked={customNewTrackLinearStage}
                    onChange={(e) => setCustomNewTrackLinearStage(e.target.checked)}
                  />
                  Timed Stage (Start to Finish instead of Closed Circuit)
                </label>
                <label className="flex items-center gap-2 text-xs font-bold">
                  <input
                    type="checkbox"
                    checked={customNewTrackPrivate}
                    onChange={(e) => setCustomNewTrackPrivate(e.target.checked)}
                  />
                  Keep Venue Private (Public venues undergo quick approval)
                </label>
                <button
                  onClick={() => {
                    if (!customNewTrackName.trim()) return;
                    const needsApproval = !customNewTrackPrivate;
                    const createdTrack = {
                      id: `custom-${Date.now()}`,
                      name: customNewTrackName.trim(),
                      shortName: customNewTrackName.trim(),
                      category: customNewTrackCategory,
                      categoryLabel:
                        TRACK_CATEGORIES.find((c) => c.id === customNewTrackCategory)?.label ||
                        "Road Course",
                      location: needsApproval
                        ? "Public Submission (Pending Quick Approval)"
                        : "Private Venue",
                      distanceAwayKm: 0,
                      lengthKm: 3.2,
                      turns: 10,
                      elevationGainM: 40,
                      isLinearStage: customNewTrackLinearStage,
                      isCustomPrivate: true,
                      pendingVerification: needsApproval,
                      svgPath: customNewTrackLinearStage
                        ? "M 28 164 C 66 146, 88 112, 134 106 C 176 100, 194 64, 266 32"
                        : "M 54 136 C 34 104, 52 56, 98 52 C 144 48, 162 84, 198 78 C 234 72, 256 108, 232 142 C 204 172, 82 168, 54 136 Z",
                      startCoord: { x: 28, y: 164 },
                      endCoord: customNewTrackLinearStage ? { x: 266, y: 32 } : undefined,
                      highlightCorner: { x: 168, y: 84, name: "Key Apex" },
                      records: {
                        OVERALL: {
                          holder: userAccount.name,
                          vehicle: "Personal Vehicle",
                          time: "—",
                          date: "Dec 2026",
                        },
                      },
                      cornerCrowns: [],
                    };
                    setTracks((prev) => [createdTrack, ...prev]);
                    setCustomNewTrackName("");
                    setShowPlusSheet(false);
                    setActiveTab("tracks");
                    showToast(
                      needsApproval
                        ? `Submitted "${createdTrack.name}" for quick approval`
                        : `Added private venue "${createdTrack.name}"`
                    );
                  }}
                  className="w-full rounded-2xl bg-[#00B140] py-3 text-xs font-black text-white"
                >
                  {customNewTrackPrivate ? "Create Private Venue" : "Submit for Quick Approval"}
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* MODAL 5: BLUETOOTH HEART RATE MONITOR PAIRING                       */}
      {/* =================================================================== */}
      {showHrSensorModal && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-3 backdrop-blur-sm">
          <div
            className={`w-full max-w-lg rounded-3xl border p-5 space-y-4 shadow-2xl ${
              darkMode ? "border-slate-800 bg-slate-900" : "border-slate-200 bg-white"
            }`}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-black">Pair Bluetooth Heart Rate Sensor</h3>
              <button
                onClick={() => setShowHrSensorModal(false)}
                className="rounded-full bg-slate-500/10 p-1.5"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            {bleStatusNotice && (
              <p className="rounded-2xl bg-amber-500/10 p-3 text-xs text-amber-600">
                {bleStatusNotice}
              </p>
            )}
            <button
              onClick={() => handlePairHrDevice({ id: "ble-hr", name: "Bluetooth HR Strap / Watch" })}
              disabled={isScanningBle}
              className="w-full rounded-2xl bg-[#00B140] py-3 text-xs font-black text-white"
            >
              {isScanningBle ? "Scanning..." : "Scan for Live Bluetooth HR Sensor"}
            </button>
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* MODAL 6: EDIT PROFILE & ACCOUNT MODAL                               */}
      {/* =================================================================== */}
      {showAccountModal && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-3 backdrop-blur-sm">
          <div
            className={`w-full max-w-lg rounded-3xl border p-5 space-y-4 shadow-2xl ${
              darkMode ? "border-slate-800 bg-slate-900" : "border-slate-200 bg-white"
            }`}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-black">Edit Profile &amp; Account</h3>
              <button
                onClick={() => setShowAccountModal(false)}
                className="rounded-full bg-slate-500/10 p-1.5"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <button
              onClick={() => avatarInputRef.current?.click()}
              className="w-full rounded-xl bg-slate-500/10 py-2.5 text-xs font-black text-[#00B140]"
            >
              Upload New Profile Picture
            </button>
            <input
              type="text"
              value={authNameInput}
              onChange={(e) => setAuthNameInput(e.target.value)}
              placeholder="Driver Name"
              className={`w-full rounded-xl border px-3 py-2.5 text-xs ${
                darkMode ? "border-slate-800 bg-slate-950" : "border-slate-200 bg-slate-50"
              }`}
            />
            <input
              type="email"
              value={authEmailInput}
              onChange={(e) => setAuthEmailInput(e.target.value)}
              placeholder="Email"
              className={`w-full rounded-xl border px-3 py-2.5 text-xs ${
                darkMode ? "border-slate-800 bg-slate-950" : "border-slate-200 bg-slate-50"
              }`}
            />
            <button
              onClick={() => {
                setUserAccount((prev) => ({
                  ...prev,
                  name: authNameInput.trim() || prev.name,
                  email: authEmailInput.trim() || prev.email,
                }));
                setShowAccountModal(false);
                showToast("Profile updated");
              }}
              className="w-full rounded-2xl bg-[#00B140] py-3 text-xs font-black text-white"
            >
              Save Changes
            </button>
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* MODAL 7: SMART LAP TIMER RULES & PRIVACY PRESETS                    */}
      {/* =================================================================== */}
      {showRulesModal && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-3 backdrop-blur-sm">
          <div
            className={`w-full max-w-lg rounded-3xl border p-5 space-y-4 shadow-2xl ${
              darkMode ? "border-slate-800 bg-slate-900" : "border-slate-200 bg-white"
            }`}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-black">Smart Lap Timer Rules</h3>
              <button
                onClick={() => setShowRulesModal(false)}
                className="rounded-full bg-slate-500/10 p-1.5"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <label className="flex items-center justify-between text-xs font-bold">
              <span>Exclude Out-Laps &amp; Pit-In Laps</span>
              <input
                type="checkbox"
                checked={timerRules.excludeOutAndPitLaps}
                onChange={(e) =>
                  setTimerRules((r) => ({ ...r, excludeOutAndPitLaps: e.target.checked }))
                }
              />
            </label>
            <label className="flex items-center justify-between text-xs font-bold">
              <span>Auto-Detect Circuit Geofence</span>
              <input
                type="checkbox"
                checked={timerRules.autoDetectCircuitGeofence}
                onChange={(e) =>
                  setTimerRules((r) => ({ ...r, autoDetectCircuitGeofence: e.target.checked }))
                }
              />
            </label>
            <button
              onClick={() => setShowRulesModal(false)}
              className="w-full rounded-2xl bg-[#00B140] py-3 text-xs font-black text-white"
            >
              Done
            </button>
          </div>
        </div>
      )}

      {showPrivacyModal && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-3 backdrop-blur-sm">
          <div
            className={`w-full max-w-lg rounded-3xl border p-5 space-y-3 shadow-2xl ${
              darkMode ? "border-slate-800 bg-slate-900" : "border-slate-200 bg-white"
            }`}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-black">Privacy Presets</h3>
              <button
                onClick={() => setShowPrivacyModal(false)}
                className="rounded-full bg-slate-500/10 p-1.5"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            {[
              { id: "SOCIAL_PADDOCK", label: "Paddock Social (Hide Setup Notes)" },
              { id: "STEALTH", label: "Stealth Mode (Hide Lap Times & Video)" },
              { id: "OPEN", label: "Open Telemetry (Share All)" },
            ].map((p) => (
              <button
                key={p.id}
                onClick={() => {
                  applyPrivacyPreset(p.id);
                  setShowPrivacyModal(false);
                }}
                className={`w-full rounded-2xl p-3 text-left text-xs font-black ${
                  privacyPreset === p.id
                    ? "bg-[#00B140] text-white"
                    : "bg-slate-500/10"
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* MODAL 8: COMMENTS & SEARCH / NOTIFICATIONS                          */}
      {/* =================================================================== */}
      {activeCommentActivityId && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-3 backdrop-blur-sm">
          <div
            className={`w-full max-w-lg rounded-3xl border p-5 space-y-3 shadow-2xl ${
              darkMode ? "border-slate-800 bg-slate-900" : "border-slate-200 bg-white"
            }`}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-black">Comments</h3>
              <button
                onClick={() => setActiveCommentActivityId(null)}
                className="rounded-full bg-slate-500/10 p-1.5"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="max-h-52 space-y-2 overflow-y-auto">
              {(
                activities.find((a) => a.id === activeCommentActivityId)?.comments || []
              ).map((c) => (
                <div key={c.id} className="rounded-xl bg-slate-500/10 p-2.5 text-xs">
                  <span className="font-black">{c.author}: </span>
                  <span>{c.text}</span>
                </div>
              ))}
            </div>
            <div className="flex gap-2">
              <input
                type="text"
                value={newCommentText}
                onChange={(e) => setNewCommentText(e.target.value)}
                placeholder="Add a comment..."
                className={`flex-1 rounded-full border px-3.5 py-2 text-xs ${
                  darkMode ? "border-slate-800 bg-slate-950" : "border-slate-200 bg-slate-50"
                }`}
              />
              <button
                onClick={handleAddComment}
                className="rounded-full bg-[#00B140] px-4 py-2 text-xs font-black text-white"
              >
                Post
              </button>
            </div>
          </div>
        </div>
      )}

      {showSearchModal && (
        <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 p-4 pt-16 backdrop-blur-sm">
          <div
            className={`w-full max-w-lg rounded-3xl border p-4 space-y-3 shadow-2xl ${
              darkMode ? "border-slate-800 bg-slate-900" : "border-slate-200 bg-white"
            }`}
          >
            <div className="flex items-center gap-2">
              <Search className="h-4 w-4 text-slate-400" />
              <input
                type="text"
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search tracks, stages, or drivers..."
                className="flex-1 bg-transparent text-xs outline-none"
              />
              <button onClick={() => setShowSearchModal(false)}>
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="space-y-1.5">
              {tracks
                .filter((t) =>
                  t.name.toLowerCase().includes(searchQuery.trim().toLowerCase())
                )
                .slice(0, 5)
                .map((t) => (
                  <button
                    key={t.id}
                    onClick={() => {
                      setShowSearchModal(false);
                      setSelectedTrackDetailId(t.id);
                    }}
                    className="flex w-full items-center justify-between rounded-xl bg-slate-500/10 px-3 py-2 text-left text-xs font-bold"
                  >
                    <span>{t.name}</span>
                    <span className="text-[10px] text-[#00B140]">{t.categoryLabel}</span>
                  </button>
                ))}
            </div>
          </div>
        </div>
      )}

      {showNotificationsModal && (
        <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 p-4 pt-16 backdrop-blur-sm">
          <div
            className={`w-full max-w-lg rounded-3xl border p-4 space-y-3 shadow-2xl ${
              darkMode ? "border-slate-800 bg-slate-900" : "border-slate-200 bg-white"
            }`}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-black">Notifications</h3>
              <button onClick={() => setShowNotificationsModal(false)}>
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="rounded-xl bg-slate-500/10 p-3 text-xs">
              <strong>Elena Vance</strong> gave you Kudos on your Laguna Seca track day.
            </p>
          </div>
        </div>
      )}

      {blendTarget && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-3 backdrop-blur-sm">
          <div
            className={`w-full max-w-lg rounded-3xl border p-5 space-y-3 shadow-2xl ${
              darkMode ? "border-slate-800 bg-slate-900" : "border-slate-200 bg-white"
            }`}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-black">Blend Wearable HR / .FIT Telemetry</h3>
              <button onClick={() => setBlendTarget(null)}>
                <X className="h-4 w-4" />
              </button>
            </div>
            <button
              onClick={handleConfirmTelemetryBlend}
              className="w-full rounded-2xl bg-[#00B140] py-3 text-xs font-black text-white"
            >
              Merge Garmin Watch Heart Rate &amp; Calories
            </button>
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* MODAL 9: GPS VENUE, CIRCUIT & DIRECTION SWITCHER                    */}
      {/* =================================================================== */}
      {/* MODAL 9: SIMPLE CIRCUIT & VENUE SWITCHER (VERIFIED LAYOUTS ONLY)    */}
      {/* =================================================================== */}
      {showLayoutPickerModal && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-3 backdrop-blur-sm">
          <div
            className={`max-h-[82vh] w-full max-w-lg overflow-y-auto rounded-3xl border p-5 space-y-4 shadow-2xl ${
              darkMode
                ? "border-slate-800 bg-slate-900 text-white"
                : "border-slate-200 bg-white text-slate-900"
            }`}
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-black">Select Circuit or Venue</h3>
                <p className="text-[11px] text-slate-500">
                  Pick an established circuit or record first to save a new layout
                </p>
              </div>
              <button
                onClick={() => setShowLayoutPickerModal(false)}
                className="rounded-full bg-slate-500/10 p-1.5"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {siblingFacilityLayouts.length > 1 && (
              <div className="space-y-2">
                <p className="text-[10px] font-black uppercase tracking-wider text-[#00B140]">
                  Established Circuits at {activeDetectedTrack?.facilityName || "This Venue"}
                </p>
                {siblingFacilityLayouts.map((layout) => {
                  const selected = layout.id === detectedTrackId;
                  return (
                    <button
                      key={layout.id}
                      onClick={() => {
                        setDetectedTrackId(layout.id);
                        setSelectedTrackIdForSave(layout.id);
                        setShowLayoutPickerModal(false);
                        showToast(`Selected ${layout.name}`);
                      }}
                      className={`flex w-full items-center justify-between rounded-2xl border p-3 text-left transition ${
                        selected
                          ? "border-[#00B140] bg-[#00B140]/12"
                          : darkMode
                          ? "border-slate-800 bg-slate-950"
                          : "border-slate-200 bg-slate-50"
                      }`}
                    >
                      <div>
                        <p className="text-xs font-black">{layout.name}</p>
                        <p className="mt-0.5 text-[11px] text-slate-500">
                          {layout.categoryLabel} • {layout.lengthKm} km • {layout.turns} turns
                        </p>
                      </div>
                      {selected && <Check className="h-4 w-4 text-[#00B140]" />}
                    </button>
                  );
                })}
              </div>
            )}

            <div className="space-y-2">
              <p className="text-[10px] font-black uppercase tracking-wider text-slate-500">
                Nearby Verified Venues
              </p>
              {recommendedTracksByGps.filter((t) => !t.isCustomPrivate).map((trk) => {
                const selected = trk.id === detectedTrackId;
                return (
                  <button
                    key={trk.id}
                    onClick={() => {
                      setDetectedTrackId(trk.id);
                      setSelectedTrackIdForSave(trk.id);
                      setShowLayoutPickerModal(false);
                      showToast(`Selected ${trk.name}`);
                    }}
                    className={`flex w-full items-center justify-between rounded-2xl border p-3 text-left transition ${
                      selected
                        ? "border-[#00B140] bg-[#00B140]/10"
                        : darkMode
                        ? "border-slate-800 bg-slate-950"
                        : "border-slate-200 bg-slate-50"
                    }`}
                  >
                    <div className="min-w-0 flex-1 pr-2">
                      <p className="truncate text-xs font-black">{trk.name}</p>
                      <p className="text-[11px] text-slate-500">
                        {trk.categoryLabel} • {trk.liveGpsDistanceKm} km away
                      </p>
                    </div>
                    {selected && <Check className="h-4 w-4 shrink-0 text-[#00B140]" />}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}