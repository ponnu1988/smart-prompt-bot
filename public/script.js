async function compare() {
  const task = document.getElementById("task").value;

  const res = await fetch("/compare", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ task })
  });

  const data = await res.json();

  document.getElementById("basic").innerText = data.basic_output || "No output";
  document.getElementById("advanced").innerText = data.advanced_output || "No output";
}
