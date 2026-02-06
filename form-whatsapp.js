document.querySelector(".form-orcamento").addEventListener("submit", function(e) {
  e.preventDefault();

  const nome = document.querySelector('input[placeholder="Seu nome"]').value;
  const email = document.querySelector('input[placeholder="Seu e-mail"]').value;
  const whatsapp = document.querySelector('input[placeholder="WhatsApp"]').value;
  const mensagem = document.querySelector("textarea").value;

  const texto = `Olá! Tenho interesse em um orçamento.

Nome: ${nome}
E-mail: ${email}
WhatsApp: ${whatsapp}

Mensagem:
${mensagem}`;

  window.open(
    `https://wa.me/5531999894058?text=${encodeURIComponent(texto)}`,
    "_blank"
  );
});
