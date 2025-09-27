// Exemplo: mostrar hash do currículo no console quando clicar no botão
document.getElementById("showHash").addEventListener("click", async () => {
    try {
      const response = await fetch("curriculo.pdf.sha256");
      const text = await response.text();
      console.log("Hash SHA-256 do currículo:");
      console.log(text);
      alert("Hash exibido no console do navegador (F12).");
    } catch (error) {
      console.error("Erro ao carregar o hash:", error);
    }
  });
  