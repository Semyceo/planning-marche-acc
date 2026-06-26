import { LOT_KEYS, type AppState, type Company, type Lot, type LotKey, type Operation, type OperationStatus, type User } from "@/types";
import { LOT_META } from "@/lib/constants";
import { nowISO, toISO } from "@/lib/dates";

// ============================================================
// Utilisateurs — 1 manager + 5 chargés d'opérations
// ============================================================

export const SEED_USERS: User[] = [
  {
    id: "user_manager",
    firstName: "Sophie",
    lastName: "Martin",
    role: "manager",
    email: "sophie.martin@aphp.fr",
    phone: "01 42 49 95 00",
    avatarColor: "from-primary-500 to-primary-700",
    initials: "SM",
  },
  {
    id: "user_co_1",
    firstName: "Thomas",
    lastName: "Leroy",
    role: "co",
    email: "thomas.leroy@aphp.fr",
    phone: "01 42 49 95 11",
    avatarColor: "from-cta-500 to-cta-700",
    initials: "TL",
  },
  {
    id: "user_co_2",
    firstName: "Marie",
    lastName: "Dupont",
    role: "co",
    email: "marie.dupont@aphp.fr",
    phone: "01 42 49 95 12",
    avatarColor: "from-violet-500 to-violet-700",
    initials: "MD",
  },
  {
    id: "user_co_3",
    firstName: "Julien",
    lastName: "Bernard",
    role: "co",
    email: "julien.bernard@aphp.fr",
    phone: "01 42 49 95 13",
    avatarColor: "from-amber-500 to-amber-700",
    initials: "JB",
  },
  {
    id: "user_co_4",
    firstName: "Camille",
    lastName: "Rousseau",
    role: "co",
    email: "camille.rousseau@aphp.fr",
    phone: "01 42 49 95 14",
    avatarColor: "from-rose-500 to-rose-700",
    initials: "CR",
  },
  {
    id: "user_co_5",
    firstName: "Nicolas",
    lastName: "Petit",
    role: "co",
    email: "nicolas.petit@aphp.fr",
    phone: "01 42 49 95 15",
    avatarColor: "from-sky-500 to-sky-700",
    initials: "NP",
  },
];

// ============================================================
// Lots
// ============================================================

export const SEED_LOTS: Lot[] = LOT_KEYS.map((key) => ({
  key,
  label: LOT_META[key].label,
  color: LOT_META[key].color,
  icon: LOT_META[key].icon,
}));

// ============================================================
// Entreprises (titulaire + substitut par lot)
// ============================================================

const COMPANY_NAMES: Record<LotKey, { titulaire: string; substitut: string }> = {
  maconnerie: { titulaire: "Bâtiment Pro Île-de-France", substitut: "Maçonnerie Saint-Denis" },
  platrerie: { titulaire: "Plâtrerie Moderne Paris", substitut: "Cloisons & Plâtrerie 93" },
  plomberie: { titulaire: "Hydraulique Hospitalière SA", substitut: "Plomberie Médicale IDF" },
  electricite: { titulaire: "Électricité Santé Plus", substitut: "Câblage Pro Paris" },
  cvc: { titulaire: "Climatisation Hôpitaux IDF", substitut: "Ventilation & Chauffage 75" },
  peinture: { titulaire: "Peintures Hospitalières", substitut: "Revêtements Pro Paris" },
  menuiserie: { titulaire: "Menuiserie Bâtiment Santé", substitut: "Bois & Agencement IDF" },
  sols: { titulaire: "Revêtements Sols Pro", substitut: "Carrelage & Sols Médicaux" },
};

function buildCompanies(): Company[] {
  const companies: Company[] = [];
  LOT_KEYS.forEach((lotKey, lotIdx) => {
    const names = COMPANY_NAMES[lotKey];
    companies.push(
      {
        id: `company_${lotKey}_tit`,
        name: names.titulaire,
        lotKey,
        contactName: `Responsable ${names.titulaire.split(" ")[0]}`,
        contactPhone: `01 4${lotIdx} 00 00 0${lotIdx + 1}`,
        contactEmail: `contact@${lotKey}-titulaire.fr`,
        isTitulaire: true,
      },
      {
        id: `company_${lotKey}_sub`,
        name: names.substitut,
        lotKey,
        contactName: `Responsable ${names.substitut.split(" ")[0]}`,
        contactPhone: `01 4${lotIdx} 00 00 1${lotIdx + 1}`,
        contactEmail: `contact@${lotKey}-substitut.fr`,
        isTitulaire: false,
      }
    );
  });
  return companies;
}

export const SEED_COMPANIES = buildCompanies();

// ============================================================
// Bâtiments, étages, services
// ============================================================

export const SEED_BUILDINGS = [
  { id: "bld_pav_a", name: "Pavillon A", code: "PAV-A" },
  { id: "bld_pav_b", name: "Pavillon B", code: "PAV-B" },
  { id: "bld_pav_c", name: "Pavillon C", code: "PAV-C" },
  { id: "bld_bloc", name: "Bloc opératoire", code: "BLOC" },
  { id: "bld_urg", name: "Urgences", code: "URG" },
];

export const SEED_FLOORS = [
  { id: "fl_ss", buildingId: "bld_pav_a", label: "Sous-sol" },
  { id: "fl_rdc_a", buildingId: "bld_pav_a", label: "RDC" },
  { id: "fl_r1_a", buildingId: "bld_pav_a", label: "R+1" },
  { id: "fl_r2_a", buildingId: "bld_pav_a", label: "R+2" },
  { id: "fl_rdc_b", buildingId: "bld_pav_b", label: "RDC" },
  { id: "fl_r1_b", buildingId: "bld_pav_b", label: "R+1" },
  { id: "fl_r2_b", buildingId: "bld_pav_b", label: "R+2" },
  { id: "fl_rdc_c", buildingId: "bld_pav_c", label: "RDC" },
  { id: "fl_r1_c", buildingId: "bld_pav_c", label: "R+1" },
  { id: "fl_rdc_bloc", buildingId: "bld_bloc", label: "RDC" },
  { id: "fl_r1_bloc", buildingId: "bld_bloc", label: "R+1" },
  { id: "fl_rdc_urg", buildingId: "bld_urg", label: "RDC" },
  { id: "fl_r1_urg", buildingId: "bld_urg", label: "R+1" },
];

export const SEED_SERVICES = [
  { id: "svc_rea", label: "Réanimation" },
  { id: "svc_chir_a", label: "Chirurgie A" },
  { id: "svc_chir_b", label: "Chirurgie B" },
  { id: "svc_cardio", label: "Cardiologie" },
  { id: "svc_urg", label: "Urgences" },
  { id: "svc_radio", label: "Radiologie" },
  { id: "svc_lab", label: "Laboratoire" },
  { id: "svc_hosp", label: "Hospitalisation" },
  { id: "svc_acc", label: "Accueil" },
  { id: "svc_couloir", label: "Circulation / Couloirs" },
];

// ============================================================
// Opérations démo (35 opérations variées)
// ============================================================

interface OpTemplate {
  ref: string;
  title: string;
  description: string;
  status: OperationStatus;
  coIdx: number;
  buildingIdx: number;
  floorIdx: number;
  serviceIdx: number;
  detail: string;
  start: string;
  end: string;
  lots: LotKey[];
  poNumber?: string;
}

const OP_TEMPLATES: OpTemplate[] = [
  { ref: "ACC-2026-001", title: "Réfection cloison chambre 204", description: "Démolition et reconstruction cloison placo hydrofuge", status: "active", coIdx: 0, buildingIdx: 0, floorIdx: 2, serviceIdx: 7, detail: "Chambre 204", start: "2026-06-06", end: "2026-06-10", lots: ["platrerie", "peinture"] },
  { ref: "ACC-2026-002", title: "Remplacement radiateurs aile B", description: "Dépose et pose de radiateurs basse température", status: "planned", coIdx: 1, buildingIdx: 1, floorIdx: 4, serviceIdx: 7, detail: "Couloir est", start: "2026-07-01", end: "2026-07-05", lots: ["cvc", "plomberie"] },
  { ref: "ACC-2026-003", title: "Mise aux normes électrique bloc", description: "Renforcement tableaux électriques salles opératoires", status: "active", coIdx: 2, buildingIdx: 3, floorIdx: 9, serviceIdx: 1, detail: "Salle 3", start: "2026-06-08", end: "2026-06-22", lots: ["electricite"] },
  { ref: "ACC-2026-004", title: "Réparation fuite urgences", description: "Intervention urgente sur canalisation principale", status: "paused", coIdx: 3, buildingIdx: 4, floorIdx: 11, serviceIdx: 4, detail: "Local technique", start: "2026-06-10", end: "2026-06-12", lots: ["plomberie"] },
  { ref: "ACC-2026-005", title: "Ravalement façade Pavillon A", description: "Travaux de maçonnerie et étanchéité façade nord", status: "draft", coIdx: 4, buildingIdx: 0, floorIdx: 0, serviceIdx: 9, detail: "Façade nord", start: "2026-08-03", end: "2026-08-28", lots: ["maconnerie", "peinture"] },
  { ref: "ACC-2026-006", title: "Pose sol vinyle cardiologie", description: "Dépose ancien sol et pose revêtement PVC médical", status: "planned", coIdx: 0, buildingIdx: 2, floorIdx: 7, serviceIdx: 3, detail: "Unité de soins", start: "2026-07-07", end: "2026-07-12", lots: ["sols", "peinture"] },
  { ref: "ACC-2026-007", title: "Menuiserie portes coulissantes", description: "Remplacement portes coulissantes couloir chirurgie", status: "active", coIdx: 1, buildingIdx: 1, floorIdx: 5, serviceIdx: 1, detail: "Couloir principal", start: "2026-06-15", end: "2026-06-19", lots: ["menuiserie"] },
  { ref: "ACC-2026-008", title: "Ventilation salle réanimation", description: "Mise à niveau système VMC et gaines", status: "planned", coIdx: 2, buildingIdx: 0, floorIdx: 3, serviceIdx: 0, detail: "Salle 1", start: "2026-07-14", end: "2026-07-23", lots: ["cvc", "electricite"] },
  { ref: "ACC-2026-009", title: "Peinture hall accueil Pavillon C", description: "Rafraîchissement peinture murs et plafonds", status: "draft", coIdx: 3, buildingIdx: 2, floorIdx: 7, serviceIdx: 8, detail: "Hall principal", start: "2026-08-10", end: "2026-08-14", lots: ["peinture", "platrerie"] },
  { ref: "ACC-2026-010", title: "Ouverture trémie ascenseur", description: "Création trémie pour modernisation ascenseur", status: "active", coIdx: 4, buildingIdx: 0, floorIdx: 1, serviceIdx: 9, detail: "Cage ascenseur", start: "2026-06-12", end: "2026-06-18", lots: ["maconnerie", "electricite", "menuiserie"] },
  { ref: "ACC-2026-011", title: "Réfection sanitaires R+1", description: "Rénovation complète bloc sanitaires personnel", status: "planned", coIdx: 0, buildingIdx: 1, floorIdx: 5, serviceIdx: 9, detail: "Sanitaires R+1", start: "2026-07-03", end: "2026-07-10", lots: ["plomberie", "platrerie", "sols", "peinture"] },
  { ref: "ACC-2026-012", title: "Éclairage secours urgences", description: "Installation BAES et mise aux normes éclairage", status: "active", coIdx: 1, buildingIdx: 4, floorIdx: 11, serviceIdx: 4, detail: "Tout le service", start: "2026-06-18", end: "2026-06-24", lots: ["electricite"] },
  { ref: "ACC-2026-013", title: "Isolation phonique chambres", description: "Renforcement isolation cloisons chambres patient", status: "draft", coIdx: 2, buildingIdx: 0, floorIdx: 2, serviceIdx: 7, detail: "Chambres 201-210", start: "2026-08-03", end: "2026-08-14", lots: ["platrerie"] },
  { ref: "ACC-2026-014", title: "Chaudière groupe Pavillon B", description: "Remplacement brûleur et maintenance chaudière", status: "paused", coIdx: 3, buildingIdx: 1, floorIdx: 4, serviceIdx: 9, detail: "Local chaudière", start: "2026-06-06", end: "2026-06-09", lots: ["cvc"] },
  { ref: "ACC-2026-015", title: "Carrelage salle de soins", description: "Pose carrelage antidérapant salle de soins", status: "planned", coIdx: 4, buildingIdx: 3, floorIdx: 10, serviceIdx: 2, detail: "Salle de préparation", start: "2026-07-17", end: "2026-07-21", lots: ["sols"] },
  { ref: "ACC-2026-016", title: "Réfection toiture terrasse", description: "Étanchéité et réparation garde-corps terrasse", status: "draft", coIdx: 0, buildingIdx: 2, floorIdx: 8, serviceIdx: 9, detail: "Terrasse R+1", start: "2026-08-10", end: "2026-08-25", lots: ["maconnerie"] },
  { ref: "ACC-2026-017", title: "Portes coupe-feu laboratoire", description: "Remplacement 4 portes coupe-feu CF 1h", status: "active", coIdx: 1, buildingIdx: 0, floorIdx: 1, serviceIdx: 6, detail: "Entrée labo", start: "2026-06-22", end: "2026-06-26", lots: ["menuiserie", "peinture"] },
  { ref: "ACC-2026-018", title: "Réseau eau glacée bloc", description: "Extension réseau eau glacée nouvelle salle", status: "planned", coIdx: 2, buildingIdx: 3, floorIdx: 9, serviceIdx: 2, detail: "Salle 5", start: "2026-07-24", end: "2026-08-05", lots: ["cvc", "plomberie"] },
  { ref: "ACC-2026-019", title: "Peinture couloirs RDC Pavillon A", description: "Peinture acrylique lessivable couloirs", status: "active", coIdx: 3, buildingIdx: 0, floorIdx: 1, serviceIdx: 9, detail: "Couloirs RDC", start: "2026-06-01", end: "2026-06-30", lots: ["peinture"] },
  { ref: "ACC-2026-020", title: "Faux plafond radiologie", description: "Dépose et pose faux plafond démontable", status: "draft", coIdx: 4, buildingIdx: 1, floorIdx: 4, serviceIdx: 5, detail: "Salle IRM", start: "2026-08-17", end: "2026-08-21", lots: ["platrerie", "electricite"] },
  { ref: "ACC-2026-021", title: "Mise à la terre équipements", description: "Renforcement mise à la terre appareils médicaux", status: "planned", coIdx: 0, buildingIdx: 0, floorIdx: 3, serviceIdx: 0, detail: "Réanimation", start: "2026-07-05", end: "2026-07-07", lots: ["electricite"] },
  { ref: "ACC-2026-022", title: "Démolition cloison bureau", description: "Démolition cloison pour agrandissement bureau CO", status: "active", coIdx: 1, buildingIdx: 2, floorIdx: 7, serviceIdx: 8, detail: "Bureau 12", start: "2026-06-23", end: "2026-06-27", lots: ["maconnerie", "platrerie"] },
  { ref: "ACC-2026-023", title: "Robinetterie points d'eau", description: "Remplacement robinets et mitigeurs 15 points", status: "paused", coIdx: 2, buildingIdx: 4, floorIdx: 12, serviceIdx: 4, detail: "Points d'eau R+1", start: "2026-06-14", end: "2026-06-16", lots: ["plomberie"] },
  { ref: "ACC-2026-024", title: "Sol caoutchouc salle sport", description: "Pose sol caoutchouc salle rééducation", status: "draft", coIdx: 3, buildingIdx: 1, floorIdx: 6, serviceIdx: 7, detail: "Salle rééducation", start: "2026-08-24", end: "2026-08-28", lots: ["sols"] },
  { ref: "ACC-2026-025", title: "Cloison amovible salle réunion", description: "Installation cloison amovible acoustique", status: "planned", coIdx: 4, buildingIdx: 0, floorIdx: 1, serviceIdx: 8, detail: "Salle réunion", start: "2026-07-12", end: "2026-07-14", lots: ["menuiserie", "platrerie"] },
  { ref: "ACC-2026-026", title: "Désenfumage escalier B", description: "Mise aux normes système désenfumage", status: "active", coIdx: 0, buildingIdx: 1, floorIdx: 4, serviceIdx: 9, detail: "Escalier principal", start: "2026-06-16", end: "2026-06-25", lots: ["cvc", "electricite"] },
  { ref: "ACC-2026-027", title: "Réparation fissures façade", description: "Reprise fissures et joints façade est", status: "planned", coIdx: 1, buildingIdx: 2, floorIdx: 7, serviceIdx: 9, detail: "Façade est", start: "2026-07-19", end: "2026-07-26", lots: ["maconnerie", "peinture"] },
  { ref: "ACC-2026-028", title: "Éclairage LED couloirs bloc", description: "Remplacement luminaires fluorescents par LED", status: "draft", coIdx: 2, buildingIdx: 3, floorIdx: 10, serviceIdx: 1, detail: "Couloirs bloc", start: "2026-08-03", end: "2026-08-07", lots: ["electricite"] },
  { ref: "ACC-2026-029", title: "Canalisations eaux usées", description: "Remplacement tronçon canalisation PVC", status: "active", coIdx: 3, buildingIdx: 0, floorIdx: 0, serviceIdx: 9, detail: "Sous-sol technique", start: "2026-06-03", end: "2026-06-12", lots: ["plomberie", "maconnerie"] },
  { ref: "ACC-2026-030", title: "Peinture chambres Pavillon B", description: "Rafraîchissement 12 chambres patients", status: "planned", coIdx: 4, buildingIdx: 1, floorIdx: 5, serviceIdx: 7, detail: "Chambres 301-312", start: "2026-07-24", end: "2026-08-03", lots: ["peinture", "platrerie"] },
  { ref: "ACC-2026-031", title: "Ventilation cuisine hospitalière", description: "Installation hotte et extraction cuisine", status: "draft", coIdx: 0, buildingIdx: 0, floorIdx: 0, serviceIdx: 9, detail: "Cuisine centrale", start: "2026-08-10", end: "2026-08-15", lots: ["cvc"] },
  { ref: "ACC-2026-032", title: "Menuiserie fenêtres Pavillon C", description: "Remplacement 8 fenêtres double vitrage", status: "paused", coIdx: 1, buildingIdx: 2, floorIdx: 8, serviceIdx: 7, detail: "Aile sud", start: "2026-06-20", end: "2026-06-27", lots: ["menuiserie"] },
  { ref: "ACC-2026-033", title: "Sol résine local stérilisation", description: "Pose sol résine époxy local stérilisation", status: "active", coIdx: 2, buildingIdx: 3, floorIdx: 9, serviceIdx: 2, detail: "Local stérilisation", start: "2026-06-17", end: "2026-06-22", lots: ["sols", "peinture"] },
  { ref: "ACC-2026-034", title: "Gaine technique électrique", description: "Création gaine technique pour câblage", status: "planned", coIdx: 3, buildingIdx: 4, floorIdx: 11, serviceIdx: 4, detail: "Gaine nord", start: "2026-07-17", end: "2026-07-20", lots: ["electricite", "platrerie"] },
  { ref: "ACC-2026-035", title: "Réfection accès handicapés", description: "Création rampe et élargissement portes", status: "draft", coIdx: 4, buildingIdx: 4, floorIdx: 11, serviceIdx: 8, detail: "Entrée principale", start: "2026-08-17", end: "2026-08-22", lots: ["maconnerie", "menuiserie", "sols"] },
];

const CO_IDS = ["user_co_1", "user_co_2", "user_co_3", "user_co_4", "user_co_5"];

function buildOperations(): Operation[] {
  return OP_TEMPLATES.map((tpl, idx) => {
    const coId = CO_IDS[tpl.coIdx];
    const building = SEED_BUILDINGS[tpl.buildingIdx];
    const floor = SEED_FLOORS[tpl.floorIdx];
    const service = SEED_SERVICES[tpl.serviceIdx];
    const globalStart = toISO(tpl.start, "08:00");
    const globalEnd = toISO(tpl.end, "17:00");
    const createdAt = toISO("2026-05-15", "09:00");
    const hasCustomDates = idx % 5 === 0 && tpl.lots.length > 1;

    const lots = tpl.lots.map((lotKey, lotIdx) => {
      const company = SEED_COMPANIES.find((c) => c.lotKey === lotKey && c.isTitulaire)!;
      const custom = hasCustomDates && lotIdx > 0;
      const lotStart = custom
        ? toISO(
            new Date(new Date(tpl.start).getTime() + lotIdx * 86400000).toISOString().slice(0, 10),
            "08:00"
          )
        : globalStart;
      const lotEnd = custom
        ? toISO(
            new Date(new Date(tpl.end).getTime() + lotIdx * 86400000).toISOString().slice(0, 10),
            "17:00"
          )
        : globalEnd;
      return {
        lotKey,
        companyId: company.id,
        description: lotIdx === 0 ? "" : `Travaux spécifiques lot ${LOT_META[lotKey].label}`,
        startDate: lotStart,
        endDate: lotEnd,
        hasCustomDates: custom,
      };
    });

    return {
      id: `op_${idx + 1}`,
      reference: tpl.ref,
      title: tpl.title,
      description: tpl.description,
      status: tpl.status,
      coId,
      location: {
        buildingId: building.id,
        floorId: floor.id,
        serviceId: service.id,
        detail: tpl.detail,
      },
      globalStartDate: globalStart,
      globalEndDate: globalEnd,
      lots,
      poNumber: tpl.poNumber ?? `BC-2026-${String(idx + 1).padStart(4, "0")}`,
      notes: idx % 7 === 0 ? "Coordination avec le service requise avant intervention." : undefined,
      createdAt,
      updatedAt: nowISO(),
      createdBy: coId,
      statusHistory: [
        { status: "draft" as OperationStatus, at: createdAt, by: coId },
        ...(tpl.status !== "draft"
          ? [{ status: tpl.status, at: globalStart, by: coId }]
          : []),
      ],
    };
  });
}

export const SEED_OPERATIONS = buildOperations();

export function generateSeedData(): Omit<AppState, "currentUserId"> {
  return {
    users: SEED_USERS,
    lots: SEED_LOTS,
    companies: SEED_COMPANIES,
    buildings: SEED_BUILDINGS,
    floors: SEED_FLOORS,
    services: SEED_SERVICES,
    operations: SEED_OPERATIONS,
    seededAt: nowISO(),
  };
}
