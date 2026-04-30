export interface ProblemCase {
  id: "problem_one" | "problem_two";
  title: string;
  errorMessage: string;
  affectedUrl: string;
  stack: string;
  context: string;
  prompt: string;
  minLength: number;
}

export const PROBLEM_CASES: ProblemCase[] = [
  {
    id: "problem_one",
    title: "Problema 1 — RangeError: Maximum call stack size exceeded",
    errorMessage: "RangeError: Maximum call stack size exceeded.",
    affectedUrl:
      "https://clientes.tryugcstudio.com/orders/:id  y también  /chat",
    stack: `@
@
@
al@
Zk@
al@
Zk@
al@
Zk@
al@
Zk@
al@
Zk@
... (50+ frames repetidos al → Zk → al → Zk)`,
    context: `Stack: Vite + React 18 + TypeScript + React Query 5 (staleTime: 2s, refetchOnWindowFocus: false) + Supabase.

Síntoma: usuarios en Chrome iOS (CriOS 26) reportan que la app se traba o tira RangeError: Maximum call stack size exceeded en /orders/:id y /chat. El stack en producción está minificado y sólo muestra recursión profunda con frames repetidos al → Zk → al → Zk → ... (50+ niveles), todos del bundle vendor de React.

Detalle clave del producto: existe un PomodoroProvider montado en cada uno de los 8 layouts globales (admin, creator, seller, manager, csm, finance, coach, closer-manager). Internamente:
  - corre un setInterval(tick, 250ms) mientras está montado,
  - escucha eventos de storage para sincronizar estado entre tabs,
  - hace un useQuery a la tabla pomodoro_settings cada vez que monta.

El error aparece también en páginas que no tienen nada que ver con Pomodoro (como /chat, /orders/:id).`,
    prompt:
      "¿Cuál es tu hipótesis de la causa raíz? ¿Qué pasos seguirías para confirmarla? ¿Qué fix propondrías y qué riesgos tiene? (No tenés acceso al código todavía — escribí cómo razonarías.)",
    minLength: 80,
  },
  {
    id: "problem_two",
    title: "Problema 2 — ReferenceError: jobs is not defined",
    errorMessage: "ReferenceError: jobs is not defined",
    affectedUrl: "https://clientes.tryugcstudio.com/orders/:orderId",
    stack: `ReferenceError: jobs is not defined
    at gr (https://clientes.tryugcstudio.com/assets/OrderDetail-CH58HR-r.js:4:43383)
    at jo (https://clientes.tryugcstudio.com/assets/vendor-Ba6T5nLE.js:30:16959)
    at Vi (https://clientes.tryugcstudio.com/assets/vendor-Ba6T5nLE.js:32:3134)
    at Ec (https://clientes.tryugcstudio.com/assets/vendor-Ba6T5nLE.js:32:44485)
    at wc (https://clientes.tryugcstudio.com/assets/vendor-Ba6T5nLE.js:32:39513)
    ... (frames de React reconciler)`,
    context: `La página OrderDetail (en /orders/:orderId) crashea con ReferenceError: jobs is not defined. 24 hits combinados en distintos clientes en las últimas 48hs.

Contexto del release: el bug aparece sólo después del último deploy. Esa PR refactorizó el hook useOrderJobs que carga las video jobs de la orden:
  - Antes:   const { jobs, isLoading } = useOrderJobs(orderId);
  - Después: const { videoJobs, isLoading } = useOrderJobs(orderId);

Se renombró deliberadamente el array de retorno de jobs a videoJobs para alinear con el nombre de la tabla (video_jobs en Postgres).

La plataforma usa TypeScript con strict: false (sin chequeo de noImplicitAny ni strictNullChecks), Vite + React 18, ESLint configurado pero sin react/jsx-no-undef habilitado en CI.`,
    prompt:
      "Sin acceso al código todavía: ¿cuál es probablemente la causa exacta? ¿Qué pasos seguirías para confirmarlo y arreglarlo? ¿Qué cambio en el proceso del equipo evitaría que esto vuelva a pasar?",
    minLength: 80,
  },
];
