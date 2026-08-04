
const BASE_URL = "http://localhost:3000";

export async function get() {
  const response = await fetch(`${BASE_URL}/jobs`);
  return response.json();
}

// Кори навро илова мекунад
export async function post(job) {
  const response = await fetch(`${BASE_URL}/jobs`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(job),
  });
  return response.json();
}

// Кореро аз рӧи id таҷрир мекунад
export async function edit(id, newData) {
  const response = await fetch(`${BASE_URL}/jobs/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(newData),
  });
  return response.json();
}

// Кореро аз рӧи id ҳазф мекунад
// (номаш "del" аст, чун "delete" калимаи захиравист)
export async function del(id) {
  await fetch(`${BASE_URL}/jobs/${id}`, {
    method: "DELETE",
  });
}
