export interface QuizQuestion {
  id: string;
  topic: string;
  question: string;
  code?: string;
  options: { id: string; label: string }[];
  correctOptionId: string;
}

export const QUIZ_PASS_THRESHOLD = 6;
export const QUIZ_TOTAL = 8;

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: "q1",
    topic: "React Query",
    question:
      "Tras un useMutation exitoso que crea una orden, la lista de órdenes (useQuery({ queryKey: ['orders'] })) no refleja el cambio. ¿Cuál es la forma correcta de actualizar la UI?",
    options: [
      { id: "a", label: "Llamar setOrders([...orders, newOrder]) en onSuccess." },
      { id: "b", label: "Hacer window.location.reload() para forzar refetch." },
      {
        id: "c",
        label:
          "Llamar queryClient.invalidateQueries({ queryKey: ['orders'] }) en onSuccess.",
      },
      {
        id: "d",
        label:
          "Configurar refetchOnWindowFocus: true globalmente en el QueryClient.",
      },
    ],
    correctOptionId: "c",
  },
  {
    id: "q2",
    topic: "Supabase RLS",
    question:
      "En la tabla notes(user_id uuid, content text), ¿qué policy garantiza que un usuario autenticado sólo pueda LEER sus propias notas?",
    options: [
      {
        id: "a",
        label:
          "CREATE POLICY x ON notes FOR SELECT TO authenticated USING (true);",
      },
      {
        id: "b",
        label:
          "CREATE POLICY x ON notes FOR SELECT TO authenticated USING (auth.uid() = user_id);",
      },
      {
        id: "c",
        label:
          "CREATE POLICY x ON notes FOR ALL TO public WITH CHECK (auth.uid() = user_id);",
      },
      {
        id: "d",
        label:
          "RLS no aplica a SELECT, sólo a INSERT/UPDATE/DELETE.",
      },
    ],
    correctOptionId: "b",
  },
  {
    id: "q3",
    topic: "TypeScript",
    question:
      "Dado type Result = { ok: true; data: User } | { ok: false; error: string }, ¿cuál línea compila y es type-safe?",
    options: [
      { id: "a", label: "if (r.ok) console.log(r.error);" },
      {
        id: "b",
        label: "if (r.ok) console.log(r.data); else console.log(r.error);",
      },
      { id: "c", label: "console.log(r.data ?? r.error);" },
      { id: "d", label: "if (!r.error) console.log(r.data);" },
    ],
    correctOptionId: "b",
  },
  {
    id: "q4",
    topic: "PostgreSQL",
    question:
      "Una query corre lenta: SELECT * FROM users WHERE lower(email) = $1. ¿Qué index acelera el caso?",
    options: [
      { id: "a", label: "CREATE INDEX ON users (email);" },
      { id: "b", label: "CREATE INDEX ON users (lower(email));" },
      { id: "c", label: "CREATE UNIQUE INDEX ON users (email);" },
      {
        id: "d",
        label:
          "Postgres usa el index sobre email automáticamente, sin importar lower().",
      },
    ],
    correctOptionId: "b",
  },
  {
    id: "q5",
    topic: "React",
    question:
      "Mirá este efecto. ¿Qué pasa al ejecutarse en un componente con const [count, setCount] = useState(0)?",
    code: `useEffect(() => {
  const id = setInterval(() => {
    setCount(count + 1);
  }, 1000);
  return () => clearInterval(id);
}, []);`,
    options: [
      { id: "a", label: "Funciona perfecto, count incrementa cada segundo." },
      {
        id: "b",
        label:
          "count queda en 1 para siempre porque el closure capturó el valor inicial.",
      },
      {
        id: "c",
        label:
          "Tira un error de hooks por dependencia faltante en runtime.",
      },
      { id: "d", label: "setCount no funciona dentro de setInterval." },
    ],
    correctOptionId: "b",
  },
  {
    id: "q6",
    topic: "Edge Functions",
    question:
      "Una edge function de Supabase (Deno) necesita borrar filas saltándose RLS. ¿Cuál es la forma correcta?",
    options: [
      {
        id: "a",
        label: "Crear el cliente con el anon key del frontend.",
      },
      {
        id: "b",
        label:
          "Crear el cliente con SUPABASE_SERVICE_ROLE_KEY leído desde Deno.env.get(...) dentro de la edge function.",
      },
      {
        id: "c",
        label: "Mandar el service role key desde el frontend en un header.",
      },
      {
        id: "d",
        label:
          "Hacer un fetch directo a /rest/v1/... sin autenticación.",
      },
    ],
    correctOptionId: "b",
  },
  {
    id: "q7",
    topic: "Async / JS",
    question:
      "Tres await fetch(...) independientes corriendo en serie tardan 3s cada uno (9s total). ¿Cómo bajamos a ~3s?",
    options: [
      { id: "a", label: "Usar setTimeout en lugar de await." },
      {
        id: "b",
        label:
          "Envolver en Promise.all([fetch1(), fetch2(), fetch3()]) con un solo await.",
      },
      { id: "c", label: "Cambiar a fetchSync para que corran en paralelo." },
      { id: "d", label: "No se puede; fetch siempre es secuencial en JS." },
    ],
    correctOptionId: "b",
  },
  {
    id: "q8",
    topic: "Tailwind / cn()",
    question:
      'Tenés <Button className="px-4" /> y el componente Button hace cn("px-2 py-2", className) internamente (cn = clsx + tailwind-merge). ¿Qué padding final aplica?',
    options: [
      { id: "a", label: "px-2 py-2 — las clases del componente ganan." },
      {
        id: "b",
        label:
          "px-4 py-2 — la clase del padre sobreescribe gracias a tailwind-merge.",
      },
      {
        id: "c",
        label: "Ambas se aplican y rompe el layout (conflict de Tailwind).",
      },
      { id: "d", label: "Tira un error de Tailwind en build." },
    ],
    correctOptionId: "b",
  },
];
