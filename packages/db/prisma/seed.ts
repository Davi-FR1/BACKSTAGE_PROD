import {
  Department,
  PermissionScope,
  PermissionTier,
  PrismaClient,
} from "@prisma/client";

const prisma = new PrismaClient();

type RoleSeed = {
  slug: string;
  name: string;
  tier: PermissionTier;
  scope: PermissionScope;
  defaultDepartment: Department | null;
  description: string;
};

const ROLES: RoleSeed[] = [
  // Administração geral — acesso total
  {
    slug: "director",
    name: "Diretor",
    tier: PermissionTier.PRODUCTION_ADMIN,
    scope: PermissionScope.PRODUCTION_FULL,
    defaultDepartment: Department.DIRECTION,
    description: "Acesso total à produção",
  },
  {
    slug: "executive_producer",
    name: "Produtor Executivo",
    tier: PermissionTier.PRODUCTION_ADMIN,
    scope: PermissionScope.PRODUCTION_FULL,
    defaultDepartment: Department.PRODUCTION,
    description: "Acesso total à produção",
  },
  {
    slug: "producer",
    name: "Produtor",
    tier: PermissionTier.PRODUCTION_ADMIN,
    scope: PermissionScope.PRODUCTION_FULL,
    defaultDepartment: Department.PRODUCTION,
    description: "Acesso total à produção",
  },

  // Heads — RW na área, leitura nas demais
  {
    slug: "art_director",
    name: "Diretor de Arte",
    tier: PermissionTier.DEPARTMENT_HEAD,
    scope: PermissionScope.DEPARTMENT_READ_ALL,
    defaultDepartment: Department.ART,
    description: "Acesso completo à área de Arte; leitura nas demais",
  },
  {
    slug: "dp",
    name: "Diretor de Fotografia",
    tier: PermissionTier.DEPARTMENT_HEAD,
    scope: PermissionScope.DEPARTMENT_READ_ALL,
    defaultDepartment: Department.PHOTOGRAPHY,
    description: "Acesso completo à Fotografia; leitura nas demais",
  },
  {
    slug: "sound_director",
    name: "Diretor de Som",
    tier: PermissionTier.DEPARTMENT_HEAD,
    scope: PermissionScope.DEPARTMENT_READ_ALL,
    defaultDepartment: Department.SOUND,
    description: "Acesso completo ao Som; leitura nas demais",
  },
  {
    slug: "casting_director",
    name: "Diretor de Elenco",
    tier: PermissionTier.DEPARTMENT_HEAD,
    scope: PermissionScope.DEPARTMENT_READ_ALL,
    defaultDepartment: Department.CASTING,
    description: "Acesso completo ao Elenco; leitura nas demais",
  },
  {
    slug: "screenwriter",
    name: "Roteirista",
    tier: PermissionTier.DEPARTMENT_HEAD,
    scope: PermissionScope.DEPARTMENT_READ_ALL,
    defaultDepartment: Department.DIRECTION,
    description: "Acesso completo ao roteiro; leitura nas demais",
  },
  {
    slug: "production_director",
    name: "Diretor de Produção",
    tier: PermissionTier.DEPARTMENT_HEAD,
    scope: PermissionScope.DEPARTMENT_READ_ALL,
    defaultDepartment: Department.PRODUCTION,
    description: "Acesso completo à Produção; leitura nas demais",
  },

  // Equipe técnica — apenas a própria área
  {
    slug: "assistant",
    name: "Assistente",
    tier: PermissionTier.DEPARTMENT_MEMBER,
    scope: PermissionScope.DEPARTMENT_ONLY,
    defaultDepartment: Department.PRODUCTION,
    description: "Acesso apenas à própria área",
  },
  {
    slug: "script_supervisor",
    name: "Contra-regra",
    tier: PermissionTier.DEPARTMENT_MEMBER,
    scope: PermissionScope.DEPARTMENT_ONLY,
    defaultDepartment: Department.DIRECTION,
    description: "Acesso à área de direção/roteiro; exceções no pacote permissions",
  },
  {
    slug: "costume",
    name: "Figurinista",
    tier: PermissionTier.DEPARTMENT_MEMBER,
    scope: PermissionScope.DEPARTMENT_ONLY,
    defaultDepartment: Department.WARDROBE,
    description: "Acesso apenas à própria área",
  },
  {
    slug: "designer",
    name: "Cenógrafo",
    tier: PermissionTier.DEPARTMENT_MEMBER,
    scope: PermissionScope.DEPARTMENT_ONLY,
    defaultDepartment: Department.ART,
    description: "Acesso apenas à própria área",
  },
  {
    slug: "makeup",
    name: "Maquiador",
    tier: PermissionTier.DEPARTMENT_MEMBER,
    scope: PermissionScope.DEPARTMENT_ONLY,
    defaultDepartment: Department.MAKEUP,
    description: "Acesso apenas à própria área",
  },
  {
    slug: "technician",
    name: "Técnico",
    tier: PermissionTier.DEPARTMENT_MEMBER,
    scope: PermissionScope.DEPARTMENT_ONLY,
    defaultDepartment: Department.PRODUCTION,
    description: "Acesso apenas à própria área",
  },
  {
    slug: "operator",
    name: "Operador",
    tier: PermissionTier.DEPARTMENT_MEMBER,
    scope: PermissionScope.DEPARTMENT_ONLY,
    defaultDepartment: Department.PHOTOGRAPHY,
    description: "Acesso apenas à própria área",
  },

  // Elenco — escopo restrito
  {
    slug: "actor",
    name: "Ator",
    tier: PermissionTier.CAST_LIMITED,
    scope: PermissionScope.CAST_SELF,
    defaultDepartment: Department.CASTING,
    description: "Cronograma, cenas próprias, chamadas e referências de personagem",
  },
  {
    slug: "extra",
    name: "Figurante",
    tier: PermissionTier.CAST_LIMITED,
    scope: PermissionScope.CAST_SELF,
    defaultDepartment: Department.CASTING,
    description: "Cronograma, cenas próprias e chamadas",
  },
];

async function main() {
  console.log("Seeding roles…");

  for (const role of ROLES) {
    await prisma.role.upsert({
      where: { slug: role.slug },
      update: {
        name: role.name,
        tier: role.tier,
        scope: role.scope,
        defaultDepartment: role.defaultDepartment,
        description: role.description,
      },
      create: role,
    });
  }

  const count = await prisma.role.count();
  console.log(`Done. ${count} roles in catalog.`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
