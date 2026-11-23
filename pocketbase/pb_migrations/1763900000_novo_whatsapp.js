/// <reference path="../pb_data/types.d.ts" />

// Troca o WhatsApp para +55 48 8428-9855.
// Só altera se ainda estiver com o número antigo (não sobrescreve edições feitas no painel).
migrate((app) => {
  const regs = app.findRecordsByFilter("configuracoes", "whatsapp = '5549991181131'", "", 0, 0);
  for (const r of regs) {
    r.set("whatsapp", "554884289855");
    app.save(r);
  }
}, (app) => {
  const regs = app.findRecordsByFilter("configuracoes", "whatsapp = '554884289855'", "", 0, 0);
  for (const r of regs) {
    r.set("whatsapp", "5549991181131");
    app.save(r);
  }
});
