import { createServer } from "node:http";

const equipe = [
  { atelierId: "A01", nom: "Salma" },
  { atelierId: "A02", nom: "Yassine" },
  { atelierId: "A03", nom: "Imane" },
];

createServer((req, res) => {
  const ok = req.url === "/intervenants";
  res.writeHead(ok ? 200 : 404, {
    "Content-Type": "application/json",
    "Access-Control-Allow-Origin": "*",
  });
  setTimeout(() => {
    res.end(JSON.stringify(ok ? equipe : { error: "Not found" }));
  }, 800);
}).listen(4000, "127.0.0.1");