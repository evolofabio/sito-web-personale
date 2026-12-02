# Report GSC + GA4 lead — 2 dicembre 2026

**Proprietà:** evolodigitalstudio.it  
**Fonti:** `docs/gsc-2026-12-02/` · `docs/ga4-lead-panoramica-2026-12-02.csv`  
**GSC:** ultimi 3 mesi (filtro export) ≈ 31 ago – 30 nov 2026 · Web  
**GA4 lead:** 2 nov – 1 dic 2026  

Nessun numero inventato.

---

## 1. Sintesi

| Metrica | Valore |
|---------|--------|
| Clic GSC (Grafico 3 mesi) | **4** |
| Impressioni GSC | **424** |
| CTR | **~0,9%** |
| Clic Italia | 4 / 392 impr |
| Utenti attivi GA4 (periodo lead) | **7** |
| Lead qualificati / convertiti | **0 / 0** |
| Eventi chiave (conversioni) | **vuoto** |

**Lettura:** a novembre le **impressioni sono schizzate** (336 nel solo mese) mentre i clic restano 1. Gli hub nuovi **compaiono** in GSC (POS, software, ecommerce, articoli). Il collo di bottiglia non è più “zero presenza”: è **ranking medio-basso + CTR + zero lead misurati**.

---

## 2. Andamento mensile (Grafico)

| Mese | Clic | Impressioni | CTR |
|------|-----:|------------:|-----|
| ago 2026 (dal 31) | 0 | 3 | 0% |
| set 2026 | 2 | 57 | 3,51% |
| ott 2026 | 1 | 28 | 3,57% |
| **nov 2026** | **1** | **336** | **0,30%** |

Novembre = effetto post-publish/indicizzazione hub: più visibilità, ancora pochissimi clic.

---

## 3. Pagine (estratto)

### Con clic
| Pagina | Clic | Impr. | CTR | Pos. |
|--------|-----:|------:|-----|------|
| `/` | 2 | 74 | 2,7% | 4,76 |
| `/chi-sono.html` | 1 | 17 | 5,88% | 4,12 |
| `/realizzazione-siti-web.html` | 1 | 7 | 14,29% | 7,14 |

### Priorità (impr. alte o pos. buona, 0 clic)
| Pagina | Impr. | Pos. | Nota |
|--------|------:|------|------|
| `/sito-web-cosenza-calabria.html` | 73 | 86,6 | Volume locale, ranking debole |
| `/manutenzione-sito-web.html` | 53 | 64,3 | Intent commerciale, fuori top |
| `/come-far-trovare-sito-su-google.html` | 35 | 33,4 | Mid-tail |
| `/pos-per-negozi-e-attivita.html` | 25 | 32,4 | Hub POS verticale |
| `/creazione-siti-web-vibo-valentia.html` | 22 | 13,6 | Locale, migliorabile |
| `/confronto-commissioni-pos.html` | 16 | **6,5** | ⚠️ CTR: già in zona top |
| `/soluzioni-pos.html` | 15 | 12,1 | Hub nuovo, prima pagina debole |
| `/ecommerce.html` | 14 | 64,3 | Indietro |
| `/quanto-costa-sito-web.html` | 10 | **6,3** | ⚠️ ancora 0 clic |
| `/software-su-misura.html` | 2 | **5,5** | Segnale precoce buono |
| `/manutenzione-wordpress-piano-vs-spot.html` | 2 | **5** | Segnale precoce |

**Assenti / quasi assenti:** `limitless-lifestyle` (publish 27/11, troppo recente), `consulenza-seo`.

---

## 4. Query (top per impressioni)

Quasi tutte a pos. 60–95, 0 clic. Intent reale:

- plugin / WordPress su misura  
- manutenzione sito/siti web  
- creazione/sviluppo siti web Calabria / Cosenza / Vibo  
- ecommerce custom, POS negozio / commissioni  

Segnale positivo: la domanda commerciale e locale **esiste**; manca la posizione.

---

## 5. GA4 — Generazione di lead (2 nov – 1 dic)

| Voce | Valore |
|------|--------|
| Nuovi utenti (somma giorni ≠0) | 5 |
| Utenti di ritorno (giorni ≠0) | 4 |
| Lead qualificati | **0** |
| Lead convertiti | **0** |
| Eventi chiave | vuoto |
| Canali first-user | Organic Social 3 · Direct 1 · Organic Search 1 |
| Utenti attivi | 7 |

**Conclusione lead:** nel mese post-hub non risultano conversioni lead in questa panoramica. Verificare ancora in GA4 che `generazione_lead` sia evento chiave; allineare anche inbox Web3Forms (lead reali vs tracking).

---

## 6. Confronto vs baseline 31/10 (YTD)

| | Baseline YTD (gen–ott) | Ora (ultimi 3 mesi) |
|--|------------------------|---------------------|
| Impressioni | 311 | **424** (di cui 336 a novembre) |
| Clic | 15 | **4** (finestra diversa: 3 mesi, non YTD) |
| Hub POS/software/ecommerce | assenti | **presenti** |
| Lead GA4 | non in report | **0** in panoramica lead |

Non confrontare 15 vs 4 come “calo”: periodi diversi. Il dato nuovo utile è il **picco impr. novembre** e l’ingresso hub.

---

## 7. Azioni (dal dato)

1. **CTR immediato:** `confronto-commissioni-pos` (pos ~6,5) e `quanto-costa` (pos ~6,3) — title/meta ancora più concreti.  
2. **Locale:** rafforzare `sito-web-cosenza` e `creazione-siti-web-vibo` (impr. alte / pos. migliorabile).  
3. **Manutenzione:** `manutenzione-sito-web` ha volume ma pos ~64 — contenuti + link interni da hub manutenzione.  
4. **POS:** `soluzioni-pos` + `pos-per-negozi` stanno entrando; continuare link interni e GSC.  
5. **GA4:** conferma conversione `generazione_lead` + check inbox nello stesso periodo.  
6. **Prossimo export:** ultimi **28 giorni** a fine dicembre (effetto Limitless + CTR).
