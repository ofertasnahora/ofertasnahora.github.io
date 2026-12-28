// Painel de teste: só aparece quando o endereço tem utm_content começando com "qa_". Visitante comum nunca carrega este arquivo.
(() => {
  const caixa = document.createElement("div");
  caixa.style.cssText = "position:fixed;left:8px;right:8px;bottom:8px;z-index:9999;background:#111;color:#fff;font:15px/1.5 system-ui;padding:12px 14px;border-radius:12px;pointer-events:none;white-space:pre-line";
  document.body.append(caixa);
  const inicio = new Date();
  const eventos = { PageView: 0, Lead: 0 };
  let toques = 0, chega = "testando...";
  const ver = (lista) => { for (const r of lista) if (/facebook\.com\/tr/.test(r.name)) { const m = r.name.match(/[?&]ev=(\w+)/); if (m && m[1] in eventos) eventos[m[1]]++; } };
  try { new PerformanceObserver((l) => ver(l.getEntries())).observe({ type: "resource", buffered: true }); } catch (e) {}
  fetch("https://www.facebook.com/tr/?id=0", { mode: "no-cors" }).then(() => { chega = "SIM"; }).catch(() => { chega = "NÃO (bloqueado)"; });
  for (const b of document.querySelectorAll("[data-entrar]")) b.addEventListener("click", () => { toques++; });
  const nome = async () => { try { if (navigator.brave && await navigator.brave.isBrave()) return "brave"; } catch (e) {} return navegadorDe(navigator.userAgent); };
  let navegador = "";
  nome().then((n) => { navegador = n; });
  setInterval(() => {
    caixa.textContent = "TESTE " + inicio.toLocaleString("pt-BR") +
      "\nAparelho: " + plataformaDe(navigator.userAgent) + " | Navegador: " + navegador +
      "\nCódigo da Meta carregou: " + (window.fbq && fbq.callMethod ? "SIM" : "NÃO") +
      "\nEndereço da Meta responde: " + chega +
      "\nVisitas enviadas: " + (chega === "SIM" ? eventos.PageView : 0) + " | Leads enviados: " + (chega === "SIM" ? eventos.Lead : 0) +
      "\nToques no botão: " + toques;
  }, 500);
})();
