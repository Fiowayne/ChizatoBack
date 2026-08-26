/**
 * Smoke test de la API — ejecutar con el backend corriendo:
 *   node scripts/smoke-test.js
 */
const BASE = process.env.API_URL || "http://localhost:5000";

async function request(method, path, body, token) {
  const headers = { "Content-Type": "application/json" };
  if (token) headers.Authorization = `Bearer ${token}`;
  const res = await fetch(`${BASE}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json().catch(() => ({}));
  return { status: res.status, data };
}

const results = [];

function pass(name) {
  results.push({ name, ok: true });
  console.log(`✅ ${name}`);
}

function fail(name, detail) {
  results.push({ name, ok: false, detail });
  console.log(`❌ ${name} — ${detail}`);
}

async function run() {
  console.log(`\nSmoke test → ${BASE}\n`);

  // 1. Raíz API
  const root = await fetch(`${BASE}/`);
  if (root.ok) pass("GET / responde");
  else fail("GET / responde", root.status);

  // 2. 404 global
  const notFound = await request("GET", "/api/ruta-inexistente");
  if (notFound.status === 404 && notFound.data.message) {
    pass("404 global en ruta inexistente");
  } else {
    fail("404 global", `status ${notFound.status}`);
  }

  // 3. Login admin
  const login = await request("POST", "/api/users/login", {
    email: "chizato@gmail.com",
    password: "1234",
  });
  let adminToken = null;
  if (login.status === 200 && login.data.token) {
    pass("Login admin");
    adminToken = login.data.token;
  } else {
    fail("Login admin", login.data.message || login.status);
  }

  // 4. Listar productos (público)
  const products = await request("GET", "/api/products");
  if (products.status === 200 && Array.isArray(products.data)) {
    pass(`GET /api/products (${products.data.length} productos)`);
  } else {
    fail("GET /api/products", products.status);
  }

  // 5. Rutas admin protegidas
  if (adminToken) {
    const users = await request("GET", "/api/users", null, adminToken);
    if (users.status === 200) pass("GET /api/users (admin)");
    else fail("GET /api/users (admin)", users.status);

    const noToken = await request("GET", "/api/users");
    if (noToken.status === 401) pass("GET /api/users sin token → 401");
    else fail("GET /api/users sin token", `status ${noToken.status}`);
  }

  // 6. Registro validación
  const badRegister = await request("POST", "/api/users/register", {
    name: "Test",
    email: "invalido",
    password: "123",
  });
  if (badRegister.status === 400) pass("Registro inválido → 400");
  else fail("Registro inválido", `status ${badRegister.status}`);

  const failed = results.filter((r) => !r.ok);
  console.log(`\n--- Resultado: ${results.length - failed.length}/${results.length} OK ---\n`);
  process.exit(failed.length ? 1 : 0);
}

run().catch((err) => {
  console.error("Error ejecutando smoke test:", err.message);
  console.error("¿Está el backend corriendo en", BASE, "?");
  process.exit(1);
});
