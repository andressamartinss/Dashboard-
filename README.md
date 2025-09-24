# Realtime Dashboard (Demo)

Arquivos incluídos:
- index.html — página principal (usa CDN: Tailwind, Chart.js, Dexie)
- app.js — lógica do dashboard e simulação de dados em tempo real
- db.js — wrapper simples para Dexie (IndexedDB)
- README.md — este arquivo

Como executar:
1. Extraia o ZIP.
2. Rode um servidor estático local (recomendado). Exemplo com Python 3:
   ```
   python -m http.server 8000
   ```
   e abra `http://localhost:8000` no navegador.
3. O dashboard irá simular dados em tempo real e salvá-los no IndexedDB do navegador.

Obs:
- Este é um exemplo demo. Para conectar a uma fonte real em tempo real, substitua a função `emitSimulatedPoint` por um listener de WebSocket / SSE que chame `addDataPoint`.
