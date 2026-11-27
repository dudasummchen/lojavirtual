
import React from "react";

const imagens = {
  tenis_rosa: "/adidas-samba-rosa.png",
  tenis_bordo: "/samba_bordo.png",
  tenis_classico: "/samba_classico.png",
  tenis_oncinha: "/samba_oncinha.png",
  tenis_preto: "/samba_preto.png",
  tenis_vaquinha: "/samba_vaquinha.png",
};

export default function DesenhoProduto({
  tipo,
  grande = false,
}) {
  const imagem = imagens[tipo] || "/adidas-samba-rosa.png";

  return (
    <img
      src={imagem}
      className={grande ? "desenho grande" : "desenho"}
      alt="Imagem do produto"
    />
  );
}
