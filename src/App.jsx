import { useState, useEffect, useMemo } from "react";
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";

// ─── ICONS ────────────────────────────────────────────────────────────────────
const Icon = ({ d, size = 5 }) => (
  <svg className={`w-${size} h-${size}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={d} />
  </svg>
);
const BookIcon     = () => <Icon size={7} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />;
const UsersIcon    = () => <Icon d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />;
const SaveIcon     = () => <Icon d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />;
const EditIcon     = () => <Icon size={4} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />;
const TrashIcon    = () => <Icon size={4} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />;
const PlusIcon     = () => <Icon size={4} d="M12 4v16m8-8H4" />;
const ChartIcon    = () => <Icon d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />;
const TrophyIcon   = () => <Icon d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />;
const ChevronRight = () => <Icon size={4} d="M9 5l7 7-7 7" />;
const LayersIcon   = () => <Icon d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />;
const BuildingIcon = () => <Icon d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />;
const BellIcon     = () => <Icon d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.437L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />;
const KeyIcon      = () => <Icon d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />;
const RefreshIcon  = ({ spin }) => (
  <svg className={`w-5 h-5 ${spin ? "animate-spin" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
  </svg>
);

// ─── CONSTANTS ────────────────────────────────────────────────────────────────
const SCRIPT_URL      = "https://script.google.com/macros/s/AKfycbx4PZSJY2Xr3sXWLhuxK2lN6TGfYoy0XJaqL2YJM6-EJ9M_5QCvN73oCvbPuaKE2AKw/exec";
const SUPER_PASSWORD  = "supermaster2025";
const MASTER_PASSWORD = "coordenador2025";
const COLORS = ["#6366f1","#f59e0b","#10b981","#ef4444","#3b82f6","#8b5cf6","#ec4899","#14b8a6","#f97316","#84cc16","#06b6d4","#a855f7","#e11d48","#0891b2"];

// ─── UNIQUE PASSWORDS TABLE ───────────────────────────────────────────────────
// Each congregation gets a guaranteed unique password
const CONG_PASSWORDS = {
  cA01:"albuquerque7",  cA02:"moreninha3a",   cA03:"alvesper8",
  cA04:"jmoema42",      cA05:"itamaraca5",     cA06:"cidmor9",
  cA07:"moreninha4b",   cA08:"sfelicid6",      cA09:"campverd3",
  cA10:"univcamp1",
  cB01:"campobelo2",    cB02:"imperial7",      cB03:"atlantsul4",
  cB04:"isabelg9",      cB05:"novalima3b",
  cC101:"carmelia5",    cC102:"stluzia8",      cC103:"stoamaro3",
  cC104:"portallag6",   cC105:"joseabrao2",    cC106:"zepereira9",
  cC107:"vnasser4",     cC108:"vmarly7",
  cC201:"serrad5",      cC202:"imacong8",      cC203:"popular3",
  cC204:"inapolis6",    cC205:"aero2b",        cC206:"aero1a",
  cC207:"carioca9",     cC208:"stmonica4",
  cD01:"aeroriv4",      cD02:"guanan2b",       cD03:"hortens7",
  cD04:"aeror1a",       cD05:"centenar5",      cD06:"jdaero8",
  cD07:"tancredo3",     cD08:"novesp6",        cD09:"iracy9",
  cD10:"paraty2",
  cE01:"tiradent5",     cE02:"vilasboas8",     cE03:"pirat3",
  cE04:"jdpaul6",       cE05:"mrobert9",       cE06:"pkdallas2",
  cF01:"guanfb4",       cF02:"bomjard7",       cF03:"caicara5",
  cF04:"jacycong8",     cF05:"uniaof3",        cF06:"tijuca2b",
  cF07:"stemilia6",     cF08:"sconrad9",       cF09:"ranchaleg2",
  cF10:"sjlagoa5",
  cG01:"pcaioba1",      cG02:"pcaioba2b",      cG03:"plaranjas7",
  cG04:"taruma4",       cG05:"jdpenfigo8",     cG06:"pklagead3",
  cG07:"sabia6",        cG08:"aerovii9",       cG09:"pksol2",
  cG10:"colorad5",
  cH01:"margari8",      cH02:"stafe3",         cH03:"mcastelo6",
  cH04:"matajac9",      cH05:"montev2",        cH06:"novabah5",
  cH07:"cruzeiro8",     cH08:"estrela1b",      cH09:"taqbosq3",
  cH10:"catarii6",
  cJ01:"jdnacoes9",     cJ02:"pioneer2",       cJ03:"cohab5",
  cJ04:"centrooest8",   cJ05:"macaubas3",      cJ06:"uirapur6",
  cJ07:"losangel9",     cJ08:"novsec2",        cJ09:"guaicur5",
  cJ10:"vespamar8",
  cM01:"matelcg3",      cM02:"jcolumbia6",     cM03:"novalima2c",
  cM04:"novalima1d",    cM05:"vidanova9",      cM06:"janache4",
  cN01:"mpedross7",     cN02:"leondeniz2",     cN03:"ritaviei5",
  cN04:"nvaserr8",      cN05:"jdpanoram3",     cN06:"estrelapark6",
  cN07:"cristoredentor9", cN08:"jdnoroest4",
};

// Coordinator passwords (separate from congregation access)
const CONG_COORD_PASSWORDS = Object.fromEntries(
  Object.keys(CONG_PASSWORDS).map(id => [id, "coord_" + CONG_PASSWORDS[id]])
);

// ─── CLASS (TEACHER) PASSWORDS — pattern: sSetor.turma123 ────────────────────
const CLASS_PASSWORDS = {
  "cA01_adultos":"sA.adulto123",
  "cA01_jovens":"sA.jovem123",
  "cA01_teens":"sA.teen123",
  "cA01_criancas":"sA.crianca123",
  "cA02_adultos":"sA.adulto123",
  "cA02_jovens":"sA.jovem123",
  "cA02_teens":"sA.teen123",
  "cA02_criancas":"sA.crianca123",
  "cA03_adultos":"sA.adulto123",
  "cA03_jovens":"sA.jovem123",
  "cA03_teens":"sA.teen123",
  "cA03_criancas":"sA.crianca123",
  "cA04_adultos":"sA.adulto123",
  "cA04_jovens":"sA.jovem123",
  "cA04_teens":"sA.teen123",
  "cA04_criancas":"sA.crianca123",
  "cA05_adultos":"sA.adulto123",
  "cA05_jovens":"sA.jovem123",
  "cA05_teens":"sA.teen123",
  "cA05_criancas":"sA.crianca123",
  "cA06_adultos":"sA.adulto123",
  "cA06_jovens":"sA.jovem123",
  "cA06_teens":"sA.teen123",
  "cA06_criancas":"sA.crianca123",
  "cA07_adultos":"sA.adulto123",
  "cA07_jovens":"sA.jovem123",
  "cA07_teens":"sA.teen123",
  "cA07_criancas":"sA.crianca123",
  "cA08_adultos":"sA.adulto123",
  "cA08_jovens":"sA.jovem123",
  "cA08_teens":"sA.teen123",
  "cA08_criancas":"sA.crianca123",
  "cA09_adultos":"sA.adulto123",
  "cA09_jovens":"sA.jovem123",
  "cA09_teens":"sA.teen123",
  "cA09_criancas":"sA.crianca123",
  "cA10_adultos":"sA.adulto123",
  "cA10_jovens":"sA.jovem123",
  "cA10_teens":"sA.teen123",
  "cA10_criancas":"sA.crianca123",
  "cB01_adultos":"sB.adulto123",
  "cB01_jovens":"sB.jovem123",
  "cB01_teens":"sB.teen123",
  "cB01_criancas":"sB.crianca123",
  "cB02_adultos":"sB.adulto123",
  "cB02_jovens":"sB.jovem123",
  "cB02_teens":"sB.teen123",
  "cB02_criancas":"sB.crianca123",
  "cB03_adultos":"sB.adulto123",
  "cB03_jovens":"sB.jovem123",
  "cB03_teens":"sB.teen123",
  "cB03_criancas":"sB.crianca123",
  "cB04_adultos":"sB.adulto123",
  "cB04_jovens":"sB.jovem123",
  "cB04_teens":"sB.teen123",
  "cB04_criancas":"sB.crianca123",
  "cB05_adultos":"sB.adulto123",
  "cB05_jovens":"sB.jovem123",
  "cB05_teens":"sB.teen123",
  "cB05_criancas":"sB.crianca123",
  "cC101_adultos":"sC1.adulto123",
  "cC101_jovens":"sC1.jovem123",
  "cC101_teens":"sC1.teen123",
  "cC101_criancas":"sC1.crianca123",
  "cC102_adultos":"sC1.adulto123",
  "cC102_jovens":"sC1.jovem123",
  "cC102_teens":"sC1.teen123",
  "cC102_criancas":"sC1.crianca123",
  "cC103_adultos":"sC1.adulto123",
  "cC103_jovens":"sC1.jovem123",
  "cC103_teens":"sC1.teen123",
  "cC103_criancas":"sC1.crianca123",
  "cC104_adultos":"sC1.adulto123",
  "cC104_jovens":"sC1.jovem123",
  "cC104_teens":"sC1.teen123",
  "cC104_criancas":"sC1.crianca123",
  "cC105_adultos":"sC1.adulto123",
  "cC105_jovens":"sC1.jovem123",
  "cC105_teens":"sC1.teen123",
  "cC105_criancas":"sC1.crianca123",
  "cC106_adultos":"sC1.adulto123",
  "cC106_jovens":"sC1.jovem123",
  "cC106_teens":"sC1.teen123",
  "cC106_criancas":"sC1.crianca123",
  "cC107_adultos":"sC1.adulto123",
  "cC107_jovens":"sC1.jovem123",
  "cC107_teens":"sC1.teen123",
  "cC107_criancas":"sC1.crianca123",
  "cC108_adultos":"sC1.adulto123",
  "cC108_jovens":"sC1.jovem123",
  "cC108_teens":"sC1.teen123",
  "cC108_criancas":"sC1.crianca123",
  "cC201_adultos":"sC2.adulto123",
  "cC201_jovens":"sC2.jovem123",
  "cC201_teens":"sC2.teen123",
  "cC201_criancas":"sC2.crianca123",
  "cC202_adultos":"sC2.adulto123",
  "cC202_jovens":"sC2.jovem123",
  "cC202_teens":"sC2.teen123",
  "cC202_criancas":"sC2.crianca123",
  "cC203_adultos":"sC2.adulto123",
  "cC203_jovens":"sC2.jovem123",
  "cC203_teens":"sC2.teen123",
  "cC203_criancas":"sC2.crianca123",
  "cC204_adultos":"sC2.adulto123",
  "cC204_jovens":"sC2.jovem123",
  "cC204_teens":"sC2.teen123",
  "cC204_criancas":"sC2.crianca123",
  "cC205_adultos":"sC2.adulto123",
  "cC205_jovens":"sC2.jovem123",
  "cC205_teens":"sC2.teen123",
  "cC205_criancas":"sC2.crianca123",
  "cC206_adultos":"sC2.adulto123",
  "cC206_jovens":"sC2.jovem123",
  "cC206_teens":"sC2.teen123",
  "cC206_criancas":"sC2.crianca123",
  "cC207_adultos":"sC2.adulto123",
  "cC207_jovens":"sC2.jovem123",
  "cC207_teens":"sC2.teen123",
  "cC207_criancas":"sC2.crianca123",
  "cC208_adultos":"sC2.adulto123",
  "cC208_jovens":"sC2.jovem123",
  "cC208_teens":"sC2.teen123",
  "cC208_criancas":"sC2.crianca123",
  "cD01_adultos":"sD.adulto123",
  "cD01_jovens":"sD.jovem123",
  "cD01_teens":"sD.teen123",
  "cD01_criancas":"sD.crianca123",
  "cD02_adultos":"sD.adulto123",
  "cD02_jovens":"sD.jovem123",
  "cD02_teens":"sD.teen123",
  "cD02_criancas":"sD.crianca123",
  "cD03_adultos":"sD.adulto123",
  "cD03_jovens":"sD.jovem123",
  "cD03_teens":"sD.teen123",
  "cD03_criancas":"sD.crianca123",
  "cD04_adultos":"sD.adulto123",
  "cD04_jovens":"sD.jovem123",
  "cD04_teens":"sD.teen123",
  "cD04_criancas":"sD.crianca123",
  "cD05_adultos":"sD.adulto123",
  "cD05_jovens":"sD.jovem123",
  "cD05_teens":"sD.teen123",
  "cD05_criancas":"sD.crianca123",
  "cD06_adultos":"sD.adulto123",
  "cD06_jovens":"sD.jovem123",
  "cD06_teens":"sD.teen123",
  "cD06_criancas":"sD.crianca123",
  "cD07_adultos":"sD.adulto123",
  "cD07_jovens":"sD.jovem123",
  "cD07_teens":"sD.teen123",
  "cD07_criancas":"sD.crianca123",
  "cD08_adultos":"sD.adulto123",
  "cD08_jovens":"sD.jovem123",
  "cD08_teens":"sD.teen123",
  "cD08_criancas":"sD.crianca123",
  "cD09_adultos":"sD.adulto123",
  "cD09_jovens":"sD.jovem123",
  "cD09_teens":"sD.teen123",
  "cD09_criancas":"sD.crianca123",
  "cD10_adultos":"sD.adulto123",
  "cD10_jovens":"sD.jovem123",
  "cD10_teens":"sD.teen123",
  "cD10_criancas":"sD.crianca123",
  "cE01_adultos":"sE.adulto123",
  "cE01_jovens":"sE.jovem123",
  "cE01_teens":"sE.teen123",
  "cE01_criancas":"sE.crianca123",
  "cE02_adultos":"sE.adulto123",
  "cE02_jovens":"sE.jovem123",
  "cE02_teens":"sE.teen123",
  "cE02_criancas":"sE.crianca123",
  "cE03_adultos":"sE.adulto123",
  "cE03_jovens":"sE.jovem123",
  "cE03_teens":"sE.teen123",
  "cE03_criancas":"sE.crianca123",
  "cE04_adultos":"sE.adulto123",
  "cE04_jovens":"sE.jovem123",
  "cE04_teens":"sE.teen123",
  "cE04_criancas":"sE.crianca123",
  "cE05_adultos":"sE.adulto123",
  "cE05_jovens":"sE.jovem123",
  "cE05_teens":"sE.teen123",
  "cE05_criancas":"sE.crianca123",
  "cE06_adultos":"sE.adulto123",
  "cE06_jovens":"sE.jovem123",
  "cE06_teens":"sE.teen123",
  "cE06_criancas":"sE.crianca123",
  "cF01_adultos":"sF.adulto123",
  "cF01_jovens":"sF.jovem123",
  "cF01_teens":"sF.teen123",
  "cF01_criancas":"sF.crianca123",
  "cF02_adultos":"sF.adulto123",
  "cF02_jovens":"sF.jovem123",
  "cF02_teens":"sF.teen123",
  "cF02_criancas":"sF.crianca123",
  "cF03_adultos":"sF.adulto123",
  "cF03_jovens":"sF.jovem123",
  "cF03_teens":"sF.teen123",
  "cF03_criancas":"sF.crianca123",
  "cF04_adultos":"sF.adulto123",
  "cF04_jovens":"sF.jovem123",
  "cF04_teens":"sF.teen123",
  "cF04_criancas":"sF.crianca123",
  "cF05_adultos":"sF.adulto123",
  "cF05_jovens":"sF.jovem123",
  "cF05_teens":"sF.teen123",
  "cF05_criancas":"sF.crianca123",
  "cF06_adultos":"sF.adulto123",
  "cF06_jovens":"sF.jovem123",
  "cF06_teens":"sF.teen123",
  "cF06_criancas":"sF.crianca123",
  "cF07_adultos":"sF.adulto123",
  "cF07_jovens":"sF.jovem123",
  "cF07_teens":"sF.teen123",
  "cF07_criancas":"sF.crianca123",
  "cF08_adultos":"sF.adulto123",
  "cF08_jovens":"sF.jovem123",
  "cF08_teens":"sF.teen123",
  "cF08_criancas":"sF.crianca123",
  "cF09_adultos":"sF.adulto123",
  "cF09_jovens":"sF.jovem123",
  "cF09_teens":"sF.teen123",
  "cF09_criancas":"sF.crianca123",
  "cF10_adultos":"sF.adulto123",
  "cF10_jovens":"sF.jovem123",
  "cF10_teens":"sF.teen123",
  "cF10_criancas":"sF.crianca123",
  "cG01_adultos":"sG.adulto123",
  "cG01_jovens":"sG.jovem123",
  "cG01_teens":"sG.teen123",
  "cG01_criancas":"sG.crianca123",
  "cG02_adultos":"sG.adulto123",
  "cG02_jovens":"sG.jovem123",
  "cG02_teens":"sG.teen123",
  "cG02_criancas":"sG.crianca123",
  "cG03_adultos":"sG.adulto123",
  "cG03_jovens":"sG.jovem123",
  "cG03_teens":"sG.teen123",
  "cG03_criancas":"sG.crianca123",
  "cG04_adultos":"sG.adulto123",
  "cG04_jovens":"sG.jovem123",
  "cG04_teens":"sG.teen123",
  "cG04_criancas":"sG.crianca123",
  "cG05_adultos":"sG.adulto123",
  "cG05_jovens":"sG.jovem123",
  "cG05_teens":"sG.teen123",
  "cG05_criancas":"sG.crianca123",
  "cG06_adultos":"sG.adulto123",
  "cG06_jovens":"sG.jovem123",
  "cG06_teens":"sG.teen123",
  "cG06_criancas":"sG.crianca123",
  "cG07_adultos":"sG.adulto123",
  "cG07_jovens":"sG.jovem123",
  "cG07_teens":"sG.teen123",
  "cG07_criancas":"sG.crianca123",
  "cG08_adultos":"sG.adulto123",
  "cG08_jovens":"sG.jovem123",
  "cG08_teens":"sG.teen123",
  "cG08_criancas":"sG.crianca123",
  "cG09_adultos":"sG.adulto123",
  "cG09_jovens":"sG.jovem123",
  "cG09_teens":"sG.teen123",
  "cG09_criancas":"sG.crianca123",
  "cG10_adultos":"sG.adulto123",
  "cG10_jovens":"sG.jovem123",
  "cG10_teens":"sG.teen123",
  "cG10_criancas":"sG.crianca123",
  "cH01_adultos":"sH.adulto123",
  "cH01_jovens":"sH.jovem123",
  "cH01_teens":"sH.teen123",
  "cH01_criancas":"sH.crianca123",
  "cH02_adultos":"sH.adulto123",
  "cH02_jovens":"sH.jovem123",
  "cH02_teens":"sH.teen123",
  "cH02_criancas":"sH.crianca123",
  "cH03_adultos":"sH.adulto123",
  "cH03_jovens":"sH.jovem123",
  "cH03_teens":"sH.teen123",
  "cH03_criancas":"sH.crianca123",
  "cH04_adultos":"sH.adulto123",
  "cH04_jovens":"sH.jovem123",
  "cH04_teens":"sH.teen123",
  "cH04_criancas":"sH.crianca123",
  "cH05_adultos":"sH.adulto123",
  "cH05_jovens":"sH.jovem123",
  "cH05_teens":"sH.teen123",
  "cH05_criancas":"sH.crianca123",
  "cH06_adultos":"sH.adulto123",
  "cH06_jovens":"sH.jovem123",
  "cH06_teens":"sH.teen123",
  "cH06_criancas":"sH.crianca123",
  "cH07_adultos":"sH.adulto123",
  "cH07_jovens":"sH.jovem123",
  "cH07_teens":"sH.teen123",
  "cH07_criancas":"sH.crianca123",
  "cH08_adultos":"sH.adulto123",
  "cH08_jovens":"sH.jovem123",
  "cH08_teens":"sH.teen123",
  "cH08_criancas":"sH.crianca123",
  "cH09_adultos":"sH.adulto123",
  "cH09_jovens":"sH.jovem123",
  "cH09_teens":"sH.teen123",
  "cH09_criancas":"sH.crianca123",
  "cH10_adultos":"sH.adulto123",
  "cH10_jovens":"sH.jovem123",
  "cH10_teens":"sH.teen123",
  "cH10_criancas":"sH.crianca123",
  "cJ01_adultos":"sJ.adulto123",
  "cJ01_jovens":"sJ.jovem123",
  "cJ01_teens":"sJ.teen123",
  "cJ01_criancas":"sJ.crianca123",
  "cJ02_adultos":"sJ.adulto123",
  "cJ02_jovens":"sJ.jovem123",
  "cJ02_teens":"sJ.teen123",
  "cJ02_criancas":"sJ.crianca123",
  "cJ03_adultos":"sJ.adulto123",
  "cJ03_jovens":"sJ.jovem123",
  "cJ03_teens":"sJ.teen123",
  "cJ03_criancas":"sJ.crianca123",
  "cJ04_adultos":"sJ.adulto123",
  "cJ04_jovens":"sJ.jovem123",
  "cJ04_teens":"sJ.teen123",
  "cJ04_criancas":"sJ.crianca123",
  "cJ05_adultos":"sJ.adulto123",
  "cJ05_jovens":"sJ.jovem123",
  "cJ05_teens":"sJ.teen123",
  "cJ05_criancas":"sJ.crianca123",
  "cJ06_adultos":"sJ.adulto123",
  "cJ06_jovens":"sJ.jovem123",
  "cJ06_teens":"sJ.teen123",
  "cJ06_criancas":"sJ.crianca123",
  "cJ07_adultos":"sJ.adulto123",
  "cJ07_jovens":"sJ.jovem123",
  "cJ07_teens":"sJ.teen123",
  "cJ07_criancas":"sJ.crianca123",
  "cJ08_adultos":"sJ.adulto123",
  "cJ08_jovens":"sJ.jovem123",
  "cJ08_teens":"sJ.teen123",
  "cJ08_criancas":"sJ.crianca123",
  "cJ09_adultos":"sJ.adulto123",
  "cJ09_jovens":"sJ.jovem123",
  "cJ09_teens":"sJ.teen123",
  "cJ09_criancas":"sJ.crianca123",
  "cJ10_adultos":"sJ.adulto123",
  "cJ10_jovens":"sJ.jovem123",
  "cJ10_teens":"sJ.teen123",
  "cJ10_criancas":"sJ.crianca123",
  "cM01_adultos":"sM.adulto123",
  "cM01_jovens":"sM.jovem123",
  "cM01_teens":"sM.teen123",
  "cM01_criancas":"sM.crianca123",
  "cM02_adultos":"sM.adulto123",
  "cM02_jovens":"sM.jovem123",
  "cM02_teens":"sM.teen123",
  "cM02_criancas":"sM.crianca123",
  "cM03_adultos":"sM.adulto123",
  "cM03_jovens":"sM.jovem123",
  "cM03_teens":"sM.teen123",
  "cM03_criancas":"sM.crianca123",
  "cM04_adultos":"sM.adulto123",
  "cM04_jovens":"sM.jovem123",
  "cM04_teens":"sM.teen123",
  "cM04_criancas":"sM.crianca123",
  "cM05_adultos":"sM.adulto123",
  "cM05_jovens":"sM.jovem123",
  "cM05_teens":"sM.teen123",
  "cM05_criancas":"sM.crianca123",
  "cM06_adultos":"sM.adulto123",
  "cM06_jovens":"sM.jovem123",
  "cM06_teens":"sM.teen123",
  "cM06_criancas":"sM.crianca123",
  "cN01_adultos":"sN.adulto123",
  "cN01_jovens":"sN.jovem123",
  "cN01_teens":"sN.teen123",
  "cN01_criancas":"sN.crianca123",
  "cN02_adultos":"sN.adulto123",
  "cN02_jovens":"sN.jovem123",
  "cN02_teens":"sN.teen123",
  "cN02_criancas":"sN.crianca123",
  "cN03_adultos":"sN.adulto123",
  "cN03_jovens":"sN.jovem123",
  "cN03_teens":"sN.teen123",
  "cN03_criancas":"sN.crianca123",
  "cN04_adultos":"sN.adulto123",
  "cN04_jovens":"sN.jovem123",
  "cN04_teens":"sN.teen123",
  "cN04_criancas":"sN.crianca123",
  "cN05_adultos":"sN.adulto123",
  "cN05_jovens":"sN.jovem123",
  "cN05_teens":"sN.teen123",
  "cN05_criancas":"sN.crianca123",
  "cN06_adultos":"sN.adulto123",
  "cN06_jovens":"sN.jovem123",
  "cN06_teens":"sN.teen123",
  "cN06_criancas":"sN.crianca123",
  "cN07_adultos":"sN.adulto123",
  "cN07_jovens":"sN.jovem123",
  "cN07_teens":"sN.teen123",
  "cN07_criancas":"sN.crianca123",
  "cN08_adultos":"sN.adulto123",
  "cN08_jovens":"sN.jovem123",
  "cN08_teens":"sN.teen123",
  "cN08_criancas":"sN.crianca123",
};

// ─── DEFAULT STRUCTURE ────────────────────────────────────────────────────────
const DEFAULT_STRUCTURE = (() => {
  const sectors = {
    setorA:  { name:"Setor A",   password:"setorA2025",   coordPassword:"coordA2025"  },
    setorB:  { name:"Setor B",   password:"setorB2025",   coordPassword:"coordB2025"  },
    setorC1: { name:"Setor C-1", password:"setorC12025",  coordPassword:"coordC12025" },
    setorC2: { name:"Setor C-2", password:"setorC22025",  coordPassword:"coordC22025" },
    setorD:  { name:"Setor D",   password:"setorD2025",   coordPassword:"coordD2025"  },
    setorE:  { name:"Setor E",   password:"setorE2025",   coordPassword:"coordE2025"  },
    setorF:  { name:"Setor F",   password:"setorF2025",   coordPassword:"coordF2025"  },
    setorG:  { name:"Setor G",   password:"setorG2025",   coordPassword:"coordG2025"  },
    setorH:  { name:"Setor H",   password:"setorH2025",   coordPassword:"coordH2025"  },
    setorJ:  { name:"Setor J",   password:"setorJ2025",   coordPassword:"coordJ2025"  },
    setorM:  { name:"Setor M",   password:"setorM2025",   coordPassword:"coordM2025"  },
    setorN:  { name:"Setor N",   password:"setorN2025",   coordPassword:"coordN2025"  },
  };

  const congList = [
    ["cA01","Dr. Albuquerque","setorA"],["cA02","Moreninha III","setorA"],["cA03","Alves Pereira","setorA"],
    ["cA04","Jardim Moema","setorA"],["cA05","Itamaracá","setorA"],["cA06","Cidade Morena","setorA"],
    ["cA07","Moreninha IV","setorA"],["cA08","Santa Felicidade","setorA"],["cA09","Campina Verde","setorA"],
    ["cA10","Universitário","setorA"],
    ["cB01","Campo Belo","setorB"],["cB02","Imperial","setorB"],["cB03","Atlântico Sul","setorB"],
    ["cB04","Isabel Garden","setorB"],["cB05","Nova Lima III","setorB"],
    ["cC101","Santa Carmélia","setorC1"],["cC102","Santa Luzia","setorC1"],["cC103","Santo Amaro","setorC1"],
    ["cC104","Portal da Lagoa","setorC1"],["cC105","José Abrão","setorC1"],["cC106","Zé Pereira","setorC1"],
    ["cC107","Vila Nasser","setorC1"],["cC108","Vila Marly","setorC1"],
    ["cC201","Serradinho","setorC2"],["cC202","Imá","setorC2"],["cC203","Popular","setorC2"],
    ["cC204","Inápolis","setorC2"],["cC205","Aeroporto II","setorC2"],["cC206","Aeroporto I","setorC2"],
    ["cC207","Carioca","setorC2"],["cC208","Santa Mônica","setorC2"],
    ["cD01","Aero Rancho IV","setorD"],["cD02","Guanandy II","setorD"],["cD03","Jardim das Hortências","setorD"],
    ["cD04","Aero Rancho I","setorD"],["cD05","Centenário","setorD"],["cD06","Jd Aero Rancho","setorD"],
    ["cD07","Tancredo Neves","setorD"],["cD08","Nova Esperança","setorD"],["cD09","Iracy Coelho","setorD"],
    ["cD10","Paraty","setorD"],
    ["cE01","Tiradentes","setorE"],["cE02","Vilas Boas","setorE"],["cE03","Piratininga","setorE"],
    ["cE04","Jardim Paulista","setorE"],["cE05","Marcos Roberto","setorE"],["cE06","Parque Dallas","setorE"],
    ["cF01","Guanandy","setorF"],["cF02","Bom Jardim","setorF"],["cF03","Caiçara","setorF"],
    ["cF04","Jacy","setorF"],["cF05","União","setorF"],["cF06","Tijuca II","setorF"],
    ["cF07","Santa Emília","setorF"],["cF08","São Conrado","setorF"],["cF09","Rancho Alegre","setorF"],
    ["cF10","São Jorge da Lagoa","setorF"],
    ["cG01","Portal Caiobá","setorG"],["cG02","Portal do Caiobá II","setorG"],["cG03","Portal das Laranjeiras","setorG"],
    ["cG04","Tarumã","setorG"],["cG05","Jardim Pênfigo","setorG"],["cG06","Parque Lageado","setorG"],
    ["cG07","Pq do Sabiá","setorG"],["cG08","Aero Rancho VII","setorG"],["cG09","Parque do Sol","setorG"],
    ["cG10","Colorado","setorG"],
    ["cH01","Margarida","setorH"],["cH02","Santa Fé","setorH"],["cH03","Monte Castelo","setorH"],
    ["cH04","Mata do Jacinto","setorH"],["cH05","Montevidéu","setorH"],["cH06","Nova Bahia","setorH"],
    ["cH07","Cruzeiro","setorH"],["cH08","Estrela Dalva I","setorH"],["cH09","Taquaral Bosque","setorH"],
    ["cH10","Catarina II","setorH"],
    ["cJ01","Jardim das Nações","setorJ"],["cJ02","Pioneira","setorJ"],["cJ03","Cohab","setorJ"],
    ["cJ04","Centro Oeste","setorJ"],["cJ05","Macaúbas","setorJ"],["cJ06","Uirapuru","setorJ"],
    ["cJ07","Los Angeles","setorJ"],["cJ08","Novo Século","setorJ"],["cJ09","Guaicurus","setorJ"],
    ["cJ10","Vespasiano Martins","setorJ"],
    ["cM01","Matel","setorM"],["cM02","Jardim Columbia","setorM"],["cM03","Nova Lima II","setorM"],
    ["cM04","Nova Lima I","setorM"],["cM05","Vida Nova","setorM"],["cM06","Jardim Anache","setorM"],
    ["cN01","Maria Pedrossian","setorN"],["cN02","Leon Denizart","setorN"],["cN03","Rita Vieira","setorN"],
    ["cN04","Nova Serrana","setorN"],["cN05","Jardim Panorama","setorN"],["cN06","Estrela Parque","setorN"],
    ["cN07","Cristo Redentor","setorN"],["cN08","Jardim Noroeste","setorN"],
  ];

  const congregations = {};
  congList.forEach(([id, name, sectorId]) => {
    congregations[id] = {
      name, sectorId,
      password:      CONG_PASSWORDS[id]      || id + "123",
      coordPassword: CONG_COORD_PASSWORDS[id] || "coord_" + id,
    };
  });

  const CLASS_TEMPLATES = [
    { suffix:"adultos",   label:"Adultos",       students:["Ana Silva","Carlos Santos","Maria Oliveira","João Pedro","Fernanda Costa","Ricardo Lima","Patricia Souza","Marcos Alves","Luciana Ferreira","Paulo Rocha","Cristina Nunes","Roberto Dias","Juliana Martins","André Pereira","Simone Castro"] },
    { suffix:"jovens",    label:"Jovens",         students:["Gabriel Melo","Isabela Cruz","Thiago Ramos","Larissa Gomes","Bruno Cardoso","Natalia Barros","Felipe Azevedo","Carolina Moura","Leonardo Pinto","Amanda Correia","Rafael Neves","Bianca Ribeiro"] },
    { suffix:"teens",     label:"Adolescentes",   students:["Matheus Lopes","Sophia Mendes","Lucas Teixeira","Valentina Freitas","Gustavo Cunha","Maria Eduarda","Pedro Henrique","Leticia Araújo","Enzo Cavalcante","Beatriz Carvalho"] },
    { suffix:"criancas",  label:"Crianças",       students:["Miguel Santos","Alice Oliveira","Davi Costa","Laura Ferreira","Arthur Lima","Sofia Souza","Bernardo Rocha","Clara Alves","Heitor Martins","Lívia Pereira"] },
  ];

  const classes = {};
  congList.forEach(([congId]) => {
    CLASS_TEMPLATES.forEach(t => {
      const classId = `${congId}_${t.suffix}`;
      classes[classId] = { name:t.label, congregationId:congId, password:CLASS_PASSWORDS[classId]||`${classId}pw`, students:[...t.students] };
    });
  });

  return { sectors, congregations, classes };
})();

// ─── TEST RECORDS ────────────────────────────────────────────────────────────
function generateTestRecords(structure) {
  const records = {};
  const today = new Date();
  const sundays = [];
  let d = new Date(today);
  d.setDate(d.getDate() - d.getDay());
  for (let i = 0; i < 8; i++) { sundays.push(new Date(d)); d.setDate(d.getDate() - 7); }
  const rand = (a,b) => Math.floor(Math.random()*(b-a+1))+a;
  const pick = (arr,n) => [...arr].sort(()=>Math.random()-.5).slice(0,n);

  Object.entries(structure.congregations).forEach(([congId, cong]) => {
    const activeSundays = pick(sundays, rand(5,8));
    activeSundays.forEach(sunday => {
      const dateStr = sunday.toISOString().split("T")[0];
      const sect = structure.sectors[cong.sectorId];
      Object.entries(structure.classes).filter(([,c])=>c.congregationId===congId).forEach(([classId,cls]) => {
        const totalS = cls.students.length;
        const present = pick(cls.students, rand(Math.floor(totalS*0.5), totalS));
        const key = `${classId}_${dateStr}`;
        records[key] = {
          present, bibles:rand(3,totalS), magazines:rand(2,totalS), visitors:rand(0,4),
          offerPix: parseFloat((rand(20,300)+Math.random()).toFixed(2)),
          offerCash: parseFloat((rand(10,150)+Math.random()).toFixed(2)),
          teachersAbsent:rand(0,2), notes:"",
          className:cls.name, congregationName:cong.name, sectorName:sect?.name,
          classId, congregationId:congId, sectorId:cong.sectorId,
          date:dateStr, savedAt:sunday.toISOString(),
        };
      });
    });
  });
  return records;
}

// ─── HELPERS ────────────────────────────────────────────────────────────────
const getKey    = (cid,date) => `${cid}_${date}`;
const fmtBRL    = v => `R$ ${Number(v||0).toFixed(2)}`;
const emptyRec  = () => ({ present:[],bibles:0,magazines:0,visitors:0,offerPix:0,offerCash:0,teachersAbsent:0,notes:"" });

function calcTotals(recs) {
  return Object.values(recs).reduce((acc,r) => {
    if (!r) return acc;
    acc.present        += r.present?.length||0;
    acc.bibles         += Number(r.bibles)||0;
    acc.magazines      += Number(r.magazines)||0;
    acc.visitors       += Number(r.visitors)||0;
    acc.offerPix       += Number(r.offerPix)||0;
    acc.offerCash      += Number(r.offerCash)||0;
    acc.offerTotal     += (Number(r.offerPix)||0)+(Number(r.offerCash)||0);
    acc.teachersAbsent += Number(r.teachersAbsent)||0;
    acc.count++;
    return acc;
  }, {present:0,bibles:0,magazines:0,visitors:0,offerPix:0,offerCash:0,offerTotal:0,teachersAbsent:0,count:0});
}

function getLast12Months() {
  const now = new Date();
  return Array.from({length:12},(_,i)=>{
    const d = new Date(now.getFullYear(), now.getMonth()-11+i, 1);
    return {label:d.toLocaleDateString("pt-BR",{month:"short",year:"2-digit"}), year:d.getFullYear(), month:d.getMonth()};
  });
}

function getCurrentMonthRange() {
  const now = new Date();
  const start = new Date(now.getFullYear(), now.getMonth(), 1).toISOString().split("T")[0];
  const end   = new Date(now.getFullYear(), now.getMonth()+1, 0).toISOString().split("T")[0];
  return {start, end};
}

// ─── UI COMPONENTS ────────────────────────────────────────────────────────────
const StatCard = ({label,value,color="indigo",sub}) => {
  const c = {indigo:"from-indigo-500 to-indigo-700",emerald:"from-emerald-500 to-emerald-700",amber:"from-amber-500 to-amber-600",rose:"from-rose-500 to-rose-700",violet:"from-violet-500 to-violet-700",sky:"from-sky-500 to-sky-700"};
  return (
    <div className={`bg-gradient-to-br ${c[color]||c.indigo} rounded-xl p-4 text-white shadow-lg`}>
      <p className="text-xs font-semibold uppercase tracking-wider opacity-80">{label}</p>
      <p className="text-2xl font-black mt-1">{value}</p>
      {sub && <p className="text-xs opacity-70 mt-1">{sub}</p>}
    </div>
  );
};

const Breadcrumb = ({items}) => (
  <nav className="flex items-center gap-1 text-sm text-gray-500 mb-4 flex-wrap">
    {items.map((item,i)=>(
      <span key={i} className="flex items-center gap-1">
        {i>0 && <ChevronRight/>}
        {item.onClick
          ? <button onClick={item.onClick} className="text-indigo-600 hover:underline font-medium">{item.label}</button>
          : <span className="text-gray-800 font-semibold">{item.label}</span>}
      </span>
    ))}
  </nav>
);

// Ranking without showing values — only position
const PositionRanking = ({title, data, myId, valueKey, icon}) => {
  const sorted = [...data].sort((a,b)=>b[valueKey]-a[valueKey]);
  const myPos  = sorted.findIndex(x=>x.id===myId)+1;
  const medals = ["🥇","🥈","🥉"];
  const total  = sorted.length;
  return (
    <div className="bg-white rounded-xl shadow p-5">
      <h3 className="font-bold text-gray-800 mb-1 flex items-center gap-2">{icon||"🏆"} {title}</h3>
      <p className="text-xs text-gray-400 mb-4">Mês atual • {total} congregações</p>
      {/* My position highlight */}
      <div className={`rounded-xl p-4 mb-4 text-center ${myPos<=3?"bg-amber-50 border-2 border-amber-300":"bg-indigo-50 border-2 border-indigo-200"}`}>
        <p className="text-xs text-gray-500 mb-1">Sua posição</p>
        <p className={`text-5xl font-black ${myPos<=3?"text-amber-500":"text-indigo-600"}`}>{medals[myPos-1]||`${myPos}º`}</p>
        <p className="text-xs text-gray-500 mt-1">de {total} congregações</p>
      </div>
      {/* Full ranking (names only, no values) */}
      <div className="space-y-1.5 max-h-64 overflow-y-auto">
        {sorted.map((item,i)=>(
          <div key={item.id} className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm ${item.id===myId?"bg-indigo-100 font-black text-indigo-700 border border-indigo-300":i<3?"bg-amber-50 font-semibold":"bg-gray-50"}`}>
            <span className="w-6 text-center">{medals[i]||`${i+1}`}</span>
            <span className="truncate">{item.name}</span>
            {item.id===myId && <span className="ml-auto text-xs bg-indigo-600 text-white px-2 py-0.5 rounded-full">você</span>}
          </div>
        ))}
      </div>
    </div>
  );
};

const RankingTable = ({title, data, valueKey, formatValue, icon, limit=10}) => {
  const sorted = [...data].sort((a,b)=>b[valueKey]-a[valueKey]).slice(0,limit);
  const medals = ["🥇","🥈","🥉"];
  return (
    <div className="bg-white rounded-xl shadow p-5">
      <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">{icon||"🏆"} {title}</h3>
      <div className="space-y-2">
        {sorted.map((item,i)=>(
          <div key={item.name||i} className={`flex items-center justify-between p-2.5 rounded-lg ${i===0?"bg-amber-50 border border-amber-200":i===1?"bg-gray-100":i===2?"bg-orange-50 border border-orange-100":"bg-gray-50"}`}>
            <span className="font-medium text-gray-800 text-sm">{medals[i]||`${i+1}º`} {item.name}</span>
            <span className={`font-black text-sm ${i===0?"text-amber-600":"text-gray-600"}`}>
              {formatValue ? formatValue(item[valueKey]) : item[valueKey]}
            </span>
          </div>
        ))}
        {sorted.length===0 && <p className="text-gray-400 text-sm text-center py-4">Sem dados</p>}
      </div>
    </div>
  );
};

// Notification badge component
const NotifBadge = ({count}) => count>0
  ? <span className="inline-flex items-center justify-center w-5 h-5 text-xs font-black bg-red-500 text-white rounded-full">{count}</span>
  : null;

// ═══════════════════════════════════════════════════════════════════════════════
// MAIN APP
// ═══════════════════════════════════════════════════════════════════════════════
export default function EBDApp() {
  const [structure, setStructure] = useState(() => {
    try {
      const s = localStorage.getItem("ebd_v5_struct");
      if (s) return JSON.parse(s);
      // Clear old key if present
      localStorage.removeItem("ebd_v4_struct");
      return DEFAULT_STRUCTURE;
    }
    catch { return DEFAULT_STRUCTURE; }
  });
  const [records,   setRecords]   = useState(() => generateTestRecords(DEFAULT_STRUCTURE));
  const [changelog, setChangelog] = useState(() => {
    try { const s = localStorage.getItem("ebd_v4_changelog"); return s ? JSON.parse(s) : []; }
    catch { return []; }
  });
  const [attendance, setAttendance]     = useState({});
  const [editingKey, setEditingKey]     = useState(null);
  const [session,    setSession]        = useState(null);
  const [loginFlow,  setLoginFlow]      = useState(null);
  const [loginSectorFilter, setLoginSectorFilter] = useState(null);
  const [loginCongFilter,   setLoginCongFilter]   = useState(null); // step 3: congregation selected, show classes
  const [password,   setPassword]       = useState("");
  const [currentDate, setCurrentDate]   = useState(new Date().toISOString().split("T")[0]);
  const [loading,    setLoading]        = useState(false);
  const [status,     setStatus]         = useState("");
  const [activeTab,  setActiveTab]      = useState("dashboard");
  const [showStudentModal, setShowStudentModal] = useState(false);
  const [editingStudent, setEditingStudent]     = useState(null);
  const [studentName, setStudentName]           = useState("");
  const [selectedClassId, setSelectedClassId]   = useState(null);
  const [navSector,      setNavSector]       = useState(null);
  const [navCongregation,setNavCongregation] = useState(null);
  const [searchQuery,    setSearchQuery]     = useState("");

  useEffect(()=>{ try{localStorage.setItem("ebd_v5_struct",JSON.stringify(structure));}catch{} },[structure]);
  useEffect(()=>{ try{localStorage.setItem("ebd_v4_changelog",JSON.stringify(changelog));}catch{} },[changelog]);

  // ── Cloud ──────────────────────────────────────────────────────────────────
  const loadRecords = async () => {
    setLoading(true); setStatus("Carregando...");
    try {
      const res  = await fetch(SCRIPT_URL+"?action=getRecords&t="+Date.now());
      const data = await res.json();
      if (data && Object.keys(data).length>0) setRecords(data);
      setStatus("Sincronizado! ✓"); setTimeout(()=>setStatus(""),2000);
    } catch { setStatus("Modo offline"); setTimeout(()=>setStatus(""),2000); }
    setLoading(false);
  };

  const saveToCloud = async (key,value) => {
    try {
      await fetch(SCRIPT_URL,{method:"POST",headers:{"Content-Type":"text/plain"},body:JSON.stringify({key,value})});
      await loadRecords(); setStatus("Salvo! ✓"); setTimeout(()=>setStatus(""),2000);
    } catch { setStatus("Salvo localmente"); setTimeout(()=>setStatus(""),2000); }
  };

  const deleteFromCloud = async (key) => {
    try {
      setRecords(p=>{const n={...p};delete n[key];return n;});
      await fetch(SCRIPT_URL,{method:"POST",headers:{"Content-Type":"text/plain"},body:JSON.stringify({key,value:null})});
      await loadRecords();
    } catch { setRecords(p=>{const n={...p};delete n[key];return n;}); }
  };

  // ── Changelog ─────────────────────────────────────────────────────────────
  const addChangelog = (action, congId, detail) => {
    const entry = {
      id: Date.now(),
      action, congId, detail,
      by: session?.name || "Sistema",
      byRole: session?.role,
      at: new Date().toISOString(),
      seen: [], // array of congIds that have seen this
    };
    setChangelog(p => [entry, ...p].slice(0, 200));
    return entry;
  };

  const getUnseenChanges = (congId) =>
    changelog.filter(c => c.congId===congId && !c.seen.includes(congId));

  const markChangelogSeen = (congId) => {
    setChangelog(p => p.map(c =>
      c.congId===congId && !c.seen.includes(congId)
        ? {...c, seen:[...c.seen, congId]}
        : c
    ));
  };

  // ── Record helpers ─────────────────────────────────────────────────────────
  const getData = (classId,date) => {
    const key = getKey(classId,date);
    if (editingKey===key && records[key]) return records[key];
    return attendance[key] || emptyRec();
  };
  const updateData = (classId,date,data) => {
    const key = getKey(classId,date);
    if (editingKey===key) setRecords(p=>({...p,[key]:data}));
    else setAttendance(p=>({...p,[key]:data}));
  };
  const togglePresence = (classId,date,student) => {
    const d = getData(classId,date);
    const present = d.present.includes(student) ? d.present.filter(s=>s!==student) : [...d.present,student];
    updateData(classId,date,{...d,present});
  };
  const updateField = (classId,date,field,value) => {
    const d = getData(classId,date);
    updateData(classId,date,{...d,[field]:value});
  };

  const saveRecord = async (classId,date) => {
    const d = getData(classId,date);
    if (!d.present.length) { alert("Marque pelo menos 1 aluno!"); return; }
    const key   = getKey(classId,date);
    const cls   = structure.classes[classId];
    const cong  = structure.congregations[cls.congregationId];
    const sect  = structure.sectors[cong.sectorId];
    const isEdit = !!records[key];
    const value = {...d, className:cls.name, congregationName:cong.name, sectorName:sect?.name,
      classId, congregationId:cls.congregationId, sectorId:cong.sectorId, date, savedAt:new Date().toISOString()};
    setRecords(p=>({...p,[key]:value}));
    setStatus("Salvando...");
    await saveToCloud(key,value);

    // Log change if saved by a coordinator (including coord in teacher mode)
    const effectiveRole = session?._prevRole || session?.role;
    if (effectiveRole==="super"||effectiveRole==="sectorCoord"||effectiveRole==="congregationCoord") {
      addChangelog(isEdit?"Chamada editada":"Chamada salva", cls.congregationId,
        `Turma ${cls.name} — ${date} — por ${session.name}`);
    }
    setEditingKey(null);
    // If a coordinator entered teacher mode to edit, restore their role
    if (session?._prevRole) {
      setSession(p=>({...p,role:p._prevRole,_prevRole:null}));
    }
    alert("Registro salvo!");
  };

  const deleteRecord = async (classId,date) => {
    if (!confirm("Excluir chamada?")) return;
    const cls = structure.classes[classId];
    const key = getKey(classId,date);
    // Remove from both local states
    setRecords(p=>{const n={...p};delete n[key];return n;});
    setAttendance(p=>{const n={...p};delete n[key];return n;});
    setEditingKey(null);
    // Remove from cloud
    try {
      await fetch(SCRIPT_URL,{method:"POST",headers:{"Content-Type":"text/plain"},body:JSON.stringify({key,value:null})});
    } catch { /* offline ok — already removed locally */ }
    if (session?.role!=="teacher") {
      addChangelog("Chamada excluída", cls.congregationId,
        `Turma ${cls.name} — ${date} — por ${session?.name}`);
    }
    setStatus("Chamada apagada ✓"); setTimeout(()=>setStatus(""),2000);
  };

  // ── Login ──────────────────────────────────────────────────────────────────
  const handleLogin = () => {
    if (!loginFlow) return;
    const {type, id} = loginFlow;

    const succeed = (role, extra={}) => {
      setSession({role, id, name: extra.name||role, ...extra});
      setPassword(""); setLoginFlow(null);
      if (role!=="teacher") loadRecords();
      // Reset login step filters on any successful login
      setLoginSectorFilter(null);
      setLoginCongFilter(null);
      setSearchQuery("");
      if (role==="congregationCoord") markChangelogSeen(id);
    };

    if (type==="super"        && password===SUPER_PASSWORD)                              return succeed("super",{name:"Superintendente"});
    if (type==="master"       && password===MASTER_PASSWORD)                             return succeed("master",{name:"Coordenador Geral"});
    if (type==="sector") {
      const sec = structure.sectors[id];
      // Single password — sector login always gives coordinator access
      if (password===sec?.password || password===sec?.coordPassword)
        return succeed("sectorCoord",{name:"Coord. "+sec.name});
    }
    if (type==="congregation") {
      const cong = structure.congregations[id];
      // Congregation login is always coordinator access now
      if (password===cong?.coordPassword) { setSelectedClassId(null); return succeed("congregationCoord",{name:"Coord. "+cong.name}); }
      // Also accept old congregation password for backwards compatibility
      if (password===cong?.password)      { setSelectedClassId(null); return succeed("congregationCoord",{name:"Coord. "+cong.name}); }
    }
    if (type==="teacher") {
      const cls = structure.classes[id];
      if (password===cls?.password) { setSelectedClassId(id); return succeed("teacher",{name:cls.name}); }
    }
    alert("Senha incorreta!");
  };

  // ── Aggregates ─────────────────────────────────────────────────────────────
  const sectorTotals = (date) =>
    Object.entries(structure.sectors).map(([secId,sec])=>{
      const congIds  = Object.entries(structure.congregations).filter(([,c])=>c.sectorId===secId).map(([id])=>id);
      const classIds = Object.entries(structure.classes).filter(([,c])=>congIds.includes(c.congregationId)).map(([id])=>id);
      const recs = Object.fromEntries(classIds.map(cid=>[cid,records[getKey(cid,date)]]).filter(([,r])=>r));
      return {id:secId, name:sec.name, ...calcTotals(recs)};
    });

  const congregationTotals = (date, secId=null) =>
    Object.entries(structure.congregations)
      .filter(([,c])=> secId ? c.sectorId===secId : true)
      .map(([congId,cong])=>{
        const classIds = Object.entries(structure.classes).filter(([,c])=>c.congregationId===congId).map(([id])=>id);
        const recs = Object.fromEntries(classIds.map(cid=>[cid,records[getKey(cid,date)]]).filter(([,r])=>r));
        return {id:congId, name:cong.name, sectorId:cong.sectorId, ...calcTotals(recs)};
      });

  const classTotals = (date, congId=null, secId=null) =>
    Object.entries(structure.classes)
      .filter(([,c])=>{
        if (congId && c.congregationId!==congId) return false;
        if (secId) { const cong=structure.congregations[c.congregationId]; if(cong?.sectorId!==secId) return false; }
        return true;
      })
      .map(([classId,cls])=>{
        const rec = records[getKey(classId,date)];
        const cong = structure.congregations[cls.congregationId];
        return {id:classId, name:`${cls.name} — ${cong?.name||""}`, shortName:cls.name,
          congregationId:cls.congregationId, ...calcTotals(rec?{k:rec}:{})};
      });

  // Monthly accumulation for a set of classIds
  const getMonthlyTotals = (classIds) => {
    return getLast12Months().map(({label,year,month})=>{
      const recs = Object.entries(records)
        .filter(([key,r])=> r?.date && classIds.some(cid=>key.startsWith(cid+"_")) &&
          (() => { const d=new Date(r.date+"T00:00:00"); return d.getFullYear()===year&&d.getMonth()===month; })())
        .map(([,r])=>r);
      const t = calcTotals(Object.fromEntries(recs.map((r,i)=>[i,r])));
      return {name:label, presentes:t.present, ofertas:t.offerTotal, visitantes:t.visitors};
    });
  };

  // Current month totals for all congregations (for position ranking)
  const getMonthCongTotals = () => {
    const {start,end} = getCurrentMonthRange();
    return Object.entries(structure.congregations).map(([congId,cong])=>{
      const classIds = Object.entries(structure.classes).filter(([,c])=>c.congregationId===congId).map(([id])=>id);
      const recs = Object.entries(records)
        .filter(([key,r])=> r?.date && r.date>=start && r.date<=end && classIds.some(cid=>key.startsWith(cid+"_")))
        .map(([,r])=>r);
      return {id:congId, name:cong.name, sectorId:cong.sectorId, ...calcTotals(Object.fromEntries(recs.map((r,i)=>[i,r])))};
    });
  };

  // ── Scope helpers ──────────────────────────────────────────────────────────
  const isSuper         = session?.role==="super";
  const isMaster        = session?.role==="master";
  const isSectorRole    = session?.role==="sector"||session?.role==="sectorCoord";
  const isCongRole      = session?.role==="congregation"||session?.role==="congregationCoord";
  const isCoord         = session?.role==="congregationCoord"||session?.role==="sectorCoord"||isSuper;
  const canEdit         = isSuper||session?.role==="sectorCoord"||session?.role==="congregationCoord";

  const visibleClasses = useMemo(()=>{
    return Object.entries(structure.classes).filter(([,c])=>{
      if (isCongRole && c.congregationId!==session.id) return false;
      if (isSectorRole && !navCongregation) {
        const cong=structure.congregations[c.congregationId];
        if (cong?.sectorId!==session.id) return false;
      }
      if (navCongregation && c.congregationId!==navCongregation) return false;
      if (navSector && !navCongregation && !isSectorRole) {
        const cong=structure.congregations[c.congregationId];
        if (cong?.sectorId!==navSector) return false;
      }
      return true;
    });
  },[structure,session,navSector,navCongregation]);

  const viewTotals = useMemo(()=>{
    const recs = Object.fromEntries(visibleClasses.map(([id])=>[id,records[getKey(id,currentDate)]]).filter(([,r])=>r));
    return calcTotals(recs);
  },[visibleClasses,records,currentDate]);

  const visibleClassIds = visibleClasses.map(([id])=>id);
  const monthlyData = useMemo(()=>getMonthlyTotals(
    isCongRole ? Object.entries(structure.classes).filter(([,c])=>c.congregationId===session.id).map(([id])=>id)
    : isSectorRole ? Object.entries(structure.classes).filter(([,c])=>structure.congregations[c.congregationId]?.sectorId===session.id).map(([id])=>id)
    : Object.keys(structure.classes)
  ),[records,session,structure]);

  const offerPieData = [{name:"PIX",value:viewTotals.offerPix},{name:"Dinheiro",value:viewTotals.offerCash}].filter(d=>d.value>0);
  const classBarData = useMemo(()=>{
    if (visibleClasses.length>20 && !navCongregation && !isCongRole) {
      return congregationTotals(currentDate, navSector||(isSectorRole?session.id:null))
        .map(c=>({name:c.name.split(" ").slice(0,2).join(" "),presentes:c.present,ofertas:c.offerTotal}))
        .sort((a,b)=>b.presentes-a.presentes).slice(0,15);
    }
    return visibleClasses.map(([id,cls])=>{
      const rec=records[getKey(id,currentDate)];
      return {name:cls.name, presentes:rec?.present?.length||0, ofertas:rec?((Number(rec.offerPix)||0)+(Number(rec.offerCash)||0)):0};
    });
  },[visibleClasses,records,currentDate,navCongregation]);

  // ── Rankings ───────────────────────────────────────────────────────────────
  const rankSectors = sectorTotals(currentDate);
  const rankCongs   = congregationTotals(currentDate, isSectorRole?session.id:navSector||null);
  const rankClasses = classTotals(currentDate,
    navCongregation||(isCongRole?session.id:null),
    isSectorRole?session.id:null
  );
  const monthCongTotals = useMemo(()=>getMonthCongTotals(),[records,structure]);

  const navTitle = navCongregation ? structure.congregations[navCongregation]?.name
    : navSector ? structure.sectors[navSector]?.name
    : session?.name;

  const breadcrumbs = [
    {label:"🏠", onClick:()=>{setNavSector(null);setNavCongregation(null);setActiveTab("dashboard");}},
    ...(navSector&&!isCongRole&&!isSectorRole ? [{label:structure.sectors[navSector]?.name, onClick:()=>setNavCongregation(null)}] : []),
    ...(navCongregation ? [{label:structure.congregations[navCongregation]?.name}] : []),
  ];

  // Unseen changes for congregation
  const myUnseenChanges = isCongRole ? getUnseenChanges(session.id) : [];

  // ── RENDER ─────────────────────────────────────────────────────────────────

  // ── HOME SCREEN ────────────────────────────────────────────────────────────
  if (!session) {
    if (loginFlow) {
      const title = loginFlow.type==="congregation"
        ? "Coordenador — " + (structure.congregations[loginFlow.id]?.name||"")
        : {
          super:"Superintendente", master:"Coordenador Geral",
          sector: structure.sectors[loginFlow.id]?.name,
          teacher: "Professor — " + (structure.classes[loginFlow.id]?.name||""),
        }[loginFlow.type];
      return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 to-indigo-950 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-sm w-full">
            <h2 className="text-2xl font-black text-gray-800 mb-1">{title}</h2>
            <p className="text-gray-400 text-sm mb-1">Digite a senha para continuar</p>
            {loginFlow.type==="congregation" && (
              <p className="text-xs text-indigo-600 mb-4 bg-indigo-50 rounded-lg px-3 py-2">
                👤 Coordenador — dashboard, relatórios, rankings e gerenciar turmas.
              </p>
            )}

            <input type="password" placeholder="Senha" value={password}
              onChange={e=>setPassword(e.target.value)} onKeyDown={e=>e.key==="Enter"&&handleLogin()}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl mb-4 focus:outline-none focus:border-indigo-500" autoFocus />
            <div className="flex gap-2">
              <button onClick={handleLogin} className="flex-1 bg-indigo-600 text-white py-3 rounded-xl font-bold hover:bg-indigo-700 transition">Entrar</button>
              <button onClick={()=>{setLoginFlow(null);setPassword("");}} className="flex-1 bg-gray-100 text-gray-700 py-3 rounded-xl font-bold">Voltar</button>
            </div>
          </div>
        </div>
      );
    }

    const filteredSectors = Object.entries(structure.sectors).filter(([,s])=>
      !searchQuery||s.name.toLowerCase().includes(searchQuery.toLowerCase()));
    const congsInSector = loginSectorFilter
      ? Object.entries(structure.congregations).filter(([,c])=>c.sectorId===loginSectorFilter&&
          (!searchQuery||c.name.toLowerCase().includes(searchQuery.toLowerCase())))
      : [];

    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 to-indigo-950 overflow-y-auto p-4">
        <div className="max-w-lg mx-auto py-8">
          <div className="text-center mb-6">
            <div className="flex justify-center text-indigo-300 mb-2"><BookIcon /></div>
            <h1 className="text-4xl font-black text-white">Sistema EBD</h1>
            <p className="text-indigo-300 mt-1">Escola Bíblica Dominical</p>
          </div>

          <div className="bg-white rounded-2xl shadow-2xl p-6">
            {/* Admin buttons */}
            <div className="grid grid-cols-2 gap-2 mb-5">
              <button onClick={()=>setLoginFlow({type:"super"})}  className="bg-indigo-600 text-white py-3 rounded-xl font-black text-sm hover:bg-indigo-700 transition">⭐ Superintendente</button>
              <button onClick={()=>setLoginFlow({type:"master"})} className="bg-indigo-100 text-indigo-800 py-3 rounded-xl font-bold text-sm hover:bg-indigo-200 transition">👨‍💼 Coord. Geral</button>
            </div>

            <input type="text" placeholder="🔍 Buscar setor ou congregação..." value={searchQuery}
              onChange={e=>setSearchQuery(e.target.value)}
              className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-xl mb-4 focus:outline-none focus:border-indigo-400 text-sm" />

            {/* Step 1: sectors */}
            {!loginSectorFilter && (
              <div>
                <p className="text-xs font-black text-gray-400 uppercase tracking-widest mb-2">🏛 Selecione o Setor</p>
                <div className="grid grid-cols-2 gap-1.5 max-h-52 overflow-y-auto">
                  {filteredSectors.map(([id,s])=>(
                    <button key={id} onClick={()=>{setLoginSectorFilter(id);setSearchQuery("");}}
                      className="bg-violet-50 text-violet-800 py-2 px-3 rounded-lg hover:bg-violet-100 transition text-xs font-semibold text-left flex justify-between items-center group">
                      <span>{s.name}</span><span className="text-violet-300 group-hover:translate-x-0.5 transition">›</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Step 2: congregations of selected sector */}
            {loginSectorFilter && !loginCongFilter && (
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <button onClick={()=>{setLoginSectorFilter(null);setLoginCongFilter(null);setSearchQuery("");}}
                    className="text-xs bg-gray-100 hover:bg-gray-200 text-gray-600 px-3 py-1.5 rounded-lg font-semibold transition">
                    ‹ Voltar
                  </button>
                  <div>
                    <p className="text-xs font-black text-violet-700 uppercase">{structure.sectors[loginSectorFilter]?.name}</p>
                    <p className="text-xs text-gray-400">Acesse o setor ou selecione sua congregação</p>
                  </div>
                </div>
                <button onClick={()=>setLoginFlow({type:"sector",id:loginSectorFilter})}
                  className="w-full bg-violet-600 text-white py-2.5 rounded-xl font-bold text-sm hover:bg-violet-700 transition mb-3">
                  🏛 Entrar como {structure.sectors[loginSectorFilter]?.name}
                </button>
                <input type="text" placeholder="Filtrar congregações..." value={searchQuery}
                  onChange={e=>setSearchQuery(e.target.value)}
                  className="w-full px-3 py-2 border-2 border-gray-200 rounded-lg mb-2 text-xs focus:outline-none focus:border-sky-400" />
                <div className="space-y-1 max-h-56 overflow-y-auto">
                  {congsInSector.map(([id,c])=>(
                    <button key={id} onClick={()=>{setLoginCongFilter(id);setSearchQuery("");}}
                      className="w-full bg-sky-50 text-sky-800 py-2.5 px-4 rounded-lg hover:bg-sky-100 transition text-sm font-medium text-left flex justify-between items-center group">
                      <span>⛪ {c.name}</span>
                      <span className="text-sky-300 group-hover:translate-x-0.5 transition">›</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Step 3: congregation selected — show coord + classes (professors) */}
            {loginCongFilter && (
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <button onClick={()=>{setLoginCongFilter(null);setSearchQuery("");}}
                    className="text-xs bg-gray-100 hover:bg-gray-200 text-gray-600 px-3 py-1.5 rounded-lg font-semibold transition">
                    ‹ Voltar
                  </button>
                  <div>
                    <p className="text-xs font-black text-sky-700 uppercase">{structure.congregations[loginCongFilter]?.name}</p>
                    <p className="text-xs text-gray-400">Selecione seu acesso</p>
                  </div>
                </div>

                {/* Congregation coordinator access (single entry) */}
                <button onClick={()=>setLoginFlow({type:"congregation",id:loginCongFilter, isCoord:true})}
                  className="w-full bg-indigo-600 text-white py-2.5 rounded-xl font-bold text-sm hover:bg-indigo-700 transition mb-3 flex justify-between items-center px-4">
                  <span>👤 Coordenador de Congregação</span>
                  <span className="text-indigo-300 text-xs">dashboard · rankings · gerenciar</span>
                </button>

                {/* Per-class teacher access */}
                <p className="text-xs font-black text-gray-400 uppercase tracking-widest mb-2">📚 Acesso por Turma (Professor)</p>
                <div className="space-y-1 max-h-48 overflow-y-auto">
                  {Object.entries(structure.classes)
                    .filter(([,c])=>c.congregationId===loginCongFilter)
                    .map(([classId,cls])=>(
                      <button key={classId} onClick={()=>setLoginFlow({type:"teacher",id:classId})}
                        className="w-full bg-emerald-50 text-emerald-800 py-2.5 px-4 rounded-lg hover:bg-emerald-100 transition text-sm font-medium text-left flex justify-between items-center group">
                        <span>📖 {cls.name}</span>
                        <span className="text-emerald-300 group-hover:translate-x-0.5 transition">›</span>
                      </button>
                    ))
                  }
                </div>
              </div>
            )}

            <button onClick={loadRecords} disabled={loading}
              className="w-full bg-gray-100 text-gray-600 py-2 rounded-xl flex items-center justify-center gap-2 hover:bg-gray-200 transition text-sm mt-4">
              <RefreshIcon spin={loading} />{loading?"Sincronizando...":"Atualizar Dados"}
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ── TEACHER VIEW ───────────────────────────────────────────────────────────
  if (session.role==="teacher") {
    const classId   = selectedClassId;
    const classData = structure.classes[classId];
    if (!classData) return <div className="p-8 text-center text-gray-500">Turma não encontrada. <button onClick={()=>setSession(null)} className="text-indigo-600 underline">Voltar</button></div>;
    const data    = getData(classId,currentDate);
    const recKey  = getKey(classId,currentDate);
    const isEdit  = editingKey===recKey;
    const isSaved = !!records[recKey];
    const cong    = structure.congregations[classData.congregationId];

    return (
      <div className="min-h-screen bg-gray-50 p-4">
        <div className="max-w-3xl mx-auto">
          <div className="bg-white rounded-xl shadow p-4 mb-4 flex items-center justify-between flex-wrap gap-2">
            <div>
              <p className="text-xs text-gray-400">{cong?.name}</p>
              <h1 className="text-xl font-black text-gray-800">{classData.name}</h1>
              <input type="date" value={currentDate} onChange={e=>setCurrentDate(e.target.value)} className="mt-2 px-3 py-2 border rounded-lg text-sm" />
              {isEdit  && <p className="text-xs text-blue-600 mt-1">✏️ Editando registro salvo</p>}
              {isSaved && !isEdit && <p className="text-xs text-green-600 mt-1">✅ Já salvo — clique Editar para alterar</p>}
            </div>
            <div className="flex gap-2 flex-wrap">
              <button onClick={()=>{setShowStudentModal(true);setEditingStudent(null);setStudentName("");}}
                className="px-3 py-2 bg-emerald-50 text-emerald-700 rounded-lg text-sm font-semibold hover:bg-emerald-100 flex items-center gap-1"><UsersIcon/>Alunos</button>
              {isSaved&&!isEdit && <button onClick={()=>setEditingKey(recKey)} className="px-3 py-2 bg-blue-50 text-blue-700 rounded-lg text-sm font-semibold hover:bg-blue-100 flex items-center gap-1"><EditIcon/>Editar</button>}
              {isSaved&&!isEdit && <button onClick={()=>deleteRecord(classId,currentDate)} className="px-3 py-2 bg-red-50 text-red-700 rounded-lg text-sm font-semibold hover:bg-red-100 flex items-center gap-1"><TrashIcon/>Apagar</button>}
              <button onClick={()=>{setSession(null);setEditingKey(null);}} className="px-3 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm font-semibold hover:bg-gray-200">Sair</button>
            </div>
          </div>
          {status && <div className="bg-indigo-50 border border-indigo-200 rounded-xl p-3 mb-4 text-center text-indigo-800 text-sm">{status}</div>}

          <div className="bg-white rounded-xl shadow p-5 mb-4">
            <h3 className="font-bold text-gray-800 mb-4">📋 Chamada — {classData.students.length} alunos</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {classData.students.map(s=>{
                const p=data.present.includes(s);
                return (
                  <button key={s} onClick={()=>togglePresence(classId,currentDate,s)}
                    className={`p-3 rounded-xl border-2 text-left text-sm font-medium transition ${p?"bg-emerald-50 border-emerald-400 text-emerald-800":"bg-gray-50 border-gray-200 text-gray-700"}`}>
                    <span className={`inline-block w-3 h-3 rounded-full mr-2 ${p?"bg-emerald-500":"bg-gray-300"}`}/>
                    {s}
                  </button>
                );
              })}
            </div>
            <p className="mt-4 text-sm text-gray-600">Presentes: <strong className="text-indigo-600 text-lg">{data.present.length}</strong>/{classData.students.length}</p>
          </div>

          <div className="grid grid-cols-2 gap-3 mb-4">
            {[["bibles","📖 Bíblias"],["magazines","📰 Revistas"],["visitors","👥 Visitantes"],["teachersAbsent","🚫 Prof. N. Escalados"]].map(([f,l])=>(
              <div key={f} className="bg-white rounded-xl shadow p-4">
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-wide mb-2">{l}</label>
                <input type="number" min="0" value={data[f]} onChange={e=>updateField(classId,currentDate,f,e.target.value)}
                  className="w-full px-3 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-indigo-400 text-lg font-bold" />
              </div>
            ))}
            {[["offerPix","💳 PIX (R$)"],["offerCash","💵 Dinheiro (R$)"]].map(([f,l])=>(
              <div key={f} className="bg-white rounded-xl shadow p-4">
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-wide mb-2">{l}</label>
                <input type="number" min="0" step="0.01" value={data[f]} onChange={e=>updateField(classId,currentDate,f,e.target.value)}
                  className="w-full px-3 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-indigo-400 text-lg font-bold" />
              </div>
            ))}
          </div>
          <div className="bg-white rounded-xl shadow p-4 mb-4">
            <label className="block text-xs font-bold text-gray-400 uppercase tracking-wide mb-2">📝 Observações</label>
            <textarea value={data.notes} onChange={e=>updateField(classId,currentDate,"notes",e.target.value)}
              className="w-full px-3 py-2 border-2 border-gray-200 rounded-lg h-20 resize-none focus:outline-none focus:border-indigo-400" placeholder="Observações..." />
          </div>
          <div className="bg-gradient-to-r from-emerald-500 to-teal-600 rounded-xl p-4 mb-4 text-white">
            <p className="text-sm opacity-80">Total Ofertas</p>
            <p className="text-4xl font-black">{fmtBRL((Number(data.offerPix)||0)+(Number(data.offerCash)||0))}</p>
          </div>
          <button onClick={()=>saveRecord(classId,currentDate)} disabled={loading}
            className="w-full bg-indigo-600 text-white py-4 rounded-xl font-black text-lg hover:bg-indigo-700 transition flex items-center justify-center gap-2 shadow-lg">
            <SaveIcon/>{loading?"Salvando...":(isEdit?"Atualizar":"Salvar Registro")}
          </button>
        </div>

        {showStudentModal && (
          <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50 backdrop-blur-sm">
            <div className="bg-white rounded-2xl shadow-2xl max-w-xl w-full p-6 max-h-[90vh] overflow-y-auto">
              <h3 className="text-xl font-black text-gray-800 mb-4">Alunos — {classData.name}</h3>
              <div className="mb-4 p-4 bg-indigo-50 rounded-xl flex gap-2">
                <input type="text" value={studentName} onChange={e=>setStudentName(e.target.value)} placeholder="Nome"
                  className="flex-1 px-3 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-indigo-400" />
                <button onClick={()=>{
                  if (!studentName.trim()) return;
                  if (editingStudent) {
                    setStructure(p=>({...p,classes:{...p.classes,[classId]:{...p.classes[classId],students:p.classes[classId].students.map(s=>s===editingStudent?studentName.trim():s)}}}));
                    setEditingStudent(null);
                  } else {
                    setStructure(p=>({...p,classes:{...p.classes,[classId]:{...p.classes[classId],students:[...p.classes[classId].students,studentName.trim()]}}}));
                  }
                  setStudentName("");
                }} className="px-4 py-2 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700 flex items-center gap-1">
                  <PlusIcon/>{editingStudent?"OK":"Add"}
                </button>
                {editingStudent && <button onClick={()=>{setEditingStudent(null);setStudentName("");}} className="px-3 py-2 bg-gray-200 rounded-lg">✕</button>}
              </div>
              <div className="space-y-2 mb-4">
                {classData.students.map(s=>(
                  <div key={s} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                    <span className="font-medium text-sm">{s}</span>
                    <div className="flex gap-2">
                      <button onClick={()=>{setEditingStudent(s);setStudentName(s);}} className="p-2 text-blue-600 hover:bg-blue-100 rounded-lg"><EditIcon/></button>
                      <button onClick={()=>{if(confirm("Remover?"))setStructure(p=>({...p,classes:{...p.classes,[classId]:{...p.classes[classId],students:p.classes[classId].students.filter(x=>x!==s)}}}));}} className="p-2 text-red-600 hover:bg-red-100 rounded-lg"><TrashIcon/></button>
                    </div>
                  </div>
                ))}
              </div>
              <button onClick={()=>setShowStudentModal(false)} className="w-full bg-gray-100 text-gray-700 py-3 rounded-xl font-semibold">Fechar</button>
            </div>
          </div>
        )}
      </div>
    );
  }

  // ── ADMIN / COORD VIEWS ────────────────────────────────────────────────────
  const tabs = [
    {key:"dashboard", label:"📊 Dashboard"},
    {key:"reports",   label:"📈 Relatórios"},
    {key:"rankings",  label:"🏆 Rankings"},
    ...(isCongRole ? [{key:"notifications", label:"🔔 Avisos", badge: myUnseenChanges.length}] : []),
    ...(canEdit ? [{key:"manage", label:"⚙️ Gerenciar"}] : []),
    ...(isSuper ? [{key:"passwords", label:"🔑 Senhas"}] : []),
  ];

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Top Nav */}
      <div className="bg-gradient-to-r from-slate-900 to-indigo-900 text-white px-4 py-3 flex items-center justify-between shadow-xl sticky top-0 z-30">
        <div className="flex items-center gap-3">
          <div className="text-indigo-300 hidden sm:block"><BookIcon/></div>
          <div>
            <h1 className="font-black text-base leading-tight">Sistema EBD</h1>
            <p className="text-indigo-300 text-xs truncate max-w-40">{navTitle}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <input type="date" value={currentDate} onChange={e=>setCurrentDate(e.target.value)}
            className="bg-white/10 text-white px-2 py-1.5 rounded-lg text-xs border border-white/20 focus:outline-none w-36" />
          <button onClick={loadRecords} disabled={loading} className="p-2 bg-white/10 hover:bg-white/20 rounded-lg transition"><RefreshIcon spin={loading}/></button>
          <button onClick={()=>{setSession(null);setNavSector(null);setNavCongregation(null);setLoginCongFilter(null);setLoginSectorFilter(null);}} className="px-3 py-1.5 bg-red-500/80 hover:bg-red-500 rounded-lg text-xs font-bold transition">Sair</button>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white border-b flex overflow-x-auto sticky top-14 z-20">
        {tabs.map(t=>(
          <button key={t.key} onClick={()=>setActiveTab(t.key)}
            className={`px-4 py-3 text-sm font-bold whitespace-nowrap border-b-2 transition flex items-center gap-1.5 ${activeTab===t.key?"border-indigo-600 text-indigo-700":"border-transparent text-gray-500 hover:text-gray-700"}`}>
            {t.label}
            {t.badge>0 && <NotifBadge count={t.badge}/>}
          </button>
        ))}
      </div>

      <div className="p-4 max-w-7xl mx-auto">
        {status && <div className="bg-indigo-50 border border-indigo-200 rounded-xl p-3 mb-4 text-center text-indigo-800 text-sm">{status}</div>}

        {/* ── NOTIFICATIONS TAB (congregation) ────────────────────────────── */}
        {activeTab==="notifications" && isCongRole && (
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-black text-gray-800 flex items-center gap-2"><BellIcon/>Avisos da Congregação</h2>
              {myUnseenChanges.length>0 && (
                <button onClick={()=>markChangelogSeen(session.id)} className="text-xs bg-indigo-100 text-indigo-700 px-3 py-1.5 rounded-lg font-semibold hover:bg-indigo-200">
                  Marcar tudo como lido
                </button>
              )}
            </div>
            {changelog.filter(c=>c.congId===session.id).length===0 ? (
              <div className="bg-white rounded-xl shadow p-8 text-center text-gray-400">
                <p className="text-4xl mb-3">🔔</p>
                <p>Nenhum aviso por enquanto.</p>
              </div>
            ) : (
              <div className="space-y-3">
                {changelog.filter(c=>c.congId===session.id).map(entry=>{
                  const isNew = !entry.seen.includes(session.id);
                  return (
                    <div key={entry.id} className={`bg-white rounded-xl shadow p-4 border-l-4 ${isNew?"border-indigo-500":"border-gray-200"}`}>
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="font-bold text-gray-800 text-sm">{entry.action}</p>
                          <p className="text-gray-600 text-sm mt-1">{entry.detail}</p>
                          <p className="text-xs text-gray-400 mt-2">
                            {new Date(entry.at).toLocaleDateString("pt-BR",{day:"2-digit",month:"long",year:"numeric",hour:"2-digit",minute:"2-digit"})}
                          </p>
                        </div>
                        {isNew && <span className="text-xs bg-indigo-500 text-white px-2 py-0.5 rounded-full font-bold flex-shrink-0">Novo</span>}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* ── DASHBOARD ───────────────────────────────────────────────────── */}
        {activeTab==="dashboard" && (
          <div>
            <Breadcrumb items={breadcrumbs}/>

            {/* Unseen change alert */}
            {isCongRole && myUnseenChanges.length>0 && (
              <div className="bg-amber-50 border border-amber-300 rounded-xl p-4 mb-4 flex items-center justify-between gap-3">
                <p className="text-amber-800 text-sm font-semibold">
                  🔔 Você tem {myUnseenChanges.length} novo(s) aviso(s) de alteração feita pelo coordenador.
                </p>
                <button onClick={()=>setActiveTab("notifications")} className="text-xs bg-amber-500 text-white px-3 py-1.5 rounded-lg font-bold hover:bg-amber-600">Ver</button>
              </div>
            )}

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-4">
              <StatCard label="Presentes"    value={viewTotals.present}           color="indigo"/>
              <StatCard label="Visitantes"   value={viewTotals.visitors}          color="sky"/>
              <StatCard label="Bíblias"      value={viewTotals.bibles}            color="amber"/>
              <StatCard label="Total Ofertas" value={fmtBRL(viewTotals.offerTotal)} color="emerald"/>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
              <StatCard label="PIX"          value={fmtBRL(viewTotals.offerPix)}  color="violet"/>
              <StatCard label="Dinheiro"     value={fmtBRL(viewTotals.offerCash)} color="rose"/>
              <StatCard label="Revistas"     value={viewTotals.magazines}         color="amber"/>
              <StatCard label="Prof. N. Esc." value={viewTotals.teachersAbsent}   color="rose"/>
            </div>

            {/* Sector drill-down (super/master) */}
            {(isSuper||isMaster) && !navSector && !navCongregation && (
              <div className="mb-6">
                <h2 className="text-lg font-black text-gray-800 mb-3 flex items-center gap-2"><LayersIcon/>Setores</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
                  {sectorTotals(currentDate).sort((a,b)=>b.present-a.present).map(sec=>(
                    <div key={sec.id} onClick={()=>setNavSector(sec.id)}
                      className="bg-white rounded-xl shadow p-4 cursor-pointer hover:shadow-md transition border-2 border-transparent hover:border-indigo-300 group">
                      <div className="flex justify-between mb-3">
                        <span className="font-black text-gray-800 group-hover:text-indigo-600">{sec.name}</span>
                        <ChevronRight/>
                      </div>
                      <div className="grid grid-cols-2 gap-2 text-xs">
                        <div className="bg-indigo-50 rounded-lg p-2"><p className="text-gray-400">Presentes</p><p className="font-black text-indigo-600 text-base">{sec.present}</p></div>
                        <div className="bg-emerald-50 rounded-lg p-2"><p className="text-gray-400">Ofertas</p><p className="font-black text-emerald-600 text-sm">{fmtBRL(sec.offerTotal)}</p></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Congregation drill-down */}
            {(navSector||isSectorRole) && !navCongregation && !isCongRole && (
              <div className="mb-6">
                <h2 className="text-lg font-black text-gray-800 mb-3 flex items-center gap-2"><BuildingIcon/>Congregações</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
                  {congregationTotals(currentDate,navSector||(isSectorRole?session.id:null)).sort((a,b)=>b.present-a.present).map(cong=>(
                    <div key={cong.id} onClick={()=>setNavCongregation(cong.id)}
                      className="bg-white rounded-xl shadow p-4 cursor-pointer hover:shadow-md transition border-2 border-transparent hover:border-sky-300 group">
                      <div className="flex justify-between mb-3">
                        <span className="font-black text-gray-800 group-hover:text-sky-600 text-sm">{cong.name}</span>
                        <ChevronRight/>
                      </div>
                      <div className="grid grid-cols-2 gap-2 text-xs">
                        <div className="bg-sky-50 rounded-lg p-2"><p className="text-gray-400">Presentes</p><p className="font-black text-sky-600 text-base">{cong.present}</p></div>
                        <div className="bg-emerald-50 rounded-lg p-2"><p className="text-gray-400">Ofertas</p><p className="font-black text-emerald-600 text-sm">{fmtBRL(cong.offerTotal)}</p></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Classes table */}
            {(navCongregation||isCongRole) && (
              <ClassTable
                classes={visibleClasses} records={records} structure={structure}
                currentDate={currentDate} canEdit={canEdit}
                onEdit={(classId)=>{setEditingKey(getKey(classId,currentDate));setSelectedClassId(classId);setSession(p=>({...p,_prevRole:p.role,role:"teacher"}));}}
                onDelete={(classId)=>deleteRecord(classId,currentDate)}
              />
            )}

            {/* General summary — scoped by role */}
            {!navCongregation && !isCongRole && (
              <div className="bg-white rounded-xl shadow p-5">
                <h2 className="text-lg font-black text-gray-800 mb-4">Resumo Estrutural</h2>
                {/* Super / Master: totais globais */}
                {(isSuper||isMaster) && (
                  <div className="grid grid-cols-3 gap-3">
                    <div className="bg-indigo-50 rounded-xl p-4 text-center"><p className="text-2xl font-black text-indigo-600">{Object.keys(structure.sectors).length}</p><p className="text-xs text-gray-500 mt-1">Setores</p></div>
                    <div className="bg-sky-50 rounded-xl p-4 text-center"><p className="text-2xl font-black text-sky-600">{Object.keys(structure.congregations).length}</p><p className="text-xs text-gray-500 mt-1">Congregações</p></div>
                    <div className="bg-emerald-50 rounded-xl p-4 text-center"><p className="text-2xl font-black text-emerald-600">{Object.keys(structure.classes).length}</p><p className="text-xs text-gray-500 mt-1">Turmas</p></div>
                  </div>
                )}
                {/* Sector coord: totals scoped to their sector */}
                {isSectorRole && (() => {
                  const myCongs   = Object.values(structure.congregations).filter(c=>c.sectorId===session.id);
                  const myClasses = Object.values(structure.classes).filter(c=>myCongs.some(cg=>cg===structure.congregations[c.congregationId]||Object.entries(structure.congregations).find(([id,cg])=>id===c.congregationId&&cg.sectorId===session.id)));
                  const congCount  = Object.entries(structure.congregations).filter(([,c])=>c.sectorId===session.id).length;
                  const classCount = Object.entries(structure.classes).filter(([,c])=>structure.congregations[c.congregationId]?.sectorId===session.id).length;
                  return (
                    <div className="grid grid-cols-2 gap-3">
                      <div className="bg-sky-50 rounded-xl p-4 text-center"><p className="text-2xl font-black text-sky-600">{congCount}</p><p className="text-xs text-gray-500 mt-1">Congregações no {session.name}</p></div>
                      <div className="bg-emerald-50 rounded-xl p-4 text-center"><p className="text-2xl font-black text-emerald-600">{classCount}</p><p className="text-xs text-gray-500 mt-1">Turmas no {session.name}</p></div>
                    </div>
                  );
                })()}
              </div>
            )}
          </div>
        )}

        {/* ── REPORTS ─────────────────────────────────────────────────────── */}
        {activeTab==="reports" && (
          <div>
            <h2 className="text-xl font-black text-gray-800 mb-6 flex items-center gap-2"><ChartIcon/>Relatórios & Gráficos</h2>

            <div className="bg-white rounded-xl shadow p-5 mb-6">
              <h3 className="font-bold text-gray-700 mb-4">📈 Presença — últimos 12 meses</h3>
              <ResponsiveContainer width="100%" height={260}>
                <LineChart data={monthlyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0"/>
                  <XAxis dataKey="name" tick={{fontSize:11}}/>
                  <YAxis tick={{fontSize:11}}/>
                  <Tooltip/>
                  <Legend/>
                  <Line type="monotone" dataKey="presentes" stroke="#6366f1" strokeWidth={3} dot={{fill:"#6366f1",r:4}} name="Presentes"/>
                  <Line type="monotone" dataKey="visitantes" stroke="#10b981" strokeWidth={2} dot={{fill:"#10b981",r:3}} name="Visitantes"/>
                </LineChart>
              </ResponsiveContainer>
            </div>

            <div className="bg-white rounded-xl shadow p-5 mb-6">
              <h3 className="font-bold text-gray-700 mb-4">📊 Comparativo — {new Date(currentDate+"T00:00:00").toLocaleDateString("pt-BR",{day:"2-digit",month:"long"})}</h3>
              <ResponsiveContainer width="100%" height={Math.max(220, classBarData.length*28)}>
                <BarChart data={classBarData} layout="vertical" margin={{left:90}}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0"/>
                  <XAxis type="number" tick={{fontSize:11}}/>
                  <YAxis type="category" dataKey="name" tick={{fontSize:10}} width={90}/>
                  <Tooltip/>
                  <Legend/>
                  <Bar dataKey="presentes" fill="#6366f1" name="Presentes" radius={[0,4,4,0]}/>
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
              <div className="bg-white rounded-xl shadow p-5">
                <h3 className="font-bold text-gray-700 mb-4">🥧 Distribuição de Ofertas</h3>
                {offerPieData.length>0 ? (
                  <ResponsiveContainer width="100%" height={240}>
                    <PieChart>
                      <Pie data={offerPieData} cx="50%" cy="50%" outerRadius={90} dataKey="value"
                        label={({name,percent})=>`${name} ${(percent*100).toFixed(0)}%`}>
                        {offerPieData.map((_,i)=><Cell key={i} fill={COLORS[i%COLORS.length]}/>)}
                      </Pie>
                      <Tooltip formatter={v=>fmtBRL(v)}/>
                    </PieChart>
                  </ResponsiveContainer>
                ) : <div className="flex items-center justify-center h-48 text-gray-400 text-sm">Sem dados de oferta para esta data</div>}
              </div>

              <div className="bg-white rounded-xl shadow p-5">
                <h3 className="font-bold text-gray-700 mb-4">📅 Evolução Mensal de Ofertas</h3>
                <ResponsiveContainer width="100%" height={240}>
                  <BarChart data={monthlyData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0"/>
                    <XAxis dataKey="name" tick={{fontSize:10}}/>
                    <YAxis tick={{fontSize:11}}/>
                    <Tooltip formatter={v=>fmtBRL(v)}/>
                    <Bar dataKey="ofertas" fill="#f59e0b" name="Ofertas" radius={[4,4,0,0]}/>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow p-5">
              <h3 className="font-bold text-gray-700 mb-4">📋 Resumo Mensal Consolidado</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead><tr className="border-b-2 border-gray-100">
                    {["Mês","Presentes","Visitantes","Ofertas"].map(h=>(
                      <th key={h} className="px-3 py-2 text-left text-xs font-bold text-gray-400 uppercase">{h}</th>
                    ))}
                  </tr></thead>
                  <tbody className="divide-y divide-gray-50">
                    {monthlyData.map(m=>(
                      <tr key={m.name} className="hover:bg-gray-50">
                        <td className="px-3 py-2 font-semibold">{m.name}</td>
                        <td className="px-3 py-2 font-bold text-indigo-600">{m.presentes}</td>
                        <td className="px-3 py-2">{m.visitantes}</td>
                        <td className="px-3 py-2 font-bold text-emerald-600">{fmtBRL(m.ofertas)}</td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot><tr className="bg-indigo-50 font-black">
                    <td className="px-3 py-2">TOTAL</td>
                    <td className="px-3 py-2 text-indigo-700">{monthlyData.reduce((a,m)=>a+m.presentes,0)}</td>
                    <td className="px-3 py-2">{monthlyData.reduce((a,m)=>a+m.visitantes,0)}</td>
                    <td className="px-3 py-2 text-emerald-700">{fmtBRL(monthlyData.reduce((a,m)=>a+m.ofertas,0))}</td>
                  </tr></tfoot>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ── RANKINGS ────────────────────────────────────────────────────── */}
        {activeTab==="rankings" && (
          <div>
            <h2 className="text-xl font-black text-gray-800 mb-2 flex items-center gap-2"><TrophyIcon/>Rankings</h2>
            <p className="text-gray-500 text-sm mb-6">{new Date(currentDate+"T00:00:00").toLocaleDateString("pt-BR",{weekday:"long",day:"2-digit",month:"long",year:"numeric"})}</p>

            {/* CONGREGATION VIEW: turmas first, then position in all congregations */}
            {isCongRole && (
              <>
                <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-3">📚 Suas Turmas — dia selecionado</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                  <RankingTable title="Maior Presença"    data={rankClasses} valueKey="present"    icon="👥"/>
                  <RankingTable title="Maior Arrecadação" data={rankClasses} valueKey="offerTotal" icon="💰" formatValue={fmtBRL}/>
                </div>

                <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-3">⛪ Congregações do Setor — dia selecionado</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                  <RankingTable title="Maior Presença"    data={congregationTotals(currentDate, structure.congregations[session.id]?.sectorId)} valueKey="present"    icon="👥"/>
                  <RankingTable title="Maior Arrecadação" data={congregationTotals(currentDate, structure.congregations[session.id]?.sectorId)} valueKey="offerTotal" icon="💰" formatValue={fmtBRL}/>
                </div>

                <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-3">🌐 Posição Geral — acumulado do mês</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <PositionRanking title="Ranking Geral — Presença"    data={monthCongTotals} myId={session.id} valueKey="present"    icon="👥"/>
                  <PositionRanking title="Ranking Geral — Arrecadação" data={monthCongTotals} myId={session.id} valueKey="offerTotal" icon="💰"/>
                </div>
              </>
            )}

            {/* SECTOR VIEW */}
            {isSectorRole && (
              <>
                <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-3">📚 Turmas do Setor</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                  <RankingTable title="Maior Presença"    data={rankClasses} valueKey="present"    icon="👥"/>
                  <RankingTable title="Maior Arrecadação" data={rankClasses} valueKey="offerTotal" icon="💰" formatValue={fmtBRL}/>
                </div>
                <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-3">⛪ Por Congregação</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <RankingTable title="Maior Presença"    data={rankCongs} valueKey="present"    icon="👥"/>
                  <RankingTable title="Maior Arrecadação" data={rankCongs} valueKey="offerTotal" icon="💰" formatValue={fmtBRL}/>
                </div>
              </>
            )}

            {/* SUPER / MASTER VIEW */}
            {(isSuper||isMaster) && (
              <>
                <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-3">🏛 Por Setor</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                  <RankingTable title="Maior Presença"    data={rankSectors} valueKey="present"    icon="👥"/>
                  <RankingTable title="Maior Arrecadação" data={rankSectors} valueKey="offerTotal" icon="💰" formatValue={fmtBRL}/>
                </div>
                <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-3">⛪ Por Congregação</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                  <RankingTable title="Maior Presença"    data={rankCongs} valueKey="present"    icon="👥"/>
                  <RankingTable title="Maior Arrecadação" data={rankCongs} valueKey="offerTotal" icon="💰" formatValue={fmtBRL}/>
                </div>
                <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-3">📚 Por Turma</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <RankingTable title="Maior Presença"    data={rankClasses} valueKey="present"    icon="👥"/>
                  <RankingTable title="Maior Arrecadação" data={rankClasses} valueKey="offerTotal" icon="💰" formatValue={fmtBRL}/>
                </div>
              </>
            )}
          </div>
        )}

        {/* ── MANAGE (coordinators) ────────────────────────────────────────── */}
        {activeTab==="manage" && canEdit && (
          <ManagePanel
            session={session} structure={structure} setStructure={setStructure}
            records={records} currentDate={currentDate}
            setEditingKey={setEditingKey} setSelectedClassId={setSelectedClassId}
            setSession={setSession} addChangelog={addChangelog}
            deleteRecord={deleteRecord}
          />
        )}

        {/* ── PASSWORDS (super only) ───────────────────────────────────────── */}
        {activeTab==="passwords" && isSuper && (
          <PasswordsPanel structure={structure}/>
        )}
      </div>
    </div>
  );
}

// ─── CLASS TABLE COMPONENT ────────────────────────────────────────────────────
function ClassTable({classes, records, structure, currentDate, canEdit, onEdit, onDelete}) {
  return (
    <div className="bg-white rounded-xl shadow p-5 mb-6">
      <h2 className="text-lg font-black text-gray-800 mb-4">
        Turmas — {new Date(currentDate+"T00:00:00").toLocaleDateString("pt-BR",{weekday:"long",day:"numeric",month:"long"})}
      </h2>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead><tr className="border-b-2 border-gray-100">
            {["Turma","Alunos","Presentes","Bíblias","Revistas","Visitantes","Ofertas","Prof.","Obs",...(canEdit?["Ações"]:[])].map(h=>(
              <th key={h} className="px-3 py-2 text-left text-xs font-bold text-gray-400 uppercase">{h}</th>
            ))}
          </tr></thead>
          <tbody className="divide-y divide-gray-50">
            {classes.map(([classId,cls])=>{
              const rKey=`${classId}_${currentDate}`;
              const rec=records[rKey];
              return (
                <tr key={classId} className={rec?"bg-emerald-50/50":"bg-white"}>
                  <td className="px-3 py-3 font-semibold text-gray-800">{cls.name}</td>
                  <td className="px-3 py-3 text-gray-400">{cls.students.length}</td>
                  <td className="px-3 py-3 font-bold">{rec?`${rec.present.length}/${cls.students.length}`:"-"}</td>
                  <td className="px-3 py-3">{rec?rec.bibles:"-"}</td>
                  <td className="px-3 py-3">{rec?rec.magazines:"-"}</td>
                  <td className="px-3 py-3">{rec?rec.visitors:"-"}</td>
                  <td className="px-3 py-3 font-bold text-emerald-600">{rec?`R$ ${((Number(rec.offerPix)||0)+(Number(rec.offerCash)||0)).toFixed(2)}`:"-"}</td>
                  <td className="px-3 py-3">{rec?rec.teachersAbsent:"-"}</td>
                  <td className="px-3 py-3 max-w-xs truncate text-gray-400">{rec?.notes||"-"}</td>
                  {canEdit && (
                    <td className="px-3 py-3">
                      {rec ? (
                        <div className="flex gap-1">
                          <button onClick={()=>onEdit(classId)} className="p-1.5 text-blue-600 hover:bg-blue-100 rounded-lg"><EditIcon/></button>
                          <button onClick={()=>onDelete(classId)} className="p-1.5 text-red-600 hover:bg-red-100 rounded-lg"><TrashIcon/></button>
                        </div>
                      ):<span className="text-gray-300">—</span>}
                    </td>
                  )}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ─── MANAGE PANEL ─────────────────────────────────────────────────────────────
function ManagePanel({session, structure, setStructure, records, currentDate, setEditingKey, setSelectedClassId, setSession, addChangelog, deleteRecord}) {
  const [tab, setTab] = useState("classes");
  const [form, setForm] = useState({});
  const [editing, setEditing] = useState(null);
  const [search, setSearch] = useState("");

  const isSuper   = session.role==="super";
  const isSCoord  = session.role==="sectorCoord";
  const isCCoord  = session.role==="congregationCoord";

  // What the user can manage (master is view-only, not here)
  const manageableSectors = isSuper
    ? Object.entries(structure.sectors)
    : isSCoord ? [[session.id, structure.sectors[session.id]]]
    : [];

  const manageableCongs = isSuper
    ? Object.entries(structure.congregations)
    : isSCoord ? Object.entries(structure.congregations).filter(([,c])=>c.sectorId===session.id)
    : isCCoord ? [[session.id, structure.congregations[session.id]]]
    : [];

  const manageableClasses = isSuper
    ? Object.entries(structure.classes)
    : isSCoord ? Object.entries(structure.classes).filter(([,c])=>manageableCongs.some(([id])=>id===c.congregationId))
    : isCCoord ? Object.entries(structure.classes).filter(([,c])=>c.congregationId===session.id)
    : [];

  const tabs = [
    {key:"classes",label:"📚 Turmas"},
    ...(isSCoord||isSuper ? [{key:"congregations",label:"⛪ Congregações"}] : []),
    ...(isSuper ? [{key:"sectors",label:"🏛 Setores"}] : []),
  ];

  const save = (type) => {
    if (!form.name?.trim()) { alert("Digite um nome!"); return; }
    const id = editing || (type.slice(0,3)+Date.now());
    const entry = type==="classes" ? {...form, students:form.students||[]} : {...form};
    setStructure(p=>({...p,[type]:{...p[type],[id]:entry}}));
    if (type==="congregations"||type==="classes") {
      const congId = type==="congregations"?id:form.congregationId;
      addChangelog(editing?"Estrutura editada":"Estrutura criada", congId,
        `${type==="classes"?"Turma":"Congregação"} "${form.name}" — por ${session.name}`);
    }
    setForm({}); setEditing(null);
    alert(editing?"Atualizado!":"Criado!");
  };

  const del = (type, id) => {
    if (!confirm("Excluir?")) return;
    if (type==="congregations") {
      addChangelog("Estrutura excluída", id, `Congregação "${structure.congregations[id]?.name}" excluída por ${session.name}`);
    }
    if (type==="classes") {
      const cls = structure.classes[id];
      addChangelog("Turma excluída", cls?.congregationId, `Turma "${cls?.name}" excluída por ${session.name}`);
    }
    setStructure(p=>{const n={...p,[type]:{...p[type]}};delete n[type][id];return n;});
  };

  const currentItems = tab==="sectors" ? manageableSectors : tab==="congregations" ? manageableCongs : manageableClasses;
  const filtered = currentItems.filter(([,item])=>!search||item.name?.toLowerCase().includes(search.toLowerCase()));

  return (
    <div>
      <h2 className="text-xl font-black text-gray-800 mb-4">⚙️ Gerenciar Estrutura</h2>
      <div className="flex gap-2 mb-4 flex-wrap">
        {tabs.map(t=>(
          <button key={t.key} onClick={()=>{setTab(t.key);setForm({});setEditing(null);}}
            className={`px-4 py-2 rounded-lg font-bold text-sm transition ${tab===t.key?"bg-indigo-600 text-white":"bg-white text-gray-600 hover:bg-gray-100"}`}>{t.label}</button>
        ))}
      </div>

      <div className="bg-white rounded-xl shadow p-5 mb-4">
        <h3 className="font-bold text-gray-700 mb-3">{editing?"Editar":"Novo"}</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
          <input placeholder="Nome" value={form.name||""} onChange={e=>setForm(p=>({...p,name:e.target.value}))}
            className="px-3 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-indigo-400"/>
          <input placeholder="Senha de acesso" value={form.password||""} onChange={e=>setForm(p=>({...p,password:e.target.value}))}
            className="px-3 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-indigo-400"/>
          {tab==="sectors" && (
            <input placeholder="Senha coordenador" value={form.coordPassword||""} onChange={e=>setForm(p=>({...p,coordPassword:e.target.value}))}
              className="px-3 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-indigo-400"/>
          )}
          {tab==="congregations" && (
            <>
              <select value={form.sectorId||""} onChange={e=>setForm(p=>({...p,sectorId:e.target.value}))}
                className="px-3 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-indigo-400">
                <option value="">— Setor —</option>
                {manageableSectors.map(([id,s])=><option key={id} value={id}>{s.name}</option>)}
              </select>
              <input placeholder="Senha coordenador" value={form.coordPassword||""} onChange={e=>setForm(p=>({...p,coordPassword:e.target.value}))}
                className="px-3 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-indigo-400"/>
            </>
          )}
          {tab==="classes" && (
            <select value={form.congregationId||""} onChange={e=>setForm(p=>({...p,congregationId:e.target.value}))}
              className="px-3 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-indigo-400">
              <option value="">— Congregação —</option>
              {manageableCongs.map(([id,c])=><option key={id} value={id}>{c.name}</option>)}
            </select>
          )}
        </div>
        <div className="flex gap-2">
          <button onClick={()=>save(tab)} className="px-5 py-2 bg-indigo-600 text-white rounded-lg font-bold hover:bg-indigo-700">{editing?"Atualizar":"Criar"}</button>
          {editing && <button onClick={()=>{setEditing(null);setForm({});}} className="px-4 py-2 bg-gray-100 rounded-lg font-semibold">Cancelar</button>}
        </div>
      </div>

      <div className="bg-white rounded-xl shadow p-5">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-bold text-gray-700">Lista ({filtered.length})</h3>
          <input type="text" placeholder="Filtrar..." value={search} onChange={e=>setSearch(e.target.value)}
            className="px-3 py-1.5 border-2 border-gray-200 rounded-lg text-sm focus:outline-none focus:border-indigo-400 w-40"/>
        </div>
        <div className="space-y-2 max-h-96 overflow-y-auto">
          {filtered.map(([id,item])=>(
            <div key={id} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
              <div>
                <span className="font-semibold text-gray-800 text-sm">{item.name}</span>
                {item.sectorId && <span className="text-xs text-gray-400 ml-2">• {structure.sectors[item.sectorId]?.name}</span>}
                {item.congregationId && <span className="text-xs text-gray-400 ml-2">• {structure.congregations[item.congregationId]?.name}</span>}
              </div>
              <div className="flex gap-2">
                <button onClick={()=>{setEditing(id);setForm(item);}} className="p-2 text-blue-600 hover:bg-blue-100 rounded-lg"><EditIcon/></button>
                <button onClick={()=>del(tab,id)} className="p-2 text-red-600 hover:bg-red-100 rounded-lg"><TrashIcon/></button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── PASSWORDS PANEL (super only) ─────────────────────────────────────────────
function PasswordsPanel({structure}) {
  const [search, setSearch] = useState("");
  const [view, setView] = useState("cong"); // "cong" | "classes"
  const [expandCong, setExpandCong] = useState(null);

  const bySector = Object.entries(structure.sectors).map(([secId,sec])=>{
    const congs = Object.entries(structure.congregations)
      .filter(([,c])=>c.sectorId===secId)
      .filter(([,c])=>!search||c.name.toLowerCase().includes(search.toLowerCase()));
    return {secId, sec, congs};
  }).filter(s=>s.congs.length>0);

  const classesForCong = (congId) => Object.entries(structure.classes).filter(([,c])=>c.congregationId===congId);

  return (
    <div>
      <h2 className="text-xl font-black text-gray-800 mb-2 flex items-center gap-2"><KeyIcon/>Painel de Senhas</h2>
      <p className="text-gray-500 text-sm mb-4">Visível apenas para o Super Master.</p>

      <div className="flex items-center gap-3 mb-4 flex-wrap">
        <input type="text" placeholder="🔍 Buscar congregação..." value={search} onChange={e=>setSearch(e.target.value)}
          className="flex-1 px-4 py-2 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-indigo-400 text-sm min-w-40"/>
        <div className="flex gap-1">
          {[["cong","⛪ Congregações"],["classes","📚 Turmas"]].map(([k,l])=>(
            <button key={k} onClick={()=>setView(k)}
              className={`px-3 py-2 rounded-xl text-xs font-bold transition ${view===k?"bg-indigo-600 text-white":"bg-gray-100 text-gray-700 hover:bg-gray-200"}`}>{l}</button>
          ))}
        </div>
      </div>

      {/* Sector passwords */}
      <div className="bg-white rounded-xl shadow p-5 mb-4">
        <h3 className="font-bold text-gray-700 mb-3">🏛 Senhas dos Setores</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
          {Object.entries(structure.sectors).map(([id,s])=>(
            <div key={id} className="bg-violet-50 rounded-lg p-3">
              <p className="font-bold text-violet-800 text-sm">{s.name}</p>
              <p className="text-xs text-gray-500 mt-1">Acesso: <code className="bg-white px-1 rounded font-mono">{s.password}</code></p>
              <p className="text-xs text-gray-500">Coord.: <code className="bg-white px-1 rounded font-mono">{s.coordPassword}</code></p>
            </div>
          ))}
        </div>
      </div>

      {/* Congregation passwords */}
      {view==="cong" && bySector.map(({secId,sec,congs})=>(
        <div key={secId} className="bg-white rounded-xl shadow p-5 mb-4">
          <h3 className="font-bold text-gray-700 mb-3">⛪ {sec.name}</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead><tr className="border-b-2 border-gray-100">
                <th className="px-3 py-2 text-left text-xs font-bold text-gray-400 uppercase">Congregação</th>
                <th className="px-3 py-2 text-left text-xs font-bold text-gray-400 uppercase">Senha Acesso</th>
                <th className="px-3 py-2 text-left text-xs font-bold text-gray-400 uppercase">Senha Coord.</th>
              </tr></thead>
              <tbody className="divide-y divide-gray-50">
                {congs.map(([id,c])=>(
                  <tr key={id} className="hover:bg-gray-50">
                    <td className="px-3 py-2 font-medium text-gray-800">{c.name}</td>
                    <td className="px-3 py-2"><code className="bg-gray-100 px-2 py-0.5 rounded text-xs font-mono">{c.password}</code></td>
                    <td className="px-3 py-2"><code className="bg-indigo-50 px-2 py-0.5 rounded text-xs font-mono text-indigo-700">{c.coordPassword}</code></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ))}

      {/* Class (teacher) passwords grouped by congregation */}
      {view==="classes" && bySector.map(({secId,sec,congs})=>(
        <div key={secId} className="bg-white rounded-xl shadow p-5 mb-4">
          <h3 className="font-bold text-gray-700 mb-3">📚 {sec.name}</h3>
          <div className="space-y-2">
            {congs.map(([congId,c])=>{
              const classes = classesForCong(congId);
              const open = expandCong===congId;
              return (
                <div key={congId} className="border border-gray-100 rounded-xl overflow-hidden">
                  <button onClick={()=>setExpandCong(open?null:congId)}
                    className="w-full flex items-center justify-between px-4 py-2.5 bg-sky-50 hover:bg-sky-100 transition text-left">
                    <span className="font-semibold text-sky-800 text-sm">⛪ {c.name}</span>
                    <span className="text-sky-400 text-sm">{open?"▲":"▼"}</span>
                  </button>
                  {open && (
                    <table className="w-full text-sm">
                      <thead><tr className="border-b border-gray-100 bg-gray-50">
                        <th className="px-4 py-1.5 text-left text-xs font-bold text-gray-400 uppercase">Turma</th>
                        <th className="px-4 py-1.5 text-left text-xs font-bold text-gray-400 uppercase">Senha Professor</th>
                      </tr></thead>
                      <tbody className="divide-y divide-gray-50">
                        {classes.map(([classId,cls])=>(
                          <tr key={classId} className="hover:bg-gray-50">
                            <td className="px-4 py-2 font-medium text-gray-800">📖 {cls.name}</td>
                            <td className="px-4 py-2"><code className="bg-emerald-50 px-2 py-0.5 rounded text-xs font-mono text-emerald-700">{cls.password}</code></td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
