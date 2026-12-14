"use client";
import { useState } from "react";
import { CFG, wa } from "../lib/config";

const G = ["linear-gradient(135deg,#ffb48a,#ff7aa8)", "linear-gradient(135deg,#b9a4ff,#ffb48a)", "linear-gradient(135deg,#ff7aa8,#b9a4ff)", "linear-gradient(135deg,#ffd9b8,#b9a4ff)"];
const FEED = [["Oferta", "Post"], ["Detrás de escena", "Reel"], ["Tips", "Post"], ["Producto", "Post"], ["Novedad", "Reel"], ["Equipo", "Post"], ["Consejo", "Post"], ["Lanzamiento", "Reel"], ["Preguntas", "Post"]];
const SERV = [["📸", "Gestión de Instagram", "Publicamos, respondemos y cuidamos tu perfil día a día."], ["👥", "Gestión de Facebook", "Tu página activa, con contenido y atención constante."], ["✍️", "Creación de contenido", "Ideas y textos pensados para tu público y tu rubro."], ["🎨", "Diseño de publicaciones", "Piezas visuales coherentes con la identidad de tu marca."], ["🎬", "Edición de reels", "Videos cortos dinámicos, listos para ganar alcance."], ["📈", "Estrategias de crecimiento", "Un plan claro para sumar seguidores que sí compran."], ["🗓️", "Calendarios de contenido", "Todo planificado con anticipación, sin improvisar."], ["💬", "Gestión de comunidades y mensajes", "Respondemos rápido para convertir consultas en ventas."], ["🎯", "Publicidad en redes sociales", "Campañas segmentadas para llegar a quien te necesita."]];
const PORT = {
  Publicaciones: { c: "sq", i: [["Nueva colección", "Concepto"], ["3 tips para vender más", "Concepto"], ["Promo de la semana", "Concepto"], ["Conocé al equipo", "Concepto"]] },
  Feeds: { c: "sq", i: ["Café", "Moda", "Fitness", "Gastronomía", "Belleza", "Deco", "Servicios", "Marca personal"].map((x) => [x, "Feed conceptual"]) },
  Historias: { c: "st", i: [["Pregunta del día", "Concepto"], ["Sorteo", "Concepto"], ["Paso a paso", "Concepto"], ["Nuevo ingreso", "Concepto"]] },
  Reels: { c: "st", i: [["Antes y después", "Concepto"], ["Detrás de escena", "Concepto"], ["3 errores comunes", "Concepto"], ["Tour del local", "Concepto"]] },
};
const STEPS = [["Diagnóstico", "Revisamos tu marca, tu público y tu competencia."], ["Estrategia", "Definimos objetivos, líneas de contenido y calendario."], ["Producción y gestión", "Diseñamos, editamos, publicamos y atendemos a tu comunidad."], ["Medición y ajuste", "Analizamos qué funciona y lo potenciamos cada mes."]];
const WHY = [["Estrategia antes que publicaciones", "Cada pieza responde a un objetivo de negocio."], ["Comunicación clara", "Sabés qué se publica, cuándo y por qué."], ["Foco en conversaciones", "Respondemos mensajes y comentarios para que no se pierda ninguna venta."]];

export default function Site() {
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState("Publicaciones");
  const [err, setErr] = useState({});
  const [sent, setSent] = useState(false);
  const hello = wa(`Hola ${CFG.marca}, quiero contratar el servicio de Community Management.`);
  const close = () => setOpen(false);

  function submit(e) {
    e.preventDefault();
    const f = new FormData(e.target);
    const v = (k) => (f.get(k) || "").toString().trim();
    const er = {};
    if (!v("n")) er.n = "Ingresá tu nombre.";
    if (!/^\S+@\S+\.\S+$/.test(v("e"))) er.e = "Ingresá un email válido.";
    if (!v("m")) er.m = "Contanos brevemente tu objetivo.";
    setErr(er);
    if (Object.keys(er).length) return;
    const t = `Hola ${CFG.marca}, soy ${v("n")}${v("b") ? " de " + v("b") : ""}. Plan de interés: ${v("p")}. Objetivo: ${v("m")}. Mi email: ${v("e")}.`;
    window.open(wa(t), "_blank", "noopener");
    setSent(true);
    e.target.reset();
  }

  return (
    <>
      <header>
        <div className="wrap nav">
          <a href="#inicio" className="logo">{CFG.marca}<i>.</i></a>
          <nav aria-label="Principal">
            <button className="burger" aria-label="Abrir menú" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? "✕" : "☰"}</button>
            <ul className={open ? "open" : ""}>
              <li><a href="#servicios" onClick={close}>Servicios</a></li>
              <li><a href="#planes" onClick={close}>Planes</a></li>
              <li><a href="#portfolio" onClick={close}>Portfolio</a></li>
              <li><a href="#nosotros" onClick={close}>Nosotros</a></li>
              <li><a className="btn main" href="#contacto" onClick={close} style={{ padding: "10px 20px" }}>Pedir presupuesto</a></li>
            </ul>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero" id="inicio">
          <div className="wrap">
            <div>
              <h1>Tus redes trabajan <em>todos los días.</em> Que traigan clientes.</h1>
              <p className="sub">Nos encargamos de la estrategia, el contenido y la gestión de tus redes sociales para que tu marca se vea profesional y la gente te escriba para comprar.</p>
              <div className="cta">
                <a className="btn main" href={hello} target="_blank" rel="noopener noreferrer">Contratar servicio</a>
                <a className="btn" href="#planes">Ver planes</a>
              </div>
              <div className="stats">
                <div><b>9</b><span>servicios de redes</span></div>
                <div><b>3</b><span>planes a medida</span></div>
                <div><b>1</b><span>equipo a tu lado</span></div>
              </div>
            </div>
            <div className="feed" aria-label="Ejemplo conceptual de feed de Instagram">
              <div className="bar"><span className="av" />@tumarca<small>Feed conceptual</small></div>
              {FEED.map((t, i) => (
                <div key={t[0]} className={"tile " + (t[1] === "Reel" ? "r" : "")} data-t={t[1]} style={{ background: G[i % 4], animationDelay: `${0.15 + i * 0.12}s` }}>{t[0]}</div>
              ))}
              <div className="note">Ejemplo de demostración</div>
            </div>
          </div>
        </section>

        <section className="cl">
          <div className="wrap">
            <h2 style={{ fontSize: "1.8rem", maxWidth: "none" }}>Marcas con las que trabajamos</h2>
            <p className="sub">Estamos abriendo los primeros cupos del año. Las marcas que se sumen ahora tienen atención directa y prioridad en el calendario.</p>
            <div className="slots">{[0, 1, 2].map((i) => <div key={i} className="slot">Cupo disponible</div>)}</div>
          </div>
        </section>

        <section id="servicios">
          <div className="wrap">
            <h2>Todo lo que tu marca necesita en redes</h2>
            <p className="sub">Elegí un servicio puntual o combinalos en un plan. Siempre con una estrategia detrás.</p>
            <div className="svc">
              {SERV.map((s) => (
                <div className="row" key={s[1]}><span className="ic" aria-hidden="true">{s[0]}</span><h3>{s[1]}</h3><p>{s[2]}</p></div>
              ))}
            </div>
          </div>
        </section>

        <section id="planes" style={{ background: "var(--bg2)", borderBlock: "1px solid var(--line)" }}>
          <div className="wrap">
            <h2>Elegí el plan que se ajusta a tu momento</h2>
            <p className="sub">Sin contratos eternos. Escribinos por WhatsApp y te confirmamos el valor final según tu rubro.</p>
            <div className="plans">
              {CFG.planes.map((p) => (
                <article key={p.n} className={"plan " + (p.rec ? "rec" : "")}>
                  {p.rec && <span className="tag">Más elegido</span>}
                  <h3>{p.n}</h3>
                  <p className="d">{p.d}</p>
                  <div className="price">{p.precio} <small>{p.per}</small></div>
                  <ul>
                    <li><b>{p.posts}</b> publicaciones por mes</li>
                    <li><b>{p.reels}</b> reels por mes</li>
                    {p.inc.map((x) => <li key={x}>{x}</li>)}
                  </ul>
                  <a className={"btn " + (p.rec ? "main" : "")} target="_blank" rel="noopener noreferrer"
                    href={wa(`Hola ${CFG.marca}, quiero contratar el ${p.n} (${p.posts} publicaciones y ${p.reels} reels por mes). ¿Me pasan los detalles?`)}>Contratar por WhatsApp</a>
                </article>
              ))}
            </div>
            <p className="fine">Los precios y cantidades son orientativos y se ajustan a cada proyecto.</p>
          </div>
        </section>

        <section id="portfolio">
          <div className="wrap">
            <h2>Cómo se ve tu marca con nosotros</h2>
            <p className="sub">Trabajos conceptuales de demostración. Muestran nuestro estilo, no son clientes reales.</p>
            <div className="tabs" role="tablist">
              {Object.keys(PORT).map((k) => <button key={k} role="tab" aria-selected={tab === k} onClick={() => setTab(k)}>{k}</button>)}
            </div>
            <div className="pf">
              {PORT[tab].i.map((x, i) => (
                <div key={tab + i} className={"pi " + PORT[tab].c} style={{ background: G[(i + tab.length) % 4] }}>{x[0]}<small>{x[1]}</small></div>
              ))}
            </div>
          </div>
        </section>

        <section id="nosotros" style={{ background: "var(--bg2)", borderBlock: "1px solid var(--line)" }}>
          <div className="wrap ab">
            <div>
              <h2>Un equipo, un método, cero improvisación</h2>
              <p className="sub">Somos una agencia de Community Management que trata tus redes como lo que son: tu vidriera y tu canal de ventas.</p>
              <div className="why">{WHY.map((w) => <div key={w[0]}><b>{w[0]}</b><span>{w[1]}</span></div>)}</div>
            </div>
            <ol className="steps">{STEPS.map((s) => <li key={s[0]}><b>{s[0]}</b><span>{s[1]}</span></li>)}</ol>
          </div>
        </section>

        <section id="contacto">
          <div className="wrap ct">
            <div>
              <h2>Contanos de tu negocio</h2>
              <p className="sub">Completá el formulario y se abre WhatsApp con tu consulta lista para enviar. Respondemos con una propuesta a medida.</p>
              <div className="soc">
                <a className="btn" href={hello} target="_blank" rel="noopener noreferrer">WhatsApp</a>
                <a className="btn" href={CFG.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>
                <a className="btn" href={CFG.facebook} target="_blank" rel="noopener noreferrer">Facebook</a>
              </div>
            </div>
            <form onSubmit={submit} noValidate>
              <label>Nombre<input name="n" autoComplete="name" /><span className="err">{err.n}</span></label>
              <label>Negocio o marca<input name="b" autoComplete="organization" /></label>
              <label>Email<input name="e" type="email" autoComplete="email" /><span className="err">{err.e}</span></label>
              <label>Plan de interés
                <select name="p"><option>Todavía no sé</option>{CFG.planes.map((p) => <option key={p.n}>{p.n}</option>)}</select>
              </label>
              <label>¿Qué querés lograr?<textarea name="m" rows={3} /><span className="err">{err.m}</span></label>
              <button className="btn main" type="submit">Solicitar presupuesto</button>
              {sent && <div className="ok" style={{ display: "block" }} role="status">Listo, se abrió WhatsApp con tu consulta. Si no se abrió, tocá el botón verde.</div>}
            </form>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap"><span>© {new Date().getFullYear()} {CFG.marca}. Todos los derechos reservados.</span><span>Community Management para marcas que quieren crecer.</span></div>
      </footer>

      <a className="wa" href={hello} target="_blank" rel="noopener noreferrer" aria-label="Escribinos por WhatsApp">
        <svg viewBox="0 0 32 32"><path d="M16 3a13 13 0 0 0-11 19.8L3 29l6.4-2A13 13 0 1 0 16 3Zm0 23.7c-2 0-3.900-.6-5.500-1.600l-.4-.2-3.800 1.200 1.200-3.700-.3-.4A10.700 10.700 0 1 1 16 26.700Zm5.900-8c-.3-.2-1.900-.9-2.200-1s-.5-.2-.7.200-.8 1-1 1.200-.4.200-.7 0a8.800 8.800 0 0 1-4.400-3.800c-.3-.6.300-.5.900-1.700.1-.2 0-.4 0-.5l-1-2.300c-.3-.6-.5-.5-.7-.5h-.6a1.200 1.200 0 0 0-.9.400 3.700 3.700 0 0 0-1.100 2.700c0 1.600 1.200 3.200 1.300 3.400s2.300 3.500 5.600 4.900c2 .9 2.800.9 3.800.8.600-.1 1.900-.8 2.200-1.600s.3-1.400.2-1.600-.3-.2-.6-.4Z" /></svg>
      </a>
    </>
  );
}
