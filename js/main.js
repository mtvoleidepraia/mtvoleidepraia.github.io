/* =========================================================
   MT Vôlei de Praia — scripts
   ========================================================= */

// Número do WhatsApp: código do país (55) + DDD (83) + número, só dígitos.
const WHATSAPP = "5583991659475";

function linkWhats(mensagem) {
  return "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(mensagem);
}

// Links de WhatsApp com mensagem pronta (atributo data-whats)
document.querySelectorAll("[data-whats]").forEach(function (el) {
  el.href = linkWhats(el.dataset.whats);
  el.target = "_blank";
  el.rel = "noopener";
});

// Menu do celular
const menuToggle = document.getElementById("menuToggle");
const menu = document.getElementById("menu");
menuToggle.addEventListener("click", function () {
  const aberto = menu.classList.toggle("is-open");
  menuToggle.setAttribute("aria-expanded", aberto);
  menuToggle.setAttribute("aria-label", aberto ? "Fechar menu" : "Abrir menu");
});
menu.querySelectorAll("a").forEach(function (a) {
  a.addEventListener("click", function () {
    menu.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Abrir menu");
  });
});

// Botões dos planos já selecionam o plano no formulário
const selectPlano = document.getElementById("plano");
document.querySelectorAll("[data-plan]").forEach(function (btn) {
  btn.addEventListener("click", function () {
    selectPlano.value = btn.dataset.plan;
  });
});

// Formulário de inscrição -> WhatsApp
const form = document.getElementById("formInscricao");
const campoResponsavel = document.getElementById("campoResponsavel");
const inputResponsavel = document.getElementById("responsavel");
const inputNascimento = document.getElementById("nascimento");
const erro = document.getElementById("formErro");

function calcularIdade(dataISO) {
  if (!dataISO) return null;
  const nasc = new Date(dataISO + "T00:00:00");
  if (isNaN(nasc)) return null;
  const hoje = new Date();
  let idade = hoje.getFullYear() - nasc.getFullYear();
  const m = hoje.getMonth() - nasc.getMonth();
  if (m < 0 || (m === 0 && hoje.getDate() < nasc.getDate())) idade--;
  return idade;
}

function formatarData(dataISO) {
  const [a, m, d] = dataISO.split("-");
  return d + "/" + m + "/" + a;
}

inputNascimento.addEventListener("change", function () {
  const idade = calcularIdade(inputNascimento.value);
  const menor = idade !== null && idade < 18;
  campoResponsavel.hidden = !menor;
  inputResponsavel.required = menor;
});

form.addEventListener("submit", function (e) {
  e.preventDefault();

  let valido = true;
  form.querySelectorAll("[required]").forEach(function (campo) {
    const ok = campo.value.trim() !== "";
    campo.classList.toggle("is-invalid", !ok);
    if (!ok) valido = false;
  });
  erro.hidden = valido;
  if (!valido) {
    form.querySelector(".is-invalid").focus();
    return;
  }

  const dados = new FormData(form);
  const idade = calcularIdade(dados.get("nascimento"));
  const objetivos = dados.getAll("objetivo");

  const linhas = [
    "Olá! Quero me inscrever no MT Vôlei de Praia.",
    "",
    "*Nome:* " + dados.get("nome").trim(),
    "*Nascimento:* " + formatarData(dados.get("nascimento")) + (idade !== null ? " (" + idade + " anos)" : ""),
    "*Celular:* " + dados.get("celular").trim()
  ];
  if (!campoResponsavel.hidden) linhas.push("*Responsável:* " + dados.get("responsavel").trim());
  linhas.push("*Categoria:* " + (dados.get("categoria") || "Não sei / quero avaliação"));
  linhas.push("*Plano:* " + (dados.get("plano") || "Ainda não sei"));
  if (objetivos.length) linhas.push("*Objetivo:* " + objetivos.join(", "));

  window.open(linkWhats(linhas.join("\n")), "_blank", "noopener");
});

form.querySelectorAll("input, select").forEach(function (campo) {
  campo.addEventListener("input", function () { campo.classList.remove("is-invalid"); });
});

// Galeria: visualizador de fotos
const lightbox = document.getElementById("lightbox");
const lbImg = document.getElementById("lightboxImg");
const lbCaption = document.getElementById("lightboxCaption");
const fotos = Array.from(document.querySelectorAll(".gallery__item"));
let fotoAtual = 0;

function mostrarFoto(i) {
  fotoAtual = (i + fotos.length) % fotos.length;
  const img = fotos[fotoAtual].querySelector("img");
  lbImg.src = img.src;
  lbImg.alt = img.alt;
  lbCaption.textContent = fotos[fotoAtual].querySelector(".gallery__caption").textContent;
}

if (lightbox && typeof lightbox.showModal === "function") {
  fotos.forEach(function (btn, i) {
    btn.addEventListener("click", function () {
      mostrarFoto(i);
      lightbox.showModal();
    });
  });
  lightbox.addEventListener("click", function (e) {
    const acao = e.target.closest("[data-lb]");
    if (acao) {
      if (acao.dataset.lb === "close") lightbox.close();
      if (acao.dataset.lb === "prev") mostrarFoto(fotoAtual - 1);
      if (acao.dataset.lb === "next") mostrarFoto(fotoAtual + 1);
    } else if (!e.target.closest(".lightbox__figure img")) {
      lightbox.close(); // clique fora da foto fecha
    }
  });
  lightbox.addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft") mostrarFoto(fotoAtual - 1);
    if (e.key === "ArrowRight") mostrarFoto(fotoAtual + 1);
  });
  lightbox.addEventListener("close", function () { fotos[fotoAtual].focus(); });
}

// Animação suave ao rolar
const revelar = document.querySelectorAll(".section__head, .info-row, .pillar, .card, .plan, .coach__text, .form, .location__text, .gallery");
if ("IntersectionObserver" in window) {
  const obs = new IntersectionObserver(function (entradas) {
    entradas.forEach(function (ent) {
      if (ent.isIntersecting) {
        ent.target.classList.add("is-visible");
        obs.unobserve(ent.target);
      }
    });
  }, { threshold: 0.12 });
  revelar.forEach(function (el) { el.classList.add("reveal"); obs.observe(el); });
}

// Ano atual no rodapé
document.getElementById("ano").textContent = new Date().getFullYear();
