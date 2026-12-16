/* =========================================================================
   SALVAMENTO DAS RESPOSTAS DO QUIZ PAGO
   Antes (falha silenciosa): se o banco recusava, a tela dizia "registradas"
   mesmo assim e a cliente, que já pagou, perdia o resultado sem saber.
   Agora o resultado do salvamento decide o que a tela mostra.
   ========================================================================= */

const MENSAGEM_LIMITE =
  "Você já fez o quiz 3 vezes nos últimos 30 dias. O seu resultado mais recente continua guardado e você poderá refazer de novo quando completar os 30 dias.";
const MENSAGEM_FALHA =
  "Não conseguimos guardar as suas respostas agora, mas nada se perdeu. Clique em tentar de novo; se continuar, fale com a Lamirrer.";

async function salvarResposta(cliente, linha) {
  try {
    const { error } = await cliente.from("quiz_pago_respostas").insert(linha);
    if (!error) return { ok: true };
    const limite = error.code === "P0001" && /limite_tentativas/.test(error.message || "");
    return limite
      ? { ok: false, tipo: "limite", mensagem: MENSAGEM_LIMITE }
      : { ok: false, tipo: "falha", mensagem: MENSAGEM_FALHA, detalhe: error };
  } catch (e) {
    return { ok: false, tipo: "falha", mensagem: MENSAGEM_FALHA, detalhe: e };
  }
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { salvarResposta, MENSAGEM_LIMITE, MENSAGEM_FALHA };
}
